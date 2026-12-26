
# God's Eye — Fraud Detection & Monitoring System

<p align="center">
  <strong>A financial fraud-monitoring interface designed to organise suspicious activity, transaction reviews, alert investigations and configurable detection-rule workflows.</strong>
</p>

<p align="center">
  <a href="https://gods-eye.netlify.app/">
    <img src="https://img.shields.io/badge/LIVE%20APPLICATION-Visit%20Demo-16A34A?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Application" />
  </a>
  <a href="https://github.com/FaymusMike/Fraud-Detection">
    <img src="https://img.shields.io/badge/GITHUB-View%20Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/FaymusMike">
    <img src="https://img.shields.io/badge/DEVELOPER-FaymusMike-181717?style=for-the-badge&logo=github&logoColor=white" alt="Developer GitHub Profile" />
  </a>
  <a href="https://www.linkedin.com/in/michael-adedeji-fayoyiwa/">
    <img src="https://img.shields.io/badge/LINKEDIN-Michael%20Adedeji%20Fayoyiwa-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Developer LinkedIn Profile" />
  </a>
  <a href="mailto:fayosmichael@gmail.com">
    <img src="https://img.shields.io/badge/EMAIL-Contact%20Developer-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Developer Email" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white" />
</p>

---

## 1. Project Overview

God's Eye is a web-based Fraud Detection and Monitoring System prototype designed around financial transaction oversight and fraud-investigation workflows.

The application explores how a financial institution could organise fraud-related information through a central administrative dashboard. It brings together transaction-review screens, fraud-alert records, configurable detection-rule interfaces, scanning workflows and analytical reports.

Rather than presenting fraud monitoring as a single table, the application separates the major activities into dedicated modules. This creates a structured interface for navigating from general monitoring information to transaction records, individual alerts, rule configuration and reporting.

The application uses a financial-services interface concept branded as FirstTrust Bank within its demonstration screens. This is demonstration branding and does not represent an official banking product or affiliation.

## 2. Problem the Project Addresses

Financial institutions handle large volumes of transactions. Reviewing unusual activity requires organised information, clear prioritisation and a process for investigating suspicious events.

A useful monitoring interface should make it possible to:

- Present transaction-related information in a consistent format.
- Distinguish different categories of suspicious activity.
- Prioritise alerts according to severity.
- Record and review investigation information.
- Organise detection-rule concepts.
- Produce summaries that help users understand fraud-related activity.

God's Eye explores these requirements through a multi-page administrative interface.

## 3. Major Application Modules

### 3.1 Fraud Monitoring Dashboard

The dashboard serves as the main operational overview.

Its interface includes:

- Critical alert summaries.
- High-risk activity summaries.
- Medium-risk alert summaries.
- Resolved-alert summaries.
- Fraud trend visualisation.
- Fraud-type distribution chart.
- Recent-alert table.
- Quick navigation to transaction, alert, scanning and rule-management modules.

The dashboard also includes date-range, severity and status filter controls, together with refresh and export-oriented actions.

The dashboard demonstrates how fraud-related indicators can be presented through visual summaries. The current displayed figures and sample activity are demonstration content, not verified live banking statistics.

### 3.2 Transaction Management

The transaction page provides a dedicated interface for reviewing transaction records.

It is organised around transaction information such as:

- Transaction reference.
- Customer information.
- Transaction type.
- Amount.
- Date and time.
- Transaction status.
- Risk or review classification.

The interface includes transaction categories such as transfers, withdrawals, deposits and payments.

It also presents filtering concepts based on:

- Transaction type.
- Transaction amount.
- Transaction status.
- Date range.
- Risk-related categories.

This module establishes the transaction-review experience and the structure required for a more complete transaction-monitoring workflow.

### 3.3 Fraud Alert Management

Alert management is one of the more substantial parts of the source code.

The application provides alert categories including:

| Alert category | Intended monitoring context |
|---|---|
| Card Fraud | Suspicious card-related activity |
| Account Takeover | Potential unauthorised account access |
| Money Laundering | Activity requiring AML-related review |
| Phishing | Activity associated with phishing concerns |
| Internal Fraud | Potential misuse within an organisation |
| Unusual Activity | Other suspicious transaction behaviour |

Alert priority levels include Critical, High, Medium and Low.

The alert creation interface captures:

- Alert type.
- Priority.
- Customer name or identifier.
- Related transaction reference.
- Description of the suspicious activity.
- Amount involved.
- Date and time.
- Supporting evidence attachment selection.

The alert handler contains Firebase Realtime Database operations for creating and retrieving alert records.

The alert-detail component also contains status-update actions for:

- Investigating an alert.
- Resolving an alert.
- Marking an alert as a false positive.

The intended workflow provides a foundation for recording and tracking the investigation status of individual alerts.

### 3.4 Detection Rule Configuration

The Rules Engine interface explores how fraud-monitoring rules can be organised and configured.

The source includes rule groups such as:

- Card Fraud Rules.
- Account Takeover.
- Money Laundering.
- Phishing Detection.
- Internal Fraud.
- Other.

Rule types represented in the interface include:

| Rule type | Purpose |
|---|---|
| Amount Based | Examine transaction-value conditions |
| Velocity Based | Represent transaction-frequency conditions |
| Location Based | Represent location-related conditions |
| Time Based | Represent unusual transaction timing |
| Behavior Based | Represent behaviour-related conditions |
| Composite | Combine multiple conditions |

The rule configuration form includes:

- Rule name.
- Rule group.
- Rule type.
- Priority.
- Description.
- Condition fields.
- Comparison operators.
- Condition values.
- Rule status.
- Severity.
- Proposed response actions.

Condition fields include transaction amount, transaction count, location, time of day and beneficiary.

The interface also provides controls for adding and removing multiple conditions.

Possible response actions presented include generating an alert, blocking a transaction, notifying a customer and flagging an activity for review.

**Implementation distinction:** The repository contains the rule-configuration interface, but it does not establish a complete backend rule-evaluation engine that continuously evaluates incoming financial transactions. The rule screens should therefore be understood as a configurable workflow prototype.

### 3.5 Transaction Scanning Interface

The scanning page is designed around different scanning approaches:

- Full Scan.
- Targeted Scan.
- High-Risk Only.
- Custom Rules.

It provides configuration controls for scan date ranges, scan priority and selected rule categories.

The page also includes:

- Scan initiation controls.
- A scanning progress indicator.
- A results table.
- Refresh and export-oriented actions.

This module demonstrates the intended interaction between transaction review and configurable monitoring rules.

The current repository references a `scan-handler.js` file that is not present in the tracked repository tree. Consequently, the scanning interface should not be described as a completed, operational transaction-scanning engine.

### 3.6 Fraud Analytics and Reporting

The reporting module is designed to present fraud-related information through analytical summaries.

Its interface contains three major chart areas:

- Monthly fraud summary.
- Branch comparison.
- Fraud-type analysis.

The report-generation interface allows users to explore report categories such as:

- Summary Report.
- Detailed Analysis.
- Branch Performance.
- Fraud Type Analysis.
- Regulatory Compliance.
- Custom Report.

It also includes reporting-period options covering daily, weekly, monthly, quarterly, yearly and custom date ranges.

Users can configure report titles, descriptions, included sections and output-format preferences such as PDF, Excel and HTML.

The current chart content is demonstration data. The report configuration interface should not be mistaken for a completed regulatory reporting or automated financial audit system.

### 3.7 Form Validation and User Feedback

The source includes a reusable form-validation utility that checks required fields and supports validation for:

- Email addresses.
- Numeric values.
- Dates.
- Checkboxes.
- Select controls.
- General text fields.

The application also includes toast notifications and centralised error-message handling.

## 4. Application Architecture

```mermaid
flowchart TD
    A["Fraud Monitoring Application"] --> B["Dashboard"]
    A --> C["Transaction Review"]
    A --> D["Alert Management"]
    A --> E["Rules Engine Interface"]
    A --> F["Scanning Interface"]
    A --> G["Reports and Analytics"]

    D --> H["Alert Creation"]
    D --> I["Alert Details and Status"]
    H --> J["Firebase Realtime Database"]
    I --> J

    E --> K["Rule Groups and Conditions"]
    F --> L["Scan Configuration and Results"]
    G --> M["Charts and Report Configuration"]
```

## 5. Technology Stack

| Technology | Application |
|---|---|
| HTML5 | Multi-page application structure |
| CSS3 | Custom styling and interface presentation |
| JavaScript | Page interactions, form handling and application logic |
| Bootstrap 5 | Responsive layout, navigation, tables and modal components |
| Font Awesome | Interface icons |
| Firebase Authentication | Authentication-related integration |
| Firebase Realtime Database | Alert-record operations |
| Chart.js | Fraud analytics visualisation |
| jQuery | Date-range picker integration |
| SheetJS | Spreadsheet export library integration |

## 6. Repository Structure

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

## 7. Getting Started

### Clone the repository

```bash
git clone https://github.com/FaymusMike/Fraud-Detection.git
cd Fraud-Detection
```

### Run locally

Open the project using a local development server such as the VS Code Live Server extension.

The application uses browser-loaded libraries and Firebase integration, so a local web server is preferable to opening individual files directly.

### Firebase configuration

Review the Firebase configuration and ensure that the application uses a dedicated Firebase project with appropriate Authentication and Realtime Database settings.

The current source contains integration and page-wiring inconsistencies that should be corrected before expecting every Firebase-connected page to operate reliably.

## 8. Current Scope and Technical Considerations

This project is a fraud-monitoring interface prototype, not a production banking system.

Important implementation considerations include:

- Dashboard figures and sample transaction records are demonstration content.
- Transaction and rule tables contain static demonstration records.
- The scanning page references a handler that is absent from the repository.
- The rule-creation workflow is not backed by a complete rule-persistence and evaluation service.
- Some generic form submissions in the shared JavaScript are simulated.
- The Firebase integration requires correction and end-to-end verification across the pages.
- No verified machine-learning fraud-classification model is included.
- Real financial data must not be entered into the current demonstration deployment.

A production implementation would require a secure backend, validated transaction ingestion, a real rule engine, controlled access, audit trails and tested database security rules.

## 9. Future Development Roadmap

- Implement a transaction ingestion and processing backend.
- Build a functional rule-evaluation engine.
- Connect rule conditions to actual transaction data.
- Introduce risk scoring and configurable thresholds.
- Complete the scanning and result-processing workflow.
- Improve alert assignment and investigation tracking.
- Add role-based permissions enforced by a trusted backend.
- Complete report generation using verified application records.
- Introduce automated tests and security reviews.

## 10. Project Ownership and Collaboration

This repository is publicly available for professional demonstration and technical review.

Public availability does not automatically grant permission to copy, redistribute, rebrand, commercially deploy or modify the source code for independent use.

I welcome authorised collaboration, further development and opportunities to improve or adapt the application. Please contact me to discuss permission, licensing or collaboration.

## 11. About the Developer

**Michael Adedeji Fayoyiwa**  
Frontend Software Engineer | React.js | JavaScript | AI-Integrated Web Applications

<p align="center">
  <a href="https://github.com/FaymusMike">
    <img src="https://img.shields.io/badge/GitHub-FaymusMike-181717?style=for-the-badge&logo=github" />
  </a>
  <a href="https://www.linkedin.com/in/michael-adedeji-fayoyiwa/">
    <img src="https://img.shields.io/badge/LinkedIn-Professional%20Profile-0A66C2?style=for-the-badge&logo=linkedin" />
  </a>
  <a href="mailto:fayosmichael@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact%20Me-EA4335?style=for-the-badge&logo=gmail" />
  </a>
</p>

---

<p align="center">
  <strong>Turning complex fraud-monitoring workflows into organised, understandable digital experiences.</strong>
</p>
