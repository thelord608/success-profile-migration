import { useEffect, useState } from 'react'

function formatScore(value) {
  const numericValue = Number(value)

  return Number.isFinite(numericValue)
    ? numericValue.toFixed(2)
    : '—'
}

function AssessmentList() {
  const [assessments, setAssessments] = useState([])
  const [totalCount, setTotalCount] = useState(0)
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadAssessments() {
      try {
        const response = await fetch('/api/assessments', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `The assessment API returned HTTP ${response.status}.`,
          )
        }

        const data = await response.json()

        if (!Array.isArray(data.items)) {
          throw new Error(
            'The assessment API returned an unexpected response.',
          )
        }

        setAssessments(data.items)

        setTotalCount(
          Number.isInteger(data.count)
            ? data.count
            : data.items.length,
        )

        setErrorMessage('')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErrorMessage(
            error.message ||
              'Assessment records could not be loaded.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadAssessments()

    return () => {
      controller.abort()
    }
  }, [])

  const normalizedSearch = searchText
    .trim()
    .toLowerCase()

  const filteredAssessments = assessments.filter(
    (assessment) => {
      const matchesStatus =
        statusFilter === 'All' ||
        assessment.reviewStatus === statusFilter

      if (!matchesStatus) {
        return false
      }

      if (!normalizedSearch) {
        return true
      }

      const searchableValues = [
        assessment.profileId,
        assessment.reviewDate,
        assessment.overallRating,
        assessment.reviewStatus,
        assessment.reviewedBy,
        assessment.employee?.employeeCode,
        assessment.employee?.fullName,
        assessment.employee?.department,
        assessment.employee?.roleTitle,
      ]

      return searchableValues.some((value) =>
        String(value ?? '')
          .toLowerCase()
          .includes(normalizedSearch),
      )
    },
  )

  return (
    <section
      className="content-panel"
      aria-labelledby="assessments-heading"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">
            Success Profile assessment data
          </p>

          <h2 id="assessments-heading">
            Assessment Summary
          </h2>

          <p className="section-description">
            Assessment records migrated from Microsoft Access.
          </p>
        </div>

        <div className="record-count">
          {filteredAssessments.length} of {totalCount}
        </div>
      </div>

      <div className="assessment-filters">
        <div className="filter-field filter-field--search">
          <label htmlFor="assessment-search">
            Search assessments
          </label>

          <input
            id="assessment-search"
            type="search"
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
            placeholder="Search by employee, department, rating or ID"
            autoComplete="off"
          />
        </div>

        <div className="filter-field">
          <label htmlFor="assessment-status">
            Review status
          </label>

          <select
            id="assessment-status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">All statuses</option>
            <option value="Draft">Draft</option>
            <option value="Final">Final</option>
          </select>
        </div>
      </div>

      {isLoading && (
        <div
          className="message-panel"
          aria-live="polite"
        >
          Loading assessments...
        </div>
      )}

      {!isLoading && errorMessage && (
        <div
          className="message-panel message-panel--error"
          role="alert"
        >
          <strong>
            Assessments could not be loaded.
          </strong>

          <span>{errorMessage}</span>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <div className="table-container">
          <table className="employee-table assessment-table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Employee</th>
                <th scope="col">Department</th>
                <th scope="col">Role</th>
                <th scope="col">Review Date</th>
                <th scope="col">Leadership</th>
                <th scope="col">Technical</th>
                <th scope="col">Communication</th>
                <th scope="col">Overall</th>
                <th scope="col">Rating</th>
                <th scope="col">Reviewed By</th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssessments.map((assessment) => (
                <tr key={assessment.profileId}>
                  <td>
                    <span className="profile-id">
                      {assessment.profileId}
                    </span>
                  </td>

                  <td>
                    <div className="employee-cell">
                      <strong>
                        {assessment.employee?.fullName || '—'}
                      </strong>

                      <span>
                        {assessment.employee?.employeeCode || '—'}
                      </span>
                    </div>
                  </td>

                  <td>
                    {assessment.employee?.department || '—'}
                  </td>

                  <td>
                    {assessment.employee?.roleTitle || '—'}
                  </td>

                  <td>{assessment.reviewDate}</td>

                  <td className="numeric-cell">
                    {assessment.leadershipScore}
                  </td>

                  <td className="numeric-cell">
                    {assessment.technicalScore}
                  </td>

                  <td className="numeric-cell">
                    {assessment.communicationScore}
                  </td>

                  <td className="numeric-cell overall-score">
                    {formatScore(assessment.overallScore)}
                  </td>

                  <td>
                    <span className="rating-pill">
                      {assessment.overallRating}
                    </span>
                  </td>

                  <td>
                    {assessment.reviewedBy || '—'}
                  </td>

                  <td>
                    <span
                      className={
                        assessment.reviewStatus === 'Final'
                          ? 'review-status review-status--final'
                          : 'review-status review-status--draft'
                      }
                    >
                      {assessment.reviewStatus}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredAssessments.length === 0 && (
                <tr>
                  <td
                    colSpan="12"
                    className="empty-result"
                  >
                    No assessments match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default AssessmentList