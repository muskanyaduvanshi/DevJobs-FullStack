# ![Project Image](./demo_img/project_tablet.png)

# Devjobs web app

> A full-stack job board for developers. Job seekers can search, save and apply for jobs and track their applications; recruiters can post jobs and manage applicants; admins can manage the whole platform.

# Table of Contents

- [Description](#description)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Screenshots](#screenshots)
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Author](#author)

---

# Description

A job board connecting employers/recruiters with job seekers. Job seekers can register, build a profile with a resume, search and filter jobs, apply and save jobs, and track application status. Recruiters can register a company account, post/edit/delete jobs and manage applicants. Admins can manage users, recruiters, jobs and application statuses from an admin panel.

---

# Technologies Used

### Frontend

- vite: "^4.3.2"
- react: "^18.2.0"
- react-dom: "^18.2.0"
- react-router-dom: "^6.11.2"
- JavaScript, CSS

### Backend (`/server`)

- Node.js / Express
- MongoDB + Mongoose
- JWT authentication + bcrypt password hashing
- Multer (PDF resume & profile picture uploads)
- express-validator

---

# Features

- Responsive, dark-mode-enabled job board (unchanged from the original design)
- Job search, filters (location, contract type, work mode, category, salary, experience) and pagination
- User registration/login (JWT), persistent sessions, protected routes
- User profile: picture, skills, education, experience, location, about, resume (PDF) upload
- Apply to jobs (one application per user per job) with live status: Applied, Under Review, Interview Scheduled, Rejected, Selected
- Save/unsave jobs, dedicated Applied Jobs & Saved Jobs pages with search/filter
- Recruiter accounts: post/edit/delete jobs, view & update applicant status
- Admin panel: manage users, recruiters, jobs, and applications
- Browser compatible, fully responsive, persistent dark mode

---

# Screenshots

![project_img](./demo_img/project_detailspage.png)

### dark mode

---

![project_img](./demo_img/dark-mode_2.png)

---

### mobile

---

![project_img](./demo_img/project_mobile.png)

---

[Back To The Top](#devjobs-web-app)

# Setup

You'll need Node.js (>=18), npm, and a running MongoDB instance (local or Atlas).

## 1. Clone the repository

```
$ git clone <your-repo-url>
$ cd Devjobs-main
```

## 2. Backend setup

```
$ cd server
$ npm install
$ cp .env.example .env
# edit .env with your MongoDB URI and a JWT secret
$ npm run seed     # optional: populates the Jobs collection with sample data
$ npm run dev       # starts the API on http://localhost:5000
```

A default admin account is created automatically the first time the server starts, using the `ADMIN_EMAIL` / `ADMIN_PASSWORD` values from `server/.env`.

## 3. Frontend setup

In a second terminal, from the project root:

```
$ npm install
$ cp .env.example .env
# edit .env if your API isn't on http://localhost:5000
$ npm run dev
```

The app will be available at `http://localhost:5173`. Make sure the backend (step 2) is running first — the homepage loads jobs from your own API now.

---

# Environment Variables

**Frontend** (`.env`, project root):

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, e.g. `http://localhost:5000/api` |

**Backend** (`server/.env`):

| Variable | Description |
|---|---|
| `PORT` | Port the API listens on (default `5000`) |
| `CLIENT_URL` | Frontend origin, used for CORS (default `http://localhost:5173`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs — set this to a long random string |
| `JWT_EXPIRES_IN` | Token lifetime (default `7d`) |
| `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Credentials for the auto-created default admin account |

---

# API Reference

Base URL: `VITE_API_URL` (e.g. `http://localhost:5000/api`)

```
POST   /auth/register              User registration
POST   /auth/login                 User login
POST   /auth/recruiter/register    Recruiter registration
POST   /auth/recruiter/login       Recruiter login
POST   /auth/admin/login           Admin login
GET    /auth/me                    Current logged-in account (any role)

GET    /jobs                       List jobs (search, location, contract, workMode,
                                    category, experience, salaryMin, salaryMax, sort, page, limit)
GET    /jobs/:id                   Job details
POST   /jobs                       Create job (recruiter/admin)
PUT    /jobs/:id                   Update job (recruiter who owns it / admin)
DELETE /jobs/:id                   Delete job (recruiter who owns it / admin)
GET    /jobs/recruiter/mine        Jobs posted by the logged-in recruiter

POST   /applications/:jobId        Apply to a job (user)
GET    /applications/mine          My applications (user)
GET    /applications/status/:jobId Check if I've applied (user)
GET    /applications/job/:jobId    Applicants for a job (recruiter/admin)
PUT    /applications/:id/status    Update application status (recruiter/admin)

GET    /saved-jobs                 My saved jobs (user)
POST   /saved-jobs/:jobId          Save a job (user)
DELETE /saved-jobs/:jobId          Unsave a job (user)

GET    /users/profile              My profile (user)
PUT    /users/profile              Update profile fields (user)
POST   /users/profile-picture      Upload profile picture (user)
POST   /users/resume               Upload resume PDF (user)
DELETE /users/resume               Delete resume (user)

GET    /admin/stats                Platform stats (admin)
GET    /admin/users                List/search users (admin)
DELETE /admin/users/:id            Delete a user (admin)
GET    /admin/recruiters           List/search recruiters (admin)
DELETE /admin/recruiters/:id       Delete a recruiter (admin)
GET    /admin/jobs                 List all jobs (admin)
GET    /admin/applications         List all applications (admin)
PUT    /admin/applications/:id/status  Update application status (admin)
```

All protected routes require an `Authorization: Bearer <token>` header, where `<token>` is returned from the relevant login/register endpoint.

[Back To The Top](#devjobs-web-app)

---



# Author

- Github - [PrasannArora](https://github.com/PrasannArora)
- Github - [KomalGangwar](https://github.com/KomalGangwar)
- Github - [Harsh](https://github.com/harshkatariya18)
- Github - [KamleshGangwar](https://github.com/kamleshgangwar)
  

[Back To The Top](#devjobs-web-app)
