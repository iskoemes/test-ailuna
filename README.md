# Cloud File Storage (Google Drive Clone)

A fully functional cloud file storage application built with React, Express, Prisma, and PostgreSQL.

## Features
- **User Authentication**: Secure register/login with JWT.
- **Nested Folders**: Organize your files in hierarchical folders.
- **File Management**: Upload, download, rename, and delete files.
- **Trash System**: Move items to trash and restore them or delete permanently.
- **Recent Files**: Quick access to your latest activity.
- **Search**: Real-time search for files and folders.
- **Responsive UI**: Modern, mobile-first design using Tailwind CSS and Framer Motion.

## Tech Stack
- **Frontend**: React, Vite, TypeScript, Zustand, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express, TypeScript, Prisma ORM.
- **Database**: PostgreSQL.
- **Storage**: Local file storage (`uploads/` directory).

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL database instance

### 2. Backend Setup
1. Navigate to the `server` directory: `cd server`
2. Configure `.env` file with your database credentials:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/db_name?schema=public"
   ```
3. Generate Prisma client: `npm run prisma:generate` (from root) or `npx prisma generate` (from server)
4. Run migrations (requires DB connection): `npx prisma migrate dev`

### 3. Frontend Setup
1. Navigate to the `client` directory: `cd client`
2. Install dependencies (if not already done): `npm install`

### 4. Running the Application
From the root directory, run:
```bash
npm run dev
```
This will start both the backend (port 5000) and the frontend (port 5173) concurrently.

## Project Structure
- `server/`: Express backend with Prisma models and controllers.
- `client/`: React frontend with components and Zustand stores.
- `uploads/`: Local directory where files are stored.
