
# God's Eye — Fraud Monitoring & Detection Dashboard

<p align="center">
  <strong>A web-based interface for organising fraud alerts, reviewing transactions and managing fraud-monitoring rules.</strong>
</p>

<p align="center">
  <a href="https://gods-eye.netlify.app/"><img src="https://img.shields.io/badge/Live%20Demo-Visit%20Application-16A34A?style=for-the-badge" /></a>
  <a href="https://github.com/FaymusMike/Fraud-Detection"><img src="https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" />
</p>

---

## Overview

God's Eye is a fraud-monitoring dashboard prototype designed around the workflows involved in reviewing potentially suspicious financial activity.

The application brings together transaction-monitoring screens, alert management, rule-management interfaces and reporting views. Its purpose is to demonstrate how fraud-related information and investigation workflows can be organised within a central web interface.

The project explores the presentation and management of fraud-monitoring information. It should be understood as a development prototype rather than a production banking fraud-detection platform.

## Project Objectives

- Provide a central interface for reviewing transaction-related information.
- Organise fraud alerts by type, priority and status.
- Present configurable fraud-monitoring rule concepts.
- Provide reporting and transaction-review interfaces.
- Demonstrate the integration of browser-based interfaces with Firebase services.

## Application Features

### 1. Fraud Monitoring Dashboard
A central dashboard layout for presenting fraud-monitoring information, navigation and operational summaries.

### 2. Alert Management
- Alert listing and review interface.
- Create new alerts with relevant details.
- Capture alert type, priority, customer, transaction reference, amount, date and description.
- Store and retrieve alert records through Firebase Realtime Database.
- Display alert statuses such as Open, Investigating and Resolved.

### 3. Transaction Monitoring Interface
A dedicated transaction page with a structured table and filtering-oriented controls for reviewing transaction information.

### 4. Fraud Rule Management
The application includes a rule-management interface organised around concepts such as:
- Large transaction alerts.
- Rapid succession transactions.
- International transaction activity.
- New payee alerts.
- Unusual transaction timing.
- Rule groups, priorities and severity.

The rule screens demonstrate rule configuration concepts. They should not be interpreted as proof that every displayed rule is actively evaluating transactions.

### 5. Scanning and Reporting Interfaces
Dedicated pages provide transaction-scanning and reporting-oriented workflows, with interface elements for reviewing and presenting information.

### 6. User Authentication
Firebase Authentication is included in the application architecture for user sign-in and authentication-state handling.

## Application Workflow

```mermaid
flowchart TD
    A["User opens application"] --> B["Authentication"]
    B --> C["Monitoring dashboard"]
    C --> D["Transaction review"]
    C --> E["Alert management"]
    C --> F["Rule management"]
    C --> G["Scanning and reports"]
    E --> H["Firebase alert records"]
```

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript | Interface behaviour and workflows |
| Bootstrap 5 | Responsive UI components |
| Font Awesome | Interface icons |
| Firebase | Authentication and alert-data integration |
| Chart.js | Chart visualisation where used |
| SheetJS | Spreadsheet export support where configured |
| jQuery | Date-range picker integration |

## Project Structure

```text
Fraud-Detection/
│
├── assets/
│   ├── logo.png
│   └── user-avatar.jpg
│
├── css/
│   └── styles.css
│
├── js/
│   ├── alert-details-modal.js
│   ├── alert-handler.js
│   ├── auth-handler.js
│   ├── error-handler.js
│   ├── firebase-config.js
│   ├── scripts.js
│   └── validation.js
│
├── index.html
├── login.html
├── alerts.html
├── transactions.html
├── reports.html
├── rules.html
├── new-alert.html
├── new-rule.html
└── scan.html
```

## Running Locally

```bash
git clone https://github.com/FaymusMike/Fraud-Detection.git
cd Fraud-Detection
```

Open the project through a local development server, such as VS Code Live Server.

Firebase configuration must be reviewed and configured for your own Firebase project before using Firebase-connected features.

## Important Implementation Notes

This repository is a prototype and has limitations that should be considered before any operational use:

- Some dashboard activity and counter updates are simulated.
- The transaction, rule and scanning interfaces do not establish a complete automated fraud-detection pipeline.
- Rule-management screens demonstrate rule concepts; automatic rule execution should not be assumed.
- Firebase security rules and access permissions require review.
- The application must not be used to process real banking or customer financial information without a proper backend, access controls, audit mechanisms and security assessment.
- External service integrations and production data workflows require further implementation and validation.

## Future Development

- Implement a backend transaction-processing service.
- Build an actual rule-evaluation engine.
- Introduce configurable risk scoring and detection thresholds.
- Add investigation assignment and case-management workflows.
- Implement role-based permissions enforced by a trusted backend.
- Add tamper-resistant audit records.
- Improve reporting and export functionality.
- Add automated testing and security validation.

## Ownership & Collaboration

This repository is publicly available for professional demonstration and technical review.

Public visibility does not automatically grant permission to copy, redistribute, rebrand, modify for commercial deployment or otherwise reuse the source code.

I welcome opportunities to collaborate on further development, improve the system or discuss authorised adaptation. Please contact me for permission and collaboration enquiries.

## About the Developer

**Michael Adedeji Fayoyiwa**  
Frontend Software Engineer | React.js | JavaScript | AI-Integrated Web Applications

- GitHub: [FaymusMike](https://github.com/FaymusMike)
- LinkedIn: [Michael Adedeji Fayoyiwa](https://www.linkedin.com/in/michael-adedeji-fayoyiwa/)
- Email: fayosmichael@gmail.com

---

<p align="center">
  <strong>Designed to demonstrate structured fraud-monitoring workflows and practical web application development.</strong>
</p>
