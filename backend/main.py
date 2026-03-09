from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware

import models, schemas, auth, database
import json

app = FastAPI(title="QuickReply API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- AUTH & USERS ---

@app.post("/auth/register", response_model=schemas.UserRead)
def register(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username taken")

    new_user = models.User(
        username=user.username,
        email=user.email,
        hashed_password=auth.get_password_hash(user.password),
        achievements="[]"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/auth/token", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Wrong credentials")

    access_token = auth.create_access_token({"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/users/me", response_model=schemas.UserRead)
def get_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user


# --- TEMPLATES ---

@app.get("/templates", response_model=List[schemas.TemplateRead])
def get_templates(category: str = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Template)
    if category and category != "All":
        query = query.filter(models.Template.category == category)
    return query.all()


# --- FRIENDS ---

@app.get("/friends", response_model=List[schemas.UserRead])
def get_friends(current_user: models.User = Depends(auth.get_current_user)):
    return current_user.friends


@app.post("/friends/add")
def add_friend(friend_username: str, current_user: models.User = Depends(auth.get_current_user),
               db: Session = Depends(database.get_db)):
    friend = db.query(models.User).filter(models.User.username == friend_username).first()
    if not friend:
        raise HTTPException(status_code=404, detail="User not found")
    if friend in current_user.friends:
        raise HTTPException(status_code=400, detail="Already friends")
    if friend.id == current_user.id:
        raise HTTPException(status_code=400, detail="You cannot befriend yourself")

    current_user.friends.append(friend)
    db.commit()
    return {"msg": f"Friend {friend_username} added"}


@app.delete("/friends/{friend_id}")
def remove_friend(friend_id: int, current_user: models.User = Depends(auth.get_current_user),
                  db: Session = Depends(database.get_db)):
    friend = db.query(models.User).filter(models.User.id == friend_id).first()
    if not friend or friend not in current_user.friends:
        raise HTTPException(status_code=404, detail="Friend not found in your list")

    current_user.friends.remove(friend)
    db.commit()
    return {"msg": "Friend removed"}


# --- PRACTICE ---

@app.post("/practice/submit")
def submit_result(res: schemas.PracticeResult, user: models.User = Depends(auth.get_current_user),
                  db: Session = Depends(database.get_db)):
    # Оновлення середніх показників
    total = user.total_practices
    user.avg_speed = int((user.avg_speed * total + res.wpm) / (total + 1))
    user.avg_accuracy = int((user.avg_accuracy * total + res.accuracy) / (total + 1))
    user.total_practices += 1

    if res.wpm > user.best_score:
        user.best_score = res.wpm

    new_achievements = user.get_achievements()

    if user.total_practices >= 1:
        if "beginner" not in new_achievements: new_achievements.append("beginner")

    if user.best_score >= 40:
        if "quick_start" not in new_achievements: new_achievements.append("quick_start")

    if user.best_score >= 60:
        if "professional" not in new_achievements: new_achievements.append("professional")

    if user.best_score >= 80:
        if "master" not in new_achievements: new_achievements.append("master")

    if res.accuracy == 100:
        if "perfectionist" not in new_achievements: new_achievements.append("perfectionist")

    if user.total_practices >= 10:
        if "endurance" not in new_achievements: new_achievements.append("endurance")

    user.achievements = json.dumps(new_achievements)
    db.commit()
    return {"msg": "Stats & Achievements updated"}