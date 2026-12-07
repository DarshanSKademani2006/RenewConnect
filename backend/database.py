
import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "renewconnect.db")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    # User feedback
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            category TEXT NOT NULL,
            rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Community posts
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS community_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            participant_name TEXT NOT NULL,
            role TEXT NOT NULL,
            activity_type TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # General user activity history
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS user_activity (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_user TEXT NOT NULL,
            activity_type TEXT NOT NULL,
            item_title TEXT NOT NULL,
            details TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Resources saved by users
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS saved_resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_user TEXT NOT NULL,
            resource_title TEXT NOT NULL,
            resource_category TEXT NOT NULL,
            resource_url TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Campaign participation tracking
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS campaign_participation (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_user TEXT NOT NULL,
            campaign_title TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Participating',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(session_user, campaign_title)
        )
    """)

    # Sustainable practice tracking
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS practice_tracking (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_user TEXT NOT NULL,
            practice_title TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Adopted',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(session_user, practice_title)
        )
    """)

    # Indexes for faster dashboard queries
    cursor.execute("""
        CREATE INDEX IF NOT EXISTS idx_activity_user
        ON user_activity(session_user, created_at)
    """)

    cursor.execute("""
        CREATE INDEX IF NOT EXISTS idx_saved_user
        ON saved_resources(session_user)
    """)

    cursor.execute("""
        CREATE INDEX IF NOT EXISTS idx_campaign_user
        ON campaign_participation(session_user)
    """)

    cursor.execute("""
        CREATE INDEX IF NOT EXISTS idx_practice_user
        ON practice_tracking(session_user)
    """)

    # Insert demonstration community posts only when table is empty
    cursor.execute("SELECT COUNT(*) FROM community_submissions")

    if cursor.fetchone()[0] == 0:
        cursor.execute("""
            INSERT INTO community_submissions
            (participant_name, role, activity_type, title, description)
            VALUES
            (
                'Ramesh Kulkarni (Tumakuru)',
                'Homeowner',
                'Success Story',
                '3 kW Rooftop Solar Cut Our Monthly Bill by 75%',
                'Installed a 3 kW grid-connected rooftop solar PV system under PM Surya Ghar Muft Bijli Yojana. Monthly BESCOM bill dropped from Rs. 2,800 to Rs. 650.'
            ),
            (
                'Green Campus Club, SIT',
                'College Student Group',
                'Awareness Campaign',
                'Campus LED & Energy Audit Drive',
                'Audited 45 classrooms and replaced 120 fluorescent tubes with 18W LED battens, saving approximately 1,400 kWh per month.'
            )
        """)

    conn.commit()
    conn.close()
