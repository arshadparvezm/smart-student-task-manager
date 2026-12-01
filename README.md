# Smart Student Task Manager

A full-stack web application designed to help students organize, manage, and track their daily academic tasks efficiently.

## Overview

Smart Student Task Manager allows students to create tasks, set priorities, manage deadlines, update task progress, and monitor their overall productivity through a simple dashboard.

## Features

- User Registration and Login
- JWT-based Authentication
- Protected Dashboard
- Create, Read, Update, and Delete Tasks
- Task Priority Management
- Task Status Tracking
- Due Date Management
- Search Tasks
- Filter Tasks by Status
- Dashboard Statistics
- Responsive User Interface

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
smart-student-task-manager/
|
|-- backend/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- server.js
|
|-- frontend/
|   |-- public/
|   |-- src/
|       |-- components/
|       |-- pages/
|       |-- services/
|       |-- App.jsx
|
|-- .gitignore
|-- README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- MongoDB
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/arshadparvezm/smart-student-task-manager.git
```

### 2. Open the Project Folder

```bash
cd smart-student-task-manager
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Start the Backend Server

```bash
node server.js
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Install Frontend Dependencies

Open a second terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

**Note:** Make sure MongoDB is running locally before starting the backend.

## Database

- Database: MongoDB
- Database Name: `smart_student_task_manager`

## Future Improvements

- Task reminders and notifications
- Calendar integration
- Enhanced analytics
- Cloud deployment

## Author

**Arshad Parvez**

BCA Student | Full Stack Development Learner

GitHub: https://github.com/arshadparvezm