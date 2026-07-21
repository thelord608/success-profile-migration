# Roadmap

## Milestone 1: Documentation Baseline

- Add root README
- Add architecture and requirements documentation
- Record migration decisions
- Record known issues and troubleshooting
- Record current manual test results

## Milestone 2: Backend Production Structure

- Create `backend/app/` package
- Move to application factory
- Add Blueprints:
  - Health
  - Employees
  - Assessments
- Split models by domain
- Add configuration classes
- Add central API error handling
- Move import utility into `scripts/`
- Add `.env.example`

## Milestone 3: Frontend Production Structure

- Create pages:
  - Employees
  - Assessments
  - New Assessment
- Create API service modules
- Add reusable form and table components
- Add hooks for API loading
- Split master CSS into base and feature styles
- Add environment-based API configuration

## Milestone 4: Automated Quality

- Add backend unit and API tests
- Add frontend component tests
- Add linting
- Add build validation
- Add GitHub Actions
- Add pull-request checks

## Milestone 5: Database Modernisation

- Define Azure SQL schema
- Add schema migration tooling
- Create Azure SQL connection configuration
- Test constraints and query compatibility
- Build migration reconciliation report
- Define cutover and rollback procedures

## Milestone 6: Security

- Add Microsoft Entra ID authentication
- Define roles and permissions
- Protect write operations
- Add audit information
- Add secure secret configuration

## Milestone 7: Reporting

- Add employee profile detail page
- Add employee assessment history
- Add printable summary
- Add PDF/export capability
- Reproduce required Access report grouping

## Milestone 8: Azure Delivery

- Create Azure resources
- Deploy Flask API
- Deploy React frontend
- Configure Azure SQL
- Configure logging and monitoring
- Add health checks
- Add backup and recovery documentation
- Perform user acceptance testing
