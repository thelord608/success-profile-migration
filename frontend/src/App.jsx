import './App.css'
import { useEffect, useState } from 'react'
import AssessmentList from './components/AssessmentList'
import EmployeeList from './components/EmployeeList'
import NewAssessmentForm from './components/NewAssessmentForm'
import './App.css'

function App() {
  const [activePage, setActivePage] =
    useState('employees')

  const [assessmentNotice, setAssessmentNotice] =
    useState('')

  const [healthData, setHealthData] =
    useState(null)

  const [isHealthLoading, setIsHealthLoading] =
    useState(true)

  const [healthError, setHealthError] =
    useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadHealthStatus() {
      try {
        const response = await fetch('/api/health', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `Health API returned HTTP ${response.status}.`,
          )
        }

        const data = await response.json()

        setHealthData(data)
        setHealthError('')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setHealthError(
            error.message ||
              'The Flask API could not be contacted.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsHealthLoading(false)
        }
      }
    }

    loadHealthStatus()

    return () => {
      controller.abort()
    }
  }, [])

  function navigateTo(pageName) {
    setAssessmentNotice('')
    setActivePage(pageName)
  }

  function handleAssessmentCreated(assessment) {
    const employeeName =
      assessment.employee?.fullName ||
      'the selected employee'

    const score = Number(
      assessment.overallScore,
    ).toFixed(2)

    setAssessmentNotice(
      `Assessment ${assessment.profileId} was created ` +
        `for ${employeeName}. Overall result: ` +
        `${score} — ${assessment.overallRating}.`,
    )

    setActivePage('assessments')
  }

  let connectionText = 'Checking API...'
  let connectionClass = 'connection-badge'

  if (!isHealthLoading && healthData) {
    connectionText = 'API Connected'
    connectionClass +=
      ' connection-badge--connected'
  }

  if (!isHealthLoading && healthError) {
    connectionText = 'API Unavailable'
    connectionClass +=
      ' connection-badge--error'
  }

  const isEmployeePage =
    activePage === 'employees'

  const isAssessmentPage =
    activePage === 'assessments'

  const isNewAssessmentPage =
    activePage === 'new-assessment'

  let pageTitle = 'Employee Management'
  let pageDescription =
    'This screen replaces the Access employee form ' +
    'and employee dashboard.'

  if (isAssessmentPage) {
    pageTitle = 'Success Profile Assessments'
    pageDescription =
      'This screen replaces the Access summary query ' +
      'and assessment report.'
  }

  if (isNewAssessmentPage) {
    pageTitle = 'Create Success Profile Assessment'
    pageDescription =
      'This screen replaces the new-record workflow ' +
      'from the Access assessment form.'
  }

  return (
    <div className="application">
      <header className="application-header">
        <div className="brand">
          <span className="brand-mark">SP</span>

          <div>
            <p className="brand-title">
              Success Profiles
            </p>

            <p className="brand-subtitle">
              Migration POC
            </p>
          </div>
        </div>

        <nav
          className="main-navigation"
          aria-label="Application navigation"
        >
          <button
            type="button"
            className={
              isEmployeePage
                ? 'nav-button nav-button--active'
                : 'nav-button'
            }
            onClick={() =>
              navigateTo('employees')
            }
          >
            Employees
          </button>

          <button
            type="button"
            className={
              isAssessmentPage
                ? 'nav-button nav-button--active'
                : 'nav-button'
            }
            onClick={() =>
              navigateTo('assessments')
            }
          >
            Assessments
          </button>

          <button
            type="button"
            className={
              isNewAssessmentPage
                ? 'nav-button nav-button--active'
                : 'nav-button'
            }
            onClick={() =>
              navigateTo('new-assessment')
            }
          >
            New Assessment
          </button>
        </nav>

        <div className={connectionClass}>
          <span
            className="connection-dot"
            aria-hidden="true"
          />

          {connectionText}
        </div>
      </header>

      <main className="page-content">
        <section className="page-introduction">
          <p className="eyebrow">
            Microsoft Access to React and Flask
          </p>

          <h1>{pageTitle}</h1>

          <p>{pageDescription}</p>
        </section>

        {healthError && (
          <div
            className="page-alert"
            role="alert"
          >
            <strong>
              The Flask API is not available.
            </strong>

            <span>{healthError}</span>
          </div>
        )}

        {isAssessmentPage &&
          assessmentNotice && (
            <div
              className="page-alert page-alert--success"
              role="status"
            >
              <strong>
                Assessment saved successfully.
              </strong>

              <span>{assessmentNotice}</span>
            </div>
          )}

        {isEmployeePage && <EmployeeList />}

        {isAssessmentPage && <AssessmentList />}

        {isNewAssessmentPage && (
          <NewAssessmentForm
            onCreated={handleAssessmentCreated}
            onCancel={() =>
              navigateTo('assessments')
            }
          />
        )}
      </main>
    </div>
  )
}

export default App