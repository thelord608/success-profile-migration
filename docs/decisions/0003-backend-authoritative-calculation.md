# ADR 0003: Make the Backend Calculation Authoritative

- **Status:** Accepted
- **Date:** 2026-07

## Context

The Access application stored Overall Score and Overall Rating after a VBA button calculation. This allowed stored values to become inconsistent if component scores changed without recalculation.

A migrated source record demonstrated this risk: component scores implied a valid result, while the stored calculated fields were incorrect.

## Decision

The Flask backend shall calculate and store Overall Score and Overall Rating. The client may display a preview but shall not provide authoritative calculated values.

## Rationale

- One trusted calculation implementation controls saved data.
- Direct API users cannot submit arbitrary calculated results.
- Import and normal application writes can use the same business service.
- Calculation behaviour can be unit tested.

## Consequences

### Positive

- Improved data integrity
- Reusable rule
- Easier automated testing
- Clear trust boundary

### Negative

- React preview logic duplicates the rule for user feedback.
- Changes must be coordinated to prevent preview differences.

## Follow-up

- Add unit tests for all thresholds and rounding cases.
- Consider a backend preview endpoint if rules become more complex.
