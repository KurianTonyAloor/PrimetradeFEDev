Pride.ai - MERN Stack Developer Task

This is the completed assignment for the Frontend Developer Intern role. It is a full-stack MERN application with a React/Next.js frontend and a Node.js/Express backend.

## Project Structure

This repository is a monorepo containing two projects:
* `/frontend`: The Next.js frontend application.
* `/backend`: The Express.js backend API.

## How to Run

You will need two terminals to run this project.

### 1. Backend (Terminal 1)

```bash
# Navigate to the backend folder
cd backend

# Install dependencies
npm install

# Create a .env file and add your MONGO_URI and JWT_SECRET
# (see .env.example)

# Run the server
npm run dev
```
The server will be running on `http://localhost:5000`.

### 2. Frontend (Terminal 2)

```bash
# Navigate to the frontend folder
cd frontend

# Install dependencies
npm install

# Run the client
npm run dev
```
The app will be running on `http://localhost:3000`.

## Features

* JWT-based user authentication (Register & Login)
* Protected API routes
* Full CRUD (Create, Read, Update, Delete) for user-specific "Notes"
* User profile fetching and updating
