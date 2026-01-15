# AI Resume Analyzer (ATS-Style Application)

A web-based Applicant Tracking System (ATS)-style application that analyzes resumes against job descriptions using AI. The project demonstrates full‑stack development with Azure, a SQL database, and an external AI API.

This repository is designed to be **easy to understand, easy to run locally, and easy to demo**.

---

## 🚀 What This Project Does

* Stores **resumes** and **job descriptions**
* Uses AI (Gemini API) to analyze how well a resume matches a job
* Generates structured scores and insights (match %, missing skills, strengths)
* Persists results in a database
* Displays everything in a simple web UI (frontend added in Week 2)

This project simulates a real-world recruiting / ATS system.

---

## 🧱 Tech Stack

| Layer          | Technology                             |
| -------------- | -------------------------------------- |
| Frontend       | React (Azure Static Web Apps)          |
| Backend        | Azure Functions (Node.js / TypeScript) |
| Database       | Azure SQL Database (Free Tier)         |
| AI             | Google Gemini API (Free Tier)          |
| Source Control | GitHub                                 |

---

## 📁 Repository Structure

```
resume-analyzer/
├─ frontend/   # React frontend (Week 2)
├─ api/        # Azure Functions backend
├─ docs/       # SQL schema & documentation
├─ README.md
```

---

## ⚙️ Running the Backend Locally

### Prerequisites

* Node.js (LTS)
* Azure Functions Core Tools
* Azure SQL Database

### Setup

1. Clone the repository
2. Navigate to the API folder:

   ```bash
   cd api
   ```
3. Install dependencies:

   ```bash
   npm install
   ```
4. Create `local.settings.json` (this file is ignored by Git):

   ```json
   {
     "IsEncrypted": false,
     "Values": {
       "FUNCTIONS_WORKER_RUNTIME": "node",
       "SQL_CONNECTION_STRING": "<your-azure-sql-connection-string>"
     }
   }
   ```
5. Run the database schema found in:

   ```
   docs/sql/schema.sql
   ```
6. Start the Functions host:

   ```bash
   func start
   ```

The API will be available at:

```
http://localhost:7071/api
```

---

## 🔌 API Endpoints (Week 1)

### Resumes

* `POST /api/resumes`
* `GET /api/resumes`

### Jobs

* `POST /api/jobs`
* `GET /api/jobs`

---

## 📊 Database Schema

The database contains three tables:

* `Resumes`
* `Jobs`
* `Analyses`

The full schema is located in:

```
docs/sql/schema.sql
```

---

## 🗓️ Project Roadmap

### ✅ Week 1 — Backend Foundation

* Azure Functions API
* Azure SQL Database
* Resume & Job CRUD

### 🟡 Week 2 — Frontend UI

* React application
* Resume & job management UI

### 🟠 Week 3 — AI Integration

* Gemini API integration
* Resume–job analysis
* Scoring & insights

### 🔵 Week 4 — Reporting & Polish

* Dashboard
* Reports
* Error handling & validation

---

## 🔐 Security Notes

* Secrets are stored **only** in `local.settings.json`
* No credentials are committed to GitHub

---

## 📌 Status

✅ Backend working locally
✅ Azure SQL connected
🚧 Frontend and AI integration in progress

---

## 📄 License

This project is for educational and demonstration purposes.
