# 🤖 AI Login Automation — Playwright + MCP

An AI-assisted web automation project built using **Playwright, TypeScript, Claude, and Playwright MCP**.

The project demonstrates how an AI agent can explore a real web application, identify reliable locators, execute browser actions, generate automation code, and then organize the generated test into a maintainable Page Object Model framework.

---

## 🚀 Project Overview

This project automates the login functionality of the OrangeHRM demo application.

Instead of manually inspecting the application and immediately writing selectors, **Claude + Playwright MCP** was used to:

1. Explore the live OrangeHRM login page.
2. Identify the username, password, and Login button.
3. Select reliable Playwright locators.
4. Execute the login flow through browser automation.
5. Verify successful navigation to the Dashboard.
6. Generate the initial Playwright test.
7. Review and improve the AI-generated code.
8. Refactor the test into Page Object Model (POM).
9. Execute the final automated test locally.

---

## 🧰 Tech Stack

| Technology        | Purpose                         |
| ----------------- | ------------------------------- |
| Playwright        | Web automation                  |
| TypeScript        | Programming language            |
| Claude            | AI assistant / AI agent         |
| Playwright MCP    | Browser interaction through MCP |
| Page Object Model | Test framework design           |
| dotenv            | Environment variable management |
| Git               | Version control                 |
| GitHub            | Source code repository          |

---

## 🏗️ Project Architecture

```text
Claude
   │
   ▼
Playwright MCP
   │
   ▼
Browser
   │
   ▼
OrangeHRM
   │
   ▼
AI Exploration
   │
   ├── Locator Discovery
   ├── Browser Interaction
   ├── Login Execution
   └── Validation
          │
          ▼
   Playwright TypeScript
          │
          ▼
      Page Objects
       ┌──────┴──────┐
       ▼             ▼
 LoginPage      DashboardPage
       │             │
       └──────┬──────┘
              ▼
         login.spec.ts
```

---

## 📁 Project Structure

```text
AI-Login-Automation/
│
├── pages/
│   ├── LoginPage.ts
│   └── DashboardPage.ts
│
├── tests/
│   └── login.spec.ts
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

> `.env` is intentionally excluded from GitHub using `.gitignore`.

---

## 🔐 Environment Variables

Create a `.env` file in the project root:

```text
ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123
```

The credentials are accessed through environment variables instead of being directly stored in the test.

Example:

```typescript
await loginPage.login(
  process.env.ORANGEHRM_USERNAME!,
  process.env.ORANGEHRM_PASSWORD!
);
```

---

## 🧪 Automated Scenario

### Successful Login

**Steps:**

1. Navigate to OrangeHRM login page.
2. Enter valid username.
3. Enter valid password.
4. Click Login.
5. Verify navigation to Dashboard.
6. Verify Dashboard heading.
7. Capture screenshot.

### Expected Result

The user should successfully reach:

```text
/dashboard/index
```

and the **Dashboard** heading should be visible.

---

## 🎯 Locators Used

The project intentionally avoids brittle XPath and CSS class selectors.

### Username

```typescript
page.getByPlaceholder('Username')
```

### Password

```typescript
page.getByPlaceholder('Password')
```

### Login Button

```typescript
page.getByRole('button', { name: 'Login' })
```

### Dashboard

```typescript
page.getByRole('heading', { name: 'Dashboard' })
```

These locators are based on user-facing attributes and accessible roles rather than implementation-specific CSS classes.

---

## 🧱 Page Object Model

### LoginPage

Responsible for:

* Username locator
* Password locator
* Login button locator
* Opening the login page
* Performing login

Example:

```typescript
await loginPage.login(username, password);
```

### DashboardPage

Responsible for:

* Dashboard heading locator
* Dashboard-related page interactions

This keeps page-specific implementation separate from the test scenario.

---

## ▶️ Installation

Clone the repository and install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## ▶️ Run Tests

Run all tests:

```bash
npx playwright test
```

Run the login test:

```bash
npx playwright test tests/login.spec.ts
```

---

## 📊 HTML Report

After test execution:

```bash
npx playwright show-report
```

Playwright provides an HTML report containing test results and debugging information.

---

## 📸 Screenshots

The project captures a screenshot after successful login.

Screenshot output:

```text
screenshots/dashboard-after-login.png
```

Screenshots are excluded from GitHub through `.gitignore`.

---

## 🔍 AI + MCP Workflow

The most important part of this project is the AI-assisted workflow.

### Traditional approach

```text
Tester
  ↓
Manually inspect application
  ↓
Find selectors
  ↓
Write automation
  ↓
Run test
```

### AI-assisted approach

```text
Tester
  ↓
Claude
  ↓
Playwright MCP
  ↓
Explore live application
  ↓
Identify elements
  ↓
Execute browser actions
  ↓
Generate Playwright code
  ↓
Human QA review
  ↓
Refactor into POM
  ↓
Run automated test
```

The AI does not replace QA validation. The generated code and locators are reviewed before being included in the automation framework.

---

## 💡 Key QA Concepts Demonstrated

* AI-assisted test automation
* MCP
* Playwright MCP
* Playwright TypeScript
* Locator strategy
* Role-based locators
* Placeholder-based locators
* Assertions
* Auto-waiting
* Page Object Model
* Environment variables
* HTML reporting
* Screenshot capture
* Git/GitHub workflow

---

## 📈 Future Improvements

Planned enhancements:

* Negative login scenarios
* Data-driven testing
* Logout automation
* API testing
* Authentication/session handling
* CI/CD with GitHub Actions
* Jenkins integration
* AI failure analysis
* AI-generated test cases
* AI-generated bug reports
* Automated test report analysis

---

## 👩‍💻 Author

**Shamli Kadukar**

QA Automation Engineer | Playwright | TypeScript | AI-Assisted Testing

---

## ⭐ Project Goal

The goal of this project is to demonstrate practical usage of **AI agents + MCP + Playwright** to accelerate web automation while maintaining proper QA engineering practices such as reliable locators, assertions, maintainable Page Objects, secure configuration, and test reporting.


