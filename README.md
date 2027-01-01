# CIN & LLPIN Checker

Bulk format check and decoder for Indian CINs and LLPINs. Plain HTML, CSS and JavaScript. No build step, no backend.

**Format check only.** A valid result does not mean the company or LLP exists. Confirm on https://www.mca.gov.in.

## Run
- Open `index.html` in a browser.
- Tests (needs Node 18 or newer): `node --test`

## Deploy
- GitHub Pages: upload these files to a repository, then Settings > Pages > Deploy from a branch > main, / (root).
- Vercel: import the repository and choose the "Other" preset with no build command.

## Files
| File | Job |
| --- | --- |
| `index.html` | Page structure |
| `css/styles.css` | Design and responsive layout |
| `js/codes.js` | State and company type lookup tables |
| `js/validator.js` | Validation rules |
| `js/format.js` | CSV and clipboard text |
| `js/app.js` | Buttons, table, filters |
| `tests/validator.test.js` | Automated tests |

## Rules
CIN (21 characters): `L/U` (1), industry code (2-6), state/ROC (7-8), year (9-12), company type (13-15), registration number (16-21).
LLPIN: `AAA-1234`. It encodes no state, year or type.

## Decisions to explain in an interview
1. **Logic is separate from the page.** `validator.js` takes text and returns objects, so it can be tested without a browser.
2. **Data is separate from logic.** A new registrar code is a one-line change in `codes.js`.
3. **No framework.** The app is small, and static files deploy anywhere.
4. **`textContent`, never `innerHTML`.** Pasted text cannot run as code.
5. **CSV safety.** Cells starting with `=`, `+`, `-` or `@` are neutralised so Excel does not run them as formulas.
6. **All errors at once.** The exception is a wrong length, because character positions can no longer be trusted.
7. **Duplicates are flagged, not removed**, so line numbers still match the user's list.

## Sources and confidence
No complete official MCA table of state or company type codes was found. The tables come from public secondary sources, so treat them as unofficial.

- https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html (state and type codes)
- https://github.com/anandkr30-glitch/cin-llpin-checker (new 2026 registrar codes, PN, TZ)
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1 (official: new registrar offices from 16 February 2026; it does not establish the CIN letters)
- https://www.incorpx.io/blog/llpin-llp-identification-number (LLPIN format)

## Known limits
- Less certain: DC, MR, ME, UW, WR, PN, TZ and the rarer company types.
- Older and newer spellings (OR/OD, TG/TS, UR/UT) are both accepted.
- The industry code is checked as five digits, not against the NIC list.
- The earliest accepted year, 1850, is this tool's own sanity limit.
- Foreign LLP and foreign company numbers are not supported.
