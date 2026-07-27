from flask import Flask

from success_profile.config import (
    Config,
    INSTANCE_DIR,
)
from success_profile.extensions import db


def create_app(
    config_object=Config,
) -> Flask:
    """Create and configure the Success Profile API."""

    INSTANCE_DIR.mkdir(
        parents=True,
        exist_ok=True,
    )

    app = Flask(
        __name__,
        instance_path=str(INSTANCE_DIR),
        instance_relative_config=True,
    )

    app.config.from_object(config_object)

    db.init_app(app)

    # Import models so SQLAlchemy knows the tables.
    from success_profile import models  # noqa: F401

    from success_profile.routes import (
        register_blueprints,
    )

    register_blueprints(app)

    return app