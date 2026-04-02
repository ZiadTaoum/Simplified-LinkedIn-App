# Simplified LinkedIn App

This project is a modern Node.js/TypeScript backend with a beautiful Bootstrap-styled frontend featuring role-based access control (Admin & User roles). It includes CRUD operations for users, jobs, and applications with separate dashboards for different user roles.

## 🎨 Features

- **Modern UI** with Bootstrap 5 styling
- **User Authentication** with role-based access
- **Admin Dashboard**: Create/manage jobs, view applications, manage users
- **User Dashboard**: Browse available jobs, apply to jobs, track applications
- **Dockerized**: Full Docker & Docker Compose setup
- **MongoDB**: Persistent data storage

## 🚀 Getting Started

1. **Install dependencies** locally (not required when running in Docker):
   ```bash
   npm install
   ```

2. **Run locally** (development):
   ```bash
   npm run dev
   ```

3. **Run with Docker**:
   ```bash
   docker-compose up --build
   ```

   - Open `http://localhost:3000` to access the app
   - MongoDB is available at `mongodb://localhost:27017/jobs`

## 👥 User Roles

### Admin
- Create and manage job postings
- View all applications
- Manage user accounts

### User
- Browse available jobs
- Apply to job postings
- Track application status

## 🌐 Pages

- **Login/Register** (`index.html`): Login with existing account or register new account
- **Admin Dashboard** (`admin-dashboard.html`): Full control panel for admins
- **User Dashboard** (`user-dashboard.html`): Job browsing and application tracking for users

## 📁 Updated File Structure

```
simplified-linkedin-app/
├── Dockerfile
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── src/
│   ├── app.ts                 # Serves static files + API
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   ├── userController.ts  # Create & fetch users
│   │   ├── jobController.ts   # CRUD for jobs
│   │   └── applicationController.ts
│   ├── models/
│   │   ├── User.ts            # Includes role field
│   │   ├── Job.ts
│   │   └── Application.ts
│   └── routes/
│       ├── userRoutes.ts
│       ├── jobRoutes.ts
│       └── applicationRoutes.ts
└── public/
    ├── index.html             # Login/Register
    ├── admin-dashboard.html   # Admin panel
    ├── user-dashboard.html    # User panel
    ├── users.html             # Legacy (optional)
    ├── jobs.html              # Legacy (optional)
    └── applications.html      # Legacy (optional)
```

## 🔗 Key Components

### User Model
Now includes a `role` field with values: `'admin'` or `'user'` (default).

### Controllers
- **userController**: `createUser()`, `getUsers()`
- **jobController**: `createJob()`, `getJobs()`, `getJobById()`, `updateJob()`, `deleteJob()`
- **applicationController**: `applyToJob()`, `getApplications()`, `updateApplicationStatus()`

### Authentication
- Basic authentication via email/password matching in localStorage
- Role-based redirection on login (admin → admin-dashboard, user → user-dashboard)
- Session stored in browser localStorage

## 🧪 Test Flow

1. **Register**: Go to `http://localhost:3000` and register as Admin or User
2. **Admin**:
   - Create a job posting
   - View all applications
   - Manage users
3. **User**:
   - Login as user
   - Browse available jobs
   - Click "Apply Now" to submit application
   - Track application status

## 🛠 API Endpoints

### Users
- `POST /api/users` - Create user
- `GET /api/users` - Get all users

### Jobs
- `POST /api/jobs` - Create job (admin only)
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job by ID
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Applications
- `POST /api/applications` - Apply to job
- `GET /api/applications` - Get all applications
- `PUT /api/applications/:id` - Update application status

---

_A complete LinkedIn-like application with role-based dashboards and beautiful UI, all running in Docker._

## 📁 File Structure & Responsibilities

```
simplified-linkedin-app/
├── Dockerfile            # builds the Node app image
├── docker-compose.yml    # configures the api and mongo services
├── package.json          # project metadata & npm scripts
├── tsconfig.json         # TypeScript configuration
└── src/
    ├── app.ts            # main application entry point
    ├── config/
    │   └── database.ts   # MongoDB connection
    ├── controllers/
    │   ├── userController.ts      # user CRUD
    │   ├── jobController.ts       # job CRUD
    │   └── applicationController.ts # application management
    ├── models/
    │   ├── User.ts        # user schema
    │   ├── Job.ts         # job schema
    │   └── Application.ts # application schema
    └── routes/
        ├── userRoutes.ts      # user endpoints
        ├── jobRoutes.ts       # job endpoints
        └── applicationRoutes.ts # application endpoints
```

### `src/app.ts`
- Entry point of the API server.
- Sets up Express, connects to MongoDB using `MONGO_URI` env variable, and defines routes.
- Executed via `npm run dev` (uses `ts-node-dev` for live reload).

### `src/controllers/`
- **userController.ts**: Handles user creation with duplicate email check.
- **jobController.ts**: CRUD for jobs (create, read, update, delete).
- **applicationController.ts**: Apply to jobs, fetch applications, update status.

### `src/models/`
- **User.ts**: Schema for users (name, email, password).
- **Job.ts**: Schema for jobs (title, description, company, etc.).
- **Application.ts**: Schema for applications (user-job links with status).

### `src/routes/`
- **userRoutes.ts**: `/api/users` endpoints.
- **jobRoutes.ts**: `/api/jobs` endpoints (GET /, POST /, GET /:id, PUT /:id, DELETE /:id).
- **applicationRoutes.ts**: `/api/applications` endpoints (POST / for apply, GET /, PUT /:id for status).

### `src/config/database.ts`
- Connects to MongoDB using Mongoose.

### `Dockerfile`
- Starts from the `node:20` base image.
- Copies `package*.json` and installs dependencies.
- Copies the rest of the repository and exposes port 3000.
- Default command runs `npm run dev` inside the container.

### `docker-compose.yml`
- **`api` service**:
  - Uses `node:20` image and the local code as a bind mount.
  - Runs `npm install && npm run dev` to always have dependencies installed and live-reload working.
  - Depends on `mongo` and passes `MONGO_URI` pointing to `mongodb` service.
  - Forwards container port 3000 to host port 3000.

- **`mongo` service**:
  - Runs a MongoDB 7 container.
  - Persists data in a named volume `mongo-data` so DB state survives restarts.
  - Exposes port 27017 for host connections (optional).

## 🔗 Linking Components

- **App <→ MongoDB**: The app reads `process.env.MONGO_URI` (set by compose) and opens a Mongoose connection when `app.ts` starts.
- **Docker & Source**: In development compose mounts the current directory into `/app` so editing code triggers a restart via `ts-node-dev`.
- **Docker Networking**: Compose creates a network where services can refer to each other by name (`mongo`).
- **Environment Variables**: `dotenv` loads `.env` (not committed), and Docker overrides values using `environment:` in `docker-compose.yml`.

## 🛠 Behavior Overview

- **Starting the server**: the TypeScript file `src/app.ts` is transpiled on the fly by `ts-node-dev`, which watches for changes and restarts the process.
- **Database**: Mongoose manages schemas and communication with MongoDB; models would typically live in a `models/` folder (not shown here).
- **API Requests**: Express handles HTTP requests. Endpoints are defined in `app.ts` or imported modules.

## 📡 API Endpoints

### Users
- `POST /api/users` - Create user (JSON: name, email, password)
- Returns 400 if email exists.

### Jobs
- `POST /api/jobs` - Create job (JSON: title, description, company, location, salary)
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job by ID
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Applications
- `POST /api/applications` - Apply to job (JSON: userId, jobId)
- `GET /api/applications` - Get all applications (with populated user/job data)
- `PUT /api/applications/:id` - Update application status (JSON: status - pending/accepted/rejected)

---

_for more complex projects, you’d expand `src/` with routers, services, and models. This README covers the essentials and shows how each part is linked to form a working, containerised Node.js app._


## docker-compose.yml commented version :
version: "3.9"

services:

  api:
    build: . /* build the image from the Dockerfile in the current directory (node:20) */
    container_name: node-api /* name of the container */
    working_dir: /app
    volumes: /* code changes instantly reflect , no rebuild needed */
      - .:/app 
    ports: /* localhost:3000 → container:3000 */
      - "3000:3000"
    command: sh -c "npm install && npm run dev"
    depends_on: /* start MongoDB container before API container. No Garauntee its ready*/
      - mongo
    environment: 
      MONGO_URI: mongodb://mongo:27017/jobs

  mongo:
    image: mongo:7
    container_name: mongodb
    ports:
      - "27017:27017"
    volumes: /* persist data even if container is removed . This stores the database outside the container.*/
      - mongo-data:/data/db

volumes:
  mongo-data: