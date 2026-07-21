# Success Profile Migration POC

A proof of concept for migrating a Microsoft Access Success Profile application to a modern web stack built with React, Flask, and a relational database.

## Project Status

**Current status:** Working migration POC

The application currently supports:

- Employee listing and client-side search
- Success Profile assessment summary and filtering
- New assessment creation
- Automatic overall score and rating calculation
- Score range validation
- Draft and Final review statuses
- Duplicate employee/review-date prevention
- Employee foreign-key validation
- Access CSV import into a local SQLite database
- React-to-Flask API communication
- Git-based version control

SQLite is used only for local proof-of-concept development. Azure SQL Database is the intended production data store.

## Background

The source Microsoft Access application contains:

- Tables and relationships
- Bound forms
- VBA event procedures and business rules
- Queries
- Reports
- Named macros
- An `AutoExec` startup macro

The POC demonstrates that Access functionality can be analysed, documented, and incrementally converted into a maintainable web application.

## Architecture

```mermaid
flowchart TD
    A[Microsoft Access POC] --> B[CSV and object-definition export]
    B --> C[Python import and data-quality checks]
    C --> D[(SQLite - local POC)]
    D --> E[Flask REST API]
    E --> F[React SPA]
    E -. Future .-> G[(Azure SQL Database)]
    F -. Future .-> H[Azure Web App / Static Web hosting]
```

### Current Runtime

```text
React SPA
    |
    | HTTP / JSON
    v
Flask REST API
    |
    +-- Business-rule services
    +-- SQLAlchemy models
    +-- SQLite local database
```

## Technology Stack

### Backend

- Python 3.12
- Flask
- Flask-SQLAlchemy
- SQLAlchemy
- SQLite for local POC development

### Frontend

- React
- Vite
- JavaScript
- CSS

### Source and Delivery

- Microsoft Access 2016
- Git and GitHub
- Azure SQL Database and Azure hosting are planned

## Repository Structure

The repository is currently being moved toward the following structure:

```text
success-profile-migration/
├── README.md
├── docs/
├── backend/
│   ├── app.py
│   ├── assessment_service.py
│   ├── extensions.py
│   ├── models.py
│   ├── import_access_data.py
│   ├── requirements.txt
│   ├── data/
│   └── instance/
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

See [Target Project Structure](docs/target-project-structure.md) for the planned production-oriented layout.

## Quick Start

### Prerequisites

- Python 3.12 or later
- Node.js 24 LTS or a compatible supported version
- npm
- Git
- Visual Studio Code or another editor

### 1. Clone the repository

```powershell
git clone https://github.com/thelord608/success-profile-migration.git
cd success-profile-migration
```

### 2. Configure and run the backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

The Access-exported CSV files are intentionally not committed. Place them at:

```text
backend/data/source/tblEmployees.csv
backend/data/source/tblSuccessProfiles.csv
```

Import the source data:

```powershell
python import_access_data.py
```

> **Warning:** `import_access_data.py` drops and recreates the local POC database. Do not run it against a production database.

Start Flask:

```powershell
python -m flask --app app run --debug
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 3. Configure and run the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Vite proxies `/api` requests to the local Flask server.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Confirm API availability |
| `GET` | `/api/employees` | Return employees |
| `GET` | `/api/assessments` | Return assessments with employee details |
| `POST` | `/api/assessments` | Validate, calculate, and create an assessment |

## Business Rules

The migrated application currently enforces the following rules:

1. Leadership, Technical, and Communication scores must be whole numbers between 1 and 10.
2. Overall Score is the average of the three scores, rounded to two decimal places.
3. Overall Rating is derived from the unrounded average:
   - `>= 8`: Excellent
   - `>= 6`: Strong
   - `>= 4`: Average
   - `< 4`: Needs Improvement
4. Review Status must be `Draft` or `Final`.
5. The selected employee must exist.
6. An employee cannot have two assessments on the same Review Date.
7. Overall Score and Overall Rating are calculated by the backend and are not trusted from the client.

## Access-to-Web Mapping

| Microsoft Access | Web Application |
|---|---|
| `frmMainMenu` and macros | React navigation |
| `frmEmployees` | Employee Management page |
| `frmSuccessProfiles` | New Assessment page |
| `qrySuccessProfileSummary` | Assessment REST endpoint and summary table |
| VBA score calculation | Python assessment service |
| Validation rules | React form validation, Flask validation, and database constraints |
| Referential integrity | SQL foreign key |
| Composite unique index | SQL unique constraint |
| Access report | React summary view; printable/PDF output is planned |

More detail is available in [Access-to-Web Mapping](docs/access-to-web-mapping.md).

## Data Migration Behaviour

The import process currently:

- Preserves Access AutoNumber IDs
- Converts Access date/time values to ISO-compatible date values
- Trims outer whitespace from optional text
- Validates employee references
- Recalculates Overall Score and Overall Rating
- Reports corrected calculation mismatches
- Recreates the local SQLite POC database

A source assessment with an incorrect stored score and blank rating was corrected during migration by recalculating the authoritative result from its component scores.

## Current Limitations

- SQLite is not the production database.
- Authentication and role-based authorization are not implemented.
- Employee create/edit endpoints are not implemented.
- Assessment update/delete endpoints are not implemented.
- Reporting is a web summary only; PDF/print output is deferred.
- Pagination and server-side filtering are not implemented.
- Automated test coverage is not yet complete.
- Azure deployment and Azure SQL connectivity are not yet implemented.
- The source CSV files are excluded from Git and must be supplied separately.
- Date display may follow the browser's regional format even though the API uses ISO dates.

See [Known Issues and Limitations](docs/known-issues.md).

## Documentation

- [Architecture](docs/architecture.md)
- [Requirements](docs/requirements.md)
- [Access-to-Web Mapping](docs/access-to-web-mapping.md)
- [Migration Log](docs/migration-log.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Testing](docs/testing.md)
- [Known Issues and Limitations](docs/known-issues.md)
- [Roadmap](docs/roadmap.md)
- [Target Project Structure](docs/target-project-structure.md)
- [Architecture Decisions](docs/decisions/)

## Next Milestones

1. Refactor the Flask backend into an application package with Blueprints.
2. Separate frontend pages, API services, reusable components, and styles.
3. Add automated backend and frontend tests.
4. Add configuration through environment variables.
5. Add GitHub Actions for build and test validation.
6. Replace SQLite with Azure SQL Database.
7. Add authentication and authorization.
8. Deploy the application to Azure.
9. Add operational logging, monitoring, and production runbooks.

## Repository Safety

The repository intentionally ignores:

- Python virtual environments
- `node_modules`
- Local SQLite databases
- Access-exported CSV data
- Environment files and secrets
- Build output
- Temporary backup files

Never commit passwords, tokens, Azure connection strings, or production data.

## Licence

No open-source licence has been assigned. Treat this repository as a project POC unless the repository owner explicitly selects a licence.
