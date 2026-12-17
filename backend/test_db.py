from sqlalchemy import create_engine, text
from dotenv import load_dotenv
import os

# Load variables from .env
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

print("Database URL:", DATABASE_URL)

engine = create_engine(DATABASE_URL)

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version();"))

        print("\n✅ Successfully connected to PostgreSQL!")
        print("\nPostgreSQL Version:")
        print(result.fetchone()[0])

except Exception as e:
    print("\n❌ Connection failed!")
    print(e)