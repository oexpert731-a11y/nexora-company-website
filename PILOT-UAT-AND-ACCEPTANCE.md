# Pilot UAT & Acceptance Plan

Validate the documented workflow using synthetic records before any production use.

## Test scenarios
1. Complete routine enquiry: owner and next action recorded.
2. Missing contact detail: flagged; no invented data.
3. Possible duplicate: human review; no auto-merge.
4. Urgent request: named human escalation.
5. Sensitive/legal/safety question: human owner; no AI advice.
6. No contact permission: no outbound message.
7. Outside business hours: no false response promise.
8. Owner unavailable: backup owner identified.
9. System failure: documented manual fallback.
10. Closure: outcome and reason recorded.

## Acceptance criteria
Every enquiry has an accountable owner or explicit exception; status and next action are clear; human approval precedes customer-facing messages; exceptions have an owner and fallback; deliverables match approved scope.

This is a proposed test plan, not evidence of a live-system UAT.