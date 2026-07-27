from datetime import date
from typing import Any

from flask import jsonify


def api_error(
    code: str,
    message: str,
    status_code: int,
    details: dict[str, Any] | None = None,
):
    """Return a consistent JSON API error."""

    error_data: dict[str, Any] = {
        "code": code,
        "message": message,
    }

    if details is not None:
        error_data["details"] = details

    return jsonify(
        {
            "error": error_data,
        }
    ), status_code


def parse_required_integer(
    payload: dict[str, Any],
    field_name: str,
) -> int:
    """Read a required whole-number field."""

    value = payload.get(field_name)

    if (
        isinstance(value, bool)
        or not isinstance(value, int)
    ):
        raise ValueError(
            f"{field_name} must be a whole number."
        )

    return value


def parse_review_date(
    payload: dict[str, Any],
) -> date:
    """Read reviewDate in YYYY-MM-DD format."""

    value = payload.get("reviewDate")

    if (
        not isinstance(value, str)
        or len(value) != 10
        or value[4] != "-"
        or value[7] != "-"
    ):
        raise ValueError(
            "reviewDate must use YYYY-MM-DD format."
        )

    try:
        return date.fromisoformat(value)

    except ValueError as error:
        raise ValueError(
            "reviewDate must be a valid calendar date "
            "in YYYY-MM-DD format."
        ) from error


def clean_optional_text(
    payload: dict[str, Any],
    field_name: str,
    maximum_length: int | None = None,
) -> str | None:
    """Validate and clean optional text."""

    value = payload.get(field_name)

    if value is None:
        return None

    if not isinstance(value, str):
        raise ValueError(
            f"{field_name} must be text."
        )

    cleaned_value = value.strip()

    if not cleaned_value:
        return None

    if (
        maximum_length is not None
        and len(cleaned_value) > maximum_length
    ):
        raise ValueError(
            f"{field_name} cannot exceed "
            f"{maximum_length} characters."
        )

    return cleaned_value