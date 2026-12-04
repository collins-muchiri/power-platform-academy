# Module 13: Capstone

**Level:** integrative  
**Planning estimate:** 20 to 30 hours for a bounded project; validate with a learner cohort  
**Prerequisites:** Modules 00 to 11; Module 12 is required only for an AI-enabled option  
**Track:** all tracks  
**Verification:** Microsoft Learn sources checked 4 December 2026. Any tenant deployment requires approval from its administrator and data owner.

## Purpose

The capstone demonstrates that you can turn a bounded work problem into a safe, testable, supportable solution. A polished interface alone is not sufficient. Your evidence must connect the requirement to the data model, user journey, controls, tests, and known limitations.

## Learning outcomes

1. Define a problem, users, exclusions, and measurable acceptance criteria.
2. Produce a data model, role matrix, workflow diagram, and component architecture.
3. Build or prototype a solution with a justified connector and licensing choice.
4. Test normal, invalid, permission, accessibility, and recovery paths using synthetic data.
5. Present deployment, support, security, privacy, and rollback decisions without overstating readiness.

## Choose a bounded project

Use one of the approved briefs: [Conservancy monitoring](../../capstones/conservancy-mrv.md), [Grant disbursement](../../capstones/grant-disbursement.md), [Jobs radar](../../capstones/jobs-radar.md), or [Service desk and RPA](../../capstones/service-desk-rpa.md). The [Staff and Attendance project](../../projects/staff-attendance/README.md) is a guided reference. Do not expand scope to payroll, biometric attendance, medical records, or real beneficiary decisions.

## Project stages

1. **Define:** write a one-page problem statement, users, out-of-scope items, assumptions, and success measures.
2. **Model:** draw an entity relationship diagram, data dictionary, user journey, role matrix, and connector/data-flow map.
3. **Plan:** choose a platform and alternative, document licence and environment prerequisites, and identify the data owner.
4. **Build:** implement one end-to-end user journey with synthetic fixtures. Record each deviation from the design.
5. **Verify:** test valid and invalid input, least-privileged access, keyboard use, readable errors, duplicate events, and service failure.
6. **Operate:** write deployment and rollback steps, owner and support contacts, retention assumptions, and a known-limitations list.
7. **Communicate:** prepare a short demo and a technical handoff suitable for the next maintainer.

If an environment or licence is unavailable, submit a working paper prototype, schema, flow specification, and test plan. Mark the platform build as not executed. Do not imply that screenshots or a local mock prove tenant security.

## Required deliverables

- Problem statement, user roles, and explicit scope exclusions.
- Data dictionary, relationship diagram, and synthetic data provenance note.
- Screen map, workflow diagram, connector list, and licence/environment checklist.
- Working prototype or clearly labelled design artefact.
- Test plan and results, including accessibility and recovery evidence.
- Security, privacy, retention, and AI risk notes where relevant.
- Deployment, monitoring, rollback, and user documentation.
- Known limitations, unresolved decisions, and a five-minute demonstration outline.

## Acceptance rubric

| Criterion | Points | Evidence |
|---|---:|---|
| Problem and measurable outcomes | 15 | Bounded brief and acceptance criteria |
| Data and architecture | 20 | Diagram, dictionary, connector map |
| Working journey and validation | 20 | Prototype and normal/invalid test results |
| Security, privacy, and licensing | 15 | Role, data, and environment decisions |
| Accessibility and usability | 10 | Keyboard, labels, contrast, and error checks |
| Reliability and reproducibility | 10 | Recovery, version, and deployment notes |
| Communication and limitations | 10 | Handoff, demo, and honest status |

**Pass:** 70 points or more, with at least half of the available points in every criterion and no unresolved critical security issue. A paper prototype may pass the design criteria but must be labelled as not platform-tested.

## Knowledge check

1. What evidence proves a requirement is implemented? **Answer:** a trace from acceptance criterion to a tested user journey and recorded result.
2. Does a successful app screen prove data security? **Answer:** no; test access at the platform and data layer with an appropriate account.
3. What should happen if the environment cannot be tested? **Answer:** report the limitation and provide a prototype and test plan without claiming deployment.
4. Why state exclusions? **Answer:** they prevent the learning prototype from being mistaken for an approved production system.

## Completion evidence

Submit a repository or folder containing the deliverables above, a README with setup and test instructions, and a change log. An instructor or peer should be able to follow the evidence from problem statement to test result. Use only synthetic data and provide source and licence details for any external material.

## Sources

- [Power Platform ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Role-based security roles for Dataverse](https://learn.microsoft.com/en-us/power-platform/admin/database-security)
- [Accessibility in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessibility-checker)

## Reflection

State which user need is met, what remains uncertain, what requires tenant approval, and what evidence would be needed before a real deployment.
