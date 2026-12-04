# Module 04: Model-driven apps and Dataverse

**Level:** intermediate  
**Estimated time:** 4 to 6 hours  
**Prerequisites:** Modules 01 and 02, basic relational data concepts  
**Track:** App Maker, Automation Engineer, Admin and Governance  
**Verification:** Microsoft Learn sources checked 4 December 2026. Environment access and licensing must be checked with the tenant administrator.

## Why this matters

A grant programme may need staff to review applications, record decisions, and see a history of changes. A model-driven app is useful when work is organised around relational records and forms, views, and generated navigation. The data design and Dataverse privileges determine what users can access. Hiding a button in an app does not secure a record.

## Learning outcomes

1. Convert a business scenario into an entity relationship diagram and data dictionary.
2. Identify candidate tables, primary names, required columns, and one-to-many relationships.
3. Sketch a model-driven app sitemap with a form and view for each user task.
4. Draft a role matrix that maps user tasks to table privileges and record scope.
5. Review a model for duplicate, missing, or overly sensitive fields before implementation.

## Concepts and mental model

Dataverse stores business records in tables. Columns describe records, and relationships connect records across tables. A model-driven app presents selected tables through forms, views, dashboards, and a site map. The app is generated from the data model and its components, so stable table design comes before navigation polish.

Separate three questions: which app can a person open, which table actions can they perform, and which records are in scope? Dataverse security roles combine privileges with access levels. A role can be assigned to a user or team. Use least privilege and test with a non-administrator account. Microsoft documents that app sharing depends on Dataverse table privileges and that users need appropriate roles for the app and its data.

## Worked example: grant review

Start with these tables: `Programme`, `Application`, `Review`, and `Decision`. An application belongs to one programme and can have several reviews. Each review records one reviewer, a date, a score, and a rationale. A decision records the final outcome and authorised decision maker. Keep applicant contact details out of this learning model unless the task requires them; the sample uses fictional identifiers.

```mermaid
erDiagram
  PROGRAMME ||--o{ APPLICATION : receives
  APPLICATION ||--o{ REVIEW : has
  APPLICATION ||--o| DECISION : receives
```

Before building, write the data dictionary, cardinality, required fields, validation rules, record owner, retention question, and sensitivity classification for each table. A diagram is not a substitute for a privacy or security review.

## Guided design lab

1. Open the [Staff and Attendance project brief](../../projects/staff-attendance/README.md) and identify its tables and user roles.
2. Draw a relationship diagram. Mark the direction and expected number of related records.
3. Add a data dictionary with a logical name, display name, type, required status, example, and validation rule for each field.
4. Sketch model-driven navigation for Staff, Teams, Locations, Attendance, and a dashboard. For each destination, name its user task.
5. Draft a role matrix for an attendance recorder, supervisor, and read-only reviewer. Treat create, read, update, and delete as separate decisions, then specify record scope.
6. Compare the draft with the project specification and record proposed changes.

If a Dataverse environment is unavailable, complete the same design on paper or in a local spreadsheet. Do not create a trial or enter real organisation data merely to finish this exercise.

## Independent practice

Design a model for a fictional community-grant process. Include programme, application, review, decision, and disbursement records. Provide two views that answer different user questions. State which roles can read or update each table and why. Include one rule preventing an invalid state transition, such as approving an application before required reviews exist.

## Knowledge check

1. Why design table relationships before the app sitemap? **Answer:** forms and navigation expose tasks over the data model; a weak model creates confusing or unsafe tasks.
2. Is hiding an edit button sufficient to stop an unauthorised update? **Answer:** no. Enforce privileges at the data and platform layer.
3. What is the difference between a table privilege and record scope? **Answer:** the privilege names an action; scope limits which records that action applies to.
4. Why test as a least-privileged user? **Answer:** an administrator can mask missing access configuration.

## Common failures and troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| A user opens the app but sees no records | Missing read privilege, view filter, or app access | Check role assignment, table privilege, ownership, and view criteria separately |
| The model repeats contact or programme details | Data is duplicated instead of related | Identify which record owns each fact and model a relationship |
| A role can update every record | Access scope is too broad | Reduce scope and repeat tests with separate accounts |
| A required field is unclear | The dictionary has a label but no rule | State validation, exception path, and responsible role |

## Assessment and completion evidence

Submit the diagram, data dictionary, navigation sketch, role matrix, and a one-page risk note. Pass when each relationship is labelled, every field has a type and requirement, every task maps to an app destination, and the role matrix distinguishes action from record scope. If a platform build is available, include evidence of the table, form, view, and role test using synthetic data. Do not claim tenant-level security testing from a paper prototype.

## Sources

- [Role-based security roles for Dataverse](https://learn.microsoft.com/en-us/power-platform/admin/database-security)
- [Sharing a model-driven app and assigning security roles](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [Create or edit a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-app)

## Accessibility and portfolio reflection

Give forms clear labels, logical grouping, and useful error text. Test keyboard operation and zoom at the prototype stage. Add the synthetic data model and a short rationale to your portfolio. State which access decisions still require an administrator.
