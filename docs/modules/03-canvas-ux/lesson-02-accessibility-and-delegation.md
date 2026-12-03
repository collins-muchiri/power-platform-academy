---
id: pp-03-02
title: Accessibility, responsive layout and delegation
module: "03"
track: app-maker
level: beginner
estimated_minutes: 70
prerequisites:
  - pp-03-01
outcomes:
  - Audit controls for keyboard and screen-reader usability
  - Apply responsive layout principles to a small canvas app
  - Explain delegation warnings and their impact on results
  - Record an accessibility and performance test
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessibility
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview
preview_features: []
licence_required: "UNVERIFIED: needs tenant confirmation"
---

# Accessibility, responsive layout and delegation

## Why it matters

A usable app must work for different users, devices and data volumes. Accessibility and query correctness are core quality attributes, not optional visual polish.

## Accessibility checklist

- Every input has a visible label and meaningful accessible name.
- Keyboard focus follows a logical order.
- Focus is visible.
- Colour is not the only way to communicate status.
- Text and controls have sufficient contrast.
- Error messages identify the field and explain correction.
- Layout remains usable at different window sizes.

## Delegation mental model

```mermaid
flowchart LR
 Q[App query] --> D{Can source execute query?}
 D -->|Yes| S[Source processes records]
 D -->|No| L[Only a limited local subset]
 S --> R[Expected matching result]
 L --> W[Potentially incomplete result]
```

A non-delegable query may process only a limited number of records locally. The applicable limit and function support depend on the data source and environment. Read the official [delegation overview](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview) and test with realistic data volumes.

## Guided practice

1. Navigate the app using only the keyboard.
2. Check that focus is visible and ordered.
3. Resize the app window and inspect clipped controls.
4. Inspect formula warnings in the maker experience.
5. Compare a small test dataset with a larger synthetic dataset.
6. Record any query that may not return all expected records.

## Practice task

Complete an accessibility and performance review with evidence and remediation notes.

**Acceptance criteria:** no critical keyboard trap; all interactive controls are labelled; delegation risks are documented and tested.
