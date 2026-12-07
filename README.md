# india-gst: GSTIN validator, GST calculator & e-way bill limits for India

A zero-dependency JavaScript package **and** free JSON/CSV GST data for India.

```bash
npm install github:Prajwalraut29/india-gst-data
```

Or load the data straight from the free jsDelivr CDN, with no install:

```
https://cdn.jsdelivr.net/gh/Prajwalraut29/india-gst-data/data/eway-bill-limits.json
https://cdn.jsdelivr.net/gh/Prajwalraut29/india-gst-data/data/gst-state-codes.json
```

```js
import { validateGstin, calculateGst, ewayBillLimit } from 'india-gst'

validateGstin('27AAPFU0939F1ZV')
// { valid: true, state: 'Maharashtra', pan: 'AAPFU0939F', entityType: 'Partnership Firm / LLP', ... }

calculateGst(10000, 18)                                  // same state → CGST + SGST
// { taxable: 10000, cgst: 900, sgst: 900, igst: 0, gst: 1800, total: 11800 }

calculateGst(1050, 5, { inclusive: true, interState: true })   // remove GST, IGST
// { taxable: 1000, cgst: 0, sgst: 0, igst: 50, gst: 50, total: 1050 }

ewayBillLimit('Punjab').intra_state_limit_inr            // 100000
```

| Function | What it does |
|---|---|
| `validateGstin(gstin)` | Checks length, format, state code and the mod-36 check character, and returns the state, PAN and entity type. Works offline; it can't tell whether a GSTIN is currently registered (only the GST portal can). |
| `gstinCheckDigit(first14)` | Computes the 15th (check) character |
| `calculateGst(amount, rate, { inclusive, interState })` | Adds or removes GST with a CGST/SGST or IGST split, rounded to paise |
| `ewayBillLimit(state)` | E-way bill rule for a state, by name, slug or GST code |
| `stateFromCode(code)` | `'27'` → `'Maharashtra'` |
| `GST_RATES`, `STATE_CODES`, `EWAY_BILL_LIMITS` | The raw data |

Try the same tools in the browser, free: [GSTIN validator](https://invoicemitra.in/gstin-validator) · [GST calculator](https://invoicemitra.in/gst-calculator) · [GST invoice generator](https://invoicemitra.in/invoice-generator).

---

# India GST Data: e-way bill limits, GST state codes, rates, HSN & SAC

Free, machine-readable GST reference data for India, in **JSON and CSV**:

- **E-way bill limits for all 36 states and union territories**, with the notification behind every state-specific figure
- **GST state codes** (the first two digits of every GSTIN)
- **Current GST rate slabs** after GST 2.0 (effective 22 September 2025)
- **HSN chapters** (all 97, grouped into the 21 sections) and **SAC service headings**

Maintained by [Invoice Mitra](https://invoicemitra.in), a free GST invoice generator and tools site for Indian small businesses. The same data powers the site's [e-way bill limit pages](https://invoicemitra.in/eway-bill-limit), [GST calculator](https://invoicemitra.in/gst-calculator), [GSTIN validator](https://invoicemitra.in/gstin-validator) and [HSN/SAC code finder](https://invoicemitra.in/hsn-sac-codes).

## Files

| File | What it contains |
|---|---|
| [`data/eway-bill-limits.json`](data/eway-bill-limits.json) / [`.csv`](data/eway-bill-limits.csv) | Intra-state e-way bill rule and limit per state/UT, inter-state limit, notification, notes |
| [`data/gst-state-codes.json`](data/gst-state-codes.json) / [`.csv`](data/gst-state-codes.csv) | GST state code → state/UT |
| [`data/gst-rates.json`](data/gst-rates.json) | Current GST slabs (0%, 0.25%, 3%, 5%, 18%, 40%) |
| [`data/hsn-chapters.json`](data/hsn-chapters.json) / [`.csv`](data/hsn-chapters.csv) | HSN sections and 2-digit chapters |
| [`data/sac-headings.json`](data/sac-headings.json) / [`.csv`](data/sac-headings.csv) | SAC service headings with examples |
| [`data/popular-hsn-sac.json`](data/popular-hsn-sac.json) | Frequently searched HSN and SAC codes |

## E-way bill limits by state

For movement **between** states the limit is always **Rs 50,000** (Rule 138(1), CGST Rules). For movement **within** a state:

| Code | State / UT | E-way bill needed within the state | Notification |
|---|---|---|---|
| 01 | Jammu & Kashmir | no e-way bill at any value | — |
| 02 | Himachal Pradesh | Rs 50,000 | — |
| 03 | Punjab | Rs 1,00,000 | Notification No. PA/ETC/2018/175 dated 13 September 2018 |
| 04 | Chandigarh | Rs 50,000 | — |
| 05 | Uttarakhand | Rs 50,000 | — |
| 06 | Haryana | Rs 50,000 | — |
| 07 | Delhi | Rs 1,00,000 | Notification No. 3/2018 dated 15 June 2018 |
| 08 | Rajasthan | Rs 1,00,000 between cities, Rs 2,00,000 inside one city | Notification No. 02/2022-Rajasthan dated 24 February 2022 |
| 09 | Uttar Pradesh | Rs 50,000 | — |
| 10 | Bihar | Rs 1,00,000 | Notification No. S.O. 14 dated 14 January 2019 |
| 11 | Sikkim | Rs 50,000 | — |
| 12 | Arunachal Pradesh | Rs 50,000 | — |
| 13 | Nagaland | Rs 50,000 | — |
| 14 | Manipur | Rs 50,000 | — |
| 15 | Mizoram | Rs 50,000 | — |
| 16 | Tripura | Rs 50,000 | — |
| 17 | Meghalaya | Rs 50,000 | — |
| 18 | Assam | Rs 50,000 | — |
| 19 | West Bengal | Rs 50,000 | Notification No. 02/2026-C.T./GST dated 22 May 2026 |
| 20 | Jharkhand | Rs 1,00,000 | Notification No. S.O. 66 dated 26 September 2018 |
| 21 | Odisha | Rs 50,000 | — |
| 22 | Chhattisgarh | Rs 50,000, and only for notified goods | Notification No. F-10-31/2018/CT/V (46) dated 19 June 2018 |
| 23 | Madhya Pradesh | Rs 1,00,000 | Notification No. FA3-08/2018/1/V(18) dated 23 March 2022 |
| 24 | Gujarat | Rs 50,000, and only for notified goods | Notification No. GSL/GST/RULE-138(14)/B.19 dated 19 September 2018 |
| 26 | Dadra & Nagar Haveli and Daman & Diu | Rs 50,000 | — |
| 27 | Maharashtra | Rs 1,00,000 | Notification No. 15E/2018-State Tax dated 29 June 2018 |
| 29 | Karnataka | Rs 50,000 | — |
| 30 | Goa | Rs 50,000, and only for notified goods | Notification No. CCT/26-2/2018-19/36 dated 28 May 2018 |
| 31 | Lakshadweep | Rs 50,000 | — |
| 32 | Kerala | no e-way bill, except Chapter 71 goods at Rs 10 lakh and above | Notification No. 10/2024-State Tax dated 27 December 2024, in force from 20 January 2025 |
| 33 | Tamil Nadu | Rs 1,00,000 | Notification No. 09 dated 31 May 2018 |
| 34 | Puducherry | Rs 50,000 | — |
| 35 | Andaman & Nicobar Islands | Rs 50,000 | — |
| 36 | Telangana | Rs 50,000 | — |
| 37 | Andhra Pradesh | Rs 50,000 | — |
| 38 | Ladakh | Rs 50,000 | — |

Rule types in the data: `default` (national Rs 50,000 applies), `threshold` (state notified a higher limit), `tiered` (different limits between cities and within one city), `specified` (only for notified goods), `exempt` (not needed at any value), `gold` (Kerala: only Chapter 71 goods at Rs 10 lakh and above).

Each state's page on Invoice Mitra explains the rule with worked examples, for example [e-way bill limit in Maharashtra](https://invoicemitra.in/eway-bill-limit/maharashtra) or [Kerala](https://invoicemitra.in/eway-bill-limit/kerala).

## Usage

```js
const res = await fetch('https://raw.githubusercontent.com/Prajwalraut29/india-gst-data/main/data/eway-bill-limits.json')
const states = await res.json()
const punjab = states.find((s) => s.slug === 'punjab')
console.log(punjab.intra_state_limit_inr) // 100000
```

```python
import pandas as pd
url = "https://raw.githubusercontent.com/Prajwalraut29/india-gst-data/main/data/gst-state-codes.csv"
codes = pd.read_csv(url, dtype={"gst_state_code": str})
```

## Accuracy

Figures come from CBIC and state GST notifications, cited per state in the `notification` field. GST rules change. **Confirm critical figures on the [official GST portal](https://www.gst.gov.in/) before dispatching goods or filing returns.** Spotted something out of date? Open an issue with the notification number.

## Free tools that use this data

- [Free GST invoice generator](https://invoicemitra.in/invoice-generator), no signup, no watermark
- [GST calculator](https://invoicemitra.in/gst-calculator) with CGST / SGST / IGST split
- [PIN-to-PIN distance for e-way bills](https://invoicemitra.in/pin-to-pin-distance)
- [E-way bill validity calculator](https://invoicemitra.in/eway-bill-validity)

## License

- **Code** (`index.js`, `index.d.ts`): MIT
- **Data** (`data/`, `data.js`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Free to use, including commercially. Please credit **"Invoice Mitra (https://invoicemitra.in)"** with a link.
