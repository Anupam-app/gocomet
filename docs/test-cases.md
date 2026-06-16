# Test Case Catalogue

## UI test cases (Part 1)

| ID | Name | Steps | Expected result |
|----|------|-------|-----------------|
| UI-01 | Valid login | Open login page → enter `Admin` / `admin123` → submit | URL contains `/dashboard`, Dashboard header visible |
| UI-02 | Invalid login | Open login page → enter `Admin` / wrong password → submit | Error alert shows "Invalid credentials" |
| UI-03 | Menu search (optional) | Log in → type `Admin` in side-menu search | Visible menu items reduce to the match |

Credentials are stored in `testdata/ui-credentials.json`.

## API test cases (Part 2)

Authored declaratively in `testdata/api-testcases.yaml`; each becomes its own test.

| Name | Method | Endpoint | Payload | Expected status | Assertions |
|------|--------|----------|---------|-----------------|------------|
| Get single user details | GET | `/api/users/2` | — | 200 | `data.id == 2`, `data.email != ""` |
| List users returns a page | GET | `/api/users?page=1` | — | 200 | `page == 1`, `data.length > 0` |
| Create a user | POST | `/api/users` | `{name, job}` | 201 | `name == morpheus`, `job == leader` |
| Update a user | PUT | `/api/users/2` | `{name, job}` | 200 | `name == neo` |
| Unknown user returns 404 | GET | `/api/users/23` | — | 404 | — |

Plus explicit, code-first equivalents in `tests/api/users.spec.ts` demonstrating
direct use of the `ApiClient` and Playwright's `expect`.

## Assertion syntax

Supported operators: `==`, `!=`, `>`, `<`, `>=`, `<=`.
Paths may include array indices and `.length`:

```
response.data.length > 0
response.data.0.id == 2
response.page == 1
```
