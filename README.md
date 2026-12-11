# Playwright Testing Repository

A Playwright test suite written in TypeScript for end-to-end testing. The suite includes examples and automation scenarios for [Automation Exercise](https://automationexercise.com/) and the [official Playwright website](https://playwright.dev/).

## Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Tests](#running-the-tests)
- [Test Configuration](#test-configuration)
- [Reports and Debugging](#reports-and-debugging)
- [GitHub Actions](#github-actions)
- [Project Structure](#project-structure)

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm, included with Node.js
- Internet access for tests that use external websites

## Installation

Clone the repository and install the project dependencies:

```bash
git clone https://github.com/horacioduarte1995/TallerTesting2026.git
cd TallerTesting2026
npm ci
npx playwright install --with-deps
```

On Windows, PowerShell is a supported shell. If browser dependencies are already installed on your machine, you can use:

```bash
npx playwright install
```

## Running the Tests

Run the complete suite in Chromium, Firefox, and WebKit:

```bash
npx playwright test
```

Run tests in a single browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

Run tests by title:

```bash
npx playwright test -g "Login User"
```

Open Playwright's interactive UI mode:

```bash
npx playwright test --ui
```

Debug the suite:

```bash
npx playwright test --debug
```

Generate tests interactively with Codegen:

```bash
npx playwright codegen
```

## Test Configuration

The main configuration is stored in [playwright.config.ts](./playwright.config.ts).

- Tests are loaded from the `tests` directory.
- Chromium, Firefox, and WebKit projects are enabled.
- Tests run in parallel locally.
- CI runs use one worker and retry failed tests twice.
- Traces are recorded on the first retry.
- HTML reports are generated in `playwright-report/`.
- A local web server is not configured because the current tests target external websites.

## Reports and Debugging

After a test run, open the HTML report:

```bash
npx playwright show-report
```

When a test fails, Playwright can show screenshots and traces from the HTML report. Traces are captured automatically on the first retry.

## GitHub Actions

The workflow in [.github/workflows/playwright.yml](./.github/workflows/playwright.yml) runs the test suite automatically on pushes and pull requests to `main` or `master`.

The workflow:

1. Uses the latest Node.js LTS release.
2. Installs npm dependencies with `npm ci`.
3. Installs Playwright and system dependencies.
4. Runs the complete test suite.
5. Uploads the HTML report as a workflow artifact.

## Project Structure

```text
.
|-- .github/workflows/playwright.yml  # CI workflow
|-- tests/
|   |-- example.spec.ts               # Playwright website examples
|   |-- Test1.spec.ts                 # E-commerce automation scenarios
|   `-- ...                           # Additional test cases
|-- playwright.config.ts              # Playwright configuration
|-- package.json                      # npm dependencies
`-- package-lock.json                 # Reproducible dependency versions
```
