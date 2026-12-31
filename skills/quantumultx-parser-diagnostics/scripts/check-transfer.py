#!/usr/bin/env python3
"""Offline fixture tests for the two read-only transfer modes. No credentials or MCP needed."""
import json
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

sys.dont_write_bytecode = True
import transfer


class ReadOnlyChecks(unittest.TestCase):
    def test_cache(self):
        data = 'header\nparser ⟦2026-12-31 17:06⟧\n'.encode()
        with tempfile.TemporaryDirectory() as root:
            local = Path(root) / 'resource-parser.js'
            self.assertIsNone(transfer.cache_summary(data, local)['sameFile'])
            local.write_bytes(data)
            self.assertEqual(transfer.cache_summary(data, local)['stamp'], '2026-12-31 17:06')
            self.assertTrue(transfer.cache_summary(data, local)['sameFile'])
            self.assertFalse(transfer.cache_summary(data + b'x', local)['sameFile'])
            self.assertIsNone(transfer.cache_summary(b'', local)['sameFile'])

    def test_local_only(self):
        for url in ('https://host.invalid/download/a', 'http://127.0.0.1:9979/upload/a',
                    'http://localhost:9979/download/../a', 'http://localhost:9979/download/%2e%2e'):
            with self.assertRaises(ValueError):
                transfer.checked_path(url, False)

    def test_snippet(self):
        body = '# NAME: 示例私密\n; AUTHOR: fixture-secret\n\n[Rule]\nDOMAIN,keep.invalid,DIRECT\nDOMAIN,ads.invalid,REJECT'.encode()
        reply = dict(location='demo.snippet#out=ads', bytes=len(body),
                     download_url='http://localhost:9979/download/test')
        args = SimpleNamespace(type='filter', build=993, candidate=None, baseline=None)
        with patch.object(transfer, 'transfer', return_value=body) as get:
            report = transfer.snippet_report(reply, args)
            get.assert_called_once_with(reply['download_url'])
            row = report['rows'][0]
            self.assertEqual(report['sourceBytes'], len(body))
            self.assertEqual(report['commentLines'], 2)
            self.assertEqual(row['panel']['original'], 2)
            self.assertEqual(row['panel']['estimated'], 1)
            self.assertTrue(row['panel']['previewMatches'])
            for text in ['示例私密', 'fixture-secret', 'demo.snippet', 'keep.invalid', '/download/']:
                self.assertNotIn(text, json.dumps(report, ensure_ascii=False))
            for change in [dict(location='test.conf#in=demo'), dict(location='https://host.invalid/foo'),
                           dict(location='file#sfilter=abc'), dict(bytes=4194305)]:
                with self.assertRaises(ValueError):
                    transfer.snippet_report({**reply, **change}, args)
            self.assertEqual(get.call_count, 1)
            with self.assertRaises(ValueError):
                transfer.snippet_report({**reply, 'bytes':len(body)+1}, args)
            embedded = b'#srename=blocked\n'
            get.return_value = embedded
            with self.assertRaises(ValueError):
                transfer.snippet_report({**reply, 'bytes':len(embedded)}, args)


if __name__ == '__main__':
    unittest.main()
