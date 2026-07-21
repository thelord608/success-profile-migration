# Access-to-Web Mapping

## Object Mapping

| Access Object | Purpose | Migrated Equivalent | Status |
|---|---|---|---|
| `tblEmployees` | Employee master data | `Employee` SQLAlchemy model and `employees` table | Implemented |
| `tblSuccessProfiles` | Assessment data | `Assessment` SQLAlchemy model and `assessments` table | Implemented |
| Employee relationship | One employee to many assessments | SQL foreign key and ORM relationship | Implemented |
| `frmEmployees` | Browse and edit employees | React Employee Management page | Read-only list implemented |
| `frmSuccessProfiles` | Create/edit assessments | React New Assessment page | Create implemented |
| `frmMainMenu` | Application navigation | React header navigation | Implemented |
| `frmEmployeeDashboard` | Employee search and details | Employee search/list experience | Partially implemented |
| `sfrmEmployeeReviewHistory` | Employee assessment history | Employee-specific review history | Deferred |
| `qrySuccessProfileSummary` | Joined assessment summary | `GET /api/assessments` | Implemented |
| `qryEmployeeReviewHistory` | Employee assessment query | Future employee-assessment endpoint | Deferred |
| `rptSuccessProfileSummary` | Department-grouped report | React Assessment Summary | Partially implemented |
| `AutoExec` | Startup navigation | React default page | Implemented |
| Named macros | Open forms/reports and exit | React navigation and browser lifecycle | Implemented or not applicable |
| Form VBA | Calculation, save, new, close | React handlers and Flask services/routes | Partially implemented |

## Business-Rule Mapping

| Access Rule | Modern Rule | Enforcement Layer |
|---|---|---|
| Score between 1 and 10 | Whole-number scores from 1 to 10 | Browser, Flask, database check constraints |
| Overall Score calculation | Average of three scores | Python service |
| Overall Rating calculation | Threshold-based rating | Python service |
| `Draft` or `Final` status | Allowed status set | React select, Flask validation, database constraint |
| Employee must exist | Foreign-key relationship | Flask lookup and database foreign key |
| Unique Employee/Review Date | No duplicate review for the same date | Flask duplicate check and database unique constraint |
| Read-only calculated fields | Client cannot submit authoritative result | API ignores client calculation fields |
| Created date defaults | Created at insert time | SQLAlchemy model default |

## Navigation Mapping

```text
Access Main Menu
├── Employee Management
├── Success Profile Assessment
├── View Summary Report
└── Exit Application
```

```text
React Navigation
├── Employees
├── Assessments
└── New Assessment
```

A browser application does not require an explicit "Exit Application" action.

## Reporting Mapping

The Access report currently has a functional web replacement in the Assessment Summary table. The following report capabilities remain:

- Printable layout
- PDF generation
- Department grouping
- Page headers and footers
- Export controls

## Deferred Patterns

- Main-form/subform review history
- Assessment edit workflow
- Employee create/edit workflow
- PDF report output
- Access-style startup options
