# Module 07: Reliability and monitoring

**Level:** intermediate  
**Estimated time:** 3 to 4 hours  
**Prerequisites:** Module 05; bring a flow diagram or Module 06 approval design  
**Track:** Automation Engineer, Admin and Governance  
**Verification:** Microsoft Learn sources checked 4 December 2026.

## Why this matters

Automation failures are operational events. A useful design makes failures visible, limits repeated side effects, and gives an operator a safe recovery path. Retrying every failed action can make the problem worse when the action is not safe to repeat.

## Learning outcomes

1. Separate transient failures from data, permission, and configuration errors.
2. Design a Try, Catch, and Finally structure using scopes and run-after conditions.
3. Select a retry approach only after considering whether the action is idempotent.
4. Specify a useful alert and recovery record without exposing credentials or sensitive data.
5. Test normal, failed, skipped, and recovered outcomes using controlled inputs.

## Concepts and mental model

Group related actions so later actions can respond to a scope's outcome. Configure a Catch path to run after failure or timeout and record the failed step, correlation key, time, and safe diagnostic message. A Finally path can release a lock or mark an operation complete when policy permits it. Microsoft recommends scopes, run-after settings, retry policies, and deliberate termination for robust error handling.

Retries help with temporary service failures or throttling when the operation can safely repeat. They do not repair invalid input, expired permissions, or a broken mapping. Design a manual-review route for records that cannot be processed automatically.

## Guided lab: controlled failure

1. Draw the flow as Trigger, Validate, Try, Catch, and Final status.
2. Mark each action that changes data or sends a message. For each one, ask whether repeating it is safe.
3. In a test flow with synthetic data, add a deliberate invalid value to validation. Do not break a production connection.
4. Configure the error route to store an event ID, failed action name, safe error category, and next operator action.
5. Use run-after settings to test failure and timeout paths. Report success only when the write is confirmed.
6. Re-run the same event and verify the duplicate policy.

## Independent practice

Write a recovery runbook for a flow that imports a daily attendance file. Include how to detect a missing file, malformed row, expired connection, duplicate batch, and throttling response. State which failures are retried and which require a person.

## Knowledge check

1. Should a validation error normally be retried? **Answer:** no; correct the input or route it for review.
2. What does run-after configure? **Answer:** which previous outcomes allow a later action to run.
3. Why check idempotency before enabling retries? **Answer:** a repeated action can duplicate writes or notifications.
4. What is a safe error log? **Answer:** enough context to diagnose and recover while omitting secrets and unnecessary personal data.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| Catch path never runs | Run-after includes only success | Configure failure and timeout outcomes, then test each |
| A retry creates duplicate rows | The write has no idempotency key | Add destination-side uniqueness or a safe upsert pattern |
| The flow reports success after a failed write | Status update runs regardless of the write result | Gate success on confirmed completion and test failure handling |
| Alerts contain personal data | Raw inputs or connector output are logged | Replace them with a correlation ID and minimal diagnostic category |

## Assessment and completion evidence

Submit a failure-mode table, annotated flow diagram, retry rationale, synthetic run history, and operator runbook. Pass when Catch is reachable for expected failure types, status matches the actual result, and repeated input does not create an unplanned duplicate.

## Sources

- [Employ robust error handling in Power Automate](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling)
- [Troubleshoot a cloud flow](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures)

## Accessibility and portfolio reflection

Failure messages should describe the next safe action in plain language. Make the runbook navigable without colour-only labels and include a text alternative for any flow diagram. Record the date and scope of testing.
