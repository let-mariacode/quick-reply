import json
from sqlalchemy import Column, Integer, String, Float, ForeignKey, Table, Text
from sqlalchemy.orm import relationship
from database import Base

friendships = Table(
    "friendships",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id"), primary_key=True),
    Column("friend_id", Integer, ForeignKey("users.id"), primary_key=True)
)


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    level = Column(Integer, default=1)
    avg_speed = Column(Integer, default=0)
    avg_accuracy = Column(Integer, default=0)
    best_score = Column(Integer, default=0)
    total_practices = Column(Integer, default=0)
    achievements = Column(Text, default="[]")

    friends = relationship(
        "User",
        secondary=friendships,
        primaryjoin=id == friendships.c.user_id,
        secondaryjoin=id == friendships.c.friend_id,
        backref="friend_of"
    )

    def get_achievements(self):
        return json.loads(self.achievements)

    def add_achievement(self, achievement_id: str):
        current = self.get_achievements()
        if achievement_id not in current:
            current.append(achievement_id)
            self.achievements = json.dumps(current)


class Template(Base):
    __tablename__ = "templates"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(String)
    category = Column(String)  # Business, Sales, Support
    difficulty = Column(String)  # Easy, Medium, Hard