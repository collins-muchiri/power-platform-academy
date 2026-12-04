# Module 06: Approvals and orchestration

**Level:** intermediate  
**Estimated time:** 3 to 5 hours  
**Prerequisites:** Module 05 and an agreed decision policy  
**Track:** Automation Engineer, App Maker  
**Verification:** Microsoft Learn sources checked 4 December 2026. Confirm the source connector and licence in the target tenant.

## Why this matters

An approval flow coordinates a human decision. It does not define whether the decision is fair, authorised, or legally valid. Those rules belong to the process owner and must be represented in the workflow and its audit evidence.

## Learning outcomes

1. Translate a decision policy into approver order, decision options, and escalation rules.
2. Choose an approval action that matches whether the flow waits for one or more responses.
3. Route approved, rejected, and incomplete cases to distinct outcomes.
4. Preserve a decision record with the request identifier, responder, response, time, and comments required by policy.
5. Identify identity, access, licensing, and notification risks before a live build.

## Concepts

Power Automate offers actions with different behaviour. “Start and wait for an approval” creates and sends a request, then waits for a response before later actions run. “Create an approval” sends the request without waiting; use a later “Wait for an approval” action when the response is needed. An approval can require all assigned people or use the first response, depending on the selected type. Microsoft's guidance describes the differences and response outputs.

Do not infer authority from an email address entered in a flow. Use the organisation's approved identity and delegation rules. Keep approval details minimal. Do not include sensitive personal data in notification text or comments unless the organisation has approved that handling.

## Guided lab: grant review

Use fictional application IDs and scores. Define two roles: reviewer and authorised programme owner. A reviewer recommends an outcome; the programme owner makes the final decision. The final record stores the reason and decision timestamp.

1. Draw the states: Draft, Submitted, Under review, More information required, Approved, and Rejected.
2. For each transition, identify the role that may perform it and the required evidence.
3. Specify whether one response or all responses are required. Include a timeout and reassignment process approved by the process owner.
4. Build the route on paper or in an approved tenant. Use a condition on the response and separate approved and rejected branches.
5. Add an incomplete or timed-out branch that does not silently approve the request.
6. Test approve, reject, and timeout cases. Compare the stored outcome with the approval response and request ID.

## Independent practice

Design a two-stage procurement review for a fictional purchase. Include a threshold rule, sequential approvers, a conflict-of-interest check, a rejection route, and an audit record. Label any unapproved threshold as a scenario assumption.

## Knowledge check

1. When should “Start and wait” be used? **Answer:** when the same flow needs the response before its next action.
2. What must happen after a rejection? **Answer:** follow the documented policy, record the decision, and notify the appropriate people.
3. What is unsafe about treating a timeout as approval? **Answer:** no authorised decision was recorded.
4. Does permission to respond necessarily grant access to every source record? **Answer:** no. Access to an approval and access to business data are separate controls.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| Later actions have no response value | A create action was used without waiting | Add the matching wait action or use a start-and-wait action |
| Approval is sent to an inactive account | The approver source is stale | Validate identity and maintain an owner-approved fallback |
| No record shows the final outcome | The flow sent a request but did not update the system of record | Add a controlled update and test both branches |
| A request runs too long | The design uses one long-running flow | Follow current Microsoft guidance for long-running approvals and storage |

## Assessment and evidence

Submit a state diagram, role and transition matrix, flow diagram, test table, and sample synthetic decision log. Pass when rejection and timeout are explicit, each transition has an authorised actor, and stored evidence agrees with the response. Include the connector and environment assumptions.

## Sources

- [Get started with Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals)
- [Differences between flow approval actions](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/approvals/differences-between-flow-approval-actions)
- [Create and test an approval workflow](https://learn.microsoft.com/en-us/power-automate/modern-approvals)

## Accessibility and portfolio reflection

Approval titles and details should be understandable in a screen reader and mobile notification. State what decision is required and when. Do not make colour the only signal for status. Record manual steps in the portfolio handoff.
