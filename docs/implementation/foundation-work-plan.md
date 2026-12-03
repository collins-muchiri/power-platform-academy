# Foundation implementation work plan

## Delivery roles

| Role | Accountability | Review evidence |
|---|---|---|
| Learning architect | Curriculum sequence and outcomes | Lesson map and assessment coverage |
| Power Platform architect | Data model, formulas and platform accuracy | Technical review and tenant caveats |
| DevOps engineer | CI, documentation build and Pages | Workflow run links and build output |
| Instructional designer | Labs, diagrams, accessibility and media | Learner usability review |
| Project manager | Scope, schedule, risks and release gate | Daily status and decision log |

## Work packages

1. Repository infrastructure: lesson schema, content validator, quiz engine, expression simulator, roadmap improvements, templates and synthetic data.
2. CI: Python validation, strict MkDocs build, link validation and asset budget checks.
3. Publishing: enable Pages with GitHub Actions, deploy and verify the published URL.
4. Module 00: learning approach, environment readiness, safety and assessment.
5. Module 01: entities, keys, relationships, quality rules and assessment.
6. Module 02: canvas app anatomy, navigation, browse/detail pattern and assessment.
7. Module 03: validation, feedback, accessibility, responsive layout, delegation and assessment.
8. Project: Staff and Attendance requirements, data dictionary, app screen plan, test cases and synthetic data.
9. Release: run all checks, resolve blockers, accessibility review and publish release notes.

## Dependencies and risks

- Pages cannot deploy until repository Pages publishing is enabled.
- Power Apps labs depend on account, environment, connector and licensing conditions. Confirm them in the learner's tenant.
- Product navigation and feature details can change. Keep official source URLs and verification dates in each lesson.
- The repository should not contain real employee or beneficiary data.
- Do not advertise an app package as tested until it has been imported and exercised in a real environment.

## Definition of done

A work package is done only when its files are committed, linked from the documentation, reviewed against acceptance criteria and included in a passing quality build. Publishing is a separate gate from content completion.
