import os
from pathlib import Path


BACKEND_DIR = Path(__file__).resolve().parent.parent

INSTANCE_DIR = BACKEND_DIR / "instance"

DEFAULT_DATABASE_PATH = (
    INSTANCE_DIR / "success_profile.db"
)

DEFAULT_DATABASE_URI = (
    "sqlite:///"
    + DEFAULT_DATABASE_PATH.as_posix()
)


class Config:
    """Base configuration for the Success Profile API."""

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        DEFAULT_DATABASE_URI,
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False