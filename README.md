# Placement & Interview Prep Tracker

A full-stack MERN application built to track job applications, online assessments, interviews, deadlines, and DSA preparation topics in one place.

## Features

- **CRUD Operations:** Create, view, edit, and delete placement applications with inline validation and delete confirmation.
- **Status Tracking & Summary Stats:** Track applications across `Applied`, `OA`, `Interview`, `Offer`, and `Rejected` with a live summary bar (`StatsBar`).
- **Search & Filtering:** Filter by status and perform case-insensitive search across company names, roles, and DSA topics.
- **Centralized Error Handling:** Backend middleware handles Mongoose `ValidationError` and invalid `CastError` ObjectIds with consistent JSON responses.
- **Responsive UI:** Built with React (Vite), modular components, loading/empty states, and error banners.

## Tech Stack

- **Frontend:** React (Vite), Axios, modern CSS
- **Backend:** Node.js, Express.js (ES modules)
- **Database:** MongoDB Atlas with Mongoose
- **Development Workflow:** Git, GitHub, CodeZero VS Code Extension (with GitHub Copilot CLI)

## Project Structure

```text
placement-tracker/
├── client/                  # React (Vite) frontend
│   └── src/
│       ├── api/axios.js     # Configured Axios instance
│       ├── components/      # ApplicationCard, ApplicationForm, StatsBar
│       ├── App.jsx
│       └── App.css
└── server/                  # Express & MongoDB backend
    └── src/
        ├── controllers/     # CRUD & query filter logic
        ├── middleware/      # Centralized error handler
        ├── models/          # Application Mongoose schema
        ├── routes/          # /api/applications routes
        └── app.js
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check endpoint |
| `GET` | `/api/applications` | Fetch all applications (supports `?status=` and `?search=`) |
| `POST` | `/api/applications` | Create a new application |
| `PUT` | `/api/applications/:id` | Update an existing application |
| `DELETE` | `/api/applications/:id` | Delete an application |

## Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/udayanawati/placement-tracker.git](https://github.com/udayanawati/placement-tracker.git)
cd placement-tracker
```

### 2. Backend setup
```bash
cd server
npm install
```
Create a `.env` file in `server/`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string/placement-tracker
```
Start the backend:
```bash
npm run dev
```

### 3. Frontend setup
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## Development Workflow with CodeZero

This project was planned, implemented, and verified incrementally using the **CodeZero** VS Code extension:
1. **Model (`Application.js`):** Generated Mongoose schema with required checks, trimming, `status` enum constraints, defaults, and `timestamps: true`.
2. **Backend API:** Implemented CRUD controllers with escaped regex search, Express routes, and centralized error middleware; verified with `node --check` and PowerShell API tests.
3. **Frontend UI:** Built `StatsBar`, `ApplicationCard`, `ApplicationForm`, and `App.jsx`; verified with `npm run lint --prefix client` and `npm run build --prefix client`.