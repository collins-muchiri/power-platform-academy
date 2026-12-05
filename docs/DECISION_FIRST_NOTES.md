# Decision-first one-page notes: Power Platform Academy

**Scope:** modules 00-13, covering Power Apps, Power Automate, integration, reliability, RPA, ALM, governance and the capstone.

**Design:** each module note is one page with a plain-language main lane and optional collapsible formalism. It starts from a real course artefact, explains the work decision, names the frequent wrong intuition and ends with evidence to produce.

**Implementation boundary:** the Staff and Attendance build guide is a formula and screen blueprint. It is not a tenant-tested app package. Learners must verify connector availability, environment policy and licensing with their administrator. Use synthetic data only.

## Module 00: Orientation and safe setup

**After this note, you can select a learning environment and identify its licensing and data boundaries.**

### Start with the artefact

Start with the environment-readiness checklist: account type, approved tenant, available connectors, region, licence and whether the app may use synthetic data. Record what is available before attempting a build.

### Main lane: plain language

The platform is a set of services with different permissions and licences. A learner can still complete a paper design when a tenant feature is unavailable.

**Common wrong intuition:** Having a Microsoft account does not mean every Power Apps or Power Automate feature is licensed.

**Produce:** environment checklist and an explicit lab execution status.

<details>
<summary>Optional formalism lane</summary>

Represent environment readiness as a dependency set E={identity, tenant, region, licence, policy, connector}. Mark each dependency verified, unavailable or unknown.

</details>

---

## Module 01: Data fundamentals

**After this note, you can model Staff, Teams, Locations and Attendance with stable keys and correct relationships.**

### Start with the artefact

Start with the actual Staff and Attendance project schema: Staff, Teams, Locations and Attendance. Each attendance record refers to one staff member, one date and one location. The build guide proposes a unique StaffDateKey such as STF001|20261102.

### Main lane: plain language

A data model describes what the organisation needs to remember and how records connect. The app screen is not the data model.

**Common wrong intuition:** A gallery filter or a hidden control is not a security boundary, and a lookup alone does not stop two people saving the same staff/date concurrently.

**Produce:** ERD, data dictionary and key-uniqueness test.

<details>
<summary>Optional formalism lane</summary>

Model Attendance -> Staff as many-to-one and enforce uniqueness on StaffDateKey at the data source. Use client-side lookup for friendly feedback and a server-side unique constraint for integrity.

</details>

---

## Module 02: Canvas app foundations

**After this note, you can design screens around the user's task rather than the control palette.**

### Start with the artefact

Start with the Staff and Attendance user journey: Home, Staff list, Staff detail, Attendance entry and confirmation. The course's verified navigation example is Navigate(scrStaff, ScreenTransition.Fade).

### Main lane: plain language

A screen is a place in a workflow. A control is useful only when its job in that workflow is clear.

**Common wrong intuition:** More screens and controls do not necessarily make an app easier to use.

**Produce:** screen map, navigation test and keyboard-accessible prototype.

<details>
<summary>Optional formalism lane</summary>

Treat screen navigation as a state transition. Define allowed destinations, required context and a return path for each user task.

</details>

---

## Module 03: Canvas UX and Power Fx

**After this note, you can prevent an invalid attendance record and show the user how to correct it.**

### Start with the artefact

Start with the attendance form's required values: StaffID, AttendanceDate and Status. Use allowed statuses Present, Absent, Late and Leave; add a duplicate check for the StaffDateKey before saving. A friendly pre-check should be paired with the unique constraint described in the project build guide.

### Main lane: plain language

Good feedback tells the user what failed, what to fix and whether the record was saved.

**Common wrong intuition:** A green success message does not prove that the data source committed the record.

**Produce:** validation matrix covering valid, blank, invalid, duplicate and failed-save cases.

<details>
<summary>Optional formalism lane</summary>

Use a guarded submit: validate required fields and allowed values, then submit; display success only after the form's success event and display recoverable errors on failure.

</details>

---

## Module 04: Dataverse and model-driven apps

**After this note, you can choose between a relational canvas build and a Dataverse model-driven option.**

### Start with the artefact

Start with the same Staff, Team, Location and Attendance entity model. Compare the SharePoint starter lists in the project build guide with a Dataverse design using native relationships and security roles.

### Main lane: plain language

The platform choice depends on data complexity, relational integrity, security and licence access, not on which maker screen looks familiar.

**Common wrong intuition:** Dataverse is not automatically the best or available choice for every tenant.

**Produce:** architecture decision record and entity relationship design.

<details>
<summary>Optional formalism lane</summary>

Compare options against relationship enforcement, row-level security, environment governance, connector support, licensing and operational ownership.

</details>

---

## Module 05: Power Automate foundations

**After this note, you can design a flow with a trigger, validation, idempotency and an observable result.**

### Start with the artefact

Start with the module's synthetic application-notification scenario. A new application ID triggers validation, status routing, message composition and a recorded outcome. Define the event key before designing the actions.

### Main lane: plain language

A flow is a process with a start, steps, branches and an observable finish. It must handle missing data and repeated triggers.

**Common wrong intuition:** One trigger event does not guarantee exactly one flow execution.

**Produce:** flow diagram, input/output table and duplicate-event test.

<details>
<summary>Optional formalism lane</summary>

Use an idempotency key such as application ID plus event type. Before a write or notification, check whether the effect has already been recorded; define retry and failure behaviour.

</details>

---

## Module 06: Approvals and orchestration

**After this note, you can translate an approval policy into explicit states and authorised transitions.**

### Start with the artefact

Start with the grant-review case: Draft, Submitted, Under review, More information required, Approved and Rejected. The course distinguishes Start and wait for an approval from Create an approval followed by Wait for an approval.

### Main lane: plain language

An approval action coordinates a decision. It does not establish who has authority or what evidence is sufficient.

**Common wrong intuition:** A timeout is not an approval, and an email recipient is not automatically an authorised decision maker.

**Produce:** state diagram, role-to-transition matrix and approve/reject/timeout tests.

<details>
<summary>Optional formalism lane</summary>

Model a finite-state workflow. Each transition has an actor, guard condition, timestamp, evidence and next state.

</details>

---

## Module 07: Reliability and monitoring

**After this note, you can separate transient failures from invalid inputs and design safe recovery.**

### Start with the artefact

Start with the Try, Catch and Finally flow pattern in the module. Identify the action that changes data, sends a message or creates a record. Decide which errors can be retried and which require a person.

### Main lane: plain language

A flow must make failure visible. Retrying an action is safe only when repeating it cannot duplicate a consequential effect.

**Common wrong intuition:** A retry policy cannot repair an invalid value, expired permission or incorrect mapping.

**Produce:** failure-path diagram, run history analysis and recovery runbook.

<details>
<summary>Optional formalism lane</summary>

Use scopes and run-after conditions to branch on success, failure and timeout. Keep correlation ID, failed action, safe error category and recovery owner in the log.

</details>

---

## Module 08: Integration and pro development

**After this note, you can define a minimum API contract and protect its data boundary.**

### Start with the artefact

Start with the module's local mock JSON: application_id APP-1042, programme_code COMMUNITY-2026, status submitted. Specify POST path, required fields, response and error codes before connecting a service.

### Main lane: plain language

An integration is a promise between two systems about data, identity and failure behaviour.

**Common wrong intuition:** A working HTTP request does not prove that the destination should receive all the fields sent.

**Produce:** OpenAPI-style contract and security/data-flow diagram.

<details>
<summary>Optional formalism lane</summary>

Define a request schema, response schema, authentication owner, timeout, rate limit and idempotency key. Send only data required for the downstream purpose.

</details>

---

## Module 09: Robotic Process Automation

**After this note, you can decide whether desktop automation is justified or a supported API is safer.**

### Start with the artefact

Start with the module's synthetic file task: APP-1042.txt and APP-1043.txt. List the expected window state, filename pattern, destination and safe stop condition. Compare the screen-based process with a folder/API alternative.

### Main lane: plain language

RPA imitates visible user actions. It is useful when no suitable supported API or connector exists, but it is sensitive to interface changes.

**Common wrong intuition:** A robot that continues after an unexpected screen is not resilient; it is guessing.

**Produce:** RPA suitability decision and controlled failure test.

<details>
<summary>Optional formalism lane</summary>

Model the process as a state machine with observable selectors, timeouts and stop states. Prefer an API when it offers a supported, stable contract.

</details>

---

## Module 10: Application Lifecycle Management

**After this note, you can prepare a release that can be tested, promoted and rolled back.**

### Start with the artefact

Start with the Staff and Attendance solution inventory: app, lists/tables, flows, connections and environment-specific values. Draft a release note and list the pre-deployment, post-deployment and rollback checks.

### Main lane: plain language

A solution that works in development still needs configuration and verification in test and production.

**Common wrong intuition:** Exporting an app is not a deployment strategy.

**Produce:** release inventory, environment map and rollback plan.

<details>
<summary>Optional formalism lane</summary>

Track solution version, dependencies, environment variables and connection references. Keep credentials outside source control and require a known-good rollback target.

</details>

---

## Module 11: Administration and governance

**After this note, you can limit each role and connector to the minimum needed for the process.**

### Start with the artefact

Start with the county-programme scenario's role matrix and data-flow diagram. Separate users, makers, owners, environment administrators and support responsibilities. Mark every connector and data classification.

### Main lane: plain language

Governance sets the boundaries for safe use. Hiding a button in an app does not enforce access to the underlying record.

**Common wrong intuition:** A maker role is not a universal permission, and an app filter is not access control.

**Produce:** role matrix, connector register and exception record.

<details>
<summary>Optional formalism lane</summary>

Apply least privilege at the data source and platform. Review connector classifications, environment policies, exception owner, expiry and support route.

</details>

---

## Module 12: AI, Copilot and agents

**After this note, you can evaluate an AI feature against a fixed set of cases before using its output.**

### Start with the artefact

Start with the module's ten synthetic application-summary examples, including blank details, contradictions and an instruction embedded in source text. Score factual support, omission, exposure and abstention.

### Main lane: plain language

Treat AI output as a draft. The business owner remains responsible for the decision, and the user needs a non-AI fallback.

**Common wrong intuition:** A fluent summary is not proof that the system understood the source or used it safely.

**Produce:** test set, scoring rubric, human-review path and feature-availability record.

<details>
<summary>Optional formalism lane</summary>

Define an evaluation set with expected evidence and failure criteria. Test prompt injection, untrusted content, data minimisation, confidence and human review separately.

</details>

---

## Module 13: Capstone

**After this note, you can defend an end-to-end solution from requirement through operation.**

### Start with the artefact

Start with the Staff and Attendance project or an approved capstone brief. Trace one user requirement through data model, screen, formula, flow, permission, test and support handoff.

### Main lane: plain language

A working-looking interface is only one part of a solution. The evidence must show that the process is correct, safe and maintainable.

**Common wrong intuition:** A prototype or screenshot does not prove tenant security, licensing, deployment or production readiness.

**Produce:** capstone dossier, test evidence and technical handoff.

<details>
<summary>Optional formalism lane</summary>

Traceability links each requirement to design, component, test and acceptance evidence. Record assumptions, exclusions, owner, rollback and unresolved dependencies.

</details>

---

## Cohort feedback and revision loop

No historical learner-question log was found in the current course repository. Existing project scenarios, synthetic data and community accountability mechanisms are not learner Q&A records.

After every cohort, capture a de-identified question with module, learner level, date, cohort and number of distinct learners raising the same idea. When at least two learners in one cohort ask an equivalent conceptual question, add a short FAQ or counterexample to the next note revision. Record the revision decision and date. Do not store learner identities or tenant information in the public course.
