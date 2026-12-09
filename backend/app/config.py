import os
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./reunite.db")
JWT_SECRET = os.getenv("JWT_SECRET", "dev-only-change-this-secret")
