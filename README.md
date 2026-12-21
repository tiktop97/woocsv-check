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
- Selected blank custom-field risks when updating existing products.
- Plain-language errors and warnings, with review/edit workflows.

## Review an update before importing

Use the [CSV change review](https://tiktop97.github.io/woocsv-check/compare.html) to compare a current product export with a proposed update CSV. It highlights selected field-level changes and potentially risky changes such as values becoming blank, price drops, stock going to zero, and status or variation-parent changes.

## Privacy and limitations

CSV contents are processed in your browser; the tool does not need a WooCommerce login or store API connection.

This is a **file-based pre-flight checker**, not a live-store dry run. It cannot confirm that an ID, SKU or GTIN exists in your store, inspect your actual importer field mapping, verify third-party plugin metadata, or guarantee that every WooCommerce import issue will be detected. The comparison page compares two files; it does not connect to your live catalog. Always review importer mapping and test on a staging store with a backup before a production import.

## Who is it for?

WooCommerce merchants and ecommerce operators who prepare or update product catalogs using CSV files.

## Find WooCSV Check

- [TechTools Launchpad listing](https://techtools.cz/tools/launchpad/?tool=24960)

## Feedback and support

- [Report a bug](https://github.com/tiktop97/woocsv-check/issues/new?template=bug_report.md)
- [Suggest a feature](https://github.com/tiktop97/woocsv-check/issues/new?template=feature_request.md)
- [Send feedback by email](mailto:3583745239@qq.com?subject=WooCSV%20Check%20feedback)

When reporting an issue, please do not attach customer data, private product catalogs, passwords, API keys or other sensitive information. A small anonymized sample is enough.

## Project

- Website: https://tiktop97.github.io/woocsv-check/
- Source: https://github.com/tiktop97/woocsv-check

WooCSV Check is an independent utility and is not affiliated with or endorsed by WooCommerce.
