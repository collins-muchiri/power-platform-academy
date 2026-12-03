---
id: pp-00-02
title: Environments, access and safe practice
module: "00"
track: all
level: beginner
estimated_minutes: 45
prerequisites:
  - pp-00-01
outcomes:
  - Distinguish a development environment from a production environment
  - Identify access and licensing questions requiring tenant confirmation
  - Apply safe-data rules to a learning lab
verified_on: "2026-12-03"
sources:
  - https://learn.microsoft.com/en-us/power-platform/admin/environments-overview
  - https://learn.microsoft.com/en-us/power-platform/admin/wp-security
preview_features: []
licence_required: false
---

# Environments, access and safe practice

## Why it matters

An environment is a boundary for apps, flows, data and administration. A learner should never assume that a trial, developer plan, connector or tenant policy is available.

## Mental model

```mermaid
flowchart TB
 L[Learner workstation] --> D[Development environment]
 D --> T[Testing and review]
 T -->|approved release| P[Production environment]
 D -. never copy real personal data .-> S[Synthetic sample data]
```

## Guided practice

1. Read the official [environment overview](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview).
2. Record whether you have a personal, training or organisational account.
3. Ask the tenant administrator which environments and connectors are approved.
4. Use the synthetic data in this repository only.
5. Do not enter real staff, beneficiary, health, financial or identity data into a learning tenant.

## Access checklist

- [ ] I know which account I am using.
- [ ] I have confirmed whether the environment is permitted for learning.
- [ ] I have not assumed a licence or connector is included.
- [ ] I have a reset plan for test data.
- [ ] I know where to report a suspected data exposure.

## Common failures

A missing menu, connector or environment may be a permission, region, policy or licensing issue. Do not infer the cause from a screenshot. Record the exact message and request tenant confirmation.

## Practice task

Complete a local environment readiness record without including account identifiers or tenant URLs.

**Acceptance criteria:** all unknown access and licensing details are explicitly marked for confirmation.
