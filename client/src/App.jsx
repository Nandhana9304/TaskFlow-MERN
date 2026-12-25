
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import {
  Search,
  Bell,
  User,
  Briefcase,
  Settings as SettingsIcon,
  ShieldCheck,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Projects from "./pages/Projects";
import Analytics from "./pages/Analytics";

import TaskModal from "./components/TaskModal";
import ProjectModal from "./components/ProjectModal";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/taskService";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "./services/projectService";

import "./App.css";

// SETTINGS PAGE

function SettingsPage({ projects, tasks }) {
  const [notifications, setNotifications] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskflow-notifications")) || {
        taskUpdates: true,
        projectUpdates: true,
        reminders: false,
      };
    } catch {
      return {
        taskUpdates: true,
        projectUpdates: true,
        reminders: false,
      };
    }
  });

  const [preferences, setPreferences] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskflow-preferences")) || {
        emailNotifications: true,
        desktopNotifications: false,
      };
    } catch {
      return {
        emailNotifications: true,
        desktopNotifications: false,
      };
    }
  });

  const toggleNotification = (key) => {
    setNotifications((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      localStorage.setItem("taskflow-notifications", JSON.stringify(updated));
      return updated;
    });
  };

  const togglePreference = (key) => {
    setPreferences((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      localStorage.setItem("taskflow-preferences", JSON.stringify(updated));
      return updated;
    });
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      style={{
        width: "44px",
        height: "24px",
        borderRadius: "20px",
        border: "none",
        cursor: "pointer",
        background: checked ? "#16a34a" : "#d1d5db",
        position: "relative",
        transition: "0.2s",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "23px" : "3px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: "#fff",
          transition: "0.2s",
        }}
      />
    </button>
  );

  const settingRow = (title, description, checked, onChange) => (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "16px",
        padding: "16px 0",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <div>
        <div style={{ fontWeight: 600, marginBottom: "5px" }}>
          {title}
        </div>
        <div style={{ fontSize: "13px", color: "#6b7280" }}>
          {description}
        </div>
      </div>

      <Toggle checked={checked} onChange={onChange} />
    </div>
  );

  const cardStyle = {
    background: "var(--card-bg, #ffffff)",
    border: "1px solid var(--border-color, #e5e7eb)",
    borderRadius: "12px",
    padding: "22px",
    marginBottom: "20px",
  };

  const headingStyle = {
    fontSize: "17px",
    fontWeight: 700,
    marginBottom: "6px",
  };

  return (
    <div style={{ padding: "28px", maxWidth: "1050px" }}>
      <div style={{ marginBottom: "26px" }}>
        <h1 style={{ fontSize: "26px", marginBottom: "8px" }}>
          Settings
        </h1>
        <p style={{ color: "#6b7280", fontSize: "14px" }}>
          Manage your workspace, profile and application preferences.
        </p>
      </div>

      {/* PROFILE */}

      <section style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <User size={21} />
          <div>
            <div style={headingStyle}>Profile Information</div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Your workspace account details.
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "58px",
              height: "58px",
              borderRadius: "50%",
              background: "#dcfce7",
              color: "#15803d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "21px",
              fontWeight: 700,
            }}
          >
            NB
          </div>

          <div>
            <h3 style={{ fontSize: "16px", marginBottom: "5px" }}>
              TaskFlow User
            </h3>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Workspace Member
            </p>
          </div>
        </div>
      </section>

      {/* WORKSPACE */}

      <section style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <Briefcase size={21} />
          <div>
            <div style={headingStyle}>Workspace Information</div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Overview of your TaskFlow workspace.
            </p>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "15px",
        }}>
          <div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>Workspace Name</p>
            <strong>TaskFlow</strong>
          </div>

          <div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>Total Projects</p>
            <strong>{projects.length}</strong>
          </div>

          <div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>Total Tasks</p>
            <strong>{tasks.length}</strong>
          </div>
        </div>
      </section>

      {/* NOTIFICATIONS */}

      <section style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
          <Bell size={21} />
          <div>
            <div style={headingStyle}>Notification Settings</div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Choose which workspace updates you want to enable.
            </p>
          </div>
        </div>

        {settingRow(
          "Task Updates",
          "Receive notifications about task changes.",
          notifications.taskUpdates,
          () => toggleNotification("taskUpdates")
        )}

        {settingRow(
          "Project Updates",
          "Receive notifications about project changes.",
          notifications.projectUpdates,
          () => toggleNotification("projectUpdates")
        )}

        {settingRow(
          "Task Reminders",
          "Enable reminders for upcoming task deadlines.",
          notifications.reminders,
          () => toggleNotification("reminders")
        )}
      </section>

      {/* APPLICATION PREFERENCES */}

      <section style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
          <SettingsIcon size={21} />
          <div>
            <div style={headingStyle}>Application Preferences</div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Manage your notification preferences.
            </p>
          </div>
        </div>

        {settingRow(
          "Email Notifications",
          "Enable email notification preferences.",
          preferences.emailNotifications,
          () => togglePreference("emailNotifications")
        )}

        {settingRow(
          "Desktop Notifications",
          "Enable desktop notification preferences.",
          preferences.desktopNotifications,
          () => togglePreference("desktopNotifications")
        )}
      </section>

      {/* ACCOUNT SECURITY */}

      <section style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <ShieldCheck size={21} />
          <div>
            <div style={headingStyle}>Account & Security</div>
            <p style={{ color: "#6b7280", fontSize: "13px" }}>
              Your workspace access and account information.
            </p>
          </div>
        </div>

        <div style={{ marginTop: "18px", fontSize: "14px" }}>
          <p style={{ marginBottom: "10px" }}>
            <strong>Account Status:</strong>{" "}
            <span style={{ color: "#16a34a" }}>Active</span>
          </p>
          <p>
            <strong>Account Role:</strong> Workspace Member
          </p>
        </div>
      </section>

      <p style={{ color: "#9ca3af", fontSize: "12px" }}>
        Notification preferences are saved in this browser using local storage.
      </p>
    </div>
  );
}

// MAIN APPLICATION

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // GLOBAL SEARCH

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    return (
      (task.title || "").toLowerCase().includes(normalizedQuery) ||
      (task.description || "").toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredProjects = projects.filter((project) => {
    return (
      (project.name || "").toLowerCase().includes(normalizedQuery) ||
      (project.title || "").toLowerCase().includes(normalizedQuery) ||
      (project.description || "").toLowerCase().includes(normalizedQuery)
    );
  });

  const openSearchResult = (page) => {
    setActivePage(page);
    setSearchOpen(false);
  };

  // FETCH WORKSPACE DATA

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [taskResponse, projectResponse] = await Promise.all([
        getTasks(),
        getProjects(),
      ]);

      setTasks(taskResponse.data || []);
      setProjects(projectResponse.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load workspace data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // TASK OPERATIONS

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      await fetchData();

      setShowTaskModal(false);
      toast.success("Task created successfully!");
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to create task.";

      toast.error(message);
      throw new Error(message);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask(editingTask._id, taskData);
      await fetchData();

      setEditingTask(null);
      toast.success("Task updated successfully!");
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to update task.";

      toast.error(message);
      throw new Error(message);
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(id);
      await fetchData();

      toast.success("Task deleted successfully!");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  // PROJECT OPERATIONS

  const handleCreateProject = async (projectData) => {
    try {
      await createProject(projectData);
      await fetchData();

      setShowProjectModal(false);
      toast.success("Project created successfully!");
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to create project.";

      toast.error(message);
      throw new Error(message);
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
  };

  const handleUpdateProject = async (projectData) => {
    try {
      await updateProject(editingProject._id, projectData);
      await fetchData();

      setEditingProject(null);
      toast.success("Project updated successfully!");
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to update project.";

      toast.error(message);
      throw new Error(message);
    }
  };

  const handleDeleteProject = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this project? Associated tasks will remain, but will no longer be linked to the project."
      )
    ) {
      return;
    }

    try {
      await deleteProject(id);
      await fetchData();

      toast.success("Project deleted successfully!");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to delete project."
      );
    }
  };

  return (
    <div className="app-layout">

      {/* GLOBAL TOAST NOTIFICATIONS */}

      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 2500,
          style: {
            background: "#ffffff",
            color: "#1f2937",
            borderRadius: "10px",
            fontSize: "14px",
          },
          success: {
            iconTheme: {
              primary: "#16a34a",
              secondary: "#ffffff",
            },
          },
        }}
      />

      <Sidebar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          setSearchOpen(false);
        }}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {activePage}
          </div>

          <div className="topbar-actions">

            {/* GLOBAL SEARCH */}

            <div
              className="search-container"
              style={{ position: "relative" }}
            >
              <div className="search-box">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search tasks and projects..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchOpen(false);
                    }

                    if (e.key === "Enter") {
                      if (filteredTasks.length > 0) {
                        openSearchResult("My Tasks");
                      } else if (filteredProjects.length > 0) {
                        openSearchResult("Projects");
                      }
                    }
                  }}
                />

                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    ×
                  </button>
                )}

                <kbd>⌘ K</kbd>
              </div>

              {searchOpen && normalizedQuery && (
                <>
                  <div
                    onClick={() => setSearchOpen(false)}
                    style={{
                      position: "fixed",
                      inset: 0,
                      zIndex: 998,
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      top: "48px",
                      right: 0,
                      width: "320px",
                      maxWidth: "85vw",
                      maxHeight: "350px",
                      overflowY: "auto",
                      background: "var(--card-bg, white)",
                      border: "1px solid var(--border-color, #e5e7eb)",
                      borderRadius: "10px",
                      padding: "12px",
                      zIndex: 999,
                      boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    }}
                  >
                    <p style={{
                      fontSize: "12px",
                      color: "#888",
                      marginBottom: "8px",
                    }}>
                      TASKS ({filteredTasks.length})
                    </p>

                    {filteredTasks.map((task) => (
                      <button
                        key={task._id}
                        type="button"
                        onClick={() => openSearchResult("My Tasks")}
                        style={{
                          display: "block",
                          width: "100%",
                          textAlign: "left",
                          padding: "10px",
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          borderRadius: "6px",
                        }}
                      >
                        <strong>{task.title}</strong>
                        <small style={{
                          display: "block",
                          color: "#888",
                          marginTop: "3px",
                        }}>
                          Task · {task.status}
                        </small>
                      </button>
                    ))}

                    <hr style={{
                      margin: "10px 0",
                      borderColor: "#e5e7eb",
                    }} />

                    <p style={{
                      fontSize: "12px",
                      color: "#888",
                      marginBottom: "8px",
                    }}>
                      PROJECTS ({filteredProjects.length})
                    </p>

                    {filteredProjects.map((project) => (
                      <button
                        key={project._id}
                        type="button"
                        onClick={() => openSearchResult("Projects")}
                        style={{
                          display: "block",
                          width: "100%",
                          textAlign: "left",
                          padding: "10px",
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          borderRadius: "6px",
                        }}
                      >
                        <strong>
                          {project.name || project.title}
                        </strong>
                        <small style={{
                          display: "block",
                          color: "#888",
                          marginTop: "3px",
                        }}>
                          Project
                        </small>
                      </button>
                    ))}

                    {filteredTasks.length === 0 &&
                      filteredProjects.length === 0 && (
                        <p style={{
                          padding: "12px",
                          color: "#888",
                          fontSize: "13px",
                        }}>
                          No matching results found.
                        </p>
                      )}
                  </div>
                </>
              )}
            </div>

            <button
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span></span>
            </button>
          </div>
        </header>

        {loading ? (
          <div className="loading-state">
            Loading workspace...
          </div>
        ) : error ? (
          <div className="error-state">
            <p>{error}</p>
            <button onClick={fetchData}>Try Again</button>
          </div>
        ) : (
          <>
            {activePage === "Dashboard" && (
              <Dashboard
                tasks={tasks}
                onAddTask={() => setShowTaskModal(true)}
              />
            )}

            {activePage === "My Tasks" && (
              <MyTasks
                tasks={normalizedQuery ? filteredTasks : tasks}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
              />
            )}

            {activePage === "Projects" && (
              <Projects
                projects={normalizedQuery ? filteredProjects : projects}
                tasks={tasks}
                onAddProject={() => setShowProjectModal(true)}
                onEditProject={handleEditProject}
                onDeleteProject={handleDeleteProject}
              />
            )}

            {activePage === "Analytics" && (
              <Analytics
                tasks={tasks}
                projects={projects}
              />
            )}

            {activePage === "Settings" && (
              <SettingsPage
                projects={projects}
                tasks={tasks}
              />
            )}
          </>
        )}
      </main>

      {/* CREATE TASK MODAL */}

      {showTaskModal && (
        <TaskModal
          onClose={() => setShowTaskModal(false)}
          onSubmit={handleCreateTask}
          projects={projects}
        />
      )}

      {/* EDIT TASK MODAL */}

      {editingTask && (
        <TaskModal
          initialTask={editingTask}
          onClose={() => setEditingTask(null)}
          onSubmit={handleUpdateTask}
          projects={projects}
        />
      )}

      {/* CREATE PROJECT MODAL */}

      {showProjectModal && (
        <ProjectModal
          onClose={() => setShowProjectModal(false)}
          onSubmit={handleCreateProject}
        />
      )}

      {/* EDIT PROJECT MODAL */}

      {editingProject && (
        <ProjectModal
          initialProject={editingProject}
          onClose={() => setEditingProject(null)}
          onSubmit={handleUpdateProject}
          projects={projects}
        />
      )}
    </div>
  );
}

export default App;
