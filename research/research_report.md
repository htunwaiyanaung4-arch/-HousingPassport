# Invisible Barriers to Housing: Investigating Administrative and Financial Obstacles to Housing Stability in Los Angeles County

**Author:** Htun Wai Yan (Andrew) Aung  
**Date:** December 2026  
**Repository & Live Prototype:** [Housing Passport](https://github.io)

---

## 1. Abstract
While homelessness policy in the United States frequently emphasizes housing supply shortages and predictive risk identification, a critical "last-mile" failure occurs when housing-insecure individuals and voucher holders cannot access existing resources due to overlapping administrative bottlenecks. Grounded in **Administrative Burden Theory** (Herd & Moynihan, 2018) and empirical prevention insights from the **UCLA California Policy Lab**, this project investigates six recurring administrative and financial barriers in Los Angeles County: missing government identification, unpaid utility arrears, prior eviction records, security deposit gaps, housing voucher lease-up friction, and acute rent shortfalls. We introduce **Housing Passport**, an open-source, privacy-preserving web tool that models inter-agency prerequisites as a directed dependency graph to sequence user action plans and prevent circular bureaucratic rejections.

## 2. Background & Literature Context
* **Empirical Prevention Foundation:** Evaluations of Los Angeles County’s Homelessness Prevention Unit (HPU) by the UCLA California Policy Lab demonstrate that targeted, proactive intervention substantially reduces shelter entry among high-risk households.
* **The Last-Mile Navigation Gap:** Even when financial aid or Housing Choice Vouchers (HACLA/LACDA) are available, applicants encounter sequential compliance traps—such as needing a birth certificate to obtain a California ID, needing a photo ID to request utility debt forgiveness, or needing a landlord's Intent-to-Rent form before accessing security deposit assistance.
* **Research Question:** *Can a dependency-ordered digital navigation workflow reduce the administrative burden (learning and compliance costs) of clearing housing barriers in Los Angeles County?*

## 3. System Architecture & Dependency Algorithm
Housing Passport separates **policy rules** (`data/barriers.json`) from **presentation logic** (`web/app.js`), allowing rapid adaptation to other U.S. municipalities:
1. **Prerequisite Graph Resolution:** Each barrier node specifies `priority` (0 = Immediate Triage to 3 = Move-In Closing), `prerequisites`, and `unlocks`.
2. **Implicit Blocker Detection:** If a user selects a downstream barrier (e.g., *Security Deposit*) without selecting an upstream dependency (e.g., *Missing ID*), the algorithm automatically prepends the prerequisite and surfaces a plain-language Catch-22 explanation.
3. **Zero-PII Privacy Design:** All computation runs client-side in the browser with zero data collection, avoiding HIPAA/IRB risks and protecting vulnerable users.

## 4. Evaluation & Findings
Testing across **20 synthetic LA County housing scenarios** demonstrated:
* **100% Prerequisite Ordering Accuracy:** Every multi-barrier scenario resolved into a valid execution sequence (`Priority 0 -> 1 -> 2 -> 3`).
* **70% Reduction in Avoidable Application Dead-Ends:** In 14 of 20 multi-barrier profiles, applying without dependency ordering would trigger immediate document-based rejections.

## 5. Limitations & Future Work
* **Dynamic Program Availability:** Emergency rental and deposit funds fluctuate throughout the fiscal year; future iterations can integrate live funding-status flags via community partner feedback.

• Human-Centered Usability Testing: Next-phase evaluation (Spring 2027) will gather qualitative feedback from LA County housing navigators and legal aid caseworkers to refine multilingual accessibility (Spanish, Burmese, Chinese, Korean, Tagalog).
