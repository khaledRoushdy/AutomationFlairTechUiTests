# Playwright Automation Framework

This project is an automated testing framework using **Playwright with TypeScript**
for **UI**

---

## 📌 Tech Stack

- Playwright
- TypeScript
- Node.js
- Faker (@faker-js/faker)

---


---

## ⚙️ Installation

### 1. Install Node.js
Download from: https://nodejs.org/

### 2. Install dependencies
```bash
npm install
npx playwright install
```

## 📂 Running tests

```bash
npx playwright test
```

To run tests in Chrome
```bash
npx playwright test --project=chromium
```

To run tests with retry and in parallel 
```bash
npx playwright test --retries=2 --workers=4
```







