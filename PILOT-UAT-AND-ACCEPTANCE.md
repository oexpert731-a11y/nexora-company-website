# Pilot UAT & Acceptance Plan

## Purpose
Validate the documented workflow using synthetic records before any production use.

## Test scenarios
1. Complete normal enquiry → owner assigned and next action visible.
2. Missing contact detail → flagged; no invented data.
3. Possible duplicate → human review; no auto-merge.
4. Urgent request → named human escalation route.
5. Sensitive/legal/financial/safety question → human owner; no AI advice.
6. No contact permission → no outbound message.
7. Outside business hours → status retained; no false response-time promise.
8. Owner unavailable → backup owner identified.
9. Failed notification/integration (if separately implemented) → manual fallback.
10. Closure → outcome and closure reason recorded.

## Evidence record
For each scenario record: test ID, synthetic input, expected result, observed result, pass/fail, tester, date, defect and retest result.

## Acceptance criteria
- Every active enquiry has an accountable owner or an explicit unassigned exception.
- Status and next action are unambiguous.
- Human approval is required before any customer-facing message.
- Exceptions have an owner and manual fallback.
- No unsupported promise, price, booking or safety advice is generated.
- Deliverables open and match the approved scope.

## Current evidence limitation
The existing sample package has 12 documented synthetic expected-outcome cases and 15 structural/content QA assertions. These do not constitute execution of this UAT against a live system. Client-specific UAT remains a pre-production gate.
