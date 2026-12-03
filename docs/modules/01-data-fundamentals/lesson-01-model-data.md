---
id: pp-01-01
title: Model data before building an app
module: "01"
track: app-maker
level: beginner
estimated_minutes: 55
prerequisites:
  - pp-00-01
outcomes:
  - Identify entities and attributes in a business scenario
  - Define a stable primary key for each entity
  - Explain one-to-many relationships using a foreign key
  - Detect duplicate and incomplete records
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro
preview_features: []
licence_required: false
---

# Model data before building an app

## Why it matters

Poor data design creates duplicate staff, ambiguous attendance and reports that cannot be trusted.

## Scenario

A fictional community organisation needs a staff directory and daily attendance register. Use the synthetic CSV files in `labs/staff-attendance/data/`.

## Mental model

```mermaid
erDiagram
 STAFF ||--o{ ATTENDANCE : records
 TEAM ||--o{ STAFF : groups
 LOCATION ||--o{ ATTENDANCE : hosts
 STAFF {
  string StaffID PK
  string FullName
  string TeamID FK
 }
 ATTENDANCE {
  string AttendanceID PK
  string StaffID FK
  date AttendanceDate
  string Status
  string LocationID FK
 }
 TEAM {
  string TeamID PK
  string TeamName
 }
 LOCATION {
  string LocationID PK
  string LocationName
 }
```

## Guided build

1. Open `labs/staff-attendance/data/staff.csv`.
2. Identify the unique staff key. Do not use a person's name as a key.
3. Open `teams.csv` and identify the team key.
4. Confirm every Staff.TeamID exists in Teams.TeamID.
5. Inspect attendance rows and identify the staff and location references.
6. Write down rules for valid attendance statuses and dates.

## Data quality checks

- Unique key: no duplicate StaffID or AttendanceID.
- Referential integrity: every attendance StaffID exists in Staff.
- Completeness: required keys, dates and statuses are populated.
- Validity: status belongs to the agreed list.
- Consistency: date and status meanings are applied consistently.

## Common failures

Names are not stable identifiers. A blank team should not silently become a new team. A repeated attendance record for the same staff member and date needs a business rule, not an automatic assumption.

## Practice task

Create a data dictionary with field name, type, required flag, description and validation rule.

**Acceptance criteria:** all four entities have keys, relationships and at least three field-level validation rules.
