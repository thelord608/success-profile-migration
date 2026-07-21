# Requirements

## 1. Project Objective

Assess and demonstrate a practical method for migrating a Microsoft Access front end to a modern React and Flask application while preserving business rules, data integrity, and user workflows.

## 2. Functional Requirements

| ID | Requirement | Current Status |
|---|---|---|
| FR-001 | The system shall return a health status for operational checks. | Implemented |
| FR-002 | The system shall list migrated employees. | Implemented |
| FR-003 | Users shall be able to search employees by code, name, department, role, or email. | Implemented |
| FR-004 | The system shall list Success Profile assessments with employee details. | Implemented |
| FR-005 | Users shall be able to search assessments. | Implemented |
| FR-006 | Users shall be able to filter assessments by Draft or Final status. | Implemented |
| FR-007 | Users shall be able to create a new assessment. | Implemented |
| FR-008 | The system shall require an employee, review date, and three scores. | Implemented |
| FR-009 | Scores shall be whole numbers between 1 and 10. | Implemented |
| FR-010 | The backend shall calculate Overall Score. | Implemented |
| FR-011 | The backend shall calculate Overall Rating. | Implemented |
| FR-012 | Review Status shall be Draft or Final. | Implemented |
| FR-013 | The system shall reject an assessment for a missing employee. | Implemented |
| FR-014 | The system shall reject duplicate Employee/Review Date combinations. | Implemented |
| FR-015 | Users shall be able to create and edit employees. | Planned |
| FR-016 | Users shall be able to edit assessments. | Planned |
| FR-017 | Users shall be able to view assessment history for one employee. | Planned |
| FR-018 | Users shall be able to generate a printable/PDF summary. | Planned |
| FR-019 | Users shall authenticate before accessing production data. | Planned |
| FR-020 | Access roles shall be mapped to production authorization rules. | Planned |

## 3. Data Migration Requirements

| ID | Requirement | Current Status |
|---|---|---|
| MR-001 | Preserve Access employee and assessment IDs during the POC import. | Implemented |
| MR-002 | Convert Access dates into unambiguous date values. | Implemented |
| MR-003 | Preserve employee-to-assessment relationships. | Implemented |
| MR-004 | Trim accidental outer whitespace from optional text. | Implemented |
| MR-005 | Detect missing parent employees. | Implemented |
| MR-006 | Recalculate score and rating from component scores. | Implemented |
| MR-007 | Report source-to-target calculation differences. | Implemented |
| MR-008 | Produce a repeatable import summary. | Implemented |
| MR-009 | Support Azure SQL as the target database. | Planned |
| MR-010 | Provide migration reconciliation totals and exception reports. | Planned |
| MR-011 | Define a production cutover and rollback plan. | Planned |

## 4. Non-Functional Requirements

| ID | Requirement | Current Status |
|---|---|---|
| NFR-001 | Secrets shall not be stored in source control. | Partially implemented |
| NFR-002 | Production configuration shall use environment variables or managed configuration. | Planned |
| NFR-003 | Backend business rules shall be testable without the UI. | Partially implemented |
| NFR-004 | API errors shall use a consistent JSON format. | Implemented for assessment creation |
| NFR-005 | The application shall record operational and error logs. | Planned |
| NFR-006 | The application shall support automated build and test checks. | Planned |
| NFR-007 | The UI shall support keyboard-accessible forms and navigation. | Partially implemented |
| NFR-008 | The application shall support current enterprise browsers. | Planned validation |
| NFR-009 | Production data shall be protected in transit and at rest. | Planned |
| NFR-010 | The production system shall support backup and recovery. | Planned |
| NFR-011 | Database changes shall be managed through migrations. | Planned |
| NFR-012 | List endpoints shall support pagination for larger data sets. | Planned |

## 5. POC Assumptions

- Access CSV exports are trusted as controlled migration input.
- SQLite is acceptable only for local development.
- Sample POC data is not production data.
- Authentication is outside the current POC scope.
- The Flask backend is the authoritative business-rule layer.
- React score calculation is a user preview only.

## 6. Out of Scope for the Current POC

- Production hosting
- Azure SQL connectivity
- Single sign-on
- Role-based authorization
- Full audit history
- PDF reporting
- Employee write workflows
- Assessment update/delete workflows
- High-volume performance testing
- Production support procedures
