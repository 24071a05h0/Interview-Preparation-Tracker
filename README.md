# Interview Preparation Tracker

A full-stack web application built to help students track their coding interview preparation progress, log solved problems, maintain streaks, and access study roadmaps.

## 🚀 Tech Stack
- **Frontend:** React.js, Vite, Bootstrap, Recharts, React Router
- **Backend:** Node.js, Express.js, JWT Authentication
- **Database:** MongoDB, Mongoose

## 📋 Features
- **User Authentication:** Secure JWT-based registration and login.
- **Problem Tracker:** Log DSA, System Design, or Aptitude problems and filter them by difficulty and topic.
- **Interactive Dashboard:** Visual charts (Bar, Pie) to analyze your progress and identify weak areas.
- **Streak Tracker:** Keep yourself motivated with daily login streaks.
- **Roadmap:** A checklist format roadmap for essential interview topics.
- **Notes:** Rich markdown-capable personal notes for specific topics.

## 🛠️ How to Run Locally

### Prerequisites
Make sure you have Node.js and MongoDB installed on your system.
Ensure your local MongoDB instance is running (default: `mongodb://localhost:27017`).

### 1. Clone the repository
Navigate to the project root directory in your terminal:
```bash
cd "Interview Preparation Tracker"
```

### 2. Setup the Backend Server
1. Navigate to the server folder:
```bash
cd server
```
2. Install dependencies:
```bash
npm install
```
3. Confirm `.env` file settings (it is already created for you):
```text
PORT=5000
MONGODB_URI=mongodb://localhost:27017/interview-tracker
JWT_SECRET=super_secret_interview_tracker_key_123!
```
4. Start the backend development server:
```bash
npm run dev
```
The server should now be running on `http://localhost:5000`.

### 3. Setup the Frontend Client
1. Open a **new** terminal window and navigate to the client folder:
```bash
cd "Interview Preparation Tracker/client"
```
2. Install dependencies:
```bash
npm install
```
3. Start the frontend development server:
```bash
npm run dev
```
The React app will be available at `http://localhost:5173`.

### 4. Test the App
1. Open your browser and navigate to `http://localhost:5173`.
2. Register a new user account.
3. Log in, add some solved problems, and view your progress on the dashboard!
