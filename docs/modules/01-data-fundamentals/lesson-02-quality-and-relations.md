---
id: pp-01-02
title: Relationships, validation and data quality
module: "01"
track: app-maker
level: beginner
estimated_minutes: 50
prerequisites:
  - pp-01-01
outcomes:
  - Validate foreign-key references in sample records
  - Classify completeness, uniqueness, validity and consistency defects
  - Specify a duplicate-attendance prevention rule
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro
preview_features: []
licence_required: false
---

# Relationships, validation and data quality

## Why it matters

Data quality determines whether attendance totals and operational decisions can be trusted. Validation rules make errors visible before they become reporting problems.

## Guided practice

Use the synthetic CSVs under `labs/staff-attendance/data/`.

1. Count staff rows and unique StaffID values.
2. List attendance records with an unknown StaffID.
3. List records with a status outside Present, Absent, Late or Leave.
4. Identify duplicate StaffID plus AttendanceDate combinations.
5. Decide whether multiple shifts are in scope. If not, enforce one daily attendance record per staff member.
6. Document how corrections are authorised and audited.

## Predict the result

If a record references StaffID `STF999` but that ID does not exist, the record should fail referential validation. It should not create a new staff record automatically.

## Diagram: validation pipeline

```mermaid
flowchart TD
 A[Input row] --> B{Required fields present?}
 B -- No --> X[Reject with field message]
 B -- Yes --> C{Staff key exists?}
 C -- No --> Y[Reject unknown staff]
 C -- Yes --> D{Status is allowed?}
 D -- No --> Z[Reject invalid status]
 D -- Yes --> E{Duplicate business key?}
 E -- Yes --> R[Review duplicate]
 E -- No --> F[Accept for processing]
```

## Practice task

Write five test cases: valid row, missing staff key, unknown staff key, invalid status and duplicate daily attendance.

**Acceptance criteria:** each test has input condition, expected result and observed result.
