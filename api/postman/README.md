# API Testing Sample — Postman

This folder demonstrates how I structure API validation in a public-safe portfolio example.

## Coverage
- Positive GET request validation
- POST request validation
- Status-code assertions
- Response-time assertions
- JSON body checks
- Basic schema/property validation

## Public API
The collection uses JSONPlaceholder so it can be imported and run without exposing private systems.

## Run
1. Import `QA-Portfolio.postman_collection.json` into Postman.
2. Run the collection manually or with Collection Runner.
3. Review the Tests tab and assertion results.

## QA Focus
The goal is not simply to receive HTTP 200. The tests verify response correctness, required properties, and acceptable response times.
