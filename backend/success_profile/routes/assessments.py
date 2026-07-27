from flask import Blueprint, jsonify, request
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from success_profile.extensions import db
from success_profile.models import Assessment, Employee
from success_profile.routes.helpers import (
    api_error,
    clean_optional_text,
    parse_required_integer,
    parse_review_date,
)
from success_profile.services import (
    calculate_score_and_rating,
)


assessments_bp = Blueprint(
    "assessments",
    __name__,
    url_prefix="/api",
)


@assessments_bp.get("/assessments")
def get_assessments():
    """Return assessments with employee details."""

    statement = (
        select(Assessment)
        .join(Assessment.employee)
        .order_by(
            Employee.full_name.asc(),
            Assessment.review_date.desc(),
            Assessment.profile_id.desc(),
        )
    )

    assessments = db.session.execute(
        statement
    ).scalars().all()

    return jsonify(
        {
            "count": len(assessments),
            "items": [
                assessment.to_dict(
                    include_employee=True
                )
                for assessment in assessments
            ],
        }
    ), 200


@assessments_bp.post("/assessments")
def create_assessment():
    """Validate, calculate and save an assessment."""

    if not request.is_json:
        return api_error(
            code="unsupported_media_type",
            message=(
                "Request body must use "
                "application/json."
            ),
            status_code=415,
        )

    payload = request.get_json(silent=True)

    if not isinstance(payload, dict):
        return api_error(
            code="invalid_json",
            message=(
                "Request body must contain a valid "
                "JSON object."
            ),
            status_code=400,
        )

    required_fields = (
        "employeeId",
        "reviewDate",
        "leadershipScore",
        "technicalScore",
        "communicationScore",
    )

    missing_fields = [
        field_name
        for field_name in required_fields
        if (
            field_name not in payload
            or payload[field_name] is None
            or payload[field_name] == ""
        )
    ]

    if missing_fields:
        return api_error(
            code="missing_required_fields",
            message=(
                "One or more required fields "
                "are missing."
            ),
            status_code=400,
            details={
                "missingFields": missing_fields,
            },
        )

    try:
        employee_id = parse_required_integer(
            payload,
            "employeeId",
        )

        leadership_score = parse_required_integer(
            payload,
            "leadershipScore",
        )

        technical_score = parse_required_integer(
            payload,
            "technicalScore",
        )

        communication_score = parse_required_integer(
            payload,
            "communicationScore",
        )

        review_date = parse_review_date(payload)

        overall_score, overall_rating = (
            calculate_score_and_rating(
                leadership_score,
                technical_score,
                communication_score,
            )
        )

        strengths = clean_optional_text(
            payload,
            "strengths",
        )

        development_areas = clean_optional_text(
            payload,
            "developmentAreas",
        )

        comments = clean_optional_text(
            payload,
            "comments",
        )

        reviewed_by = clean_optional_text(
            payload,
            "reviewedBy",
            maximum_length=100,
        )

        if "reviewStatus" not in payload:
            review_status = "Draft"

        else:
            review_status_value = payload.get(
                "reviewStatus"
            )

            if not isinstance(
                review_status_value,
                str,
            ):
                raise ValueError(
                    "reviewStatus must be text."
                )

            review_status = (
                review_status_value.strip()
            )

            if review_status not in {
                "Draft",
                "Final",
            }:
                raise ValueError(
                    "reviewStatus must be "
                    "Draft or Final."
                )

    except ValueError as error:
        return api_error(
            code="validation_error",
            message=str(error),
            status_code=400,
        )

    employee = db.session.get(
        Employee,
        employee_id,
    )

    if employee is None:
        return api_error(
            code="employee_not_found",
            message=(
                f"EmployeeID {employee_id} "
                "does not exist."
            ),
            status_code=404,
        )

    duplicate_statement = select(
        Assessment
    ).where(
        Assessment.employee_id == employee_id,
        Assessment.review_date == review_date,
    )

    existing_assessment = db.session.execute(
        duplicate_statement
    ).scalar_one_or_none()

    if existing_assessment is not None:
        return api_error(
            code="duplicate_assessment",
            message=(
                "An assessment already exists for "
                "this employee and review date."
            ),
            status_code=409,
            details={
                "existingProfileId": (
                    existing_assessment.profile_id
                ),
                "employeeId": employee_id,
                "reviewDate": review_date.isoformat(),
            },
        )

    assessment = Assessment(
        employee_id=employee_id,
        review_date=review_date,
        leadership_score=leadership_score,
        technical_score=technical_score,
        communication_score=communication_score,

        # Backend values are authoritative.
        overall_score=overall_score,
        overall_rating=overall_rating,

        strengths=strengths,
        development_areas=development_areas,
        comments=comments,
        reviewed_by=reviewed_by,
        review_status=review_status,
    )

    db.session.add(assessment)

    try:
        db.session.commit()

    except IntegrityError:
        db.session.rollback()

        return api_error(
            code="database_conflict",
            message=(
                "The assessment could not be saved "
                "because it conflicts with a "
                "database rule."
            ),
            status_code=409,
        )

    return jsonify(
        {
            "message": (
                "Assessment created successfully."
            ),
            "item": assessment.to_dict(
                include_employee=True
            ),
        }
    ), 201