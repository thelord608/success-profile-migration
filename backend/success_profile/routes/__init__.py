from flask import Flask

from .assessments import assessments_bp
from .employees import employees_bp
from .health import health_bp


def register_blueprints(app: Flask) -> None:
    """Register all API Blueprints."""

    app.register_blueprint(health_bp)
    app.register_blueprint(employees_bp)
    app.register_blueprint(assessments_bp)


__all__ = [
    "register_blueprints",
]