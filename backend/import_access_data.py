import csv
from datetime import datetime
from decimal import Decimal
from pathlib import Path

from success_profile import create_app
from success_profile.extensions import db
from success_profile.models import Assessment, Employee
from success_profile.services import (
    calculate_score_and_rating,
)


app = create_app()


PROJECT_ROOT = Path(__file__).resolve().parent

EMPLOYEES_CSV_PATH = (
    PROJECT_ROOT
    / "data"
    / "source"
    / "tblEmployees.csv"
)

ASSESSMENTS_CSV_PATH = (
    PROJECT_ROOT
    / "data"
    / "source"
    / "tblSuccessProfiles.csv"
)

ACCESS_DATETIME_FORMAT = "%m/%d/%Y %H:%M:%S"


def parse_access_datetime(value: str) -> datetime:
    """Parse a Date/Time value exported by Access."""

    cleaned_value = value.strip()

    return datetime.strptime(
        cleaned_value,
        ACCESS_DATETIME_FORMAT,
    )


def parse_access_boolean(value: str) -> bool:
    """Convert an Access Yes/No value into a boolean."""

    normalized_value = value.strip().lower()

    return normalized_value in {
        "1",
        "-1",
        "true",
        "yes",
    }


def clean_optional_text(value: str) -> str | None:
    """Remove outer spaces while retaining useful text."""

    cleaned_value = value.strip()

    return cleaned_value or None


def parse_optional_decimal(
    value: str,
) -> Decimal | None:
    """Convert an optional numeric CSV value to Decimal."""

    cleaned_value = value.strip()

    if not cleaned_value:
        return None

    return Decimal(cleaned_value)


def verify_source_files() -> None:
    """Confirm that both Access CSV files are available."""

    missing_files = [
        file_path
        for file_path in (
            EMPLOYEES_CSV_PATH,
            ASSESSMENTS_CSV_PATH,
        )
        if not file_path.exists()
    ]

    if missing_files:
        missing_list = "\n".join(
            str(file_path)
            for file_path in missing_files
        )

        raise FileNotFoundError(
            "The following Access CSV files were not found:\n"
            f"{missing_list}"
        )


def import_access_data() -> tuple[int, int, int]:
    """
    Reset the local POC database and import Access data.

    Returns:
        employee count,
        assessment count,
        number of corrected assessment calculations.
    """

    verify_source_files()

    employee_count = 0
    assessment_count = 0
    corrected_assessment_count = 0
    imported_employee_ids: set[int] = set()

    with app.app_context():
        # This affects only the temporary local SQLite POC.
        # It does not change the original Access database.
        db.drop_all()
        db.create_all()

        try:
            with EMPLOYEES_CSV_PATH.open(
                mode="r",
                encoding="utf-8-sig",
                newline="",
            ) as csv_file:
                reader = csv.DictReader(csv_file)

                for row in reader:
                    employee_id = int(row["EmployeeID"])

                    employee = Employee(
                        employee_id=employee_id,
                        employee_code=(
                            row["EmployeeCode"].strip()
                        ),
                        full_name=row["FullName"].strip(),
                        department=row["Department"].strip(),
                        role_title=clean_optional_text(
                            row["RoleTitle"]
                        ),
                        email=clean_optional_text(
                            row["Email"]
                        ),
                        join_date=parse_access_datetime(
                            row["JoinDate"]
                        ).date(),
                        is_active=parse_access_boolean(
                            row["IsActive"]
                        ),
                        created_on=parse_access_datetime(
                            row["CreatedOn"]
                        ),
                    )

                    db.session.add(employee)

                    imported_employee_ids.add(employee_id)
                    employee_count += 1

            # Insert employees before child assessment rows.
            db.session.flush()

            with ASSESSMENTS_CSV_PATH.open(
                mode="r",
                encoding="utf-8-sig",
                newline="",
            ) as csv_file:
                reader = csv.DictReader(csv_file)

                for row in reader:
                    profile_id = int(row["ProfileID"])
                    employee_id = int(row["EmployeeID"])

                    if employee_id not in imported_employee_ids:
                        raise ValueError(
                            f"ProfileID {profile_id} references "
                            f"missing EmployeeID {employee_id}."
                        )

                    leadership_score = int(
                        row["LeadershipScore"]
                    )

                    technical_score = int(
                        row["TechnicalScore"]
                    )

                    communication_score = int(
                        row["CommunicationScore"]
                    )

                    calculated_score, calculated_rating = (
                        calculate_score_and_rating(
                            leadership_score,
                            technical_score,
                            communication_score,
                        )
                    )

                    access_stored_score = (
                        parse_optional_decimal(
                            row["OverallScore"]
                        )
                    )

                    access_stored_rating = (
                        row["OverallRating"].strip()
                    )

                    if (
                        access_stored_score
                        != calculated_score
                        or access_stored_rating
                        != calculated_rating
                    ):
                        corrected_assessment_count += 1

                    review_status = (
                        row["ReviewStatus"].strip()
                        or "Draft"
                    )

                    if review_status not in {
                        "Draft",
                        "Final",
                    }:
                        raise ValueError(
                            f"ProfileID {profile_id} has "
                            f"invalid ReviewStatus "
                            f"'{review_status}'."
                        )

                    assessment = Assessment(
                        profile_id=profile_id,
                        employee_id=employee_id,
                        review_date=parse_access_datetime(
                            row["ReviewDate"]
                        ).date(),
                        leadership_score=leadership_score,
                        technical_score=technical_score,
                        communication_score=(
                            communication_score
                        ),

                        # Always use the recalculated values.
                        overall_score=calculated_score,
                        overall_rating=calculated_rating,

                        strengths=clean_optional_text(
                            row["Strengths"]
                        ),
                        development_areas=(
                            clean_optional_text(
                                row["DevelopmentAreas"]
                            )
                        ),
                        comments=clean_optional_text(
                            row["Comments"]
                        ),
                        reviewed_by=clean_optional_text(
                            row["ReviewedBy"]
                        ),
                        review_status=review_status,
                        created_on=parse_access_datetime(
                            row["CreatedOn"]
                        ),
                    )

                    db.session.add(assessment)
                    assessment_count += 1

            db.session.commit()

        except Exception:
            db.session.rollback()
            raise

    return (
        employee_count,
        assessment_count,
        corrected_assessment_count,
    )


if __name__ == "__main__":
    (
        employees_imported,
        assessments_imported,
        assessments_corrected,
    ) = import_access_data()

    database_path = (
        Path(app.instance_path)
        / "success_profile.db"
    )

    print()
    print("Access data import completed successfully.")
    print(f"Employees imported: {employees_imported}")
    print(f"Assessments imported: {assessments_imported}")
    print(
        "Assessment calculations corrected: "
        f"{assessments_corrected}"
    )
    print(f"SQLite database: {database_path}")