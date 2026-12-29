// Offline: no account, no network.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const KEY = '01p_test_' + 'x'.repeat(40), BASE = 'https://pay.example.com'

test('withdrawal tools only with the flag, https only', () => {
  const run = (env) => spawnSync(process.execPath, [fileURLToPath(new URL('../server.mjs', import.meta.url))], { input: '{"jsonrpc":"2.0","id":1,"method":"tools/list"}\n', env: { ONEPAY_API_KEY: KEY, ONEPAY_URL: BASE, ...env }, encoding: 'utf8', timeout: 10000 })
  const names = (r) => JSON.parse(r.stdout).result.tools.map((t) => t.name)
  assert.ok(names(run({})).includes('create_checkout'))
  assert.ok(!names(run({})).some((n) => n.includes('payout')))
  assert.ok(names(run({ ONEPAY_MCP_ALLOW_PAYOUTS: '1' })).includes('create_payout'))
  assert.equal(run({ ONEPAY_URL: 'http://pay.example.com' }).status, 1)
})
