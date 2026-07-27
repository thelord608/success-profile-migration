from flask import Blueprint, jsonify
from sqlalchemy import select

from success_profile.extensions import db
from success_profile.models import Employee


employees_bp = Blueprint(
    "employees",
    __name__,
    url_prefix="/api",
)


@employees_bp.get("/employees")
def get_employees():
    """Return all employees ordered by employee code."""

    statement = select(Employee).order_by(
        Employee.employee_code
    )

    employees = db.session.execute(
        statement
    ).scalars().all()

    return jsonify(
        {
            "count": len(employees),
            "items": [
                employee.to_dict()
                for employee in employees
            ],
        }
    ), 200