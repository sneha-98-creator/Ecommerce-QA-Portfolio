# 🛒 ShopEasy - E-Commerce QA Portfolio

![QA](https://img.shields.io/badge/QA-Portfolio-blue)
![Manual Testing](https://img.shields.io/badge/Manual-Testing-success)
![Playwright](https://img.shields.io/badge/E2E-Playwright%20%2B%20TS-2EAD33)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF)
![Playwright E2E Tests](https://github.com/sneha-98-creator/Ecommerce-QA-Portfolio/actions/workflows/playwright.yml/badge.svg)

## 📌 Project Overview

**ShopEasy** is a fictional enterprise-level E-Commerce QA portfolio combining structured Agile test artifacts (requirements, test plans, RTM, defect reports) with a live **Playwright (TypeScript)** browser automation suite running in **GitHub Actions**.

> **Note on test target:** Manual QA artifacts are modeled around the ShopEasy domain, while the automated Playwright E2E suite executes against [SauceDemo](https://www.saucedemo.com) as a public reference e-commerce app.

---

## 🎯 Project Objectives

- Validate business-critical workflows across UI and end-to-end journeys.
- Maintain clear traceability from requirements and test cases to automated checks.
- Catch regressions early via automated Chromium runs and CI artifacts.
- Report defects with reproducible steps, evidence, and severity context.

---

## 🧩 Modules Covered

- User Registration
- Login
- Forgot Password
- Product Search
- Product Details
- Wishlist
- Shopping Cart
- Checkout
- Payment
- Order History
- User Profile
- Logout

---

## 🧪 Testing Types

- Functional Testing
- Smoke Testing
- Sanity Testing
- Regression Testing
- UI Testing
- Single-Browser CI Testing (Chromium)
- End-to-End Testing
- API Testing *(planned)*

---

## 🛠 Tools & Stack

**Implemented in this repo**
- Playwright (`@playwright/test`) & TypeScript (Page Object Model)
- GitHub Actions (automated CI + HTML report artifacts)
- GitHub & Markdown/Spreadsheet QA artifacts

**Planned / Background**
- Postman / API contract suite *(planned)*
- Jira, TestRail, Selenium WebDriver, Java, Maven, Jenkins *(prior QA experience / planned)*

---

## 📊 Project Statistics

| Metric | Count |
|---------|------:|
| Business Requirements | 48 |
| Test Scenarios | 126 |
| Test Cases | 214 |
| Test Cases Executed | 214 |
| Passed | 198 |
| Failed | 16 |
| Defects Logged | 18 |
| Regression Cycles | 3 |
| Smoke Test Executions | 12 |
| Pass Percentage | 92.5% |

---

## 📁 Repository Structure

```text
Ecommerce-QA-Portfolio
├── .github/
│   └── workflows/
│       └── playwright.yml
├── automation/
│   ├── package.json
│   ├── playwright.config.ts
│   ├── pages/
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   └── CartPage.ts
│   ├── test-data/
│   │   └── users.json
│   └── tests/
│       ├── login.spec.ts
│       └── checkout-flow.spec.ts
├── bug-reports/
├── docs/
├── images/
├── reports/
├── rtm/
├── test-cases/
├── test-scenarios/
├── CHANGELOG.md
├── LICENSE
└── README.md
```
---

## ▶️ Running & Inspecting CI Tests

Tests run automatically on pushes and pull requests to `main` via `.github/workflows/playwright.yml`:

1. Open the **Actions** tab and select the latest **Playwright E2E Tests** run.
2. Review step logs for login (`@smoke`, locked-out user) and checkout E2E specs.
3. Download the **`playwright-report`** artifact to inspect the HTML report, screenshots, and failure traces.

---

## 💼 Skills Demonstrated

- Requirement Analysis & RTM
- Test Planning, Strategy & Test Case Design
- Functional, Smoke, Sanity & Regression Testing
- Defect Triage & Summary Reporting
- Playwright E2E Automation (POM, data-driven specs)
- GitHub Actions CI/CD & Artifact Debugging

---

## 📂 Repository Contents

- 📄 Project Overview, BRS, FRS, Test Plan & Test Strategy (`docs/`)
- 📊 Test Scenarios (`test-scenarios/`) & Test Cases (`test-cases/`)
- 🐞 Bug Reports (`bug-reports/`) & RTM (`rtm/`)
- 📈 Defect / Test Summary Reports (`reports/`)
- 🤖 Playwright E2E Suite (`automation/`)

---

## 👩‍💻 Author

**Sneha Rajbansi**
