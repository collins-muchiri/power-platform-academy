---
id: pp-02-01
title: Canvas app anatomy and first screen
module: "02"
track: app-maker
level: beginner
estimated_minutes: 60
prerequisites:
  - pp-01-01
outcomes:
  - Describe the role of screens, controls, properties and data sources
  - Sketch a two-screen app navigation flow
  - Build a basic browse screen in an available Power Apps environment
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started
  - https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-gallery
preview_features: []
licence_required: "UNVERIFIED: needs tenant confirmation"
---

# Canvas app anatomy and first screen

## Why it matters

A canvas app is a user interface designed around a task. The screen layout should follow the user's workflow, not the order in which controls are discovered.

## Mental model

```mermaid
flowchart LR
 U[User action] --> S[Screen]
 S --> C[Control]
 C --> P[Property and formula]
 P --> D[Data source]
 D --> C
```

## Guided build

This lab requires access to an approved Power Apps environment. Licensing and connector eligibility vary; confirm them with your tenant administrator before starting.

1. Review Microsoft's [canvas app getting started guide](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started).
2. Create a new canvas app using the current maker experience available to your account.
3. Add a screen named `scrHome`.
4. Add a title label and two navigation buttons: Staff and Attendance.
5. Add a second screen named `scrStaff`.
6. Add a back button and a heading.
7. Set the Staff button's `OnSelect` property to `Navigate(scrStaff, ScreenTransition.Fade)`.
8. Test navigation in preview mode.

## Formula anatomy

`Navigate(scrStaff, ScreenTransition.Fade)` calls a behaviour function. The first argument is the destination screen; the second controls the transition.

## Common failures

- Screen names in formulas must match the actual screen names.
- A control's visual text and its accessible label are different concerns.
- Do not assume the maker interface looks identical across tenants or product updates.

## Practice task

Sketch the Staff and Attendance navigation flow before building it.

**Acceptance criteria:** both routes work, back navigation works, and every button has a meaningful accessible name.
