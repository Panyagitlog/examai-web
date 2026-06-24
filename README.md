# 🎓 ExamAI

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" />
  <img src="https://img.shields.io/badge/Vite-8-purple?logo=vite" />
  <img src="https://img.shields.io/badge/Supabase-Backend-green?logo=supabase" />
  <img src="https://img.shields.io/badge/TailwindCSS-Styling-38B2AC?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange" />
</p>

<p align="center">
  <b>Modern AI-Powered Online Examination Platform</b>
</p>

---

## 🚀 Overview

ExamAI is a modern online examination system designed for educational institutions, training centers, and certification programs.

The platform enables administrators to create exams, manage students, add questions, and evaluate performance while providing students with a seamless examination experience.

---

## ✨ Features

### 👨‍🎓 Student Features

* Secure Student Login
* Student Dashboard
* View Assigned Exams
* Attempt Online Exams
* Real-Time Timer
* Submit Answers
* View Results
* Exam History

### 👨‍💼 Admin Features

* Admin Dashboard
* Create Exams
* Add Questions
* Manage Students
* View Results
* Track Exam Performance
* Analytics Dashboard

### 🔐 Security Features

* Protected Routes
* Row Level Security (Supabase)
* Auto Logout
* Exam Session Tracking
* Fullscreen Monitoring (Upcoming)
* Tab Switching Detection (Upcoming)

---

## 🛠️ Tech Stack

| Technology   | Usage              |
| ------------ | ------------------ |
| React        | Frontend           |
| Vite         | Build Tool         |
| Tailwind CSS | UI Design          |
| React Router | Routing            |
| Supabase     | Backend & Database |
| PostgreSQL   | Database           |
| JavaScript   | Application Logic  |

---

## 📁 Project Structure

```text
examai-web/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── QuestionCard.jsx
│   │   └── Timer.jsx
│   │
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── CreateExam.jsx
│   │   │   ├── Questions.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── Students.jsx
│   │   │   └── StudentLogin.jsx
│   │   │
│   │   └── student/
│   │       ├── Dashboard.jsx
│   │       └── ExamPage.jsx
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── services/
│   │   └── supabase.js
│   │
│   └── main.jsx
│
└── README.md
```

---

## 🗄️ Database Design

### Students

```sql
CREATE TABLE students (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT,
    email TEXT,
    password TEXT,
    roll_number TEXT
);
```

### Exams

```sql
CREATE TABLE exams (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title TEXT NOT NULL,
    duration INTEGER,
    total_marks INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Questions

```sql
CREATE TABLE questions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    exam_id BIGINT,
    question TEXT,
    option_a TEXT,
    option_b TEXT,
    option_c TEXT,
    option_d TEXT,
    correct_answer TEXT
);
```

### Results

```sql
CREATE TABLE results (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_id BIGINT,
    exam_id BIGINT,
    score INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/examai.git
```

### Navigate

```bash
cd examai-web
```

### Install Packages

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create `.env`

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

---

## 📸 Screenshots

### Student Login

```text
Add Screenshot Here
```

### Student Dashboard

```text
Add Screenshot Here
```

### Admin Dashboard

```text
Add Screenshot Here
```

### Exam Interface

```text
Add Screenshot Here
```

---

## 📈 Development Progress

| Module               | Status |
| -------------------- | ------ |
| Student Login        | ✅      |
| Student Dashboard    | ✅      |
| Supabase Integration | ✅      |
| Exam Management      | ✅      |
| Question Management  | 🚧     |
| Result System        | 🚧     |
| Proctoring           | 🚧     |
| AI Monitoring        | 🚧     |

---

## 🎯 Future Roadmap

* Face Detection
* Webcam Proctoring
* AI Cheat Detection
* Live Monitoring
* Certificate Generation
* Performance Analytics
* Mobile Application

---

## 👨‍💻 Author

### Pranav Phalke

MCA Graduate | Full Stack Developer

📧 Contact: Your Email

🌐 Portfolio: Coming Soon

---

## ⭐ Support

If you like this project:

⭐ Star the Repository

🍴 Fork the Project

📢 Share with Others

---

<p align="center">
  Made with ❤️ using React + Supabase
</p>
