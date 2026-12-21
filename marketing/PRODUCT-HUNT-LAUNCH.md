# WooCSV Check — Product Hunt launch kit

This is a working launch draft. Do not schedule or publish until the maker has reviewed the live product flow, added real product screenshots, and confirmed the personal Product Hunt account.

## Product page

- **Product name:** WooCSV Check
- **Tagline (54 characters):** Check WooCommerce product CSVs before importing
- **Description (under 500 characters):** A free, browser-based pre-import checker for WooCommerce product CSVs. Find duplicate SKUs, broken variation references, invalid product values and selected update risks before importing. Get plain-language explanations, review suggested edits, and download a checked copy. No account required; CSV contents are processed locally in your browser.
- **Website:** https://tiktop97.github.io/woocsv-check/
- **Repository:** https://github.com/tiktop97/woocsv-check
- **Pricing:** Free
- **Suggested tags:** Ecommerce; Developer Tools; Productivity
- **Suggested topics:** WooCommerce; CSV; Data validation; Ecommerce operations

## Maker's first comment

Hi Product Hunt 👋

I’m sharing WooCSV Check, a small tool for WooCommerce merchants who work with product CSV imports.

WooCommerce’s importer is useful, but preparing a product file can still be stressful—especially when a catalog contains repeated SKUs, variations, or updates to existing products. A mistake may only become obvious after the import.

WooCSV Check checks the CSV before import, explains issues in plain language, and lets you review edits before downloading a revised copy. It runs in your browser, so the CSV contents are not sent to our server.

A few honest limitations: it cannot inspect your live WooCommerce store, guarantee image URLs or third-party plugin fields, or replace a staging import. It is a pre-flight checker, not a live-store dry run.

I’d especially value feedback from merchants who regularly update catalogs:
**What is the most common CSV import mistake or data risk you run into?**
What should this checker catch next?

Thanks for taking a look.

## Screenshot plan — capture the real product, not mockups

Product Hunt currently requires at least one gallery image and recommends three or more. Use actual screenshots from the deployed app:

1. **Main screen:** mobile or desktop view showing the import-mode selector and CSV upload panel.
2. **Scan results:** a sample CSV report showing error and warning groups, with all sample data fictional.
3. **Fix and download:** demonstrate one user-confirmed cell edit, the change summary, and reviewed-copy download.

Recommended gallery canvas: 1270 × 760 px. Keep sensitive merchant data out of screenshots. Use a synthetic CSV with fictional product names and SKUs.

## Demo recording outline (30–45 seconds)

1. Open the live site.
2. Select “Update existing products”.
3. Upload a clearly labelled fictional sample CSV.
4. Show the detected issues and identifier summary.
5. Open one finding, make a deliberate edit, and show the change summary.
6. Download the reviewed copy.
7. End on the privacy note and the limitation that live-store matching is not verified.

## Pre-launch verification checklist

- [ ] Open the live URL in a private/incognito browser window.
- [ ] Test the sample report and a real-format synthetic CSV on desktop and mobile.
- [ ] Confirm all core controls work: choose file, scan, edit, undo, download report, download reviewed copy.
- [ ] Confirm downloaded CSV opens correctly and preserves quoted commas/newlines.
- [ ] Check the browser console for errors.
- [ ] Capture the three genuine product screenshots above.
- [ ] Record a short demo using the deployed version.
- [ ] Verify the Product Hunt personal account email and posting access.
- [ ] Add the maker's actual name/profile; do not use a brand-only account.
- [ ] Save as a draft first. Schedule only after the maker approves the final page.

## Claims we should not make

- Do not claim it verifies data against a live WooCommerce store.
- Do not claim it catches every import issue or supports every third-party plugin.
- Do not claim it is open source unless a license is added and verified.
- Do not claim it is affiliated with or endorsed by WooCommerce.
- Do not ask for upvotes, buy votes, or use vote exchanges.
- Do not claim customer numbers, testimonials, or performance statistics without evidence.
