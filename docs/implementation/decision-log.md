# Foundation implementation decision log

| Decision | Rationale | Consequence |
|---|---|---|
| Use one synthetic Staff and Attendance scenario across Modules 00-03 | Reinforces cumulative learning and consistent terminology | Lessons and labs share IDs and business rules |
| Use official Microsoft Learn URLs | Product behaviour and availability change | Verify claims and dates before release |
| Mark licensing-dependent labs as tenant-confirmation required | Eligibility varies | No blanket free-access claim |
| Keep HTML tools offline-first | Supports low-bandwidth learners | No analytics or external service dependency |
| Treat the first project as a reproducible build specification | No tenant-specific app package has been tested here | Learners build and test in their own approved environment |
| Require a one-record-per-staff-per-day rule for v1 | Provides an explicit duplicate test | Shift-based attendance requires a revised data model |
| Enable Pages through repository settings | Deployment action returned a 404 because Pages was not enabled | Owner must select GitHub Actions as Pages source |
