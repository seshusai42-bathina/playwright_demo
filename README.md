# Playwright JavaScript project

## Setup

Install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

## Run tests

```bash
npm test
npm run test:headed
npm run test:ui
```

View the HTML report after a test run:

```bash
npm run report
```

Add test files under `tests/` with names ending in `.spec.js`.
