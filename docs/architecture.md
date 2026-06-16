# Architecture

## Design goals

1. **One tool, two surfaces.** Playwright drives both browser and HTTP tests, so there is a single runner, report format, retry policy and CI configuration.
2. **Page Object Model for UI.** Selectors and interactions live in `framework/pages/`. A spec describes *intent*; a Page Object knows *how*. A UI change touches one file.
3. **Data over code for API.** Most API coverage is added by editing `testdata/api-testcases.yaml`, never by writing new TypeScript.
4. **Dependency injection via fixtures.** Specs ask for what they need (`loginPage`, `apiClient`) and receive ready-to-use, logged instances.

## Layers

```
spec  ──uses──>  fixture  ──provides──>  Page Object / ApiClient  ──uses──>  Logger
                                              │
                                              └── selectors / HTTP verbs / assertions
```

| Layer | Files | Responsibility |
|-------|-------|----------------|
| Tests | `tests/ui/*`, `tests/api/*` | Describe scenarios and expectations |
| Fixtures | `framework/fixtures/fixtures.ts` | Wire dependencies into specs |
| Page Objects | `framework/pages/*` | Encapsulate UI selectors + actions |
| API client | `framework/api/ApiClient.ts` | Reusable request methods + default headers |
| Assertions | `framework/api/assertions.ts` | Safe evaluator for declarative YAML assertions |
| Utils | `framework/utils/*` | Logging, JSON/YAML test-data loading |
| Config | `playwright.config.ts` | Projects, reporters, timeouts, base URLs |

## Why no `eval()` for assertions

Declarative assertions like `response.data.id == 2` are parsed into
`<path> <operator> <value>` and the path is resolved safely against the parsed
JSON body. Authored test data therefore can never execute arbitrary code.

## Error handling & reporting

- Actions and assertions carry descriptive labels, so failures read clearly.
- `trace: on-first-retry`, `screenshot: only-on-failure`, `video: retain-on-failure`.
- Reporters: `list` (console), `html` (rich, browsable), `json` (machine-readable).
- Retries: 2 on CI, 0 locally.
