/**
 * india-gst: GSTIN validation, GST state codes, GST calculation and
 * state-wise e-way bill limits for India. Zero dependencies.
 * Data maintained by Invoice Mitra: https://invoicemitra.in
 */
import { GST_RATES, EWAY_BILL_LIMITS } from './data.js'

export { GST_RATES, EWAY_BILL_LIMITS }

/** GST state code → state / UT, including the special codes 97 and 99. */
export const STATE_CODES = Object.freeze({
  '01': 'Jammu & Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh',
  '05': 'Uttarakhand', '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan', '09': 'Uttar Pradesh',
  '10': 'Bihar', '11': 'Sikkim', '12': 'Arunachal Pradesh', '13': 'Nagaland', '14': 'Manipur',
  '15': 'Mizoram', '16': 'Tripura', '17': 'Meghalaya', '18': 'Assam', '19': 'West Bengal',
  '20': 'Jharkhand', '21': 'Odisha', '22': 'Chhattisgarh', '23': 'Madhya Pradesh', '24': 'Gujarat',
  '26': 'Dadra and Nagar Haveli & Daman and Diu', '27': 'Maharashtra', '28': 'Andhra Pradesh (Old)',
  '29': 'Karnataka', '30': 'Goa', '31': 'Lakshadweep', '32': 'Kerala', '33': 'Tamil Nadu',
  '34': 'Puducherry', '35': 'Andaman and Nicobar Islands', '36': 'Telangana', '37': 'Andhra Pradesh',
  '38': 'Ladakh', '97': 'Other Territory', '99': 'Centre Jurisdiction',
})

const ENTITY_TYPES = {
  C: 'Company', P: 'Individual / Proprietorship', H: 'Hindu Undivided Family (HUF)',
  F: 'Partnership Firm / LLP', A: 'Association of Persons (AOP)', T: 'Trust',
  B: 'Body of Individuals (BOI)', L: 'Local Authority', J: 'Artificial Juridical Person', G: 'Government Agency',
}

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/

/** The mod-36 check character for the first 14 characters of a GSTIN. */
export function gstinCheckDigit(first14) {
  const s = String(first14).toUpperCase()
  if (!/^[0-9A-Z]{14}$/.test(s)) throw new TypeError('Expected the first 14 characters of a GSTIN')
  let sum = 0
  for (let i = 0; i < 14; i++) {
    const product = CHARS.indexOf(s[i]) * (i % 2 === 0 ? 1 : 2)
    sum += Math.floor(product / 36) + (product % 36)
  }
  return CHARS[(36 - (sum % 36)) % 36]
}

/**
 * Check a GSTIN's structure, state code and check digit (offline; it does not
 * confirm the GSTIN is registered or active, which only the GST portal can).
 */
export function validateGstin(input) {
  const gstin = String(input ?? '').trim().toUpperCase()
  if (gstin.length !== 15) return { valid: false, gstin, error: `GSTIN must be 15 characters (got ${gstin.length})` }
  if (!GSTIN_PATTERN.test(gstin)) return { valid: false, gstin, error: 'Format must be 2-digit state code + 10-character PAN + entity number + Z + check character' }
  const stateCode = gstin.slice(0, 2)
  const state = STATE_CODES[stateCode]
  if (!state) return { valid: false, gstin, stateCode, error: `Unknown state code ${stateCode}` }
  const pan = gstin.slice(2, 12)
  const expectedCheckDigit = gstinCheckDigit(gstin.slice(0, 14))
  const valid = expectedCheckDigit === gstin[14]
  return {
    valid, gstin, stateCode, state, pan,
    entityType: ENTITY_TYPES[pan[3]] || 'Other',
    entityNumber: gstin[12],
    checkDigit: gstin[14], expectedCheckDigit,
    ...(valid ? {} : { error: `Check character should be ${expectedCheckDigit}, not ${gstin[14]}` }),
  }
}

/** State / UT name for a GST state code ("27" or 27), or undefined. */
export const stateFromCode = (code) => STATE_CODES[String(code).padStart(2, '0')]

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100

/**
 * Add or remove GST.
 * @param {number} amount
 * @param {number} rate     GST rate in percent, e.g. 18
 * @param {{inclusive?: boolean, interState?: boolean}} [options]
 *   inclusive: amount already includes GST (default false)
 *   interState: IGST instead of CGST + SGST (default false)
 */
export function calculateGst(amount, rate, { inclusive = false, interState = false } = {}) {
  const a = Number(amount), r = Number(rate)
  if (!Number.isFinite(a) || !Number.isFinite(r) || a < 0 || r < 0) throw new RangeError('amount and rate must be non-negative numbers')
  const taxable = inclusive ? (a * 100) / (100 + r) : a
  const gst = inclusive ? a - taxable : (a * r) / 100
  return {
    taxable: round2(taxable),
    cgst: interState ? 0 : round2(gst / 2),
    sgst: interState ? 0 : round2(gst / 2),
    igst: interState ? round2(gst) : 0,
    gst: round2(gst),
    total: round2(taxable + gst),
  }
}

/**
 * E-way bill rule for a state, looked up by name ("Kerala"), slug
 * ("tamil-nadu") or GST state code ("27").
 */
export function ewayBillLimit(state) {
  const q = String(state).trim().toLowerCase()
  return EWAY_BILL_LIMITS.find((s) =>
    s.slug === q || s.state.toLowerCase() === q || s.gst_state_code === q.padStart(2, '0'))
}
