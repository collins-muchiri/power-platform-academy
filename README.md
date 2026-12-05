# Power Platform Academy

An independent, free-first curriculum for designing, building, testing, and governing practical Microsoft Power Apps and Power Automate solutions. It supports self-study, instructor-led cohorts, and technical reference use. It is not an official Microsoft course or certification.

## Course websites

- [Interactive learner portal](https://collins-muchiri.github.io/power-platform-academy/)
- [Full MkDocs documentation](https://collins-muchiri.github.io/power-platform-academy/documentation/)

The portal provides course navigation and the interactive roadmap, quiz, and expression simulator. The documentation site contains the full lessons, project guides, setup notes, and references.

## Who should use this course

The course is for learners who want to plan and prototype business applications, workflows, integrations, and operational controls. It does not assume prior Power Platform experience. Some later labs require an approved work or school tenant and licences that may not be available to every learner. Each affected lesson describes a paper or local alternative.

## Decision-first module notes

Use the [14 one-page decision-first notes](docs/DECISION_FIRST_NOTES.md) before each module. They begin with the actual Staff and Attendance design, flow, API, release or governance artefact, explain the decision in plain language and provide optional formalism. Cohort feedback is captured without learner identifiers and repeated questions are added to the next revision.

## Learning outcomes

Learners progress from data and canvas app foundations to model-driven apps, automation, approvals, reliability, integrations, desktop automation, ALM, governance, AI evaluation, and an end-to-end capstone. By the end of the course, a learner should be able to:

- model a small business process and its data before building an app;
- create a usable app or a clearly documented prototype with validation and error states;
- design a flow with explicit success, rejection, and recovery paths;
- explain how access, connector choice, licensing, privacy, and accessibility affect deployment;
- provide tests, deployment notes, and a maintainable handoff for a synthetic-data project.

## Learning pathways

| Track | Suggested modules | Portfolio evidence |
|---|---|---|
| App Maker | 00-04, 06, 13 | Data model, accessible app prototype, test results |
| Automation Engineer | 00-01, 05-09, 13 | Flow design, failure handling, runbook |
| Pro Developer | 01, 04-05, 08-10, 13 | Integration contract, solution plan, release checklist |
| Admin and Governance | 00-01, 04, 07, 10-12, 13 | Role matrix, connector review, governance proposal |

These are study suggestions. Review the [module dependency map](docs/tracks/index.md) before skipping a foundation module.

## Start here

1. Read the [learner contract](LEARNER-CONTRACT.md).
2. Review [setup](docs/start/setup.md), [environments](docs/start/environments.md), and [licensing](docs/start/licensing.md).
3. Begin with [Module 00: Orientation](docs/modules/00-orientation/index.md).
4. Follow the [course roadmap](tools/roadmap-app/index.html) and use the [foundation quiz](tools/quiz-engine/index.html) for recall practice.
5. Build the [Staff and Attendance project](docs/projects/staff-attendance/README.md) with the synthetic data in `labs/staff-attendance/`.

Modules 04-13 now include guided instruction, a practical task, checks, troubleshooting, and completion evidence. A lesson design is not proof that a tenant build has been executed. Follow the verification status and access notes in each lesson.

## Course structure

00 Orientation, 01 Data fundamentals, 02 Canvas foundations, 03 Canvas UX, 04 Model-driven apps and Dataverse, 05 Power Automate, 06 Approvals, 07 Reliability, 08 Integration, 09 RPA, 10 ALM, 11 Governance, 12 AI and Copilot, and 13 Capstone.

The course has four role tracks and capstone briefs for conservancy monitoring, grant disbursement, service desk and RPA, and jobs radar. The Staff and Attendance project is a learning specification, not a certified HR, payroll, or production attendance system.

## Installation and local preview

The interactive portal is static HTML and can be previewed with Python:

```bash
python -m http.server 8000 --directory website
```

Open `http://localhost:8000`. To preview the full documentation site, install the pinned dependency ranges and run MkDocs:

```bash
python -m pip install -r requirements.txt
mkdocs serve
```

MkDocs serves the documentation at `http://127.0.0.1:8000`. The Pages workflow builds the portal at the site root and the MkDocs site under `/documentation/`.

## Assessment and portfolio

Each module states its objectives, practice task, knowledge check, and evidence requirements. Capstones are assessed against problem definition, data and architecture, implementation, security and licensing, accessibility, reliability, and communication. Quiz answers in the repository are for self-study; they do not provide formal certification.

## Repository map

| Path | Contents |
|---|---|
| `docs/modules/` | Lessons, assessments, and module guidance |
| `docs/projects/` | Staff and Attendance project specification and build guide |
| `docs/tracks/` | Role-based learning paths |
| `docs/start/` | Setup, environment, licensing, troubleshooting, and glossary |
| `docs/capstones/` | Applied capstone briefs |
| `labs/` and `assessments/` | Synthetic fixtures and assessment resources |
| `tools/` | Static roadmap, quiz, and expression simulator |
| `website/` | Interactive learner portal |
| `mkdocs.yml` | Documentation site configuration |
| `.github/workflows/` | Quality checks and GitHub Pages publication |

## Data, licensing, and product verification

Use synthetic data only. Do not commit credentials, tenant exports, real personal data, or confidential records. Connector availability, licensing, platform behaviour, and AI feature status can vary by tenant and change over time. Each Power Platform lesson links to official Microsoft sources and records a verification date; confirm current terms with the tenant administrator before a live build.

Core lessons include a paper or local design alternative where platform access is unavailable. Do not assume that a trial is available or that a premium connector is included in a learner's subscription.

## Accessibility

Review the [accessibility guide](docs/ACCESSIBILITY.md) before a lab. It provides keyboard, screen-reader, contrast, error-message, and low-bandwidth checks. The course has not been formally audited for WCAG conformance; report limitations honestly in project evidence.

## Testing and publication

Build the documentation locally with:

```bash
mkdocs build --strict
```

The Pages workflow runs the strict MkDocs build, checks that both site outputs exist, and publishes them together. Run repository quality checks before submitting a change. The interactive portal and full documentation are separate outputs and both should be checked after a release.

## Contributing and support

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [troubleshooting guide](docs/start/troubleshooting.md). Use GitHub issues for reproducible documentation, accessibility, or course-material problems. Do not include private tenant details in a public issue.

## Licence and attribution

See [`LICENSE`](LICENSE) for the code licence and [`LICENSE-CONTENT`](LICENSE-CONTENT) for course-content terms. Microsoft product names and marks belong to Microsoft Corporation. This independent project is not affiliated with or endorsed by Microsoft.
