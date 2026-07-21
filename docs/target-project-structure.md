# Target Project Structure

## Goal

Move the working POC into a modular structure without changing behaviour.

## Proposed Structure

```text
success-profile-migration/
├── README.md
├── .gitignore
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── architecture.md
│   ├── requirements.md
│   ├── access-to-web-mapping.md
│   ├── migration-log.md
│   ├── troubleshooting.md
│   ├── testing.md
│   ├── known-issues.md
│   ├── roadmap.md
│   └── decisions/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── extensions.py
│   │   ├── errors.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── employee.py
│   │   │   └── assessment.py
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── health.py
│   │   │   ├── employees.py
│   │   │   └── assessments.py
│   │   └── services/
│   │       ├── __init__.py
│   │       └── assessment_service.py
│   ├── scripts/
│   │   └── import_access_data.py
│   ├── tests/
│   │   ├── conftest.py
│   │   ├── test_health.py
│   │   ├── test_employees.py
│   │   ├── test_assessments.py
│   │   └── test_assessment_service.py
│   ├── data/
│   │   └── source/
│   ├── instance/
│   ├── run.py
│   ├── requirements.txt
│   ├── requirements-dev.txt
│   └── .env.example
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── layout/
    │   │   ├── employees/
    │   │   └── assessments/
    │   ├── pages/
    │   │   ├── EmployeesPage.jsx
    │   │   ├── AssessmentsPage.jsx
    │   │   └── NewAssessmentPage.jsx
    │   ├── services/
    │   │   ├── apiClient.js
    │   │   ├── employeeService.js
    │   │   └── assessmentService.js
    │   ├── hooks/
    │   │   ├── useEmployees.js
    │   │   └── useAssessments.js
    │   ├── styles/
    │   │   ├── base.css
    │   │   ├── layout.css
    │   │   ├── forms.css
    │   │   └── tables.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── package.json
    └── vite.config.js
```

## Backend Responsibilities by Folder

### `app/routes`

HTTP-specific behaviour:

- Read request
- Call service/model
- Return JSON and status code

### `app/services`

Business rules:

- Score and rating calculation
- Future assessment finalisation rules
- Future report logic

### `app/models`

Database schema and serialization.

### `scripts`

Controlled utilities that are not part of normal web requests.

### `tests`

Automated validation of behaviour.

## Frontend Responsibilities by Folder

### `pages`

Full-screen route/page composition.

### `components`

Reusable visual elements.

### `services`

HTTP calls and response handling.

### `hooks`

Reusable loading and state behaviour.

### `styles`

Stable shared styles separated by purpose.

## Refactoring Sequence

1. Create a feature branch.
2. Add tests around current behaviour.
3. Refactor the backend without changing routes.
4. Run tests and manual checks.
5. Refactor the frontend without changing visible behaviour.
6. Run build and manual checks.
7. Merge only when the working POC remains equivalent.
