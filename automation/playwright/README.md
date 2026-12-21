# SauceDemo Login Automation

This is a sample end-to-end UI automation project using **Playwright + TypeScript** against the public SauceDemo demo application.

## Scope
The login suite covers:
- Login page controls are visible
- Successful login
- Invalid username and invalid password
- Empty username, empty password, and both fields empty
- Locked-out user
- Password masking
- Dismissible error message
- Login using the Enter key
- Login behavior for the other documented SauceDemo demo users

## Prerequisites
- Node.js (LTS)
- npm
- Git

## Install
From this directory:

```bash
npm install
npx playwright install
```

## Run
Run on Chromium:

```bash
npx playwright test --project=chromium
```

Run with a visible browser:

```bash
npx playwright test --project=chromium --headed
```

Run all configured browsers:

```bash
npx playwright test
```

List discovered tests without executing them:

```bash
npx playwright test --list
```

Open the HTML report:

```bash
npx playwright show-report
```

Open Playwright UI Mode:

```bash
npx playwright test --ui
```

## Evidence
The Playwright configuration saves screenshots, videos, and traces for failed tests. These help distinguish application defects from automation or browser-specific failures.

## Important
This is a demonstration suite for SauceDemo, not a claim of complete production-system coverage. Cross-browser failures must be investigated individually before being reported as application bugs.
