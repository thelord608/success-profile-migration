# ADR 0001: Use React and Flask for the Migration POC

- **Status:** Accepted
- **Date:** 2026-07
- **Decision owners:** Project team

## Context

The existing application is a Microsoft Access front end containing forms, VBA, macros, queries, and reports. The target should be browser-based and compatible with Azure hosting.

## Decision

Use:

- React for the browser user interface
- Flask for REST APIs and business rules
- SQLAlchemy for data access

## Rationale

- The architecture matches an existing internal application pattern.
- React can replace Access forms and navigation.
- Flask can host business rules formerly implemented in VBA.
- REST endpoints separate the user interface from the data and rule layers.
- SQLAlchemy reduces direct coupling to one local database during the POC.

## Consequences

### Positive

- Clear separation of concerns
- Testable backend logic
- Browser access
- Incremental migration path
- Future Azure compatibility

### Negative

- Requires JavaScript and Python skills
- Requires deployment and operational tooling
- Access behaviours must be explicitly recreated
