<<<<<<< HEAD
# Campus Facility Complaint Management System

Full Stack Development MT2 practical project.

## Stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- Fetch API

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas account

## 1. Backend setup
```bash
cd backend
npm install
```
Create `backend/.env` from `.env.example` and set your MongoDB connection string.
```bash
npm run dev
```
Backend runs at http://localhost:5000

## 2. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## 3. GitHub
Create a repository named `fsd3-mt2`. From this project root:
```bash
git init
git add .
git commit -m "Initial commit - Campus Complaint Management"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fsd3-mt2.git
git push -u origin main
```
Never upload `.env` or `node_modules`.

## API endpoints
- POST `/api/complaints`
- GET `/api/complaints`
- GET `/api/complaints/:id`
- PUT `/api/complaints/:id`
- DELETE `/api/complaints/:id`
- GET `/api/dashboard`

## Note
The examination brief's project requirements are complaint-management APIs. Its evaluation table/final-submission paragraph contains inconsistent references to event registration/student registration; this implementation follows the detailed complaint-management requirements and endpoints.
=======
# fsd3-mt2
>>>>>>> 1a9235e1d35d9af58aeb43c84797d4c2968d96e6
