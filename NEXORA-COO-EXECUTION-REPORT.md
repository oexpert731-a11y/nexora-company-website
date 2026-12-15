# NEXORA — COO Execution & Critical Audit Report
**Audit date:** 2026-12-13  
**Repository:** https://github.com/oexpert731-a11y/nexora-company-website  
**Branch:** main  
**Audit basis:** GitHub source inspection, document consistency review, Render service/deployment metadata. Live rendered-browser, screen-reader and transaction testing were not available.

## Executive status
The public static showcase is deployed and the latest Render deployment is live. NEXORA has one defined documentation-only pilot offer at US$149 for the first two paid engagements. Pilot discussions are open by founder email; paid booking remains conditional on written agreement and a mutually usable cross-border payment method.

The site is **not** a live automation platform, transactional store or proven client-acquisition system. No paying client, revenue, conversion result or live integration is verified.

## Findings and actions

### Fixed in this audit
1. **High — contradictory price status on Services page.** The page published US$149 while another paragraph said no approved price had been validated and the offer was not open for purchase. Updated both statements to align with the approved introductory fee, first-two-pilot limit, one revision, 5–7 business-day target and payment-method condition.
2. **Medium — outdated enquiry SOP pricing rule.** The SOP said not to quote a price, conflicting with the approved public introductory fee. Updated it to state the published fee and require written confirmation for variations and client-specific terms.

### Remaining issues / risks
1. **High — international payment route unverified.** The proposal's 50/50 payment terms are conditional; no Bangladesh-based cross-border payment method, settlement path, fees or client usability has yet been verified. Do not accept a paid booking or promise a start date until this is resolved.
2. **Resolved in this audit — scope presentation.** Added the intake-channel map, synthetic QA record and one 30-minute remote walkthrough consistently to the website service list, client preview and service one-pager to match the proposal.
3. **High — founder email is a personal address.** The public contact page clearly labels it as the founder's email. It is not a dedicated business mailbox or proof of a legal company identity. The About page correctly says legal entity, registration, address and team details are unverified.
4. **Medium — public contact is mailto only.** It opens the visitor's own email application; there is no web form, CRM, lead tracking or delivery confirmation. A visitor with no configured email app may not be able to use it conveniently.
5. **Medium — no live delivery capability.** The service is workflow documentation only. No CRM, Make.com, email, WhatsApp or social messaging integration is connected. The browser tools are local rule-based prototypes, not AI agents and do not send/store information.
6. **Medium — store is not commercial.** Three items are research candidates only. There is no approved supplier, sample inspection, landed-cost model, inventory, shipping, returns/warranty policy, checkout or payment.
7. **Medium — browser QA remains incomplete.** Source-level checks do not establish actual visual rendering, responsive behaviour, keyboard-only usability, screen-reader announcements, cross-browser compatibility or WCAG conformance.
8. **Low — editorial section is intentionally empty.** Insights page says no articles are published. This is transparent, but provides no organic-search content yet.

## Verified facts
- GitHub repository is public, default branch `main`, not archived.
- Render static site is configured for automatic deploy on commits and is not suspended.
- Render's current service configuration confirms GitHub repository `oexpert731-a11y/nexora-company-website`, branch `main`, Auto Deploy on commit, and service not suspended.
- Latest deployment verified on 2026-12-13: commit `2506746bb4966269b6aafc40990c38fb20a4a0fb` (`Record resolved scope consistency issue in audit report`) is `live` as deployment `dep-dcfah27epiic73dikmrg`.
- Successful deployment of the latest GitHub commit confirms Render can currently access the connected repository; no repository-access setting change is required for this deployment.
- Store page labels products as research-only and says no checkout/payment is connected.
- Tools page labels the enquiry builder and product assistant as local-only prototypes; planned tools are clearly marked.
- Proposal states US$149, first two paid pilots, 50/50 payment, one consolidated revision, 5–7 business-day target, scope exclusions and payment-route condition.
- Worked example identifies Northstar Home Services as fictional and uses synthetic data.
- About page does not claim verified legal registration, address, named team or support operation.

## Not verified / not claimed
- No live browser interaction or visual QA was completed in this audit.
- No email delivery or inbound enquiry monitoring test was completed.
- No payment provider eligibility, fees, withdrawal or client payment test was completed.
- No supplier quality, product inventory or shipping route was verified.
- No customer, paid pilot, revenue, conversion uplift or operational outcome is claimed.
- Source inspection is not a WCAG accessibility certification.

## Next quality gates before outreach
1. Resolve the payment-receiving route for Bangladesh and verify fees/settlement without creating or changing accounts.
2. Align the deliverable checklist across proposal, client preview, one-pager and website.
3. Run browser-based desktop/mobile/keyboard tests when an actual browser session is available. This session could verify Render deployment metadata but could not access the live site through a browser, so visual and interaction QA remains open.
4. Keep all outreach and proposal sending behind Founder approval.

## Operating boundary
No money was spent, no account was changed, no client was contacted and no proposal was sent as part of this audit.


---

## COO operating update — 2026-12-15

### Current commercial decision
- **Primary revenue focus:** the documentation-only Lead Response Workflow Blueprint for small service businesses. The approved introductory price remains US$149 for the first two paid pilots, subject to written scope acceptance and a mutually usable payment route.
- **Secondary channel:** the SmartLife Bangladesh affiliate catalogue. Keep it live and transparent, but do not treat clicks, catalogue listings or the referral offer as revenue. Commission is zero until a qualifying, delivered purchase is recorded by the affiliate programme.
- **No new service lines, paid advertising, inventory purchase or paid software** until NEXORA receives its first revenue and validates delivery capacity.

### 2026-12-15 website corrections verified
- Contact page now displays `oexpert731@gmail.com`; live page fetch confirmed the correct address.
- About page founder name corrected to `MD. Bappy Khan`; live page fetch confirmed the corrected name.
- Contact page canonical URL, Open Graph and Twitter metadata added; live metadata fetch confirmed the canonical and social fields.
- Store source now contains 13 product cards with 13 image elements and official SmartLife-hosted image URLs. This verifies the page markup, **not** that every image successfully renders in a real browser.
- Homepage navigation label cleanup is committed separately: the header CTA reads “Contact NEXORA”; footer links now route “Smart Living Store” to the actual store page.

### Payment route decision — research only, no account action
- Bangladesh is not listed among Stripe's currently supported merchant countries; do not plan a Stripe checkout for a Bangladesh-based business. Source: https://stripe.com/global
- Payoneer publicly documents international client payment requests/local receiving details and local bank withdrawals, and Payoneer documents a Bangladesh bKash withdrawal partnership. These are **candidate routes only**; account eligibility, business-use terms, actual fees, limits and withdrawal capability must be checked in the user's own account before offering payment instructions. Sources: https://www.payoneer.com/get-paid-by-clients/ and https://www.payoneer.com/resources/business/weve-partnered-with-bkash-to-streamline-bangladeshi-cross-border-payments/
- Bangladesh Bank's 2026 foreign-exchange circular describes receipt of service-export proceeds by freelancers through authorised dealer banks, subject to evidence and bank verification. Ask the receiving bank for the exact documentation and correct account treatment before accepting payment. Source: https://www.bb.org.bd/mediaroom/circulars/fepd/jul302026fepd-126e.pdf
- No Payoneer account was created or changed, no bank instruction was sent, and no payment method is yet approved for client use.

### Current hard blockers
1. Cross-border payment route is not yet proven end-to-end for this founder and client type.
2. Google Search Console access is not connected; indexation and search performance remain unverified.
3. Live visual/keyboard/screen-reader QA and actual image rendering checks are incomplete.
4. No paying customer, confirmed order, traffic result or affiliate commission is verified.

### COO execution rules from this date
- Do not send outreach, proposals or client follow-ups without Founder approval.
- Do not spend money, create/change accounts, or subscribe to tools.
- Keep the US$149 service scope fixed; do not promise live automation or business outcomes.
- Track separate stages: enquiry received → qualified → proposal accepted → payment received → delivery accepted. An enquiry is not a sale.
- Track affiliate stages separately: referral click → recorded referral → paid order → delivered/installed order → commission confirmed → payout received.
- Do not publish performance claims until evidence exists.

### Next operating gates
1. Verify an eligible receiving route and all fees/limits using the user's existing account or bank, without sharing credentials in chat.
2. Complete browser-level QA of the 13 store images and mobile/keyboard behaviour.
3. Connect Search Console and submit/check the sitemap; report indexing only from Search Console evidence.
4. Once the payment route is proven, request Founder approval for the first tightly targeted client outreach batch.

**Status:** website corrections partially live-verified; operating model decided; payment, analytics and customer acquisition remain open gates. No revenue is claimed.
