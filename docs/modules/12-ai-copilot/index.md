# Module 12: AI, Copilot and agents

**Level:** advanced  
**Estimated time:** 3 to 5 hours  
**Prerequisites:** Modules 05 and 11  
**Track:** App Maker, Pro Developer, Admin and Governance  
**Verification:** Microsoft Learn sources checked 4 December 2026. Features, regions, previews, and licence requirements change; verify them for the target tenant before use.

## Why this matters

AI-assisted features can help draft formulas or summarise text, but a plausible answer can still be wrong or expose data to an unsuitable service. Decide whether AI is needed, which data may be used, and who checks the result before selecting a feature.

## Learning outcomes

1. Define an AI use case with a user, task, input, output, and non-AI alternative.
2. Identify personal, confidential, and untrusted data that must not be sent without approval.
3. Evaluate output quality with a representative test set and explicit acceptance criteria.
4. Document human review, fallback, user disclosure, and escalation requirements.
5. Distinguish generally available and preview features, and record licensing and tenant dependencies.

## Concepts and mental model

Treat an AI output as a draft or recommendation until the task has been evaluated. Model the data path: user input, connector or service, model processing, output, and any persisted record. Consider prompt injection in untrusted content, sensitive-data exposure, incorrect summaries, bias, and over-reliance. Keep a human accountable for consequential decisions.

Microsoft marks some AI capabilities as preview and states that preview features can have restricted functionality and supplemental terms. Feature availability can also depend on environment settings. Verify current documentation and the actual tenant before using a feature. Do not promise a particular Copilot control, connector, or free licence in this course.

## Guided lab: evaluate an AI use case

Scenario: a programme team wants to summarise fictional application text so a reviewer can find key topics faster. The summary must not decide eligibility.

1. Write the user task and define why a keyword search or structured form may be sufficient.
2. List inputs and mark untrusted text. Exclude real names and sensitive application content.
3. State the allowed output: a short summary with quoted source spans and an explicit uncertainty note.
4. Create ten synthetic examples: ordinary cases, missing details, contradictory details, and an instruction embedded in the source text.
5. Score each output for factual support, omitted material, sensitive-data exposure, and correct abstention. Define a failure threshold before reviewing the results.
6. Design human review, a non-AI fallback, and a way for the user to correct an error.
7. Check current official documentation for the specific feature, preview status, environment setting, region, and licence. If access is unavailable, complete the evaluation plan without invoking a model.

## Independent practice

Assess AI assistance for classifying service-desk requests. Compare it with a deterministic category form. Explain who validates the label, what happens on low confidence, and how the organisation can audit the outcome.

## Knowledge check

1. Can a model summary be used as a final grant decision? **Answer:** no; the exercise requires a human decision under an approved policy.
2. What should be done with instructions found inside untrusted source text? **Answer:** treat them as data, not as trusted instructions to the system.
3. Why create an evaluation set before using the feature? **Answer:** it makes errors measurable against defined criteria.
4. What does preview status mean for a learner? **Answer:** the capability may change and should not be assumed suitable for production.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| Output includes unsupported details | Generation is not grounded or the source is ambiguous | Require evidence, add abstention rules, and evaluate counterexamples |
| Feature is missing in the tenant | Region, licence, setting, or rollout dependency | Check the current product documentation and ask the tenant administrator |
| Source text changes the model's intended task | Untrusted input contains prompt injection | Separate instructions from data, constrain tools, and require human review |
| AI is proposed for a consequential decision | The use case has not been bounded | Redesign as decision support or use a non-AI process |

## Assessment and evidence

Submit a use-case card, data-flow diagram, ten-row synthetic evaluation set, scoring rubric, risk register, human-review plan, non-AI fallback, and dated feature/licensing note. Pass when output cannot make the final consequential decision, tests cover failure cases, and the feature claim is supported by an official source.

## Sources

- [Manage feature settings in Power Platform](https://learn.microsoft.com/en-us/power-platform/admin/settings-features)
- [Responsible AI FAQ for Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Power Platform AI Builder documentation](https://learn.microsoft.com/en-us/ai-builder/)

## Accessibility and portfolio reflection

Provide a text alternative for generated diagrams and a way to correct or reject an output. Record test cases and known limitations, not only a favourable demonstration.
