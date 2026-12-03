# Project: Staff and Attendance Management

**Status:** Foundation project specification and guided build.  
**Audience:** beginner app makers progressing to intermediate solution design.  
**Data:** synthetic only.  
**Platform:** Power Apps canvas app; connector and licensing eligibility must be confirmed for the learner's tenant.

## 1. Problem statement

A small multi-location organisation needs a controlled staff directory and daily attendance register. The first release should help authorised users find staff, record attendance and review daily records. It is not a payroll, biometric or HR case-management system.

## 2. Users and permissions

| Role | Intended capability |
|---|---|
| Attendance recorder | Find staff and create attendance records |
| Team supervisor | Review attendance for an authorised team |
| App owner | Maintain reference data and app configuration |
| Read-only reviewer | View permitted summaries |

Actual security must be enforced by the data platform and tenant configuration, not by hiding buttons in the app.

## 3. Scope

Included: staff directory, team and location references, daily attendance, status validation, duplicate prevention, basic filtering and summary counts.

Excluded: payroll calculation, biometric tracking, geolocation surveillance, leave entitlement calculation, disciplinary workflows and production identity integration.

## 4. Data model

```mermaid
erDiagram
 TEAM ||--o{ STAFF : contains
 STAFF ||--o{ ATTENDANCE : has
 LOCATION ||--o{ ATTENDANCE : records_at
 TEAM { string TeamID PK
 string TeamName
 string Department }
 STAFF { string StaffID PK
 string FullName
 string TeamID FK
 string Role
 boolean Active }
 LOCATION { string LocationID PK
 string LocationName
 string County }
 ATTENDANCE { string AttendanceID PK
 string StaffID FK
 date AttendanceDate
 string Status
 string LocationID FK
 time CheckInTime }
```

Business rule for version 1: one attendance record per StaffID per AttendanceDate. If shift-based attendance is later required, revise the key and requirements before implementation.

## 5. User journeys

1. Recorder opens the home screen and chooses Staff or Attendance.
2. Recorder searches the staff directory and confirms the selected staff member.
3. Recorder creates an attendance record for the selected date, status and location.
4. App validates required fields and duplicate rule before saving.
5. Supervisor filters attendance by date, team and status.
6. Reviewer sees totals and can inspect the underlying records they are authorised to view.

## 6. Suggested screens

- `scrHome`: navigation and daily totals.
- `scrStaffBrowse`: searchable staff gallery.
- `scrStaffDetail`: staff information and attendance history.
- `scrAttendanceForm`: staff, date, status, location and notes.
- `scrAttendanceBrowse`: filters and records.
- `scrSummary`: counts by status and date.

**Detailed implementation:** see the [Power Apps build guide](power-apps-build-guide.md) for list schemas, screen controls, Power Fx formulas, error handling, delegation checks and expanded acceptance tests.

## 7. Validation rules

- StaffID must reference an active staff record.
- AttendanceDate is required.
- Status must be Present, Absent, Late or Leave.
- LocationID is required for in-person records; document any remote-work rule before changing this.
- Prevent duplicate StaffID plus AttendanceDate.
- Check-in time is optional for Absent and Leave; required for Present and Late only if the organisation adopts that rule.
- Notes must not contain sensitive personal or medical details.

## 8. Power Fx implementation notes

Formula examples must be adapted to the actual data source, column names and control names. Do not assume a connector's delegation support.

Example for a status control's allowed values:

```powerfx
["Present", "Absent", "Late", "Leave"]
```

Example behaviour for a navigation button:

```powerfx
Navigate(scrStaffBrowse, ScreenTransition.Fade)
```

For duplicate prevention, perform a data-source-aware check using the chosen connector and enforce uniqueness at the data layer where supported. A client-only check is not a security or concurrency guarantee.

## 9. Build milestones

- M1: create reference tables and import synthetic data.
- M2: create navigation and staff browse screens.
- M3: create attendance form and validation.
- M4: create attendance browse and date/status filters.
- M5: create summary screen and verify totals.
- M6: execute tests, document limitations and prepare a demo.

## 10. Acceptance tests

| ID | Scenario | Expected result |
|---|---|---|
| SA-01 | Open staff directory | Six synthetic staff are available |
| SA-02 | Search Amina | STF001 is returned |
| SA-03 | Submit without staff | Submission is blocked with a clear message |
| SA-04 | Submit invalid status | Submission is blocked |
| SA-05 | Submit duplicate staff/date | Duplicate is prevented or routed to controlled conflict handling |
| SA-06 | Filter by Present | Only Present records are shown |
| SA-07 | Filter by date | Only records for selected date are shown |
| SA-08 | Open summary | Counts reconcile with filtered records |
| SA-09 | Keyboard-only navigation | All interactive controls are reachable and focus is visible |
| SA-10 | Data source unavailable | User sees a recoverable error and data is not falsely reported as saved |

## 11. Privacy and operational controls

Use least privilege, approved retention rules, secure data sources and auditable administration. Never store passwords, government identifiers, medical details or beneficiary case data in this learning project. Before real deployment, complete organisational security, privacy, records-management and legal reviews.

## 12. Evidence to submit

- Data dictionary and relationship diagram.
- Screen map.
- Test results with pass/fail and evidence.
- Known limitations and tenant-specific configuration notes.
- Short demo using synthetic data only.
