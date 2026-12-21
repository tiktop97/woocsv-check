# WooCSV Check regression fixtures

These files are safe synthetic examples. They contain no merchant or customer data.

## Fixtures

- `valid-simple.csv`: valid simple products, boolean and stock fields.
- `valid-variable.csv`: variable parent and child variations with matching attributes and parent-stock inheritance.
- `invalid-values.csv`: deliberately invalid Published, price, stock, stock status, backorders, customs fields, and weight.
- `invalid-relationships.csv`: missing parent reference, attribute mismatch, and duplicate SKU.
- `quoted-values.csv`: quoted commas in product names, categories, and descriptions.

## Run the automated validator tests

From the repository root, run:

```sh
node tests/run-tests.js
```

The test runner extracts the same parser and validation functions used by `index.html`, then checks expected issue counts and selected issue titles. It does not replace browser end-to-end tests or an actual WooCommerce staging import.

## Safety

Use a staging store and a backup before importing any real catalog. A clean report means no supported local checks found a problem; it does not guarantee WooCommerce or third-party plugins will accept every row.
