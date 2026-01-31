# Playwright Automation Project - IT23837744

This project contains Playwright scripts for automated testing of the SwiftTranslator application.

## Prerequisites

- Node.js installed (v14 or higher recommended)

## Installation

1. Open a terminal in this directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests in UI mode
```bash
npx playwright test --ui
```

### Generate Excel Report
To generate the test cases Excel file (included in submission as `IT23837744.xlsx`):
```bash
node generate_report.js
```

## Project Structure

- `e2e/example.spec.ts`: Main test cases.
- `generate_report.js`: Script to generate the Excel report from test files.
