# ADR 0002: Use SQLite for Local POC Development

- **Status:** Accepted for POC only
- **Date:** 2026-07

## Context

The POC needed a fast, local database to validate data import, relationships, API behaviour, and the React workflow before Azure SQL configuration was available.

## Decision

Use SQLite as the local POC database.

## Rationale

- No separate database server is required.
- The database can be recreated from exported Access CSV files.
- SQLAlchemy models can later be adapted and validated against Azure SQL.
- It enables quick testing of the migration workflow.

## Consequences

### Positive

- Fast setup
- Repeatable local reset
- Low operational overhead

### Negative

- Not production-equivalent
- Some SQL behaviour differs from SQL Server
- Concurrency and operational characteristics are different
- Azure SQL compatibility still requires explicit testing

## Exit Criteria

Replace SQLite when:

- Azure SQL access is available
- Target schema is agreed
- Configuration and secret handling are ready
- Migration reconciliation is defined
