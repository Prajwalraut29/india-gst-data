import assert from 'node:assert/strict'
import { validateGstin, gstinCheckDigit, calculateGst, ewayBillLimit, stateFromCode, GST_RATES, EWAY_BILL_LIMITS } from './index.js'
const ok = validateGstin('27AAPFU0939F1ZV')
assert.equal(ok.valid, true); assert.equal(ok.state, 'Maharashtra'); assert.equal(ok.pan, 'AAPFU0939F')
assert.equal(validateGstin('27aapfu0939f1zv').valid, true)
const bad = validateGstin('27AAPFU0939F1ZA'); assert.equal(bad.valid, false); assert.equal(bad.expectedCheckDigit, 'V')
assert.equal(validateGstin('12345').valid, false)
assert.equal(validateGstin('25AAPFU0939F1ZV').valid, false) // 25 is not a current code
assert.equal(gstinCheckDigit('27AAPFU0939F1Z'), 'V')
assert.deepEqual(calculateGst(10000, 18), { taxable: 10000, cgst: 900, sgst: 900, igst: 0, gst: 1800, total: 11800 })
assert.deepEqual(calculateGst(1050, 5, { inclusive: true, interState: true }), { taxable: 1000, cgst: 0, sgst: 0, igst: 50, gst: 50, total: 1050 })
assert.equal(ewayBillLimit('Punjab').intra_state_limit_inr, 100000)
assert.equal(ewayBillLimit('27').state, 'Maharashtra')
assert.equal(ewayBillLimit('jammu-and-kashmir').rule, 'exempt')
assert.equal(stateFromCode(7), 'Delhi')
assert.equal(EWAY_BILL_LIMITS.length, 36); assert.deepEqual(GST_RATES, [0, 0.25, 3, 5, 18, 40])
console.log('all tests passed')
