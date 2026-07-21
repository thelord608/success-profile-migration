import { useEffect, useState } from 'react'

function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const [totalCount, setTotalCount] = useState(0)
  const [searchText, setSearchText] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadEmployees() {
      try {
        const response = await fetch('/api/employees', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            `The employee API returned HTTP ${response.status}.`,
          )
        }

        const data = await response.json()

        if (!Array.isArray(data.items)) {
          throw new Error(
            'The employee API returned an unexpected response.',
          )
        }

        setEmployees(data.items)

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
              'Employee records could not be loaded.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadEmployees()

    return () => {
      controller.abort()
    }
  }, [])

  const normalizedSearch = searchText
    .trim()
    .toLowerCase()

  const filteredEmployees = employees.filter(
    (employee) => {
      if (!normalizedSearch) {
        return true
      }

      const searchableValues = [
        employee.employeeCode,
        employee.fullName,
        employee.department,
        employee.roleTitle,
        employee.email,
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
      aria-labelledby="employees-heading"
    >
      <div className="section-heading">
        <div>
          <p className="section-kicker">
            Employee master data
          </p>

          <h2 id="employees-heading">
            Employees
          </h2>

          <p className="section-description">
            Employee records migrated from Microsoft Access.
          </p>
        </div>

        <div className="record-count">
          {filteredEmployees.length} of {totalCount}
        </div>
      </div>

      <div className="search-area">
        <label htmlFor="employee-search">
          Search employees
        </label>

        <input
          id="employee-search"
          type="search"
          value={searchText}
          onChange={(event) =>
            setSearchText(event.target.value)
          }
          placeholder="Search by code, name, department or role"
          autoComplete="off"
        />
      </div>

      {isLoading && (
        <div
          className="message-panel"
          aria-live="polite"
        >
          Loading employees...
        </div>
      )}

      {!isLoading && errorMessage && (
        <div
          className="message-panel message-panel--error"
          role="alert"
        >
          <strong>Employees could not be loaded.</strong>
          <span>{errorMessage}</span>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <div className="table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th scope="col">Employee Code</th>
                <th scope="col">Full Name</th>
                <th scope="col">Department</th>
                <th scope="col">Role</th>
                <th scope="col">Email</th>
                <th scope="col">Join Date</th>
                <th scope="col">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.employeeId}>
                  <td>
                    <span className="employee-code">
                      {employee.employeeCode}
                    </span>
                  </td>

                  <td className="employee-name">
                    {employee.fullName}
                  </td>

                  <td>{employee.department}</td>

                  <td>
                    {employee.roleTitle || '—'}
                  </td>

                  <td>
                    {employee.email ? (
                      <a
                        href={`mailto:${employee.email}`}
                        className="email-link"
                      >
                        {employee.email}
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>

                  <td>{employee.joinDate}</td>

                  <td>
                    <span
                      className={
                        employee.isActive
                          ? 'status-pill status-pill--active'
                          : 'status-pill status-pill--inactive'
                      }
                    >
                      {employee.isActive
                        ? 'Active'
                        : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="empty-result"
                  >
                    No employees match your search.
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

export default EmployeeList