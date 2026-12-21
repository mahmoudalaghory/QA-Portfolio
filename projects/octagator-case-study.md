# QA Case Study — E-Commerce Product Creation

> Public-safe sanitized example. Internal URLs, tenant IDs, customer data, and proprietary implementation details are excluded.

## Scope
Coverage included required-field validation, SKU rules, categories, dimensions, item numbers, media, localization, accessibility, API validation, retries, and partial-save behavior.

## Approach
**UI → Network → API → Stored Data**

1. Enter data in the UI.
2. Inspect outgoing requests.
3. Verify response status/body.
4. Reopen the created product.
5. Compare persisted values with original input.
6. Exercise failure and retry paths.

## Example High-Severity Finding
A failed create attempt could leave the client reusing the previous idempotency key after the request body changed. Corrected submissions were rejected until reload.

**Risk:** A normal validation mistake could block product creation and cause loss of entered data.

## Example Data-Integrity Finding
The parent product could be created successfully while a child request failed. The UI still showed global success, creating a silent partial-save state.

## Techniques
- Equivalence Partitioning
- Boundary Value Analysis
- Error Guessing
- Negative Testing
- API Contract Validation
- Accessibility Testing
- Localization / RTL Testing
- Cross-layer Data Reconciliation

## Outcome
The feature was considered not ready for release until the blocking request-state and partial-save issues were addressed.
