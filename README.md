# Playwright Automation Framework

A Playwright-based automation framework for the [Automation
Exercise](https://automationexercise.com/) website. The project
separates UI tests, API tests, page objects, reusable fixtures, and test
data to keep the suite organised and maintainable.

## Project Overview

The framework uses **Playwright with TypeScript** and follows the **Page
Object Model (POM)** design pattern.

### Key Features

-   **UI automation:** Organised test coverage for authentication,
    registration, product search, filtering, and cart operations.
-   **API testing:** API test coverage for product listings, product
    search, and login verification.
-   **Page Object Model:** Page-specific classes encapsulate locators
    and page interactions.
-   **Reusable fixtures:** Custom Playwright fixtures provide shared
    setup and test dependencies through `test.extend()`.
-   **Test data management:** JSON files store reusable test inputs.
-   **Reporting and CI:** Test reports can be generated and used in a
    GitHub Actions workflow, if the workflow is configured in the
    repository.

## AI-Assisted Development

[Cline](https://cline.bot/) was used as an AI coding assistant during
framework development.

AI assistance was used for: - **Project scaffolding:** Setting up the
npm project and installing Playwright. - **Page object generation:**
Creating page classes and suggesting Playwright locators such as
`getByRole()`, `getByPlaceholder()`, and `getByText()`. - **Test
creation:** Drafting UI and API test cases. - **Configuration:**
Creating and updating `playwright.config.ts`. - **Test data:**
Structuring test inputs in JSON files.

### Validation and Human Oversight

AI-generated code was reviewed and validated rather than treated as
production-ready by default. Particular attention was given to: 
- Verifying API response status codes, content types, and response
bodies. 
- Checking locators against the website's current DOM.
- Investigating failures caused by dynamic page content.
- Reviewing test
behaviour across configured browsers.

The website and its APIs may change over time. Locators, assertions, and
API expectations should therefore be revalidated when the application
changes.

## Project Architecture

The diagram below shows the main framework components and how the UI and
API test suites use shared configuration, page objects, fixtures, and
test data.

``` mermaid
flowchart TD
    CONFIG["playwright.config.ts"]
    TESTS["Test suites"]
    PAGES["Page objects"]
    FIXTURES["Custom fixtures"]
    DATA["Test data (JSON)"]
    REPORTS["Test reports"]
    CI["GitHub Actions (if configured)"]

    CONFIG --> TESTS
    PAGES --> TESTS
    FIXTURES --> TESTS
    DATA --> TESTS
    TESTS --> REPORTS
    CI -->|"runs tests and can publish reports"| TESTS

    subgraph UI["UI Tests"]
        AUTH["Authentication"]
        REG["Registration"]
        PRODUCTS["Products"]
        SEARCH["Search and filtering"]
        CART["Cart"]
        CARTOPS["Cart operations"]

        AUTH --> REG
        PRODUCTS --> SEARCH
        CART --> CARTOPS
    end

    subgraph API["API Tests"]
        APIPRODUCTS["Products API"]
        PRODUCTSLIST["Products list"]
        APISEARCH["Search API"]
        SEARCHPRODUCT["Search product"]
        APIVERIFY["Login verification API"]
        VERIFYLOGIN["Verify login"]

        APIPRODUCTS --> PRODUCTSLIST
        APISEARCH --> SEARCHPRODUCT
        APIVERIFY --> VERIFYLOGIN
    end

    TESTS --> UI
    TESTS --> API
```

## Getting Started

### Prerequisites

-   Node.js (use a version supported by the installed Playwright
    release)
-   npm

### Installation

``` bash
npm install
npx playwright install
```

### Run Tests

``` bash
# Run all tests
npx playwright test

# Run tests with the UI
npx playwright test --ui

# Run a specific test file
npx playwright test path/to/test-file.spec.ts

# View the HTML report
npx playwright show-report
```

> **Note:** Update the example test-file path to match the actual
> location and name of a test file in your repository. The commands
> above assume the project uses the standard Playwright Test runner and
> HTML reporter.
