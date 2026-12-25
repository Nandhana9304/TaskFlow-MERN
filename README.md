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


## AI Development Experience – Code0

Code0 VS Code Extension was used during the development and review of TaskFlow to understand the application architecture, identify potential issues, improve code quality, and prepare a testing strategy.

### Development Activities

**1. Application Architecture Analysis**
- **Task:** Analyze the MERN application architecture and explain frontend, backend, database integration, and API communication.
- **How Code0 helped:** Explained the project structure, React components, Express routes, controllers, and MongoDB models.
- **Independent verification:** Inspected the actual source files and verified the backend and database connection.
- **Outcome:** Improved understanding of the complete application architecture.

**2. Backend Code Review**
- **Task:** Review backend code for validation, error handling, database queries, security, and performance.
- **How Code0 helped:** Identified potential improvements in input validation, error handling, query safety, and database operations.
- **Independent verification:** Reviewed backend files and tested task and project retrieval APIs.
- **Outcome:** Identified backend limitations and improvement opportunities.

**3. Frontend Code Review**
- **Task:** Review React components, state management, API integration, responsiveness, accessibility, and performance.
- **How Code0 helped:** Identified potential usability, accessibility, and frontend performance improvements.
- **Independent verification:** Ran the application and checked its main interface and workflows.
- **Outcome:** Identified areas for improving frontend quality and usability.

**4. Security and Configuration Review**
- **Task:** Review environment variables, Git configuration, CORS, API security, and dependencies.
- **How Code0 helped:** Highlighted security and configuration considerations, including missing authentication and additional validation requirements.
- **Independent verification:** Checked `.gitignore`, environment file tracking, and dependency audit results.
- **Outcome:** Confirmed environment files were excluded from Git tracking and dependency audits reported zero known vulnerabilities.

**5. Testing and Verification Plan**
- **Task:** Prepare a testing plan covering task and project management, search, filters, deadlines, analytics, APIs, and database operations.
- **How Code0 helped:** Generated a structured test plan with test IDs, execution steps, and expected results.
- **Independent verification:** Executed backend health checks, task and project retrieval checks, frontend verification, and production build.
- **Outcome:** Established a structured testing approach and independently verified the core application workflows. The complete generated test plan was not claimed as fully executed.

### Overall Experience

Code0 helped me understand the existing codebase, identify potential issues, review implementation quality, and prepare a structured testing approach. I independently inspected the source code, ran the application, verified API responses, and built the production frontend. This experience improved my understanding of using AI development tools responsibly while validating the implementation independently.

## Future Improvements

- User authentication and authorization.
- Team collaboration.
- Advanced reporting and deployment.

## Author

**Nandhana Biju**

