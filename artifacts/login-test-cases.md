# Login Test Cases — SauceDemo

| ID | Scenario | Type | Expected |
|---|---|---|---|
| LOGIN-001 | Open login page | Smoke | Login controls visible |
| LOGIN-002 | Valid standard user | Positive | Products page opens |
| LOGIN-003 | Invalid username | Negative | Error shown |
| LOGIN-004 | Invalid password | Negative | Error shown |
| LOGIN-005 | Empty username | Validation | Username required |
| LOGIN-006 | Empty password | Validation | Password required |
| LOGIN-007 | Both empty | Validation | Required error |
| LOGIN-008 | Locked user | Business Rule | Login rejected |
| LOGIN-009 | Password masking | Security/UI | Password masked |
| LOGIN-010 | Dismiss error | UI | Error can be closed |
| LOGIN-011 | Enter key submit | Keyboard | Login succeeds |
| LOGIN-012 | Problem user | Positive | Authentication succeeds |
| LOGIN-013 | Performance glitch user | Performance-aware | Authentication succeeds |
| LOGIN-014 | Error user | Positive | Authentication succeeds |
| LOGIN-015 | Visual user | Positive | Authentication succeeds |
