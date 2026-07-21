# Known Issues and Limitations

## 1. Database

### SQLite is POC-only

The current local database is SQLite. It is not the intended production data store.

**Planned resolution:** Replace it with Azure SQL Database and add controlled schema migrations.

### Import script is destructive

`import_access_data.py` drops and recreates all local POC tables.

**Impact:** Assessments created through the API are removed when the import is rerun.

**Mitigation:** Use the script only to reset local POC data. Replace it with a controlled migration utility before production use.

### No database migration framework

Schema changes are currently represented directly in SQLAlchemy models.

**Planned resolution:** Add a migration framework before production database work.

## 2. Security

### No authentication

The application currently has no user sign-in.

### No authorization

There are no role-based permissions for employee management, assessment editing, finalisation, or reporting.

### No production secret management

No production secrets are committed, but the application has not yet been wired to Azure configuration or a managed secret store.

## 3. API

### Limited write operations

Only assessment creation is implemented. Employee create/edit and assessment update/delete are not available.

### No pagination

Employee and assessment list endpoints return all rows.

**Impact:** This will not scale efficiently to a large production data set.

### Inconsistent central error handling

Assessment creation uses structured JSON errors, but a single central error-handler layer is not yet implemented.

### No API version prefix

Current routes use `/api/...` rather than a versioned path such as `/api/v1/...`.

## 4. Frontend

### Client-side filtering only

Search and status filtering occur in the browser after all rows are downloaded.

### Search is substring-based

Searching for `16` may match both Profile ID `16` and a date containing `16`.

**Planned resolution:** Add separate exact ID, employee, date, and status filters or server-side query parameters.

### Date display follows browser region

The API returns ISO date values, but an HTML date input may display them according to the user's regional settings.

### Score preview duplicates backend logic

React calculates a preview, while Flask calculates the authoritative result.

**Risk:** The two implementations could diverge if one changes without the other.

**Mitigation:** Keep Flask authoritative and add shared contract tests. Consider returning a preview from an API endpoint for complex future rules.

### Layout CSS was previously overwritten

Replacing `App.css` removed base layout styles more than once.

**Resolution:** A consolidated master stylesheet was created. Future component styles must be appended or separated into dedicated style files.

## 5. Reporting

### No production report output

The React Assessment Summary replaces the functional data view but does not yet reproduce:

- PDF output
- Print layout
- Department page grouping
- Page headers and footers
- Export actions

## 6. Data Quality

### Baseline employee count difference

The extracted POC data contained four employees although an earlier handoff listed five.

### Source calculation mismatch

At least one Access assessment contained stored calculated values inconsistent with component scores. The import corrected the target value and counted the correction.

### Sample/test records

Local data may include test assessments created during VBA, API, and React validation.

## 7. Delivery and Operations

- No automated CI workflow
- No production WSGI server configuration
- No Azure deployment configuration
- No monitoring or alerting
- No backup/restore runbook
- No production support documentation
- No performance/load test results
