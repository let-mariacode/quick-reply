# 🚀 QuickReply — Typing Practice App

QuickReply is a sophisticated web application designed to enhance typing speed and accuracy. It features a minimalist design, a real-time typing engine, an achievement-based leveling system, and social features to compete with friends.

---

## 🛠 Tech Stack

- **Frontend:** React, Tailwind CSS, Lucide Icons
- **Backend:** FastAPI (Python 3.9+), SQLAlchemy
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Tokens)

---

## ⚙️ Local installation & Setup

### 1. Backend Setup (FastAPI)

Navigate to the backend directory:
cd backend

**Create and activate a virtual environment:**
```
python -m venv .venv
source .venv/bin/activate  # macOS/Linux
# .venv\Scripts\activate   # Windows
```
**Install dependencies:**
```pip install -r requirements.txt```

### 2. Database Configuration

The project requires a **PostgreSQL** instance. You must configure the access string in two locations:

1. **database.py**: Update the SQLALCHEMY_DATABASE_URL variable:

```SQLALCHEMY_DATABASE_URL = "postgresql://USER:PASSWORD@localhost:5432/quickreply_db"```

2. **alembic.ini**: If you are using migrations, update the sqlalchemy.url:

```sqlalchemy.url = postgresql://USER:PASSWORD@localhost:5432/quickreply_db```

### 3. Initialize the Database (Seeding)

Once the database connection is established, run the seed script to populate the app with default typing templates (Business, Sales, Support categories):

```python seed.py```

### 4. Running the Backend

Start the Uvicorn server:
```uvicorn main:app --reload```

The API will be available at http://127.0.0.1:8000.

---

### 5. Frontend Setup (React)

Open a new terminal and navigate to the frontend directory:

cd frontend

**Install npm packages:**
```npm install```

**Run the development server:**
```npm run dev```

The application will be accessible at http://localhost:5173.
