# Project Rules

Apply these rules to all changes in this repository.

## Angular and TypeScript

- Follow the existing Angular standalone-component, template, and stylesheet patterns.
- Do not create a new Angular app unless requested. When requested, default to a UI-only implementation with responsive layouts; add backend integration or other functionality only when explicitly requested.
- Keep changes focused and preserve existing behavior outside the requested scope.
- Use explicit TypeScript types and the repository's existing helpers; avoid `any`.
- Keep API URLs relative in application code. Configure local API hosts in `proxy.conf.json`.

## Data

- Do not add hard-coded sample business records to application code.
- Do not hard-code runtime data, credentials, or environment-specific configuration in backend code. Use the existing configuration mechanism and data store.
- Load company and transaction records from their configured APIs.
- Handle loading, empty, unsupported-response, and error states explicitly; do not silently substitute sample data.

## Existing code and change communication

- Before changing existing files or behavior, tell the user what will change and the expected impact.
- Preserve existing behavior and make the smallest safe change that satisfies the request.
- Get explicit approval before making breaking, destructive, or broad changes. Report the files and behavior changed when the work is complete.

## Templates and UI

- Use semantic HTML, accessible labels, and the Angular template control-flow conventions already in use.
- Keep list views bound to the component's data rather than duplicating records in templates.
- Preserve responsive behavior and existing visual patterns when changing screens.

## Tests and verification

- Keep tests focused on observable behavior and use `HttpTestingController` for HTTP interactions.
- Use minimal generated fixtures in tests; do not copy large static demo datasets into spec files.
- Run the focused spec for changed behavior, then run `npm run build`.
- Do not change unrelated tests or suppress failures unrelated to the requested change.

## Security and maintenance

- Never commit credentials, tokens, or other secrets.
- Surface API failures to the user rather than hiding them behind success-shaped fallbacks.
- Update directly related documentation when behavior or setup changes.
