---
id: pp-03-01
title: Input validation and user feedback
module: "03"
track: app-maker
level: beginner
estimated_minutes: 60
prerequisites:
  - pp-02-02
outcomes:
  - Define required-field and allowed-value rules for a form
  - Display a useful validation message before submission
  - Distinguish successful, failed and pending user actions
  - Test invalid and valid form submissions
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail
  - https://learn.microsoft.com/en-us/power-platform/power-fx/overview
preview_features: []
licence_required: "UNVERIFIED: needs tenant confirmation"
---

# Input validation and user feedback

## Why it matters

A form that accepts invalid attendance data creates downstream reporting and payroll risks.

## Validation model

```mermaid
flowchart TD
 A[User enters values] --> B[Client-side checks]
 B -->|Invalid| C[Explain what to fix]
 B -->|Valid| D[Submit to data source]
 D -->|Success| E[Confirmation]
 D -->|Failure| F[Error message and recovery]
```

## Guided practice

1. Identify required fields for an attendance record: staff, date and status.
2. Define allowed statuses: Present, Absent, Late and Leave.
3. Decide whether the app permits a future attendance date.
4. Define a duplicate rule for the same staff and date.
5. Add visible field labels and instructions.
6. Test missing values, invalid status, duplicate and valid submission.
7. Ensure errors are announced in text and are not communicated by colour alone.

## Power Fx concepts

Power Fx formulas are context-sensitive. A property formula should be checked against the actual control names, data source and function signatures in the current environment. Consult the official [Power Fx overview](https://learn.microsoft.com/en-us/power-platform/power-fx/overview).

## Practice task

Produce a validation matrix containing at least six scenarios.

**Acceptance criteria:** each invalid input has a corrective message; a successful save has a confirmation; failure does not silently discard the user's input.
