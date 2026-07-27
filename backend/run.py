"""Application entry point for local and hosted environments."""

from success_profile import create_app


app = create_app()


if __name__ == "__main__":
    app.run()