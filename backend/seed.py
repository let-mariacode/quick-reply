import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import SessionLocal, engine
from models import Template


def seed_db():
    db = SessionLocal()

    db.query(Template).delete()

    templates = [
        # CATEGORY: Business
        {
            "title": "Meeting Request",
            "category": "Business",
            "difficulty": "Medium",
            "content": "I would like to schedule a brief meeting to discuss the project timeline and milestones. Please let me know your availability for a call next Tuesday."
        },
        {
            "title": "Follow-up Email",
            "category": "Business",
            "difficulty": "Easy",
            "content": "Thank you for taking the time to meet with me today. I am excited about the potential collaboration and look forward to hearing from you soon."
        },

        # CATEGORY: Formal
        {
            "title": "Job Application",
            "category": "Sales",
            "difficulty": "Hard",
            "content": "I am writing to express my strong interest in the position advertised on your website. My extensive experience in software development makes me a perfect candidate."
        },
        {
            "title": "Resignation Letter",
            "category": "Sales",
            "difficulty": "Medium",
            "content": "Please accept this letter as formal notification that I am resigning from my position. I appreciate the opportunities I have been given during my time here."
        },

        # CATEGORY: Casual
        {
            "title": "Quick Check-in",
            "category": "Personal",
            "difficulty": "Easy",
            "content": "Hey there! Just wanted to check in and see how things are going with the new design. Give me a shout when you have a free moment."
        },
        {
            "title": "Lunch Invitation",
            "category": "Personal",
            "difficulty": "Easy",
            "content": "Are you free for lunch tomorrow? I found a great new spot near the office that serves amazing sandwiches. Let me know if you want to join!"
        },

        # CATEGORY: Technical
        {
            "title": "Code Review Feedback",
            "category": "Support",
            "difficulty": "Hard",
            "content": "The implementation of the authentication logic looks solid. However, I suggest refactoring the database connection string to use environment variables for better security."
        }
    ]

    for t in templates:
        db_template = Template(**t)
        db.add(db_template)

    try:
        db.commit()
        print(f"Successfully seeded {len(templates)} templates!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_db()