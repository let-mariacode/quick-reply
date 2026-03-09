import json
from pydantic import BaseModel, EmailStr, field_validator
from typing import List

class Token(BaseModel):
    access_token: str
    token_type: str

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserRead(UserBase):
    id: int
    level: int
    avg_speed: int
    avg_accuracy: int
    best_score: int
    total_practices: int
    achievements: List[str] = []
    class Config: from_attributes = True

    @field_validator('achievements', mode='before')
    @classmethod
    def parse_achievements(cls, v):
        if isinstance(v, str):
            try:
                return json.loads(v)
            except:
                return []
        return v

class TemplateRead(BaseModel):
    id: int
    title: str
    content: str
    category: str
    difficulty: str
    class Config: from_attributes = True

class PracticeResult(BaseModel):
    wpm: int
    accuracy: int