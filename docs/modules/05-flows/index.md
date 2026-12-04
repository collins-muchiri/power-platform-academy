# Module 05: Power Automate foundations

**Level:** foundation to intermediate  
**Estimated time:** 3 to 5 hours  
**Prerequisites:** Module 01 and a written process with a clear start and finish  
**Track:** Automation Engineer, App Maker  
**Verification:** Microsoft Learn sources checked 4 December 2026. Connector availability and licensing vary by tenant and source system.

## Why this matters

Automating a repeated notification can save effort, but a flow can also send duplicates, expose data, or report success when an action failed. Design the business rule and expected result before opening the flow designer.

## Learning outcomes

1. Express an automation as trigger, inputs, actions, conditions, and observable outcome.
2. Map source fields to action inputs and identify nullable or sensitive values.
3. Use a condition to select a deliberate branch and describe each branch outcome.
4. Inspect a run and distinguish a trigger failure from an action failure.
5. Document connector, account, data, and licensing assumptions before a live build.

## Concepts and mental model

A cloud flow responds to a trigger or schedule and then runs actions. Trigger behaviour is connector-specific. Some triggers poll a service, so a short delay does not necessarily indicate failure. Dynamic content is a value produced by an earlier step. Conditions branch on that value. Expressions can transform values, but their types and empty-value behaviour must be checked.

Plan for duplicate events. A trigger may be retried or run more than once. If the task creates a record or sends a consequential message, define an idempotency key or a duplicate check at the destination. Never place passwords, bearer tokens, or real beneficiary data in a lesson, formula, or run-history screenshot.

## Guided lab: synthetic application notification

Use the grant-review scenario or sketch the flow offline. When a fictional application is submitted, a programme coordinator receives a notification containing the application ID, programme, submission date, and current status.

1. Write the trigger as an event, for example “a new application record is created.”
2. List required inputs and mark optional values that may be blank.
3. Draw the sequence: trigger, validate required fields, condition on status, compose message, send notification, and record outcome.
4. Add a rejection path for missing or invalid values. State who can correct the record and how the submitter learns what happened.
5. Define duplicate handling using the application ID. The destination should not create a second notification record for the same event key.
6. If an approved training environment and eligible connector are available, build with synthetic data. Otherwise, complete the flow diagram and a table of sample inputs and expected outputs.
7. Trigger one valid and one invalid case. Inspect each run and capture the action that explains the result.

## Independent practice

Design an attendance reminder for a date and location. Include a condition for an empty roster and a route for failed delivery. State whether the run should continue, retry, or stop when the roster is unavailable. Do not send real messages from a learning tenant.

## Knowledge check

1. What starts a cloud flow? **Answer:** a trigger or schedule.
2. Why check nullable fields before composing a message? **Answer:** empty values can produce incomplete output or expression errors.
3. What does idempotent handling protect against? **Answer:** processing the same event more than once and creating duplicate effects.
4. Where should you inspect a failed action? **Answer:** its inputs, outputs, status, and the surrounding run history.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| The flow does not start immediately | Trigger is scheduled or polling | Check trigger run history and documented polling behaviour |
| An expression fails on a blank value | The data was assumed to be present | Add an explicit blank check or safe default and test both cases |
| The same event creates duplicate work | The destination has no idempotency rule | Add a stable event key and an enforced duplicate check |
| A connection fails after a password change | The connection needs attention or permission | Re-authenticate through the tenant's approved process |

## Assessment and evidence

Submit a flow diagram, field map, two test cases with expected outcomes, duplicate-handling rule, and connector/licensing note. Pass when all branches have an explicit outcome, required and optional fields are distinguished, and evidence shows how the run was verified. A screenshot alone does not prove a flow is reliable.

## Sources

- [Get started with Power Automate](https://learn.microsoft.com/en-us/power-automate/getting-started)
- [Troubleshoot a cloud flow](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures)
- [Power Automate licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)

## Accessibility and portfolio reflection

Notifications need a concise subject and enough text to explain the action without relying on colour or icons alone. Record the process owner, data source, connector class, test cases, and known failure modes in your portfolio.
