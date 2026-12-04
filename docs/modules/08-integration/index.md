# Module 08: Integration and pro development

**Level:** advanced  
**Estimated time:** 4 to 6 hours  
**Prerequisites:** Modules 01 and 05, basic JSON and HTTP concepts  
**Track:** Pro Developer, Automation Engineer  
**Verification:** Microsoft Learn sources checked 4 December 2026. External connectors and API access may require paid services or administrator approval.

## Why this matters

An integration moves information across a boundary. Before connecting systems, identify what data is sent, who authenticates, what happens during a timeout, and whether the destination is authorised to receive that data. A custom connector wraps a REST API for Power Platform use; it does not make an unsafe API safe.

## Learning outcomes

1. Read an OpenAPI operation and identify method, path, request schema, response schema, and error codes.
2. Map a fictional application record to a documented JSON request without unnecessary fields.
3. Compare built-in, custom, and direct API patterns using security, support, and cost criteria.
4. Identify an authentication method and state where secrets must be stored.
5. Design timeout, retry, rate-limit, and failure behaviour for one operation.

## Concepts

An API contract defines the operation and data shape. Validate inputs before sending, use least-privileged authentication, and send only fields needed for the purpose. Never commit credentials or paste a bearer token into an expression. A custom connector can use supported authentication and connector policies. HTTP and custom connector licensing can differ from standard connector use; verify the exact plan and tenant rules before requiring one.

## Guided lab: mock grant registry

Use a local JSON example rather than a live service.

```json
{
  "application_id": "APP-1042",
  "programme_code": "COMMUNITY-2026",
  "status": "submitted"
}
```

1. Write a fictional `POST /applications` contract with required fields and response status.
2. Define a successful response and three errors: invalid data, unauthorised caller, and temporary service failure.
3. Decide which fields are necessary for the downstream service. Exclude names, contact details, and free-text notes.
4. Draw the boundary: source system, connector, API, and response. Mark the authentication owner and data classification.
5. Specify a timeout, rate-limit response, retry rule, and correlation ID. Do not retry an operation that may create a duplicate unless the API supports a stable idempotency key.
6. Review the design against the Microsoft custom connector overview. If the environment supports an authorised connector, build only with synthetic values; otherwise submit the contract and mapping.

## Independent practice

Choose a read-only public API or create a local mock. Map its response into a report field. Explain data minimisation, attribution, rate limits, error handling, and whether a built-in connector would meet the requirement.

## Knowledge check

1. What does OpenAPI describe? **Answer:** API operations and the request and response contract.
2. Why not place a secret in a flow expression? **Answer:** it may be exposed in source, run history, export, or shared access.
3. When is a custom connector appropriate? **Answer:** when an API is needed and a built-in connector does not meet the requirements, subject to security and licensing review.
4. When is retrying a POST unsafe? **Answer:** when repeating it can create a duplicate and the API has no idempotency protection.

## Troubleshooting

| Symptom | Likely cause | Response |
|---|---|---|
| API returns 400 | Request does not match schema or validation | Compare request fields and types with the operation contract |
| API returns 401 or 403 | Authentication or permission is wrong | Check the approved identity, scope, and API permission with the owner |
| API returns 429 | Rate limit reached | Respect the documented limit and backoff guidance |
| Response succeeds but data is wrong | Mapping or identifier assumptions are incorrect | Keep a field-by-field mapping and test representative synthetic values |

## Assessment and evidence

Submit the API contract, field mapping, threat note, failure matrix, test payloads, and licensing decision. Pass when every field has a purpose, authentication is not embedded in code, and retry behaviour matches the operation's side effects.

## Sources

- [Custom connectors overview](https://learn.microsoft.com/en-us/connectors/custom-connectors/)
- [Build custom connectors for Microsoft Power Platform](https://learn.microsoft.com/en-us/training/paths/build-power-platform-connector/)
- [Power Platform connector classification](https://learn.microsoft.com/en-us/connectors/connector-reference/connector-reference-premium-connectors)

## Accessibility and portfolio reflection

Provide a readable text table for diagrams, label every sample field, and make examples copyable without colour cues. Record which integration was mocked and what remains unverified.
