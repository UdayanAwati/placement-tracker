# Placement & Interview Prep Tracker

A full-stack MERN application built to track job applications, online assessments, interviews, deadlines, and DSA preparation topics in one place.

## Features

- **CRUD Operations:** Create, view, edit, and delete placement applications with inline validation and delete confirmation.
- **Status Tracking & Summary Stats:** Track applications across `Applied`, `OA`, `Interview`, `Offer`, and `Rejected` with a live summary bar (`StatsBar`).
- **Search & Filtering:** Filter by status and perform case-insensitive search across company names, roles, and DSA topics.
- **Centralized Error Handling:** Backend middleware handles Mongoose `ValidationError` and invalid `CastError` ObjectIds with consistent JSON responses.
- **Responsive UI:** Built with React (Vite), modular components, loading/empty states, and error banners.

## Screenshots

### Dashboard & Summary Stats
![Dashboard](screenshots/dashboard.png)

### Add / Edit Application Modal
![Add Application Modal](screenshots/add-modal.png)

### Status Filtering & Search
![Filtered View](screenshots/filtered.png)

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
├── screenshots/             # App screenshots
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

## AI Development Experience (CodeZero)

I used the **CodeZero VS Code extension** alongside GitHub Copilot CLI to follow a structured plan-review-implement workflow across three core development tasks:

1. **Application Mongoose Model (`server/src/models/Application.js`)**
   - **How CodeZero helped:** Planned and generated the Mongoose schema using the project's existing ES module syntax, including field constraints (`trim`, `maxlength`, `enum`), default values, custom validation messages, and `timestamps: true`.
   - **Independent verification:** Reviewed the generated schema against requirements, confirmed the `Application` export and all 5 status enum values, and verified the backend restarted cleanly with `nodemon` and no errors.
   - **Outcome:** A clean, validated database model ready for CRUD operations and committed to `main`.

2. **Backend CRUD API & Centralized Error Handling (`server/src/`)**
   - **How CodeZero helped:** Planned and implemented `applicationController.js`, `applicationRoutes.js`, and `errorHandler.js`, mounted the routes in `app.js` while keeping `/api/health`, and safely escaped user input for case-insensitive regex search.
   - **Independent verification:** Ran `node --check` on all four modified files, tested live `POST`, `GET`, and filtered `GET ?status=&search=` endpoints in PowerShell, verified data persistence in MongoDB Compass (`placement-tracker` → `applications`), and confirmed an invalid ObjectId returned HTTP `400` (`"Invalid application ID"`).
   - **Outcome:** Fully functional, verified REST API with consistent error responses.

3. **React Frontend UI (`client/src/`)**
   - **How CodeZero helped:** Built the modular `ApplicationForm.jsx`, `ApplicationCard.jsx`, and `StatsBar.jsx` components, updated `App.jsx` and `App.css`, and wired up search/filter query parameters, delete confirmation, and loading/empty/error states.
   - **Independent verification:** Ran `npm run lint --prefix client` and `npm run build --prefix client` (both passed cleanly), then manually tested creating, editing, filtering, searching, and deleting records in the browser and refreshing to confirm MongoDB persistence.
   - **Outcome:** Responsive, working MERN frontend with clean build and lint checks.

## Known Limitations

- **Single-user scope:** There is no user authentication or multi-user login; all applications live in one shared `applications` collection.
- **Automated backend tests:** `server/package.json` uses a placeholder test script, so backend endpoints were verified via `node --check`, PowerShell `Invoke-RestMethod` checks, and MongoDB Compass rather than an automated Jest/Supertest suite.
- **Local environment setup:** Running the app requires your own MongoDB Atlas connection string in `server/.env`.