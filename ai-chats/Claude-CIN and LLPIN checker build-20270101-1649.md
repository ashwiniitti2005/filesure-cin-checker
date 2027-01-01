# CIN and LLPIN checker build

**Created:** 12/30/2026 20:28:05  
**Updated:** 1/1/2027 16:38:13  
**Exported:** 1/1/2027 16:49:11  
**Link:** [Original chat](<https://claude.ai/chat/410ed161-ada0-3ab5-97c8-0244e2a37a89>)  

## User:

> 12/30/2026 20:28:05

```text
# Project: FileSure – CIN & LLPIN Checker

Act as a senior full-stack developer, UI/UX designer, software architect and quality assurance engineer.

I have received a take-home assignment from FileSure (filesure.in) for an internship/job selection process. I need you to help me build a complete, production-quality CIN and LLPIN Checker web application.

**Important:** This is a real hiring assessment. The project will be evaluated on AI steering (35 points), architecture (20), functionality (20), presentation (15) and design (10).

I am a beginner in web development. I need you to build the application while explaining important technical decisions in simple English so that I can understand and demonstrate the project in an interview.

## 1. Project requirements

Build a professional website where users can paste multiple Indian company CINs and LLPINs, one identifier per line, and validate and decode them.

For every identifier, show:

- Valid or invalid.
- Exact reason if invalid.
- Identifier type: CIN or LLPIN.
- Listed or unlisted (CIN only).
- State (CIN only).
- Year of incorporation (CIN only).
- Company type (CIN only).
- Industry/activity code (CIN only).
- Registration number (CIN only).

Clearly distinguish structural format validation from actual verification against official MCA records. Do not claim that a CIN or LLPIN exists or is officially registered merely because its format is valid.

## 2. Research before coding

First research and understand the official Indian CIN and LLPIN formats.

CIN structure:

- 1st character: L = Listed, U = Unlisted.
- Characters 2–6: Five-digit industry/activity code.
- Characters 7–8: State code.
- Characters 9–12: Year of incorporation.
- Characters 13–15: Company type.
- Characters 16–21: Six-digit registration number.

LLPIN format:

- Three alphabetic characters, a hyphen and four digits.
- Example: AAA-1234.

Research reliable sources, preferably MCA and government documentation.

Verify the complete state and union territory code mapping and company type mapping before implementing them.

Do not invent mappings. Document uncertain or unsupported codes.

Important: LLPIN does not encode state, year or company type. Show these as unavailable rather than guessing.

## 3. Technology stack

Use:

- HTML5
- CSS3
- Vanilla JavaScript
- No unnecessary frameworks.
- No paid APIs.
- No mandatory backend.
- No database dependency.

The application must work when deployed on GitHub Pages or Vercel.

Use clean, modular and readable code.

## 4. Design requirements

Design the website as if it were going live on filesure.in tomorrow.

Target users:
- Chartered Accountants.
- Lawyers.
- Company secretaries.
- Business owners.
- Finance professionals.

Visual direction:

- Professional fintech/SaaS aesthetic.
- Clean, premium and minimal interface.
- White or very light background.
- Deep navy and tasteful green accents.
- Modern typography.
- Excellent spacing and alignment.
- Subtle borders, shadows and rounded corners.
- Avoid excessive gradients and unnecessary animations.

The website should look trustworthy and suitable for a professional corporate-data platform.

Make the design responsive for:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

## 5. Required website sections

Create these sections:

A. Navigation bar
- FileSure branding.
- CIN & LLPIN Checker.
- About.
- Clear navigation and responsive mobile menu if needed.

B. Hero section
- Heading: CIN & LLPIN Checker.
- Short description explaining the tool.
- Professional visual design.

C. Input section
- Large multiline textarea.
- Placeholder with example CINs and LLPINs.
- One identifier per line.
- Validate button.
- Clear button.
- Load sample button.
- Display the number of entered identifiers.

D. Results section

Display:
- Total identifiers.
- Valid count.
- Invalid count.
- CIN count.
- LLPIN count.

Create a professional results table with:

Identifier | Type | Status | Listing Status | State | Year | Company Type | Details

For mobile, use responsive cards or a horizontally scrollable table.

E. Error details

Show meaningful errors such as:
- Incorrect CIN length.
- Invalid first character.
- Invalid industry code format.
- Unknown state code.
- Invalid incorporation year.
- Unsupported company type code.
- Invalid registration number.
- Incorrect LLPIN format.
- Empty identifier.

Do not simply show "Invalid". Explain exactly what is wrong.

F. Additional features
- Copy individual results.
- Copy all results.
- Export results as CSV.
- Search/filter results.
- Filter valid and invalid entries.
- Clear results.
- Loading or processing feedback where appropriate.
- Friendly empty states.
- Duplicate identifier handling.

## 6. Validation logic

Implement reliable validation using JavaScript.

CIN:
- Check exactly 21 characters.
- Normalize input to uppercase.
- Validate each character position.
```

## Assistant:

> 12/30/2026 20:31:07 · claude-sonnet-5-6

> Checking the truncated spec's missing section.

I'll check the official CIN and LLPIN formats and code lists first, then build the site and test it. I'll explain the key decisions in simple English as we go.

> Settling the record format and validation rules.

Research is done. Two findings affect the design:

1. **New registrar codes.** Aggregator listings show CINs with DC, MR, ME, UW and WR since the registrar offices were reorganised on 16 February 2026. A checker using only the classic list would wrongly reject many new companies.
2. **Weak official evidence.** I found no complete official MCA table of state or company-type codes, so the README will say these rest on secondary sources.

Also, your brief stops at "Validate each character position." I'm building from what's there, so paste the rest when you can.

> Checking the sample identifiers against real ones.

---

**Sources:**

- [What is a Corporate Identification Number (CIN) and Why is it Important?](https://www.bajajfinserv.in/what-is-cin)
- [CIN Number: Meaning, Full Form & Format (2026 Guide)](https://vakilsearch.com/article/cin-number/)
- [CIN Number Meaning and Structure: How to Read and Verify a Company Identification Number](https://tradeviser.in/2026/09/26/cin-number-meaning-structure/)
- [CIN & LLPIN Lookup: Decode and Verify a Company Number](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/)
- [Corporate Identification Number](https://en.wikipedia.org/wiki/Corporate_Identification_Number)
- [CIN Number Explained: Find & Verify in 2027](https://legalsuvidha.com/blog/cin-corporate-identification-number)
- [CIN Number Meaning, Format & MCA Company Search Guide](https://www.getmyca.com/blog/cin-number-meaning-format-mca-search)
- [CIN Number: Meaning, Format and State Codes Explained](https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html)
- [CIN Number: Meaning, Format & Search](https://legalsuvidha.com/blog/cin-everything-you-need-to-know)
- [State Codes and CIN Format Guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/)
- [GitHub - areebaf29/cin-checker: Paste a list of Indian CINs and LLPINs and read back what each one means. · GitHub](https://github.com/areebaf29/cin-checker)
- [GitHub - Sandeep17022005/CIN-checker · GitHub](https://github.com/Sandeep17022005/CIN-checker)
- [GitHub - Snehal-Sawarn/cin-llpin-checker: Indian CIN and LLPIN format validator · GitHub](https://github.com/Snehal-Sawarn/cin-llpin-checker)
- [filesure-cin-checker/docs/VALIDATION_RULES.md at main · maximus16042002-cmyk/filesure-cin-checker · GitHub](https://github.com/maximus16042002-cmyk/filesure-cin-checker/blob/main/docs/VALIDATION_RULES.md)
- [Vehicle registration plates of India](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_India)
- [State Codes - eWay bill](https://docs.ewaybillgst.gov.in/apidocs/state-code.html)
- [GST](https://www.zoho.com/in/books/kb/gst/valid-state-codes-list.html)
- [MasterCodes - nic.einvoice.web](https://einvoice1.gst.gov.in/Others/MasterCodes)
- [What Is an LLP Identification Number (LLPIN)?](https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance)
- [What Is an LLP Identification Number (LLPIN)?](https://razorpay.com/rize/blogs/?p=1097)
- [LLP Registration Number in India — LLPIN Meaning, Format and How to Find It](https://www.indiafilings.com/llp-registration/registration-number)
- [What Is an LLP Identification Number (LLPIN)?](https://prod-rize-internal.razorpay.com/rize/blogs/what-is-llpin-meaning-importance)
- [Talk to a lawyer](https://restthecase.com/knowledge-bank/business-and-compliance/what-is-llpin)
- [Last Updated:](https://www.incorpx.io/blog/llpin-llp-identification-number)
- [Blog Banner SVG](https://www.registerkaro.in/post/llp-identification-number)
- [razorpay.com](https://razorpay.com/rize/blogs/wp-json/wp/v2/posts/1097)
- [Limited Liability Partnership Identification Number](https://www.kanakkupillai.com/learn/llpin-full-form-and-how-to-find-it/)
- [Instruction%20Kit RUN%20LLP](https://www.mca.gov.in:443/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_RUN%20LLP.pdf)
- [what is llpin](https://www.infyner.com/research/what-is-llpin)
- [LLPIN Explained: CIN for an LLP & How to Find It?](https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/llpin-meaning-how-to-find)
- [Indian LLP Registry Guide](https://paperli.ai/what-is-llpin)
- [Blog Banner SVG](https://www.registerkaro.in/post/view-mca-llp-master-data)
- [Ministry of Corporate Affairs on X: "📢 Important Update from the Ministry of Corporate Affairs (MCA) MCA has notified the establishment of new Registrar of Companies (ROCs) across India — along with their updated jurisdictions and headquarters. Effective Date: 16th February, 2026 🗂 Registrar of Companies" / X](https://x.com/MCA21India/status/2022289649188876515)
- [MCA to set up 03 new Regional Directorates (RDs) and 06 new Registrar of Companies (ROCs)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1)
- [MCA Notifies Amendment to ROC Establishment Effective Date](https://temp6.webcafe.co.in/post/mca-notifies-amendment-to-roc-establishment-effective-date)
- [ROC Jurisdiction Re- alignment 2026](https://asbanka.com/wp-content/uploads/2026/05/2026-05-05_ROC_Jurisdiction_Re-alignment_carousel.pdf)
- [ROC Annual Filing for Companies Moved To A New Registrar](https://www.incorpx.io/roc-annual-filing-for-companies-moved-to-a-new-registrar)
- [New ROC Offices from February 2026: Complete Guide](https://www.incorpx.io/blog/new-roc-offices-2026-bifurcation-impact)
- [Starting a Business in Maharashtra 2027: Registrations](https://themeridian.pro/guide-start-business-maharashtra)
- [What Is MCA? Its Role in Company Registration Explained](https://www.incorpx.io/blog/what-is-mca-role-company-registration)
- [Analysis of Company Master Data from MCA till March 2024](https://rstudio-pubs-static.s3.amazonaws.com/1321765_6ddff40b556b467abaecfe3b2cd27a37.html)
- [MCA Master Data Complete Guide: How to Check Company Master Data, Directors & Charges on MCA V3](https://www.corplawupdates.in/updates/mca-master-data-company-check-guide)
- [MCA Company Search: CIN, Status, Directors & Master Data](https://databankworldwide.com/blog/mca-company-search)
- [CIN Number: Full Form, Format, and How to Find Any Company’s CIN (2026)](https://weedoo.in/blog/cin-number-full-form-format-how-to-find-company-cin-2026)
- [CIN Number Explained: What Each of the 21 Characters Means](https://www.incorpx.io/blog/cin-number-format-meaning-explained)
- [GitHub - hasif0007/cin-llpin-checker · GitHub](https://github.com/hasif0007/cin-llpin-checker)
- [How many companies were registered in India in October 2026? 17,622 new companies by state, type and industry - DEV Community](https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b)
- [GitHub - anandkr30-glitch/cin-llpin-checker: Client-side Indian CIN & LLPIN format checker and decoder built for CAs, lawyers, and business owners. Paste bulk identifiers to validate syntax, decode state/RoC, year, listing status, and company type with exact error pinpointing. · GitHub](https://github.com/anandkr30-glitch/cin-llpin-checker)
- [Company Search - CIN, Status, Address & ROC Due Dates](https://vaidamconsultancy.in/company/)
- [New Company Incorporations in India](https://olaw.in/company-incorporation)
- [New ROC Jurisdictions 2026: Company and LLP Mapping Changes](https://www.incorpx.io/guide/new-roc-jurisdictions-2026-company-llp-mapping)

## User:

> 1/1/2027 15:19:01

now i have created the project thank you

## Assistant:

> 1/1/2027 15:19:17 · claude-sonnet-5-6

> Checking whether the project files still exist.

You're welcome. You don't have the files from me yet, though: I haven't sent them, and the README is still missing. I'll finish both now.

> Checking the screenshots and preparing the zip file.

Here is the project as `cin-llpin-checker.zip`. The 8 automated tests pass, and search, filtering, CSV export and clearing worked in a browser at desktop, tablet and mobile widths. I didn't test the copy buttons, and the Inter font couldn't load here, so check both on your computer.

**To run it:** unzip, then open `index.html`. To publish it, follow the two deploy steps in `README.md`.

**Before you submit**
- **If you built your own version,** compare it with this one on the new registrar codes DC, MR, ME, UW and WR. Without them, many recently registered companies would show as invalid.
- **Send me the rest of your brief.** It stops partway through section 6, so I may have missed requirements.
- **Check the code lists.** They come from secondary sources, not an official MCA table, so say that openly if asked.
- **Be ready to explain your AI steering,** since it carries the most marks (35). Note what you asked for, what you checked and what you changed.

**A 30-second interview explanation:**
> "It's a static site with no backend. The validation rules are kept separate from the page code, so I can test them on their own. It reports why an identifier fails, and it only checks format, not whether the company exists."

If it helps, I can walk you through `validator.js` line by line, which is the file you're most likely to be asked about.

> File: [cin-llpin-checker.zip](https://claude.ai/api/organizations/201a7b04-9812-40ba-866c-e64182255c86/files/74b1e6e7-e65b-4b67-96c8-6083049ef19f/contents)

## User:

> 1/1/2027 15:20:33

how to create the video

## Assistant:

> 1/1/2027 15:20:40 · claude-sonnet-5-6

> Planning a guide and script for a demo video.

Record your screen while you talk through the site. Aim for 2 to 3 minutes, unless FileSure gave a length or format, which you should follow.

**Record it (Windows)**
- **Clipchamp** (built into Windows 11): choose record screen, with your microphone on.
- **Loom** or **OBS Studio** also work. On a Mac, press Cmd + Shift + 5 and turn the microphone on under Options.

Open `index.html`, close other tabs, turn off notifications and set browser zoom to about 110%.

**Script**

| Time | Show | Say |
|---|---|---|
| 0:00 | Top of the page | "Hi, I'm [name]. This tool checks CINs and LLPINs in bulk and explains what's wrong with invalid ones." |
| 0:20 | Load sample, Validate | "I can paste many identifiers, one per line. Here are the totals." |
| 0:40 | A valid CIN row | "A CIN tells us listing status, industry, state, year, company type and registration number." |
| 1:00 | Invalid rows, the LLPIN and duplicate | "Each error gives the exact reason. LLPINs don't encode a state or year, so I don't guess." |
| 1:25 | Search, filter, Copy, Export CSV | "Results can be searched, filtered, copied and exported." |
| 1:45 | Narrow the window | "It also works on mobile." |
| 2:00 | Project folder, `validator.js` | "The validation logic is separate from the page, so it can be tested." |
| 2:20 | The notice on the page | "This checks format only, not MCA registration. The code lists come from secondary sources." |
| 2:35 | You | "I used AI to build this. I asked it to [what you asked], I checked [what you tested], and I changed [what you changed]." |

Fill in that last line only with things you actually did. Before recording, try a few inputs of your own and click both copy buttons, so you have something real to report.

**Tips:** do one practice run, speak slowly, and don't restart for small stumbles. Watch it once before sending to check the sound and that text is readable.

## User:

> 1/1/2027 16:33:01

thank you

## Assistant:

> 1/1/2027 16:33:02 · claude-sonnet-5-6

You're welcome, and good luck with the FileSure assignment. If you'd like to practise interview questions or walk through `validator.js` before you submit, just ask.

## User:

> 1/1/2027 16:34:55

Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent
Add at least one link to your AI chats

## Assistant:

> 1/1/2027 16:35:30 · claude-sonnet-5-6

> Looking at a browser extension for exporting chats.

You need both for each chat you used on this project: a share link pasted into the form, and a `.md` copy in your repository.

**Share links**
1. Open the chat and click **Share** at the top right. If you don't see it, use the **···** menu next to the chat title.
2. Click **Copy link** and paste it into the form, one link per line, up to 10.
3. Open each link in a private window to check that it works. Don't paste the address from your browser bar.

A link shows the chat only up to the moment you shared it. If you keep chatting, choose **Update shared chat**. Attached files aren't included ([Claude help article](https://support.claude.com/en/articles/10593882-share-and-unshare-chats)).

**Markdown files**
1. In your computer's browser, install a chat-export extension. Search the Chrome Web Store for "Claude export Markdown", and check its reviews and permissions first, since it can read your chats.
2. Open each chat, export it as Markdown and name it clearly, such as `01-build.md`.
3. Put the files in a folder named exactly `ai-chats`, next to `index.html`.
4. On GitHub, choose **Add file → Upload files**, drag in the whole folder and commit.

**Before submitting**
- Read each chat for passwords or personal details, because anyone with the link can see it.
- Export the real chats without rewriting them, including mistakes and corrections.
- Include chats from other AI tools if you used them for this project.
- Open the `.md` files on GitHub to make sure the conversation is complete.

## User:

> 1/1/2027 16:38:07

We couldn’t find your AI chats as Markdown files. Add a folder named ai-chats to your repository, save each chat in it as a Markdown file (.md) with a chat-export extension, then send again. PDFs and screenshots don’t count

## Assistant:

> 1/1/2027 16:38:13 · claude-sonnet-5-6

> Offering to check the repo.

The form can't see any `.md` chat files in your repository. Open your repository on GitHub and check these:

| Check | What it should look like |
|---|---|
| Folder name | Exactly `ai-chats`: lowercase, with a hyphen |
| Location | At the top level, beside `index.html`, not inside another folder |
| File type | Names end in `.md`, not `.md.txt`, `.pdf`, `.zip` or `.png` |
| Uploaded | The files show on github.com, not only on your computer |
| Branch | They're on the default branch, the one that opens first |
| Visibility | The repository is public, or shared as FileSure asked |

**If the folder is missing**
1. Export each chat as Markdown with the extension. Your downloads will usually end in `.md`.
2. Create a folder on your computer called `ai-chats` and move those files into it.
3. In your repository, choose **Add file → Upload files**.
4. Drag in the **folder itself**, then click **Commit changes**.
5. Check that you can see `ai-chats` on the repository's main page and open a file inside it.
6. Submit the form again.

On Windows, turn on **View → Show → File name extensions** in File Explorer to spot a hidden `.txt` ending.

If it still fails, paste your repository link here and I'll try to check what's in it.

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
