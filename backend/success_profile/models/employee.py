from datetime import datetime

from success_profile.extensions import db


class Employee(db.Model):
    """Database representation of an employee."""

    __tablename__ = "employees"

    employee_id = db.Column(
        db.Integer,
        primary_key=True,
    )

    employee_code = db.Column(
        db.String(10),
        nullable=False,
        unique=True,
        index=True,
    )

    full_name = db.Column(
        db.String(100),
        nullable=False,
    )

    department = db.Column(
        db.String(50),
        nullable=False,
    )

    role_title = db.Column(
        db.String(100),
        nullable=True,
    )

    email = db.Column(
        db.String(150),
        nullable=True,
    )

    join_date = db.Column(
        db.Date,
        nullable=False,
    )

    is_active = db.Column(
        db.Boolean,
        nullable=False,
        default=True,
    )

    created_on = db.Column(
        db.DateTime,
        nullable=False,
        default=datetime.now,
    )

    assessments = db.relationship(
        "Assessment",
        back_populates="employee",
    )

    def to_dict(self) -> dict:
        """Convert an employee into API-friendly data."""

        return {
            "employeeId": self.employee_id,
            "employeeCode": self.employee_code,
            "fullName": self.full_name,
            "department": self.department,
            "roleTitle": self.role_title,
            "email": self.email,
            "joinDate": (
                self.join_date.isoformat()
                if self.join_date is not None
                else None
            ),
            "isActive": self.is_active,
            "createdOn": (
                self.created_on.isoformat(
                    timespec="seconds"
                )
                if self.created_on is not None
                else None
            ),
        }