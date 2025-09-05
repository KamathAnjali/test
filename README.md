# User Management App (Node.js & React + Vite)

This is a simple, full-stack test application that allows for the creation and retrieval of users. The project consists of a Node.js backend API and a React frontend application.

## Project Structure

The repository is organized into two primary folders:

-   `/backend`: A Node.js and Express.js REST API that handles user data logic, storage, and validation.
-   `/frontend`: A React application (built with Vite) that provides the user interface to interact with the backend.

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

-   [Node.js](https://nodejs.org/) (v18 or later is recommended)
-   [npm](https://www.npmjs.com/) (Node Package Manager, comes with Node.js)

## Getting Started

Follow the instructions below to get both the backend and frontend projects running on your local machine.

### 1. Backend Setup (API)

First, set up and run the backend server.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install the required npm packages
npm install

# 3. Start the server
node index.js
```

✅ The API server will now be running and listening on **http://localhost:3000**.

### 2. Frontend Setup (UI)

In a **new terminal window**, set up and run the frontend application.

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install the required npm packages
npm install

# 3. Start the frontend development server
npm run dev
```

✅ The frontend application will now be available at **http://localhost:5173**.

---

## API Reference

The backend exposes the following REST endpoints.

### Add a New User

Creates a new user. Performs validation to ensure the email is unique and all fields are present.

-   **Endpoint:** `POST /users`
-   **Headers:** `Content-Type: application/json`

**Example Request Body:**

```json
{
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "age": 31
}
```

**Example Success Response (`201 Created`):**

```json
{
  "id": 1,
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "age": 31
}
```

**Example Error Response (`400 Bad Request`):**

```json
{
  "error": "Email already exists"
}
```

### Retrieve All Users

Retrieves a list of all users that have been created.

-   **Endpoint:** `GET /users`

**Example Success Response (`200 OK`):**

```json
[
  {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "age": 31
  },
  {
    "id": 2,
    "name": "John Smith",
    "email": "john.smith@example.com",
    "age": 45
  }
]
```

### Retrieve a Single User by ID

Retrieves a single user that matches the specified ID.

-   **Endpoint:** `GET /users/:id`

**Example Success Response (`200 OK`):**

```json
{
  "id": 1,
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "age": 31
}
```

**Example Error Response (`404 Not Found`):**

```json
{
  "message": "User not found"
}
```

---

## Assumptions Made

-   **In-Memory Database:** For simplicity, the backend uses a simple in-memory array to store user data. This means all data will be cleared every time the server is restarted.
-   **No Authentication:** The API endpoints are public and do not implement any authentication or authorization layers.
-   **Development Environment:** The instructions assume the project is being run on a local development machine. The frontend is configured to make API calls to `http://localhost:3000`.
-   **Basic Validation:** Validation is limited to the specified requirements (non-empty fields, valid & unique email, age is a positive integer). More complex error handling is not in scope.