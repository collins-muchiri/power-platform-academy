# Power Apps implementation guide: Staff and Attendance Management

**Build target:** responsive canvas app for a small organisation with multiple teams and work locations  
**Data:** synthetic records only  
**Starter data source:** SharePoint Online lists, only where the organisation's Microsoft 365 tenant and connector entitlement permit their use  
**Alternative:** Dataverse when the organisation has the required environment and licensing. Confirm tenant eligibility before implementation.  
**Build status:** formula and screen blueprint. It is not an exported or tenant-tested .msapp package.

## 1. Architecture decision

Use a canvas app connected to four relational SharePoint lists for the first teaching build:

- Staff
- Teams
- Locations
- Attendance

The app is a user interface, not the security boundary. Grant users only the list permissions their role requires. Do not rely on hidden controls, filtered galleries or role variables to secure records.

For the starter build, store foreign keys as text IDs. This keeps the Power Fx examples portable and makes the data contract explicit. A production Dataverse implementation should use native relationships and security roles.

### Duplicate prevention

Create a single-line text column named `StaffDateKey` in Attendance. Set **Enforce unique values** to Yes. Create the value as `StaffID|yyyymmdd`, for example `STF001|20261102`.

The app checks for an existing key before saving to provide a friendly message. The unique data-source constraint is the final guard against two users submitting the same staff/date concurrently. A client-side LookUp alone is not sufficient.

SharePoint unique columns are indexed automatically and support single-line text. See the official [SharePoint list relationship and unique-column guidance](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-list-relationships-by-using-lookup-columns).

## 2. Create the data lists

Create the four lists in an approved SharePoint site. Use the exact internal column names below when possible. SharePoint may retain an internal name from the moment a column is created, even if its display name is later changed.

### Staff

| Column | Type | Required | Configuration |
|---|---|---:|---|
| Title | Single line text | Yes | Set to StaffID or use as display name |
| StaffID | Single line text | Yes | Enforce unique values |
| FullName | Single line text | Yes | Fictional display name |
| TeamID | Single line text | Yes | Must match Teams.TeamID |
| RoleTitle | Single line text | Yes | Job title |
| Active | Yes/No | Yes | Default Yes |

### Teams

| Column | Type | Required | Configuration |
|---|---|---:|---|
| Title | Single line text | Yes | Team name |
| TeamID | Single line text | Yes | Enforce unique values |
| TeamName | Single line text | Yes | Display name |
| Department | Single line text | Yes | Department |

### Locations

| Column | Type | Required | Configuration |
|---|---|---:|---|
| Title | Single line text | Yes | Location name |
| LocationID | Single line text | Yes | Enforce unique values |
| LocationName | Single line text | Yes | Display name |
| County | Single line text | Yes | Kenyan county |

### Attendance

| Column | Type | Required | Configuration |
|---|---|---:|---|
| Title | Single line text | Yes | Store StaffDateKey |
| AttendanceID | Single line text | Yes | Unique record ID |
| StaffID | Single line text | Yes | Must match an active Staff.StaffID |
| AttendanceDate | Date only | Yes | Date of attendance |
| Status | Single line text | Yes | Present, Absent, Late or Leave |
| LocationID | Single line text | Conditional | Required for in-person records |
| CheckInTime | Date and time | No | Only if the organisation adopts check-in tracking |
| StaffDateKey | Single line text | Yes | Enforce unique values |
| Notes | Multiple lines text | No | No medical or sensitive personal details |

Create indexes for fields used frequently in filters: AttendanceDate, StaffID, Status, TeamID and LocationID where applicable. Confirm list threshold and view requirements with the SharePoint administrator.

## 3. Connect the app

1. Open Power Apps Studio in the organisation's approved environment.
2. Create a blank canvas app. Choose Tablet layout for the initial guided build; make the layout responsive before release.
3. In Data, add the SharePoint connector and select the site containing the four lists.
4. Add Staff, Teams, Locations and Attendance as data sources.
5. Confirm that the signed-in test account can read and write only the records intended for its role.
6. Import the synthetic CSV fixtures from `labs/staff-attendance/data/` into the corresponding lists. Map each CSV column to the list column deliberately.
7. Confirm the app's data source names and actual column names. Adjust formulas if Power Apps displays different names.

Do not put a tenant URL, site ID, client secret, password or connection export in the repository.

## 4. App-level setup

Set the app's `OnStart` property:

```powerfx
Set(varCurrentUserEmail, Lower(User().Email));
Set(varToday, Today());
Set(varSelectedStaff, Blank());
Set(varSelectedAttendance, Blank());
Set(varSaveInProgress, false)
```

Run **App > Run OnStart** in Studio after editing. These variables support navigation and presentation only. They do not authorize access to records.

Use a consistent theme, visible focus, descriptive accessible labels, sufficient contrast and touch targets. Add a persistent connection/status message where appropriate. Avoid using colour as the only way to communicate attendance status.

## 5. Screen map and controls

| Screen | Main controls | Purpose |
|---|---|---|
| scrHome | buttons, daily count labels | Navigation and operational overview |
| scrStaffBrowse | txtStaffSearch, galStaff, btnNewStaff | Search and select staff |
| scrStaffDetail | labels, galStaffHistory, btnRecordAttendance | View one staff member and their history |
| scrAttendanceForm | cmbStaff, dpAttendanceDate, ddStatus, cmbLocation, txtNotes, btnSaveAttendance | Record attendance |
| scrAttendanceBrowse | dpFilterDate, ddFilterStatus, galAttendance | Review and filter records |
| scrSummary | date selector, count labels | Reconcile summary counts with records |

Use descriptive control names as listed. If you choose different names, update the formulas accordingly.

## 6. Power Fx formulas

These examples assume the list and column names in this guide. They must be checked in Studio against the actual connector schema. Formula argument separators can vary with the app's authoring locale.

### scrHome

Set the Staff button `OnSelect`:

```powerfx
Navigate(scrStaffBrowse, ScreenTransition.Fade)
```

Set the Attendance button `OnSelect`:

```powerfx
Navigate(scrAttendanceBrowse, ScreenTransition.Fade)
```

For a small training dataset, a daily total label can use:

```powerfx
CountRows(
    Filter(
        Attendance,
        AttendanceDate = Today()
    )
)
```

Important: do not treat this CountRows pattern as a reliable all-record aggregate for a large SharePoint list. SharePoint delegation and row limits can make client-side totals incomplete. Use a tested server-side aggregation pattern, Dataverse or an approved reporting layer for production-scale totals.

### scrStaffBrowse

Set `galStaff.Items`:

```powerfx
SortByColumns(
    Filter(
        Staff,
        Active = true &&
        (
            IsBlank(txtStaffSearch.Text) ||
            StartsWith(FullName, txtStaffSearch.Text)
        )
    ),
    "FullName",
    SortOrder.Ascending
)
```

Set the gallery row `OnSelect`:

```powerfx
Set(varSelectedStaff, ThisItem);
Navigate(scrStaffDetail, ScreenTransition.Fade)
```

Set `btnNewStaff.OnSelect`:

```powerfx
NewForm(frmStaff);
Navigate(scrStaffEdit, ScreenTransition.Fade)
```

If you add a staff edit screen, create an Edit form named frmStaff, set its DataSource to Staff, and configure its Item property for New and Edit modes. Set the form's OnSuccess to notify the user and return to the directory. Set OnFailure to show frmStaff.Error. Do not expose staff administration to attendance recorders unless their data permissions permit it.

### scrStaffDetail

Set the history gallery `Items`:

```powerfx
SortByColumns(
    Filter(
        Attendance,
        StaffID = varSelectedStaff.StaffID
    ),
    "AttendanceDate",
    SortOrder.Descending
)
```

Set `btnRecordAttendance.OnSelect`:

```powerfx
Set(varSelectedStaff, varSelectedStaff);
Navigate(scrAttendanceForm, ScreenTransition.Fade)
```

### scrAttendanceForm

For this implementation, use the custom input controls and Patch formula below. Do not add an Edit form for the attendance submission path. If you later choose an Edit form instead, replace the custom Patch flow with SubmitForm and configure the form's OnSuccess and OnFailure properties.

Set `cmbStaff.Items`:

```powerfx
Filter(Staff, Active = true)
```

Set `cmbStaff.DisplayFields` to `["FullName"]` and `cmbStaff.SearchFields` to `["FullName", "StaffID"]`.

Set `ddStatus.Items`:

```["Present", "Absent", "Late", "Leave"]```

Set `cmbLocation.Items`:

```powerfx
Locations
```

Set `cmbLocation.DisplayFields` to `["LocationName"]`.

Set the Save button's `OnSelect`:

```powerfx
If(
    IsBlank(cmbStaff.Selected.StaffID),
    Notify("Select a staff member.", NotificationType.Error),
    IsBlank(dpAttendanceDate.SelectedDate),
    Notify("Select an attendance date.", NotificationType.Error),
    IsBlank(ddStatus.Selected.Value),
    Notify("Select an attendance status.", NotificationType.Error),
    IsBlank(cmbLocation.Selected.LocationID),
    Notify("Select a location.", NotificationType.Error),
    Set(
        varStaffDateKey,
        cmbStaff.Selected.StaffID & "|" &
        Text(dpAttendanceDate.SelectedDate, "[$-en-US]yyyymmdd")
    );
    If(
        !IsBlank(LookUp(Attendance, StaffDateKey = varStaffDateKey)),
        Notify(
            "An attendance record already exists for this staff member and date.",
            NotificationType.Warning
        ),
        Set(varSaveInProgress, true);
        IfError(
            Patch(
                Attendance,
                Defaults(Attendance),
                {
                    Title: varStaffDateKey,
                    AttendanceID: Text(GUID()),
                    StaffID: cmbStaff.Selected.StaffID,
                    AttendanceDate: dpAttendanceDate.SelectedDate,
                    Status: ddStatus.Selected.Value,
                    LocationID: cmbLocation.Selected.LocationID,
                    StaffDateKey: varStaffDateKey,
                    Notes: txtNotes.Text
                }
            ),
            Notify(
                "The record was not saved. Check your connection and permissions, then retry. " & FirstError.Message,
                NotificationType.Error
            ),
            Notify("Attendance saved.", NotificationType.Success);
            Reset(cmbStaff);
            Reset(dpAttendanceDate);
            Reset(ddStatus);
            Reset(cmbLocation);
            Reset(txtNotes);
            Navigate(scrAttendanceBrowse, ScreenTransition.Fade)
        );
        Set(varSaveInProgress, false)
    )
)
```

Set the Save button's `DisplayMode`:

```powerfx
If(varSaveInProgress, DisplayMode.Disabled, DisplayMode.Edit)
```

The unique SharePoint column remains essential. If another user saves the same key after this app's LookUp but before Patch, the server rejects the duplicate. The IfError branch must show a failed save, not a success message. Test this race condition with two sessions.

For an Absent or Leave record, the organisation may decide that LocationID is not required. If so, document that policy and change both the app validation and list requirements together. Do not silently relax one layer only.

### scrAttendanceBrowse

Set `ddFilterStatus.Items`:

```["All", "Present", "Absent", "Late", "Leave"]```

Set `galAttendance.Items`:

```powerfx
SortByColumns(
    Filter(
        Attendance,
        AttendanceDate = dpFilterDate.SelectedDate &&
        (
            ddFilterStatus.Selected.Value = "All" ||
            Status = ddFilterStatus.Selected.Value
        )
    ),
    "AttendanceDate",
    SortOrder.Descending
)
```

If users need a date range, add start and end date pickers and test the resulting filter for delegation. Keep the date predicate on the source column. Avoid wrapping source columns in Text, DateValue or other transformations inside Filter unless delegation has been verified.

### scrSummary

For the training dataset, status counts can be calculated against the selected date:

```powerfx
CountRows(Filter(Attendance, AttendanceDate = dpSummaryDate.SelectedDate && Status = "Present"))
```

Repeat for Absent, Late and Leave. Reconcile the four counts against the filtered attendance gallery. For larger datasets, do not assume CountRows over SharePoint returns a complete aggregate.

## 7. Error handling and delegation checks

- Keep formula-level error management enabled.
- Use IfError around writes and never show success until the write returns successfully.
- Use the form Error and OnFailure properties when using Edit forms.
- Inspect every delegation warning in Studio. Test with more rows than the app's configured data row limit.
- Prefer delegable predicates such as equality, StartsWith and supported Filter operations for SharePoint. Delegation support is connector- and expression-specific.
- Use Power Apps Monitor to inspect requests and failures.
- Test read, create and update permissions with separate role accounts.
- Treat a network failure as an unsuccessful write unless the app can confirm the server response.

Official references:
- [Connect to SharePoint from a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online)
- [Understand delegation in a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Power Fx Patch function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-patch)
- [Power Fx IfError function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror)
- [Canvas app forms and error handling](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-forms)

## 8. Acceptance test execution

Execute the existing scenarios in `labs/staff-attendance/test-cases.csv` and add the checks below. Record actual result, tester role, date, app version and evidence reference. Do not mark a test Passed until it has been run in the target tenant.

| ID | Additional scenario | Expected result |
|---|---|---|
| SA-11 | Two users submit the same StaffID and date at nearly the same time | Only one record is created; the second user receives a clear failure |
| SA-12 | User without write permission attempts to save | Save fails and no success notification appears |
| SA-13 | Search across a dataset larger than the row limit | Results are complete and no delegation warning affects the query |
| SA-14 | Inactive staff member is selected through a stale session | Save is blocked by the app and the data validation design |
| SA-15 | User opens the app on a narrow screen | Controls remain readable and usable without horizontal clipping |
| SA-16 | User switches to keyboard-only interaction | Focus order is logical and every action is reachable |

Test the app using synthetic data only. Store test evidence in an approved location and redact account names, tenant details and any personal information before contributing screenshots.

## 9. Release checklist

- [ ] Data source and connector eligibility confirmed by the tenant administrator.
- [ ] Four lists and column types match this guide.
- [ ] StaffID, TeamID, LocationID and StaffDateKey uniqueness configured.
- [ ] Permissions are enforced at the data source.
- [ ] All six screens are implemented and reviewed.
- [ ] Save failures never produce false success notifications.
- [ ] Duplicate race condition tested using two sessions.
- [ ] Delegation warnings reviewed and large-list behaviour tested.
- [ ] Keyboard, contrast, labels and responsive layout reviewed.
- [ ] All acceptance tests have actual results and evidence.
- [ ] Privacy, retention, support and ownership approved before real staff data is used.

## 10. Known limits and tenant verification

This repository contains the instructional blueprint, synthetic data and test plan. It does not contain a tenant-connected app, live SharePoint site, verified connector connection, exported `.msapp` file or completed tenant acceptance evidence.

The following require confirmation in the target tenant: available Power Apps entitlements, SharePoint connector access, environment policy, data loss prevention policy, user permissions, list configuration, regional settings and any organisation-specific attendance policy.
