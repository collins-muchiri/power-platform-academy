---
id: pp-02-02
title: Browse, select and edit records
module: "02"
track: app-maker
level: beginner
estimated_minutes: 75
prerequisites:
  - pp-02-01
outcomes:
  - Connect an approved data source to a canvas app
  - Display records in a gallery
  - Select a record and show its details
  - Describe the difference between local sample data and a connected source
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-data-connection
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-gallery
preview_features: []
licence_required: "UNVERIFIED: needs tenant confirmation"
---

# Browse, select and edit records

## Why it matters

A useful app helps people find the correct record quickly and understand which record they are changing. Clear browse and detail patterns reduce accidental updates.

## Guided build

1. Choose an approved data source available in your learning environment. A local CSV is suitable for data inspection but is not automatically a live Power Apps connector.
2. Import or create the synthetic Staff table using a supported method confirmed for your tenant.
3. Add a gallery to `scrStaff`.
4. Bind the gallery to the Staff data source.
5. Add labels for StaffID, FullName and TeamID.
6. Add a details screen or panel that displays the selected staff record.
7. Test with at least five synthetic staff rows.

## Mental model

```mermaid
flowchart LR
 A[Staff data source] --> B[Gallery items]
 B --> C[Selected record]
 C --> D[Details view]
 D --> E[User confirms next action]
```

## Formula concepts

- `Items` defines the records displayed by a gallery.
- `Selected` refers to the selected gallery record.
- `Text` controls display content for a label.
- `OnSelect` defines a behaviour when a user selects a control.

Exact formulas depend on the actual data source and control names. Do not paste a formula until you have confirmed those names.

## Test cases

| Test | Expected result |
|---|---|
| Open Staff screen | Staff list is visible |
| Select a row | Correct staff details appear |
| Empty data source | Helpful empty-state message appears |
| Long staff name | Text remains readable |

## Practice task

Add a staff details view and document how a user returns to the list.

**Acceptance criteria:** the selected record is unambiguous and empty states do not look like application failures.
