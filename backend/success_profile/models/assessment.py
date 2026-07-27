from datetime import datetime

from success_profile.extensions import db


class Assessment(db.Model):
    """Database representation of a Success Profile assessment."""

    __tablename__ = "assessments"

    __table_args__ = (
        db.UniqueConstraint(
            "employee_id",
            "review_date",
            name="uq_assessments_employee_review_date",
        ),
        db.CheckConstraint(
            "leadership_score BETWEEN 1 AND 10",
            name="ck_assessments_leadership_score",
        ),
        db.CheckConstraint(
            "technical_score BETWEEN 1 AND 10",
            name="ck_assessments_technical_score",
        ),
        db.CheckConstraint(
            "communication_score BETWEEN 1 AND 10",
            name="ck_assessments_communication_score",
        ),
        db.CheckConstraint(
            "review_status IN ('Draft', 'Final')",
            name="ck_assessments_review_status",
        ),
    )

    profile_id = db.Column(
        db.Integer,
        primary_key=True,
    )

    employee_id = db.Column(
        db.Integer,
        db.ForeignKey("employees.employee_id"),
        nullable=False,
        index=True,
    )

    review_date = db.Column(
        db.Date,
        nullable=False,
    )

    leadership_score = db.Column(
        db.Integer,
        nullable=False,
    )

    technical_score = db.Column(
        db.Integer,
        nullable=False,
    )

    communication_score = db.Column(
        db.Integer,
        nullable=False,
    )

    overall_score = db.Column(
        db.Numeric(4, 2),
        nullable=False,
    )

    overall_rating = db.Column(
        db.String(30),
        nullable=False,
    )

    strengths = db.Column(
        db.Text,
        nullable=True,
    )

    development_areas = db.Column(
        db.Text,
        nullable=True,
    )

    comments = db.Column(
        db.Text,
        nullable=True,
    )

    reviewed_by = db.Column(
        db.String(100),
        nullable=True,
    )

    review_status = db.Column(
        db.String(10),
        nullable=False,
        default="Draft",
    )

    created_on = db.Column(
        db.DateTime,
        nullable=False,
        default=datetime.now,
    )

    employee = db.relationship(
        "Employee",
        back_populates="assessments",
    )

    def to_dict(
        self,
        include_employee: bool = False,
    ) -> dict:
        """Convert an assessment into API-friendly data."""

        result = {
            "profileId": self.profile_id,
            "employeeId": self.employee_id,
            "reviewDate": (
                self.review_date.isoformat()
                if self.review_date is not None
                else None
            ),
            "leadershipScore": self.leadership_score,
            "technicalScore": self.technical_score,
            "communicationScore": (
                self.communication_score
            ),
            "overallScore": (
                float(self.overall_score)
                if self.overall_score is not None
                else None
            ),
            "overallRating": self.overall_rating,
            "strengths": self.strengths,
            "developmentAreas": (
                self.development_areas
            ),
            "comments": self.comments,
            "reviewedBy": self.reviewed_by,
            "reviewStatus": self.review_status,
            "createdOn": (
                self.created_on.isoformat(
                    timespec="seconds"
                )
                if self.created_on is not None
                else None
            ),
        }

        if include_employee:
            result["employee"] = (
                {
                    "employeeId": (
                        self.employee.employee_id
                    ),
                    "employeeCode": (
                        self.employee.employee_code
                    ),
                    "fullName": (
                        self.employee.full_name
                    ),
                    "department": (
                        self.employee.department
                    ),
                    "roleTitle": (
                        self.employee.role_title
                    ),
                }
                if self.employee is not None
                else None
            )

        return result