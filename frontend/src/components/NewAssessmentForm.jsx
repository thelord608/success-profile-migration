import { useEffect, useState } from 'react'

const initialFormData = {
  employeeId: '',
  reviewDate: '',
  leadershipScore: '',
  technicalScore: '',
  communicationScore: '',
  strengths: '',
  developmentAreas: '',
  comments: '',
  reviewedBy: '',
  reviewStatus: 'Draft',
}

function calculatePreview(formData) {
  const scores = [
    Number(formData.leadershipScore),
    Number(formData.technicalScore),
    Number(formData.communicationScore),
  ]

  const hasInvalidScore = scores.some(
    (score) =>
      !Number.isInteger(score) ||
      score < 1 ||
      score > 10,
  )

  if (hasInvalidScore) {
    return null
  }

  const average =
    (scores[0] + scores[1] + scores[2]) / 3

  let rating = 'Needs Improvement'

  if (average >= 8) {
    rating = 'Excellent'
  } else if (average >= 6) {
    rating = 'Strong'
  } else if (average >= 4) {
    rating = 'Average'
  }

  return {
    score: average.toFixed(2),
    rating,
  }
}

function NewAssessmentForm({
  onCreated,
  onCancel,
}) {
  const [employees, setEmployees] = useState([])
  const [formData, setFormData] =
    useState(initialFormData)

  const [isLoadingEmployees, setIsLoadingEmployees] =
    useState(true)

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  const [employeeError, setEmployeeError] =
    useState('')

  const [submitError, setSubmitError] =
    useState('')

  const scorePreview = calculatePreview(formData)

  useEffect(() => {
    const controller = new AbortController()

    async function loadEmployees() {
      try {
        const response = await fetch('/api/employees', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `Employee API returned HTTP ${response.status}.`,
          )
        }

        const data = await response.json()

        if (!Array.isArray(data.items)) {
          throw new Error(
            'Employee API returned an unexpected response.',
          )
        }

        setEmployees(data.items)
        setEmployeeError('')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setEmployeeError(
            error.message ||
              'Employees could not be loaded.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingEmployees(false)
        }
      }
    }

    loadEmployees()

    return () => {
      controller.abort()
    }
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))

    setSubmitError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setSubmitError('')
    setIsSubmitting(true)

    const requestBody = {
      employeeId: Number(formData.employeeId),
      reviewDate: formData.reviewDate,
      leadershipScore: Number(
        formData.leadershipScore,
      ),
      technicalScore: Number(
        formData.technicalScore,
      ),
      communicationScore: Number(
        formData.communicationScore,
      ),
      strengths: formData.strengths,
      developmentAreas: formData.developmentAreas,
      comments: formData.comments,
      reviewedBy: formData.reviewedBy,
      reviewStatus: formData.reviewStatus,
    }

    try {
      const response = await fetch('/api/assessments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error?.message ||
            `Assessment API returned HTTP ${response.status}.`,
        )
      }

      onCreated(data.item)
    } catch (error) {
      setSubmitError(
        error.message ||
          'The assessment could not be saved.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="content-panel"
      aria-labelledby="new-assessment-heading"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">
            Success Profile assessment
          </p>

          <h2 id="new-assessment-heading">
            New Assessment
          </h2>

          <p className="section-description">
            Enter the assessment information below.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>

      {employeeError && (
        <div
          className="message-panel message-panel--error"
          role="alert"
        >
          {employeeError}
        </div>
      )}

      <form
        className="assessment-form"
        onSubmit={handleSubmit}
      >
        <div className="form-grid">
          <div className="form-field form-field--wide">
            <label htmlFor="employeeId">
              Employee
            </label>

            <select
              id="employeeId"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              required
              disabled={
                isLoadingEmployees ||
                Boolean(employeeError)
              }
            >
              <option value="">
                {isLoadingEmployees
                  ? 'Loading employees...'
                  : 'Select an employee'}
              </option>

              {employees.map((employee) => (
                <option
                  key={employee.employeeId}
                  value={employee.employeeId}
                >
                  {employee.employeeCode}
                  {' - '}
                  {employee.fullName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="reviewDate">
              Review Date
            </label>

            <input
              id="reviewDate"
              name="reviewDate"
              type="date"
              value={formData.reviewDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="reviewStatus">
              Review Status
            </label>

            <select
              id="reviewStatus"
              name="reviewStatus"
              value={formData.reviewStatus}
              onChange={handleChange}
              required
            >
              <option value="Draft">Draft</option>
              <option value="Final">Final</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="leadershipScore">
              Leadership Score
            </label>

            <input
              id="leadershipScore"
              name="leadershipScore"
              type="number"
              min="1"
              max="10"
              step="1"
              value={formData.leadershipScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="technicalScore">
              Technical Score
            </label>

            <input
              id="technicalScore"
              name="technicalScore"
              type="number"
              min="1"
              max="10"
              step="1"
              value={formData.technicalScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="communicationScore">
              Communication Score
            </label>

            <input
              id="communicationScore"
              name="communicationScore"
              type="number"
              min="1"
              max="10"
              step="1"
              value={formData.communicationScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="reviewedBy">
              Reviewed By
            </label>

            <input
              id="reviewedBy"
              name="reviewedBy"
              type="text"
              maxLength="100"
              value={formData.reviewedBy}
              onChange={handleChange}
              placeholder="Reviewer name"
            />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="strengths">
              Strengths
            </label>

            <textarea
              id="strengths"
              name="strengths"
              rows="3"
              value={formData.strengths}
              onChange={handleChange}
            />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="developmentAreas">
              Development Areas
            </label>

            <textarea
              id="developmentAreas"
              name="developmentAreas"
              rows="3"
              value={formData.developmentAreas}
              onChange={handleChange}
            />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="comments">
              Comments
            </label>

            <textarea
              id="comments"
              name="comments"
              rows="3"
              value={formData.comments}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="score-preview">
          <p className="score-preview-title">
            Score Preview
          </p>

          {scorePreview ? (
            <div className="score-preview-values">
              <div>
                <span>Overall Score</span>
                <strong>{scorePreview.score}</strong>
              </div>

              <div>
                <span>Overall Rating</span>
                <strong>{scorePreview.rating}</strong>
              </div>
            </div>
          ) : (
            <p className="score-preview-help">
              Enter all three scores between 1 and 10.
            </p>
          )}

          <p className="score-preview-note">
            This is only a preview. Flask recalculates the
            authoritative result before saving.
          </p>
        </div>

        {submitError && (
          <div
            className="message-panel message-panel--error"
            role="alert"
          >
            <strong>
              Assessment could not be saved.
            </strong>

            <span>{submitError}</span>
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={
              isSubmitting ||
              isLoadingEmployees ||
              Boolean(employeeError)
            }
          >
            {isSubmitting
              ? 'Saving...'
              : 'Save Assessment'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default NewAssessmentForm