from main import app

# Explicitly re-export top-level FastAPI instance for Vercel discovery
__all__ = ["app"]
