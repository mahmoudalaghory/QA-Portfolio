# Sample Jira Bug Report

**Issue Type:** Bug  
**Summary:** Product creation cannot be resubmitted after validation failure because the client reuses an idempotency key  
**Module:** Products → Add Product  
**Priority:** P1 / High  
**Severity:** Major  
**Bug Type:** Frontend / Request State

## Preconditions
User is on Add Product and the first submission contains a value that triggers a 4xx validation/conflict response.

## Steps to Reproduce
1. Open Add Product.
2. Enter valid product data.
3. Enter an invalid or duplicate SKU.
4. Click Create.
5. Observe the validation/conflict error.
6. Correct the SKU.
7. Click Create again.

## Actual Result
The corrected request is rejected because the previous idempotency key is reused. Further attempts fail until reload.

## Expected Result
When the request body changes after a failed 4xx response, the client should use a fresh idempotency key.

## Impact
A normal validation mistake blocks product creation and can cause loss of entered data.

## Reproducibility
100% in the tested scenario.

## Primary Owner
Frontend
