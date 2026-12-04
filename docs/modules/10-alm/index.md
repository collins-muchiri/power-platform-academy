# Module 10: Application Lifecycle Management

**Level:** advanced  
**Estimated time:** 4 to 6 hours  
**Prerequisites:** Modules 04 and 05; a small app or flow design  
**Track:** Pro Developer, Admin and Governance  
**Verification:** Microsoft Learn sources checked 4 December 2026. Follow the organisation's approved environments and release controls.

## Why this matters

A solution that works in a maker's environment can fail in test or production when connections, URLs, permissions, or data differ. Application Lifecycle Management (ALM) makes these differences explicit and gives the team a repeatable release path.

## Learning outcomes

1. Explain the role of a solution as a package for related Power Platform components.
2. Separate development, test, and production responsibilities in an environment plan.
3. Identify environment-specific values and connection references in a solution design.
4. Write pre-deployment, post-deployment, and rollback checks for a small release.
5. Describe which artefacts, secrets, and test data belong in version control.

## Concepts

Use a development environment for authoring and controlled downstream environments for validation and release. Solutions can package components for movement between environments. Environment variables hold environment-specific values; connection references link solution components to connections configured for the destination. Never export credentials as source files. Follow the current platform approach and organisational change control; ALM configuration is not a substitute for review or testing.

## Guided lab: prepare a release

Use the Staff and Attendance app as a paper design or an approved development environment.

1. List the app, tables, flows, and supporting components that form one release unit.
2. Mark each URL, mailbox, list name, and external identifier as environment-specific or fixed by design.
3. Identify every connector and the role responsible for configuring its destination connection.
4. Write a version number and release note that names the requirement and the change.
5. Create a pre-deployment checklist: solution contents, dependency review, test data, permissions, and approval.
6. Create a post-deployment checklist: connection status, smoke tests, run history, user access, and monitoring owner.
7. Define a rollback condition and who may stop the release. Do not perform an actual production deployment for this exercise.

## Independent practice

Prepare a release plan for a flow that sends a weekly synthetic summary. Include an environment variable for the recipient group, a connection reference, tests for an empty dataset, and a rollback step if the flow sends an incorrect message.

## Knowledge check

1. Why keep development and production environments separate? **Answer:** to limit risk and validate changes before users depend on them.
2. What belongs in an environment variable? **Answer:** a value that legitimately differs by environment, such as a destination identifier.
3. Should credentials be committed to Git? **Answer:** no.
4. What should a smoke test verify? **Answer:** the released component starts, connects to the expected service, and produces a safe, observable result.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| Import fails on a missing dependency | Solution package does not include or reference a required component | Review dependencies and package the required components |
| Flow imports but cannot run | Connection reference is not configured or lacks permission | Configure the approved destination connection and test with an authorised account |
| Test points to production data | Environment-specific value was hard-coded | Replace it with an approved environment-specific configuration |
| Rollback is unclear | Release did not record the previous known-good state | Version the release and document the recovery owner and trigger |

## Assessment and evidence

Submit the component inventory, environment map, configuration register, release checklist, version note, smoke-test plan, and rollback plan. Pass when every environment-specific value and connection has an owner and the release can be stopped safely.

## Sources

- [Power Platform ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Solution concepts](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Environment variables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)

## Accessibility and portfolio reflection

Make release checklists readable and usable with a keyboard. Record owner, date, and outcome for each check. Include a release plan, not a claim that an environment was deployed if it was not.
