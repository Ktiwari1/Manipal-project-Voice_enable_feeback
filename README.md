# 🎮 Voice-Enabled Product Feedback System  

> A full-stack web app that allows users to record and submit voice feedback for an e-commerce product (example: **GTA V Premium Edition**).  
> Built using **HTML, TailwindCSS, JavaScript (Web Speech API)** on the frontend and **Node.js + Express + MongoDB** on the backend.  

---

## 🧩 Overview  
This project demonstrates how to capture customer feedback using **voice recognition**, store it in a database, and display all reviews dynamically.  
It’s designed like a real product feedback page with user selection (Alex / Riya), modern UI, and database persistence.  

---

## ✨ Features  
- 🎤 **Voice-to-text** feedback using the Web Speech API  
- 👥 **Multiple users** (Alex & Riya) — each feedback tagged with username  
- 💾 **MongoDB integration** — all feedback stored persistently  
- 🖼️ **Product section** with real image & details (GTA V example)  
- 🌐 **REST API** backend for create + fetch feedback  
- 🧠 Real-time feedback display after submission  
- 💎 Clean dark UI built with **TailwindCSS**  

---

## 🏗️ Project Structure  

```
voice-feedback/
│
├── frontend/
│   ├── index.html          # Main webpage
│   ├── app.js              # Voice input + API logic
│   ├── styles.css          # Optional extra styles
│   └── images/             # Product images (e.g. gta5.jpg)
│
└── backend/
    ├── server.js           # Main backend entry
    ├── routes/
    │   └── feedback.js     # Feedback API endpoints
    ├── models/
    │   └── Feedback.js     # Mongoose schema
    ├── .env                # Environment variables
    ├── package.json        # Dependencies & scripts
    └── node_modules/       # Installed npm packages
```

---

## ⚙️ Tech Stack  

**Frontend:**  
> HTML 5 · TailwindCSS · JavaScript · Web Speech API  

**Backend:**  
> Node.js · Express.js · Mongoose  

**Database:**  
> MongoDB (Local or Atlas Cloud)  

---

## 🧰 Prerequisites  
Install the following tools before setup:  
- 🟢 [Node.js LTS](https://nodejs.org)  
- 🍃 [MongoDB Community Server](https://www.mongodb.com/try/download/community)  
- 💻 [VS Code](https://code.visualstudio.com/)  
- (Optional) 🧭 [MongoDB Compass](https://www.mongodb.com/products/compass)  

---

## 🚀 Setup & Run  

### 1️⃣ Clone or create project folder  
```bash
mkdir voice-feedback
cd voice-feedback
```

### 2️⃣ Setup Backend  
```bash
cd backend
npm init -y
npm install express mongoose dotenv cors nodemon
```

Create a file **.env**  
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/voice_feedback
```

Run the backend  
```bash
npm run dev
```

---

### 3️⃣ Setup Frontend  
```bash
cd ../frontend
npx http-server -p 3000
```

If PowerShell blocks it:  
```bash
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Open in browser → [http://localhost:3000](http://localhost:3000)

---

## 🔗 How It Works  

1. User selects a username (Alex or Riya).  
2. Click **Start Recording** → speaks feedback.  
3. Browser converts voice to text (Web Speech API).  
4. Click **Save Feedback** → sent to backend API.  
5. Backend stores it in MongoDB.  
6. All feedback is fetched & shown instantly on the page.  

---

## 🧾 API Endpoints  

| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/api/feedback` | Save a new feedback |
| `GET` | `/api/feedback` | Retrieve all feedback |

### 📦 Example POST Body
```json
{
  "username": "Alex",
  "productName": "GTA V Premium Edition",
  "feedback": "Amazing gameplay and graphics!",
  "metadata": {
    "language": "en-IN",
    "duration": 12
  }
}
```

---

## 🗄️ MongoDB Commands (for verification)

| Task | Command |
|------|----------|
| Open shell | `mongosh` |
| Use DB | `use voice_feedback` |
| Show collections | `show collections` |
| View all feedbacks | `db.feedbacks.find().pretty()` |
| Clear all feedbacks | `db.feedbacks.deleteMany({})` |
| Drop DB | `db.dropDatabase()` |

---

## 🧱 Database Schema  

```js
{
  username: String,
  productName: String,
  feedback: String,
  metadata: {
    language: String,
    duration: Number,
    userAgent: String
  },
  createdAt: Date
}
```

---

## 🧭 Tools for Viewing Data  

- **MongoDB Compass** – GUI tool to view, edit, or delete records visually  
- **Studio 3T** – Advanced IDE for MongoDB (query builder, CSV export)  
- **NoSQL Booster** – Lightweight alternative GUI  

---

## 💡 Future Enhancements  
- 🔑 Login/signup system for real users  
- ⭐ Add star rating along with feedback  
- 📊 Admin dashboard with filters and analytics  
- 🤖 Sentiment analysis using AI APIs  
- 📤 Export feedback data to Excel/CSV  

---

## 👨‍💻 Author  

**Developer:** Karan Tiwari  
**Role:** DevOps Engineer / Full-Stack Developer  
**Purpose:** Demonstration of real-world voice-enabled web application using the MERN stack.  

---

### 🏁 Quick Start Commands  

| Task | Command |
|------|----------|
| Start MongoDB | `net start MongoDB` |
| Run backend | `npm run dev` |
| Run frontend | `npx http-server -p 3000` |
| Stop backend | `Ctrl + C` |

---

> 💬 *“Your voice is your feedback — now powered by code.”*
