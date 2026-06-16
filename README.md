# QA Automation Framework (Playwright + TypeScript)

A single, reusable framework covering **UI** and **API** test automation with CI/CD,
satisfying both parts of the assignment:

- **Part 1 — UI**: login (valid/invalid) and search against [OrangeHRM demo](https://opensource-demo.orangehrmlive.com/) using the Page Object Model.
- **Part 2 — API**: hand-written and data-driven tests against [Reqres](https://reqres.in/), with test cases authored in YAML.

Playwright is used for both, so there is one runner, one report format, and one CI setup.

## Repository layout

```
qa-automation-framework/
├── tests/
│   ├── ui/                # UI test cases (login, search)
│   └── api/               # API test cases (explicit + data-driven)
├── framework/             # Reusable utilities
│   ├── pages/             # Page Objects (BasePage, LoginPage, DashboardPage)
│   ├── api/               # ApiClient + declarative assertion engine
│   ├── utils/             # Logger, test-data loader
│   └── fixtures/          # Custom Playwright fixtures (DI of pages + client)
├── testdata/              # ui-credentials.json, api-testcases.yaml
├── ci/                    # Copy of the CI pipeline config
├── .github/workflows/     # GitHub Actions workflow (actually runs)
├── docs/                  # Architecture, test cases, extending guide
├── playwright.config.ts   # Two projects: "ui" (Chromium) and "api" (no browser)
├── tsconfig.json
└── package.json
```

## Prerequisites

- Node.js 18+ (20 LTS recommended)
- npm

## Setup

```bash
npm install                 # install dependencies
npm run install:browsers    # download Playwright browsers (UI tests only)
```

> **Reqres API key:** `reqres.in` now requires a free key on the free tier.
> Get one at https://reqres.in and export it before running API tests:
> ```bash
> export API_KEY=your-reqres-key   # Windows: set API_KEY=...
> ```
> If you'd rather use a keyless API, point the suite at JSONPlaceholder:
> ```bash
> export API_BASE_URL=https://jsonplaceholder.typicode.com
> ```

## Running tests

```bash
npm test            # everything (UI + API)
npm run test:api    # API only      (no browser needed)
npm run test:ui     # UI only
npm run test:headed # UI with a visible browser
npm run report      # open the last HTML report
npm run typecheck   # TypeScript type-check, no run
```

Target a different environment without touching code:

```bash
UI_BASE_URL=https://the-internet.herokuapp.com npm run test:ui
API_BASE_URL=https://jsonplaceholder.typicode.com npm run test:api
```

## What gets produced

- `playwright-report/` — rich HTML report (screenshots, video, trace on failure)
- `test-results/results.json` — machine-readable results for dashboards
- Console output with timestamped, level-tagged logs

## CI/CD

`.github/workflows/ci.yml` runs on every push and PR:

1. Checkout repo
2. Install dependencies (`npm ci`)
3. Run API tests, then UI tests (browsers installed in the UI job)
4. Upload the HTML reports as downloadable artifacts

Add your Reqres key as a repo secret named `REQRES_API_KEY` (Settings → Secrets → Actions).

## Adding tests

- **A new API case:** add a block to `testdata/api-testcases.yaml`. No code needed.
- **A new UI page:** add a Page Object under `framework/pages/`, expose it via a fixture in `framework/fixtures/fixtures.ts`.

See `docs/` for architecture and the full test-case catalogue.
