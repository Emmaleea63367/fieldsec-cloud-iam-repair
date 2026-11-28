import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFeed } from '../tools/read-feed.mjs'

test("直接授权、共享组、未到期租约和移动观测是不同记录", async () => {
  const input = await readFeed()
  assert.ok(input.groups.holiday.includes('temp-a') && input.groups.holiday.includes('staff-b'))
  assert.ok(input.bindings.some(row => row[0] === 'refund/2026' && row[1] === 'temp-a'))
  assert.ok(input.leases[0][4] > input.events.find(row => row[1] === 'move')[0])
})
