# Migration Log

## Phase 1: Microsoft Access POC

### Completed

- Created employee master table.
- Created Success Profile assessment table.
- Added one-to-many employee/assessment relationship.
- Enforced referential integrity.
- Added unique EmployeeCode validation.
- Added unique Employee/Review Date index.
- Built employee and assessment forms.
- Added employee combo selection.
- Added Draft/Final status selection.
- Added VBA score and rating calculation.
- Added New, Save, and Close form actions.
- Built joined summary query.
- Built grouped summary report.
- Built Main Menu and named macros.
- Added `AutoExec` startup behaviour.
- Added Employee Dashboard and review-history query/subform as an exploratory Access pattern.

## Phase 2: Source Extraction

### Completed

- Exported Access form, report, query, macro, and VBA definitions.
- Exported table data to CSV.
- Generated object inventory.
- Created normalized migration source package.
- Documented business rules and object mapping.

### Findings

- The export contained four employees rather than the five originally expected.
- Access AutoNumber values did not correspond directly to employee-code sequence.
- One assessment had an incorrect stored Overall Score and blank Rating.
- Access date values required an explicit import format.
- Some optional text contained leading or trailing whitespace.

## Phase 3: Flask Backend

### Completed

- Created Python virtual environment.
- Added Flask health endpoint.
- Added SQLAlchemy integration.
- Imported employees into SQLite.
- Imported assessments into SQLite.
- Preserved source IDs.
- Added employee/assessment relationship.
- Added unique and check constraints.
- Moved score/rating logic into a reusable Python service.
- Added employee and assessment GET endpoints.
- Added assessment POST endpoint.
- Added structured API errors.
- Added duplicate, score, status, date, and employee validation.

### Migration Correction

The import detected a source assessment where component scores implied an Overall Score of `8.33` and Rating `Excellent`, while Access stored `0.00` and no rating. The migrated database stored the recalculated authoritative values.

## Phase 4: React Frontend

### Completed

- Created React/Vite application.
- Added Vite development proxy to Flask.
- Added API connectivity status.
- Added Employee Management page.
- Added employee search.
- Added Assessment Summary page.
- Added assessment search and status filter.
- Added New Assessment form.
- Added score preview.
- Added API validation-error display.
- Added responsive application layout.
- Added persistent master stylesheet after layout styles were accidentally overwritten.

## Phase 5: Validation

### Completed Tests

- Health endpoint returned HTTP 200.
- Employee endpoint returned migrated employee data.
- Assessment endpoint returned migrated assessment data.
- Corrected source calculation reached the React UI.
- Valid assessment creation returned HTTP 201.
- Duplicate assessment returned HTTP 409.
- Invalid API score returned HTTP 400.
- Missing employee returned HTTP 404.
- Browser rejected a score greater than 10.
- Employee and assessment search/filter behaviour was verified.

## Phase 6: Source Control

### Completed

- Created local Git repository.
- Added root `.gitignore`.
- Excluded virtual environments, `node_modules`, local databases, CSV source files, and secrets.
- Connected repository to GitHub.
- Resolved account/collaborator authentication issues.
- Pushed the working POC to the remote repository.

## Next Phase

- Establish documentation baseline.
- Refactor backend into an application package and Blueprints.
- Refactor frontend into pages, services, hooks, and reusable components.
- Add automated tests.
- Add environment configuration.
- Add CI.
- Replace SQLite with Azure SQL.
