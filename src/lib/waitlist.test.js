import { test } from 'node:test'
import assert from 'node:assert/strict'
import { waitlistPhone, waitlistResponseError } from './waitlist.js'

test('country selection prefixes local numbers and preserves invalid input', () => {
  assert.equal(waitlistPhone('+237', '0671234567'), '+237671234567')
  assert.equal(waitlistPhone('+268', '78422613'), '+26878422613')
  assert.equal(waitlistPhone('', '+254712345678'), '+254712345678')
  assert.equal(waitlistPhone('+233', 'abc'), '+233abc')
})
test('validation errors are actionable while other failures remain generic', () => {
  assert.equal(waitlistResponseError(400, { error: 'Enter your name.' }), 'Enter your name.')
  assert.match(waitlistResponseError(500, { error: 'internal detail' }), /try again/)
})
