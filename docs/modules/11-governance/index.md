# Module 11: Administration and governance

**Level:** advanced  
**Estimated time:** 4 to 6 hours  
**Prerequisites:** Modules 04 and 10  
**Track:** Admin and Governance, Pro Developer  
**Verification:** Microsoft Learn sources checked 4 December 2026. A tenant administrator must verify current policy controls and licensing.

## Why this matters

Governance sets the boundaries that let teams build useful apps without moving data into unapproved services or granting broad access. The design should make the owner, supported use, environment, and incident path clear.

## Learning outcomes

1. Propose an environment strategy for a fictional programme with development and operational data.
2. Map app users, makers, owners, and administrators to least-privilege responsibilities.
3. Identify data movement risks across connectors and classify connectors for policy review.
4. Draft a DLP policy decision with a business reason and an exception owner.
5. Create a support and incident escalation path for a failed or misconfigured app.

## Concepts

Environment roles, Dataverse security roles, connectors, and tenant administrator roles have different scopes. Avoid treating one role as a universal permission. Data policies can classify connectors and restrict combinations, but the exact settings and available controls depend on tenant configuration. A maker should not change production DLP policy as a learner exercise.

Use a governance lifecycle: approve the purpose, classify data, assign owners, set access, review connectors, monitor usage, and retire unused assets. Record exceptions with an expiry date and accountable owner.

## Guided lab: county programme environment

Scenario: a fictional county programme tracks public workshop attendance and grant applications. The attendance list contains synthetic names; grant applications may contain confidential material and therefore remain out of scope for a learner build.

1. Separate the environment into development, test, and production responsibilities.
2. List user types and the minimum actions each needs.
3. Draw the data path from source to app to notification. Mark every connector and data classification.
4. Identify which connector combinations need an administrator's DLP review. Do not claim that a policy is active without tenant evidence.
5. Assign a business owner, technical owner, data owner, and support contact.
6. Define how an exception is requested, approved, reviewed, and removed.
7. Write one incident response example for accidental sharing and one for a broken connection.

## Independent practice

Review a fictional service-desk app that combines an internal list, email, and a third-party file service. Draw the flow of information. Propose which combination should be blocked pending review and provide a documented exception process.

## Knowledge check

1. Why are maker and administrator permissions separated? **Answer:** creating solutions and controlling tenant policy carry different risks.
2. What does a DLP policy review examine? **Answer:** whether connector use and combinations align with data-handling rules.
3. Can a control hidden in an app enforce data access? **Answer:** no; use platform and data-layer controls.
4. What makes an exception governable? **Answer:** named owner, reason, scope, expiry, and review record.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| A connector is blocked | Tenant policy or entitlement restriction | Ask the administrator to confirm policy and approved alternatives |
| A user can open an app but access too much data | Data permissions are broader than the task | Review roles and record scope using a least-privileged test user |
| No one owns a flow after its maker leaves | Ownership and support were not assigned | Transfer ownership through the approved process and document connections |
| An exception never expires | There is no review date or accountable owner | Add an expiry and periodic access review |

## Assessment and evidence

Submit an environment diagram, responsibility matrix, connector/data map, DLP decision record, exception template, and incident route. Pass when every data path has an owner, access is linked to a task, and unverified tenant controls are labelled as proposals.

## Sources

- [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Security roles and privileges for Dataverse](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Power Platform environments overview](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)

## Accessibility and portfolio reflection

Make policy tables readable and avoid using colour alone for connector classes. Include a text description of diagrams. State that the design is a learning exercise and has not changed a real tenant policy.
