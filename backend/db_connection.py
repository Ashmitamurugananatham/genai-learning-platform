import psycopg2
import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

def get_connection():
    try:
        conn = psycopg2.connect(
            host=os.getenv("DB_HOST"),
            port=os.getenv("DB_PORT"),
            database=os.getenv("DB_NAME"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD")
        )

        print("Database connected successfully!")
        return conn

    except Exception as e:
        print("Database connection failed:", e)
        return None
if __name__ == "__main__":
    connection = get_connection()

    if connection:
        print("PostgreSQL connection verified!")
        connection.close()