# Testing

## Test Strategy

The POC currently uses manual functional tests at three levels:

1. Access behaviour verification
2. Direct Flask API verification
3. React end-to-end workflow verification

Automated test coverage is planned.

## Backend Test Matrix

| Test ID | Scenario | Expected Result | Status |
|---|---|---|---|
| API-001 | `GET /api/health` | HTTP 200 and status `ok` | Passed |
| API-002 | `GET /api/employees` | Migrated employees returned | Passed |
| API-003 | `GET /api/assessments` | Migrated assessments with employee data returned | Passed |
| API-004 | Valid assessment POST | HTTP 201 and generated Profile ID | Passed |
| API-005 | Duplicate Employee/Review Date | HTTP 409 `duplicate_assessment` | Passed |
| API-006 | Score greater than 10 | HTTP 400 `validation_error` | Passed |
| API-007 | Missing employee ID | HTTP 404 `employee_not_found` | Passed |
| API-008 | Missing required field | HTTP 400 with missing-field details | Implemented; automate later |
| API-009 | Invalid Review Status | HTTP 400 | Implemented; automate later |
| API-010 | Invalid date format | HTTP 400 | Implemented; automate later |

## Migration Test Matrix

| Test ID | Scenario | Expected Result | Status |
|---|---|---|---|
| MIG-001 | Employee import | Source employees inserted with preserved IDs | Passed |
| MIG-002 | Assessment import | Source assessments inserted with preserved IDs | Passed |
| MIG-003 | Missing employee reference | Import fails with clear message | Implemented |
| MIG-004 | Access date parsing | Date converted to date-only target value | Passed |
| MIG-005 | Optional text cleanup | Outer whitespace removed | Passed |
| MIG-006 | Score/rating reconciliation | Source mismatch corrected and counted | Passed |
| MIG-007 | Repeat import | Local database reset to baseline | Passed |

## Frontend Test Matrix

| Test ID | Scenario | Expected Result | Status |
|---|---|---|---|
| UI-001 | React loads | Application renders on Vite development URL | Passed |
| UI-002 | Flask connectivity | Header shows API Connected | Passed |
| UI-003 | Employee list | Employees display in a table | Passed |
| UI-004 | Employee search: Technology | Matching employees only; count updated | Passed |
| UI-005 | Assessment list | Assessment records display | Passed |
| UI-006 | Assessment search: Profile ID | Corrected record visible | Passed |
| UI-007 | Status filter | Draft or Final rows only | Passed |
| UI-008 | New assessment preview | Score and rating preview updates | Passed |
| UI-009 | Valid assessment save | Confirmation shown and summary refreshed | Passed |
| UI-010 | Duplicate assessment | Error remains on form; no record added | Passed |
| UI-011 | Score `11` | Browser blocks submission | Passed |
| UI-012 | Responsive layout | Basic responsive rules present | Partial |

## Important Verified Result

A migrated source assessment with scores `8`, `9`, and `8` is displayed as:

```text
Overall Score: 8.33
Overall Rating: Excellent
```

This verifies that the migrated backend calculation corrected inconsistent stored Access values.

## Planned Automated Tests

### Backend

- Unit tests for `calculate_score_and_rating`
- API tests for all routes
- Constraint tests
- Import reconciliation tests
- Error-contract tests

### Frontend

- Component rendering tests
- Filter tests
- Form validation tests
- API success/error tests
- Accessibility checks

### End-to-End

- Start application
- Select employee
- Create assessment
- Verify calculated result
- Verify duplicate rejection
- Verify saved summary row
