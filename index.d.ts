export declare const GST_RATES: number[]
export declare const STATE_CODES: Readonly<Record<string, string>>
export interface EwayBillLimit {
  state: string; gst_state_code: string; slug: string
  rule: 'default' | 'threshold' | 'tiered' | 'specified' | 'exempt' | 'gold'
  intra_state_required: string
  intra_state_limit_inr: number | null; intra_city_limit_inr: number | null; inter_state_limit_inr: number
  summary: string; notification: string | null; effective: string | null; note: string | null; details_url: string
}
export declare const EWAY_BILL_LIMITS: EwayBillLimit[]
export interface GstinResult {
  valid: boolean; gstin: string; error?: string
  stateCode?: string; state?: string; pan?: string; entityType?: string
  entityNumber?: string; checkDigit?: string; expectedCheckDigit?: string
}
export declare function validateGstin(gstin: string): GstinResult
export declare function gstinCheckDigit(first14: string): string
export declare function stateFromCode(code: string | number): string | undefined
export interface GstBreakup { taxable: number; cgst: number; sgst: number; igst: number; gst: number; total: number }
export declare function calculateGst(amount: number, rate: number, options?: { inclusive?: boolean; interState?: boolean }): GstBreakup
export declare function ewayBillLimit(state: string): EwayBillLimit | undefined
