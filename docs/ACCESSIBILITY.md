# Accessibility and low-resource study

**Status:** learner guidance and design checklist. This page does not certify the course, a Power Platform product, or a learner's app as WCAG conformant.

The academy targets the principles and success criteria in WCAG 2.2 AA. A formal conformance claim requires appropriate automated and manual evaluation. The Power Platform product UI and tenant settings can change; verify the actual interface used for a project.

## Study with limited connectivity or hardware

- Download the repository or the lesson files when connectivity is available. Most lessons can be completed as diagrams, tables, local notes, or synthetic-data exercises without signing in to a tenant.
- The static course pages do not require a learner account. The interactive portal stores progress in the current browser, so use the repository progress materials for a portable record.
- Avoid downloading large datasets or installing desktop automation tools unless a module specifically requires them. Use the small synthetic fixtures in the repository.
- A live Power Platform build may require a suitable environment, account, connector entitlement, or licence. The module should say what is required and provide a paper or local alternative.
- Keep video optional when a written explanation and practice are available. Use captions and transcripts when supplied; report missing alternatives.

## Build accessible learning materials

- Use semantic headings in order and link text that describes its destination.
- Provide text descriptions for diagrams and charts. Do not use colour as the only way to indicate state or category.
- Keep tables simple, with clear column headings. Avoid very wide tables that require horizontal scrolling on a phone.
- Use readable code blocks and explain what the example does before asking learners to modify it.
- Describe expected outputs in text so a learner can compare results without relying on a screenshot.

## Test an app or flow

For each project, record the product and environment, date, input device, assistive technology, scenario, result, and known issue.

1. Navigate every screen and interactive control with a keyboard. Confirm visible focus and a logical order.
2. Check labels, required status, instructions, and error messages for every form field.
3. Review text and controls for sufficient contrast. Do not rely on colour alone for status.
4. Test a narrow viewport and zoom. Confirm that important controls remain visible and usable.
5. Use a screen reader where available. Record the screen reader, browser, tested page, and any announcement problem.
6. Make validation errors specific and preserve a safe path to correct the input.
7. Test the app's accessibility checker where supported, then inspect findings manually. An automated checker does not establish conformance.

The lesson pages provide proposed checks. Unless a project includes dated test evidence, do not claim that a screen reader, keyboard-only test, or formal WCAG audit has been completed.

## Report an access barrier

Open an issue with the page or module, the steps to reproduce, the browser or device where relevant, and the barrier observed. Do not include personal health information, private tenant details, or credentials. A text description is enough; a screenshot is optional.

## Sources

- [Accessibility in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessibility-checker)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
