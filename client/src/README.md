# TaskFlow – Task & Project Management System

TaskFlow is a full-stack MERN application designed to help users organize tasks, manage projects, monitor progress, and analyze workspace productivity through a clean and user-friendly dashboard.

## Features

### 1. Dashboard
- Overview of total, completed, in-progress, and pending tasks.
- Recent activity overview.
- Upcoming deadlines.
- Quick access to task creation.

### 2. Task Management
- Create, view, edit, and delete tasks.
- Set task priorities: Low, Medium, and High.
- Manage task statuses: To Do, In Progress, and Completed.
- Assign tasks to projects.
- Set due dates.
- Search and filter tasks.
- Identify overdue, upcoming, and due-today tasks.

### 3. Project Management
- Create, edit, view, and delete projects.
- Search projects.
- Associate tasks with projects.
- Track project progress based on task completion.

### 4. Analytics
- Monitor task completion rate.
- View completed tasks and total projects.
- Visualize task status distribution.
- Analyze task priority distribution.

### 5. Settings
- Manage profile and workspace information.
- Configure notification preferences.
- Customize application preferences.
- View account and security settings.

### 6. User Interface
- Premium light theme with burgundy and gold accents.
- Responsive dashboard layout.
- Interactive charts and visual summaries.
- Toast notifications for task and project operations.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Icons | Lucide React |
| Charts | Recharts |
| Notifications | React Hot Toast |
| Styling | CSS |
| Development Tools | VS Code, Git, GitHub |

## Project Architecture

```text
TaskFlow-MERN/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

*Note: The structure above is a simplified overview. Adjust folder and file names to match the actual project.*

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/TaskFlow-MERN.git
cd TaskFlow-MERN
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

Configure the MongoDB connection according to your environment.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## Testing

The following application workflows were manually tested:

- Creating, editing, and deleting tasks.
- Searching and filtering tasks.
- Updating task status and priority.
- Setting task deadlines.
- Displaying overdue and upcoming deadline labels.
- Creating, searching, editing, and deleting projects.
- Associating tasks with projects.
- Updating dashboard statistics.
- Checking analytics and task distribution.
- Verifying task and project notifications.
- Testing empty and populated dashboard states.

### Production Build

The frontend production build was verified successfully using:

```bash
npm run build
```

The build completed successfully. Vite displayed a warning about a JavaScript bundle larger than 500 kB, which can be optimized through code splitting.

## Code0 Extension

The Code0 VS Code extension was installed and updated. However, access requires Frigga sign-in credentials, which were not provided at the time of documentation.

Therefore, no Code0-assisted development activities or outcomes are claimed in this README.

## Current Limitations

- User authentication and role-based access control are not currently implemented.
- The frontend production build reports a large JavaScript bundle warning.
- Code0 integration and assessment documentation are pending access to the required Frigga account.

## Future Improvements

- Implement secure user authentication.
- Add role-based workspace permissions.
- Improve performance through code splitting.
- Add advanced project reports and productivity insights.
- Implement real-time collaboration and task updates.

## Project Objective

The objective of TaskFlow is to provide a centralized platform for managing daily tasks and projects while helping users monitor progress and improve productivity.

---

**Developed as a MERN Stack Software Development Project.**