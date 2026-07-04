# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\login.spec.ts >> User can login successfully
- Location: tests\auth\login.spec.ts:5:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://practicetestautomation.com/logged-in-successfully"
Received: "https://practicetestautomation.com/logged-in-successfully/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × unexpected value "https://practicetestautomation.com/logged-in-successfully/"

```

```yaml
- link "Press \"Enter\" to skip to content":
  - /url: "#main-container"
- banner:
  - navigation
  - link "Practice Test Automation":
    - /url: https://practicetestautomation.com/
    - img "Practice Test Automation"
  - navigation:
    - navigation:
      - list:
        - listitem:
          - link "Home":
            - /url: https://practicetestautomation.com/
        - listitem:
          - link "Practice":
            - /url: https://practicetestautomation.com/practice/
        - listitem:
          - link "Courses":
            - /url: https://practicetestautomation.com/courses/
        - listitem:
          - link "Blog":
            - /url: https://practicetestautomation.com/blog/
        - listitem:
          - link "Contact":
            - /url: https://practicetestautomation.com/contact/
- main:
  - article:
    - heading "Logged In Successfully" [level=1]
    - paragraph:
      - strong: Congratulations student. You successfully logged in!
    - link "Log out":
      - /url: https://practicetestautomation.com/practice-test-login/
    - paragraph
- contentinfo:
  - text: © Copyright 2020
  - link "Practice Test Automation.":
    - /url: https://practicetestautomation.com/
  - text: All rights reserved |
  - link "Privacy Policy":
    - /url: https://practicetestautomation.com/privacy-policy/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../../pages/login.page';
  3  | import TestData from '../../test-data/dev.json';
  4  | 
  5  | test('User can login successfully', async ({ page }) => {
  6  |   const loginPage = new LoginPage(page);
  7  |   await loginPage.goto();
  8  |   await loginPage.login(TestData.username, TestData.password);
> 9  |   await expect(page).toHaveURL('/logged-in-successfully');
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  10 | });
  11 | 
```