import os


class Config:
    """Base configuration for the Success Profile API."""

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "sqlite:///success_profile.db",
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False