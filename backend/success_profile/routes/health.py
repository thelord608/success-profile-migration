from flask import Blueprint, jsonify


health_bp = Blueprint(
    "health",
    __name__,
    url_prefix="/api",
)


@health_bp.get("/health")
def health_check():
    """Confirm that the API is running."""

    return jsonify(
        {
            "application": "Success Profile API",
            "status": "ok",
        }
    ), 200