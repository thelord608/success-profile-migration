# Architecture

## Purpose

This document describes the source Microsoft Access application, the current migration POC architecture, and the intended production architecture.

## Source Application

```mermaid
flowchart TD
    M[AutoExec] --> N[frmMainMenu]
    N --> E[frmEmployees]
    N --> S[frmSuccessProfiles]
    N --> R[rptSuccessProfileSummary]

    E --> T1[(tblEmployees)]
    S --> T2[(tblSuccessProfiles)]
    T1 -->|1 to many| T2
    T1 --> Q[qrySuccessProfileSummary]
    T2 --> Q
    Q --> R
```

The Access application contains:

- Employee master data
- Employee assessment data
- A one-to-many Employee-to-Assessment relationship
- Form-level VBA
- Validation rules and database constraints
- A summary query and grouped report
- Macro-based navigation

## Current POC Architecture

```mermaid
flowchart LR
    CSV[Access CSV exports] --> I[Python import script]
    I --> DB[(SQLite)]
    DB --> ORM[SQLAlchemy Models]
    ORM --> API[Flask REST API]
    API --> UI[React SPA]
```

### Backend Responsibilities

- Data access through SQLAlchemy
- API response formatting
- Input validation
- Employee existence validation
- Duplicate assessment prevention
- Authoritative score and rating calculation
- Data-import quality checks

### Frontend Responsibilities

- Navigation
- Employee list and search
- Assessment list and filters
- New assessment form
- Immediate client-side validation
- Non-authoritative score preview
- API success and error presentation

## Intended Production Architecture

```mermaid
flowchart TD
    U[User Browser] --> W[React Web Application]
    W --> A[Flask REST API]
    A --> S[(Azure SQL Database)]
    A --> ID[Microsoft Entra ID / App Authentication]
    A --> M[Application Insights / Logging]
    CI[GitHub Actions] --> W
    CI --> A
```

## Trust Boundaries

- Browser input is untrusted.
- Flask validation is authoritative.
- Database constraints are the final integrity layer.
- Secrets must be supplied through protected environment configuration.
- Source and production data must not be committed to Git.

## Data Flow: Create Assessment

```mermaid
sequenceDiagram
    participant User
    participant React
    participant Flask
    participant Service
    participant Database

    User->>React: Enter employee, date, scores and notes
    React->>React: Validate required fields and score range
    React->>Flask: POST /api/assessments
    Flask->>Flask: Validate JSON and employee
    Flask->>Service: Calculate score and rating
    Service-->>Flask: Authoritative result
    Flask->>Database: Insert assessment
    Database-->>Flask: New Profile ID
    Flask-->>React: HTTP 201 with saved assessment
    React-->>User: Confirmation and refreshed summary
```

## Production Refactoring Direction

The Flask application should move toward:

- Application factory
- Blueprints grouped by API area
- Separate configuration classes
- Separate models and services
- Central error handling
- Automated tests

The React application should move toward:

- Pages
- Reusable components
- API service modules
- Custom hooks
- Feature-specific styles
- Environment-based configuration
