#!/usr/bin/env python3
"""Resolve a native MCP transfer on the local Mac. Read the private MCP reply from stdin."""
import argparse
import os
import base64
import hashlib
import http.client
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit


def checked_path(url, upload):
    p = urlsplit(url)
    port = int(os.environ.get('QX_MCP_PORT', '9979'))
    if (not 1 <= port <= 65535 or p.scheme != 'http' or p.fragment or
            p.netloc not in ('[::1]:' + str(port), '127.0.0.1:' + str(port), 'localhost:' + str(port)) or
            not p.path.startswith('/upload/' if upload else '/download/') or
            '..' in p.path or '%' in p.path or '\\' in p.path):
        raise ValueError('origin or path')
    return p.hostname, port, p.path + ('?' + p.query if p.query else '')


def transfer(url, body=None):
    host, port, path = checked_path(url, body is not None)
    helper = Path(os.environ.get('QX_HEADERS_HELPER') or Path.home() / '.codex/private-quantumult-x/read-headers')
    if not helper.is_absolute() or not helper.is_file():
        raise ValueError('configure a trusted local header helper')
    auth = json.loads(subprocess.check_output([helper], stderr=subprocess.DEVNULL, timeout=5))
    conn = http.client.HTTPConnection(host, port, timeout=29)
    try:
        conn.request('GET' if body is None else 'POST', path, body=body,
                     headers={'Authorization': auth['Authorization']})
        res = conn.getresponse()
        if not 200 <= res.status < 300:
            raise ValueError('HTTP status')
        out = res.read(16 * 1024 * 1024 + 1)
        if len(out) > 16 * 1024 * 1024:
            raise ValueError('limit')
        return out
    finally:
        conn.close()


def fingerprint(data):
    head = data[:512].decode('utf-8', 'replace').splitlines()
    match = re.search(r'⟦(\d{4}-\d\d-\d\d \d\d:\d\d)⟧', head[1]) if len(head) > 1 else None
    return dict(bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                stamp=match.group(1) if match else None)


def cache_summary(data, file=None):
    result = fingerprint(data)
    if file is not None:
        if not file.is_file():
            result.update(local=None, sameFile=None, comparison='file-unavailable')
            return result
        local = fingerprint(file.read_bytes())
        same = bool(data) and result['sha256'] == local['sha256']
        result.update(local=local, sameFile=same if data else None,
                      comparison='cache-empty' if not data else 'match' if same else 'different')
    return result


def snippet_report(reply, args):
    # A path is metadata for the offline parser, never a local file to open or a URL to fetch.
    location = reply['location']
    source = location.split('#', 1)[0]
    if (not source.strip() or source.startswith('//') or re.match(r'^[a-z][\w.+-]*:', source, re.I)
            or source.lower().endswith('.conf') or '..' in source.split('/')
            or re.search(r'[\x00-\x1f\x7f]|[#&]\s*(?:sfilter|srename)\s*=', location, re.I)):
        raise ValueError('not a snippet')
    size = reply['bytes']
    if type(size) is not int or not 0 <= size <= 4194304:
        raise ValueError('invalid length')
    raw = transfer(reply['download_url'])
    if len(raw) != size:
        raise ValueError('incomplete')
    text = raw.decode('utf-8')
    if re.search(r'[#&]\s*(?:sfilter|srename)\s*=', (text.split('\n', 1)[0]).lstrip('\ufeff \t'), re.I):
        raise ValueError('embedded script')
    case = {'type': args.type, 'link': location, 'content': text}
    with tempfile.TemporaryDirectory(prefix='qx-snippet-') as scratch:
        report = Path(scratch) / 'report'
        cmd = ['node', str(Path(__file__).with_name('run.cjs')), '--offline',
               '--cases', '-', '--out', str(report)]
        for key in ('candidate', 'baseline'):
            if getattr(args, key):
                cmd.extend(['--'+key, str(getattr(args, key))])
        payload = json.dumps({'build': args.build, 'cases': [case]}, ensure_ascii=False).encode()
        subprocess.run(cmd, input=payload, capture_output=True, check=True, timeout=80)
        result = json.loads((report/'report.json').read_text())
    result['sourceKind'] = 'icloud-snippet'
    result['commentLines'] = sum(line.lstrip('\ufeff \t').startswith(('#', ';', '//')) for line in text.splitlines())
    result['sourceBytes'] = size
    return result


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument('mode', choices=['cache', 'snippet', 'log', 'upload'])
    cli.add_argument('--job', type=Path)
    cli.add_argument('--approved-sha256')
    dest = cli.add_mutually_exclusive_group()
    dest.add_argument('--file', type=Path)
    dest.add_argument('--icloud', action='store_true')
    cli.add_argument('--type', choices=['server', 'filter', 'rewrite'])
    cli.add_argument('--build', type=int)
    cli.add_argument('--candidate', type=Path)
    cli.add_argument('--baseline', type=Path)
    args = cli.parse_args()
    if (args.file or args.icloud) and args.mode != 'cache':
        cli.error('file comparison is only for cache')
    if args.mode != 'snippet' and any(v is not None for v in (args.type, args.build, args.candidate, args.baseline)):
        cli.error('snippet options require snippet mode')
    if args.mode == 'snippet' and (not args.type or not args.build or args.build < 993):
        cli.error('snippet needs --type and --build 993 or later')
    if args.mode in ('cache', 'snippet') and (args.job or args.approved_sha256):
        cli.error('read-only mode does not take job or upload flags')
    reply = json.load(sys.stdin)
    if args.mode == 'cache':
        data = transfer(reply['download_url'])
        local = args.file
        if args.icloud:
            local = Path.home() / 'Library/Mobile Documents/iCloud~com~crossutility~quantumult-x/Documents/Scripts/resource-parser.js'
        return cache_summary(data, local)
    if args.mode == 'snippet':
        return snippet_report(reply, args)
    job = args.job
    manifest = json.loads((job / 'manifest.json').read_text())
    if args.mode == 'upload':
        src = (job / 'run.js').read_bytes()
        digest = hashlib.sha256(src).hexdigest()
        if (not (32768 < len(src) <= 4194304) or digest != manifest['payloadSha256']
                or digest != args.approved_sha256):
            raise ValueError('mismatch')
        checked_path(reply['upload_url'], True)
        # Claim the job before the POST. A timeout does not prove that execution failed.
        if (job / 'report.json').exists():
            raise ValueError('already collected')
        with (job / 'upload-attempt.sha256').open('x', encoding='ascii') as receipt:
            receipt.write(digest + '\n')
        result = json.loads(transfer(reply['upload_url'], src))
        if 'content' in result:
            result = json.loads(result['content'][0]['text'])
        return {'engine_index': int(result['engine_index'])}
    lines = transfer(reply['download_url']).splitlines()
    prefix = ('QXDIAG1 ' + manifest['jobId'] + ' ').encode()
    matches = []
    for line in lines:
        try:
            decoded = base64.b64decode(line, validate=True)
        except ValueError:
            continue
        if decoded.startswith(prefix):
            matches.append(json.loads(decoded[len(prefix):]))
    if not matches:
        return {'state': 'no matching log', 'messages': len(lines)}
    if len(matches) != 1:
        raise ValueError('ambiguous')
    # The validator whitelists the payload before returning any data to the caller.
    report = subprocess.run(['node', str(Path(__file__).with_name('diagnose.cjs')), 'collect', str(job)],
                            input=json.dumps(matches[0]).encode(), capture_output=True, timeout=10, check=True)
    return json.loads(report.stdout)


if __name__ == '__main__':
    try:
        print(json.dumps(main(), ensure_ascii=False))
    except Exception as exc:
        print('Transfer failed (' + type(exc).__name__ + '). Check local MCP origin, expiry, job and engine. Do not auto-resubmit.', file=sys.stderr)
        sys.exit(1)
