# Welcome to Power Platform Academy

Learn to design, build, test and govern practical business applications and automated workflows. The academy is free-first, lab-first and designed for self-paced study or instructor-led cohorts.

## Start learning

1. Read the [learner contract](start/learner-contract.md).
2. Review [setup](start/setup.md), [environment readiness](start/environments.md) and [licensing guidance](start/licensing.md).
3. Begin with [Module 00: Orientation](modules/00-orientation/index.md).
4. Use the [interactive roadmap](tools/roadmap-app/index.html) to track progress.
5. Complete the [foundation quiz](tools/quiz-engine/index.html).

## Decision-first module notes

Start each module with the [14 one-page decision-first notes](DECISION_FIRST_NOTES.md). The notes pair plain-language explanations with optional formalism and practical Power Platform artefacts.

## Learning tracks

- App Maker
- Automation Engineer
- Pro Developer
- Admin and Governance

## Foundation modules

- [00 Orientation and safe setup](modules/00-orientation/index.md)
- [01 Data fundamentals](modules/01-data-fundamentals/index.md)
- [02 Canvas app foundations](modules/02-canvas-foundations/index.md)
- [03 Canvas UX and Power Fx](modules/03-canvas-ux/index.md)

## First end-to-end project

Build the [Staff and Attendance Management project](projects/staff-attendance/README.md) with synthetic staff, team, location and attendance data. The project is a learning specification, not a certified HR or payroll system.

## Course skill tree

```mermaid
flowchart TD
 A[00 Orientation] --> B[01 Data fundamentals]
 B --> C[02 Canvas apps]
 C --> D[03 Canvas UX and Power Fx]
 B --> E[04 Dataverse and model-driven apps]
 C --> F[05 Power Automate]
 F --> G[06 Approvals]
 G --> H[07 Reliability]
 E --> I[08 Integration]
 H --> J[09 RPA]
 I --> K[10 ALM]
 K --> L[11 Governance]
 L --> M[12 AI and Copilot]
 M --> N[13 Capstone]
```

## Learning principles

Every module connects a realistic work scenario to a mental model, guided build, practical task, assessment and evidence. Use synthetic data only. Verify tenant-specific access and licensing before attempting platform labs.

---

*Course site deployment is managed through the repository's GitHub Actions workflow.*
