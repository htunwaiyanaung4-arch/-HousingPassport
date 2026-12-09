# Barrier 3: Previous Eviction Record (Los Angeles County)

## Why This Is a Housing Barrier
Automated tenant-screening algorithms routinely auto-reject applicants with prior Unlawful Detainer (eviction) filings—even when the tenant won the case or the case was dismissed.

## The Administrative Catch-22
* **The Trap:** Under California Code of Civil Procedure § 1161.2, eviction records are automatically masked for 60 days and stay permanently masked if the tenant prevails within 60 days—yet older default judgments or improperly scraped data still appear on commercial background checks.

## Verified LA County Resolution Pathway
1. **Stay Housed LA:** Countywide partnership connecting tenants with free legal representation and know-your-rights workshops (stayhousedla.org / 888-694-0040).
2. **Inner City Law Center (ICLC) & LAFLA Eviction Defense:** Provide legal review of Unlawful Detainer case numbers (e.g., via Stanley Mosk Courthouse Self-Help Center) to seal/mask eligible records or negotiate stipulations.
3. **Tenant Screening Report Dispute:** Request free copies of consumer screening reports (Experian RentBureau, CoreLogic, TransUnion SmartMove) to dispute masked or inaccurate filings under FCRA and CA law.

## Engine Logic Rule
* **Priority Level:** `1 (High-Priority Pre-Application)`
* **Depends On:** `Missing ID` (needed to pull court/screening records)
* **Blocks:** Private Market Lease Approval, Voucher Landlord Acceptance
