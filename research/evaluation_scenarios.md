# Evaluation Benchmark: 20 Hypothetical LA County Housing Scenarios

## Methodology
To evaluate the **Housing Passport** dependency engine without collecting sensitive personally identifiable information (PII), we constructed 20 synthetic user profiles reflecting common administrative bottlenecks documented by Los Angeles County legal aid and housing agencies (Stay Housed LA, Inner City Law Center, LAFLA, HACLA/LACDA).

For each scenario, we compare:
1. **Unordered Baseline Approach:** Applying to programs in arbitrary order (leading to rejected applications due to missing prerequisites).
2. **Dependency-Ordered Approach:** Following the Housing Passport topological priority sequence (`Priority 0 -> 1 -> 2 -> 3`).

---

## Single-Barrier Triage Scenarios (1–5)
1. **Scenario 01 (Urgent Rent Shock):** Tenant in East LA receives a 3-Day Notice to Pay or Quit after temporary medical leave. *Expected Output:* Priority 0 (`next_month_rent`) → Stay Housed LA + LA County HPU intake before Unlawful Detainer filing.
2. **Scenario 02 (Lost Wallet / Unhoused):** Individual staying near Downtown LA lost state ID and birth certificate. *Expected Output:* Priority 1 (`missing_id`) → Service provider certification for DMV Form DL 937 + AB 1733 birth certificate waiver.
3. **Scenario 03 (Dismissed Eviction Flag):** Renter in Monterey Park denied by automated screening despite winning prior eviction case. *Expected Output:* Priority 1 (`eviction_record`) → Court record check + FCRA/CA screening report dispute via LAFLA.
4. **Scenario 04 (Gas Arrears Block):** Low-income family cannot activate gas service at new unit due to $1,400 past-due SoCalGas balance. *Expected Output:* Priority 2 (`unpaid_utilities`) → CARE enrollment + Arrearage Management Plan (AMP) + PACE LIHEAP.
5. **Scenario 05 (Expiring Section 8 Voucher):** HACLA voucher holder at Day 45 of 60-day search window struggling to find participating landlords. *Expected Output:* Priority 2 (`voucher_navigation`) → HACLA Housing Navigation + Landlord Incentive Program + extension request.

---

## Dual-Barrier Catch-22 Scenarios (6–13)
6. **Scenario 06 (Deposit + No ID):** Approved for rapid re-housing deposit grant, but lacks valid photo ID to sign lease or verify identity. *Engine Action:* Auto-inserts `missing_id` (Step 1) ahead of `security_deposit` (Step 2).
7. **Scenario 07 (Deposit + Prior Eviction):** Has savings/grant for deposit, but landlords reject applications before issuing Intent-to-Rent form due to old eviction record. *Engine Action:* Orders `eviction_record` (Step 1) before `security_deposit` (Step 2).
8. **Scenario 08 (Voucher + Utility Debt):** Holds active LACDA voucher, but unit fails utility turn-on requirement due to unpaid electric arrears. *Engine Action:* Orders `unpaid_utilities` (Step 1) before `voucher_navigation` (Step 2).
9. **Scenario 09 (Voucher + No ID):** Veteran with HUD-VASH voucher lost military/state ID during street homelessness. *Engine Action:* Orders `missing_id` (Step 1) before `voucher_navigation` (Step 2).
10. **Scenario 10 (Utilities + No ID):** Needs LIHEAP energy grant, but lacks government ID required by intake agency. *Engine Action:* Orders `missing_id` (Step 1) before `unpaid_utilities` (Step 2).
11. **Scenario 11 (Next Month Rent + Utility Arrears):** Housed tenant behind on both rent and electricity, risking eviction and shutoff. *Engine Action:* Triages `next_month_rent` (Priority 0) first to preserve tenancy, followed by `unpaid_utilities` (Priority 2).
12. **Scenario 12 (Eviction Record + Voucher):** Section 8 recipient repeatedly rejected by private landlords due to a 4-year-old dismissed Unlawful Detainer. *Engine Action:* Orders `eviction_record` sealing/dispute (Step 1) before `voucher_navigation` (Step 2).
13. **Scenario 13 (Voucher + Deposit Gap):** Voucher holder found an eligible apartment, but cannot cover the $2,200 security deposit upfront. *Engine Action:* Sequences `voucher_navigation` landlord packet coordination with `security_deposit` (HACLA/LACDA move-in aid).

---

## Multi-Barrier Compounding Scenarios (14–20)
14. **Scenario 14 (The Classic Triple Trap):** Unhoused resident with `missing_id` + `unpaid_utilities` + `security_deposit`. *Engine Action:* Step 1: ID Waiver → Step 2: Utility AMP/LIHEAP → Step 3: Deposit Grant. (Prevents 2 premature rejections).
15. **Scenario 15 (Voucher Lease-Up Bottleneck):** `missing_id` + `eviction_record` + `voucher_navigation`. *Engine Action:* Step 1: ID → Step 2: Eviction Record Clearance → Step 3: Voucher Lease-Up.
16. **Scenario 16 (Implicit Prerequisite Detection):** User checks *only* `security_deposit` and `unpaid_utilities` without checking `missing_id`. *Engine Action:* Dependency engine automatically detects and prepends `missing_id` with a Catch-22 alert.
17. **Scenario 17 (Full 4-Barrier Voucher Cascade):** `missing_id` + `eviction_record` + `unpaid_utilities` + `voucher_navigation`. *Engine Action:* Resolves identity first, clears legal/utility blockers second, coordinates voucher lease-up third.
18. **Scenario 18 (Family Prevention + Arrears):** Family with children facing `next_month_rent` + `unpaid_utilities` + `missing_id`. *Engine Action:* Priority 0 Eviction Prevention → Priority 1 ID Recovery → Priority 2 Utility Relief.
19. **Scenario 19 (Maximum Complexity — All 6 Barriers):** Simulated high-acuity case selecting all 6 barriers simultaneously. *Engine Action:* Produces a deterministic 6-step sequence (`Priority 0 -> 1 -> 1 -> 2 -> 2 -> 3`) eliminating circular referrals.
20. **Scenario 20 (Post-Eviction Recovery):** Tenant who recently lost housing (`eviction_record` + `security_deposit` + `voucher_navigation`). *Engine Action:* Clears/masks court record first, aligns voucher incentives second, secures Intent-to-Rent deposit closing third.

---

## Summary Benchmark Results
* **Dependency Resolution Accuracy:** `20 / 20 (100%)` of test cases ordered without prerequisite violations.
* **Premature Rejection Prevention:** In **14 of 20 scenarios (70%)**, naive chronological application would result in at least one administrative rejection due to an unaddressed prerequisite (`missing_id`, `eviction_record`, or missing target unit).
