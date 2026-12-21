# WooCSV Check

**Check WooCommerce product CSVs before importing.**

WooCSV Check is a free, browser-based pre-import checker for WooCommerce product CSV files. It helps merchants spot selected data risks before importing or updating a product catalog.

## Try it

**Live website:** https://tiktop97.github.io/woocsv-check/

No account is required to use the checker.

## What it checks

- Duplicate product SKUs and selected product-data issues.
- Variation-to-parent references, including ambiguous parent references.
- Update-mode identifier patterns (ID, SKU and GTIN).
- Selected blank customs-field risks when updating existing products.
- Plain-language errors and warnings, with review/edit workflows.

## Privacy and limitations

CSV contents are processed in the browser; the tool does not need a WooCommerce login or store API connection.

This is a **file-based pre-flight checker**, not a live-store dry run. It cannot confirm that an ID, SKU or GTIN exists in your store, inspect your actual importer field mapping, verify third-party plugin metadata, or guarantee that every WooCommerce import issue will be detected. Always review the importer mapping and test on a staging store with a backup before a production import.

## Who is it for?

WooCommerce merchants and ecommerce operators who prepare or update product catalogs using CSV files.

## Feedback

If you manage a WooCommerce catalog, try the checker and share which import risks you most want it to catch next.

## Project

- Website: https://tiktop97.github.io/woocsv-check/
- Source: https://github.com/tiktop97/woocsv-check

WooCSV Check is an independent community tool and is not affiliated with or endorsed by WooCommerce.
