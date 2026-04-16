# Swag Labs Automation Tests

This project contains automated tests for the Swag Labs e-commerce website using Playwright and TypeScript. The tests cover both UI and API automation scenarios.

## Project Structure

```
.
├── tests/
│   ├── api-crud.test.ts          # API CRUD operations test
│   ├── cart.test.ts             # Cart functionality tests
│   ├── checkout.test.ts         # Checkout process tests
│   ├── login.test.ts            # Login functionality tests
│   └── pageObjects/             # Page Object Model files
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## Features

### UI Automation Tests
- **Login Test**: Verify login functionality with valid credentials
- **Cart Test**: Add products to cart and verify cart contents
- **Checkout Test**: Complete checkout process with required details
- **Page Object Model**: Clean, maintainable code structure using POM

### API Automation Tests
- **CRUD Operations**: Create, Read, Update, Delete posts using JSONPlaceholder API
- **Data Validation**: Comprehensive validation of API responses
- **Error Handling**: Testing error cases and edge conditions

## Prerequisites

- Node.js (v16 or higher)
- npm (Node Package Manager)

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running Tests

### UI Tests
```bash
npm run test:ui
```

### API Tests
```bash
npm run test:api
```

### All Tests
```bash
npm run test
```

## Test Reports

Test reports are automatically generated:
- HTML report: `playwright-report/index.html`
- Console output with detailed logging

## Configuration

- Browser: Chrome (headless by default)
- Test timeout: 30 seconds
- Parallel execution: Enabled (default Playwright setting)

## Requirements Coverage

This project fulfills the following requirements:

1. ✅ Web UI automation for https://www.saucedemo.com
2. ✅ Page Object Model implementation
3. ✅ Stable selectors usage
4. ✅ Assertions in tests
5. ✅ Clean, maintainable code structure
6. ✅ Tests runnable from command line
7. ✅ Chrome browser testing
8. ✅ API CRUD operations with JSONPlaceholder
9. ✅ Comprehensive data validation
10. ✅ Test reports generation