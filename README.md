# Playwright API + E2E Tests

[![Tests](https://github.com/arthurbrandao0/playwright-api-e2e-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/arthurbrandao0/playwright-api-e2e-tests/actions/workflows/tests.yml)

Test automation project with **Playwright Test + TypeScript**, covering two layers in one repository:

| Layer | Application under test | What is covered |
|-------|------------------------|-----------------|
| **API** | [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) | Auth token, full booking CRUD, filters, negative cases (bad credentials, missing token) |
| **E2E** | [Sauce Demo](https://www.saucedemo.com) | Login (valid, locked out, wrong password), cart, sorting, checkout, form validation |

The goal is readable tests that any QA can maintain: no magic, simple helpers and the Page Object Model only where it helps.

## Stack

- [Playwright Test](https://playwright.dev) (API `request` fixture + browser)
- TypeScript
- Page Object Model for the UI layer
- GitHub Actions (runs on every push and pull request, HTML report as artifact)

## Project structure

```
.
├── data/                  # Test data (users, booking factory)
├── pages/                 # Page Objects for the E2E tests
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── api/               # API tests (Restful Booker)
│   │   ├── helpers.ts     # getToken / createBooking
│   │   ├── auth.spec.ts
│   │   └── booking.spec.ts
│   └── e2e/               # UI tests (Sauce Demo)
│       ├── login.spec.ts
│       └── checkout.spec.ts
├── playwright.config.ts   # Two projects: "api" and "e2e"
└── .github/workflows/tests.yml
```

## How to run

Requirements: Node.js 20+.

```bash
npm install
npx playwright install chromium

npm test            # all tests
npm run test:api    # API only
npm run test:e2e    # E2E only
npm run report      # open the HTML report
npm run typecheck   # TypeScript check
```

## Design choices

- **One config, two projects.** `api` and `e2e` each have their own `baseURL`, so specs use relative paths.
- **Each test creates its own data.** API tests create a booking before updating or deleting it, so tests are independent and can run in parallel.
- **Locators a user would see.** E2E tests use placeholders, roles and text; `data-test` attributes only where there is no visible label.
- **Failures are easy to debug.** Traces and screenshots are kept only on failure, and the HTML report is uploaded by CI.

## Notes

Both applications are public demo sites, and the credentials in `data/users.ts` are the ones published in their own docs.
