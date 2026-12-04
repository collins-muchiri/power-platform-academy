# Module 09: Robotic Process Automation

**Level:** advanced  
**Estimated time:** 3 to 5 hours  
**Prerequisites:** Modules 05 and 07; a repeatable desktop process  
**Track:** Automation Engineer, Pro Developer  
**Verification:** Microsoft Learn sources checked 4 December 2026. Desktop flow licensing, supported operating system, and machine requirements must be verified for each environment.

## Why this matters

Desktop automation imitates user interaction with a graphical interface. It can be useful when a system has no suitable API or connector, but a screen layout change can break the automation. Prefer a supported API or connector when it meets the requirement and security policy.

## Learning outcomes

1. Map a repetitive desktop task as inputs, visible states, decisions, and outputs.
2. Identify steps that depend on screen coordinates, timing, or unstable selectors.
3. Design a safe stop and recovery path when the screen differs from expectation.
4. Distinguish attended from unattended execution and list the machine and licensing assumptions.
5. Compare RPA with an API-based alternative using reliability, security, and operating cost.

## Concepts

An attended flow runs with an interactive user session. Unattended execution automates a machine session and has additional machine, identity, and licensing requirements. Microsoft documents that cloud-triggered desktop flows require a registered machine and an appropriate plan; unattended use requires process or unattended capacity. This module does not promise that a learner's personal device or tenant can run cloud-triggered RPA.

Avoid automating sign-in, security challenges, sensitive records, or actions that require human judgment. Do not store passwords in a flow. A robot should stop safely when the expected page or record is absent rather than continuing with a guessed target.

## Guided lab: local synthetic filing task

Use a local folder with fictional files named `APP-1042.txt` and `APP-1043.txt`. The exercise may be completed as a design without installing or running Power Automate for desktop.

1. Document the starting screen, the expected file pattern, and the destination folder.
2. Sketch the steps to open a file, confirm its ID, classify it, and move it to a matching folder.
3. Add guards for missing file, unexpected filename, duplicate destination, and unexpected dialog.
4. Mark each selector as stable or brittle. Replace fixed delays with a wait for a specific observable state where the tool supports it.
5. Define the log fields and stop condition. Do not log file contents or credentials.
6. Compare the design with a folder API or script alternative. State why RPA is or is not justified.
7. If a licensed lab is available, run against synthetic files only, then test a deliberately missing file.

## Independent practice

Review a fictional monthly report process. Identify three UI changes that could break the flow and describe a controlled failure response for each. State whether the process should be attended.

## Knowledge check

1. What makes UI automation brittle? **Answer:** changes to layout, selectors, timing, or interactive state.
2. When is an API preferable? **Answer:** when it provides the needed supported operation with clearer contract and control.
3. What is required before cloud-triggered desktop automation? **Answer:** a suitable work account, registered machine, connection, and appropriate licence and environment.
4. Should the flow continue when an expected screen is missing? **Answer:** no, it should stop safely and report the unexpected state.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| The wrong control is selected | Selector changed or was ambiguous | Stop, inspect the UI state, and update a stable selector |
| The flow continues before a page loads | Timing assumption | Wait for an observable control or state and set a timeout path |
| Cloud run cannot find a machine | Registration, connection, or environment issue | Check machine status and connection with the administrator |
| An unattended run is blocked | Licence, session, identity, or machine requirement is unmet | Check current prerequisites and licence assignment before retrying |

## Assessment and evidence

Submit the process map, selector risk table, API comparison, failure tests, and environment/licensing checklist. Pass when the process has an explicit stop condition, no credential is stored in the design, and RPA is justified against an alternative. Use only synthetic files in an executed demonstration.

## Sources

- [Power Automate for desktop requirements](https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements)
- [Trigger desktop flows from cloud flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows)
- [Run unattended desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows)

## Accessibility and portfolio reflection

Ensure status and stop messages can be read without colour. Describe manual operator steps and include a text alternative for any screen map. Record which checks were designed versus executed.
