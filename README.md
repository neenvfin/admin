# Lending Platform

A configurable, enterprise-grade **Supply Chain Financing platform** that enables invoice-based financing and working capital loans for Anchors, Sellers, and Buyers.
The system supports **subvention-based invoice discounting**, **term loans**, automated **interest accrual**, **collections**, and **portfolio management**.

---

## 📌 Key Concepts

* **Anchor** – Large corporate that anchors the SCF program
* **Seller** – Supplier raising invoices and receiving early payment
* **Buyer** – Obligated party repaying financed invoices
* **Subvention** – Upfront deduction creating an interest-protection pool
* **Term Loan** – EMI-based working capital loan

---

## 🚀 Platform Capabilities

### Core Features

* Multi-party onboarding (Anchor, Seller, Buyer)
* Flexible scheme configuration (interest, tenure, limits)
* Subvention-based invoice financing
* EMI-based term loans
* Ledger-driven credit underwriting
* Daily interest accrual with tiered rates
* Automated subvention consumption
* End-to-end loan lifecycle management
* Collections, NPA classification & write-offs
* Portfolio, exposure & cashflow reporting

---

## 🏗 Architecture Overview

```
[ERP / Invoice Source]
        |
        v
[SCF Platform APIs]
        |
 ------------------------------------------------
 | Party Mgmt | Loan Engine | Interest Engine   |
 | Schemes    | Subvention  | Collections       |
 ------------------------------------------------
        |
        v
[Banking / Payment Integrations]
```

---

## 🧩 Supported Loan Products

### 1. Subvention (Invoice Financing)

* Bullet repayment
* Daily, tiered interest
* Buyer interest protected via subvention pool
* Seller receives early payment (invoice – subvention)

### 2. Term Loan

* EMI-based repayment
* Monthly reducing balance interest
* Available to Anchor, Seller, or Buyer
* No subvention

---

## 🔄 Loan Lifecycle

1. Party onboarding & scheme setup
2. Loan application creation
3. Credit underwriting (ledger-based)
4. Approval & booking
5. Disbursement
6. Daily interest accrual
7. Repayment & collections
8. Closure / settlement / write-off

---

## 🧮 Interest & Subvention Logic

* Interest accrues **daily**
* Tiered rates apply based on days from disbursal
* Subvention pool offsets interest until exhausted
* Unused subvention becomes platform revenue
* Buyer interest liability starts post subvention exhaustion

---

## 💳 Collections & Payments

Supported modes:

* NACH / ECS
* NEFT / RTGS
* UPI
* Payment links
* Cheque / DD

Payment allocation order:

1. Penal interest
2. Overdue interest
3. Overdue principal
4. Current interest
5. Current principal

---

## 📊 Reporting

### Portfolio Reports

* Loan outstanding
* Anchor/Seller/Buyer exposure
* Product-wise split

### Collection Reports

* Daily/monthly collections
* Overdue & NPA tracking
* Subvention utilization

### Cashflow Reports

* Past collections
* Future inflows
* Subvention revenue

---

## 🔐 User Roles

* Relationship Manager
* Credit Analyst
* Operations Executive
* Collections Executive
* Finance Manager
* Administrator

Each role has granular, permission-based access.

---

## 🔌 API Overview

| Category         | Endpoint                                   |
| ---------------- | ------------------------------------------ |
| Party Management | `/api/anchor`, `/api/seller`, `/api/buyer` |
| Loan Application | `/api/loan-application`                    |
| Loan Details     | `/api/loan/{id}`                           |
| Disbursement     | `/api/disbursement`                        |
| Repayment        | `/api/repayment`                           |
| Reports          | `/api/reports/{type}`                      |

---

## ⚙️ Scheduled Jobs

* Daily interest accrual
* Subvention consumption
* DPD & NPA classification
* Demand generation
* Scheduled reports

---

## 🛠 Configuration

* Scheme-level interest & tenure rules
* Exposure limits
* NPA thresholds
* Auto write-off limits
* Notification templates
* Payment modes