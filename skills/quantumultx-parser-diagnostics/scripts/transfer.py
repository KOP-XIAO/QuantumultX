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


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument('mode', choices=['cache', 'log', 'upload'])
    cli.add_argument('--job', type=Path)
    cli.add_argument('--approved-sha256')
    args = cli.parse_args()
    reply = json.load(sys.stdin)
    if args.mode == 'cache':
        data = transfer(reply['download_url'])
        return dict(bytes=len(data), sha256=hashlib.sha256(data).hexdigest())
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
