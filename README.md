# TaskFlow – MERN Task & Project Management System

TaskFlow is a full-stack task and project management application built using the MERN stack. It helps users organize tasks, manage projects, track deadlines, and monitor productivity through an interactive dashboard.

## Features

- Interactive Dashboard with task and project summaries.
- Create, update, and delete tasks.
- Create and manage projects.
- Assign tasks to projects.
- Search and filter tasks and projects.
- Track upcoming and overdue deadlines.
- Analytics with task status and priority charts.
- Settings for profile, workspace, and preferences.
- Modern, responsive user interface.

## Technology Stack

**Frontend:** React.js, Vite, JavaScript, CSS, Recharts, Lucide React

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

## Project Structure

```text
TaskFlow-MERN/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Nandhana9304/TaskFlow-MERN.git
cd TaskFlow-MERN
```

### 2. Install dependencies

Frontend:

```bash
cd client
npm install
```

Backend (in a separate terminal):

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB connection string. Never upload your `.env` file.

### 4. Start the application

Backend:

```bash
cd server
npm start
```

Frontend (in another terminal):

```bash
cd client
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

## Future Improvements

- User authentication and authorization.
- Team collaboration.
- Advanced reporting and deployment.

## Author

**Nandhana Biju**

