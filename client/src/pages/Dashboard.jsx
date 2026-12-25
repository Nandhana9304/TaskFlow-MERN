
import {
  Plus,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  CircleDashed,
  ListTodo,
  CalendarDays,
  Activity,
  AlertCircle,
} from "lucide-react";

const Dashboard = ({ tasks = [], onAddTask }) => {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const statistics = [
    {
      title: "Total Tasks",
      value: total,
      icon: ListTodo,
      color: "green",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "blue",
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: Clock3,
      color: "orange",
    },
    {
      title: "To Do",
      value: pending,
      icon: CircleDashed,
      color: "purple",
    },
  ];

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const recentTasks = [...tasks]
    .sort((a, b) => {
      const dateA = new Date(a.updatedAt || a.createdAt || 0).getTime();
      const dateB = new Date(b.updatedAt || b.createdAt || 0).getTime();

      if (!dateA && !dateB) return 0;
      return dateB - dateA;
    })
    .slice(0, 5);

  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.dueDate &&
        task.status !== "Completed"
    )
    .sort(
      (a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
    )
    .slice(0, 5);

  const getDeadlineLabel = (dueDate) => {
    const date = new Date(dueDate);
    date.setHours(0, 0, 0, 0);

    const difference = Math.round(
      (date - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Overdue";
    if (difference === 0) return "Due Today";
    if (difference === 1) return "Tomorrow";

    return `${difference} days left`;
  };

  const getActivityDate = (task) => {
    const date = task.updatedAt || task.createdAt;

    return date ? formatDate(date) : "Recently added";
  };

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="subtitle">
            Here's what's happening with your projects today.
          </p>
        </div>

        <button className="primary-button" onClick={onAddTask}>
          <Plus size={18} />
          Add New Task
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-top">
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={21} />
                </div>
                <ArrowUpRight size={18} className="muted-icon" />
              </div>

              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Recent Tasks */}
      <div className="section-heading">
        <div>
          <h2>Recent Tasks</h2>
          <p>Keep track of your latest activities.</p>
        </div>
      </div>

      <div className="task-table">
        <div className="task-table-header">
          <span>Task</span>
          <span>Priority</span>
          <span>Status</span>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <ListTodo size={38} />
            <h3>No tasks yet</h3>
            <p>Create your first task to get started.</p>
            <button className="primary-button" onClick={onAddTask}>
              <Plus size={17} />
              Create Task
            </button>
          </div>
        ) : (
          recentTasks.map((task) => (
            <div className="task-row" key={task._id}>
              <div className="task-name">
                <strong>{task.title}</strong>
                <small>{task.description || "No description"}</small>
              </div>

              <span className={`priority ${task.priority?.toLowerCase()}`}>
                {task.priority}
              </span>

              <span
                className={`status ${task.status?.toLowerCase().replace(" ", "-")}`}
              >
                {task.status}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Dashboard Insights */}
      <div className="dashboard-insights">
        {/* Recent Activity */}
        <div className="insight-card">
          <div className="insight-header">
            <div className="insight-heading-icon">
              <Activity size={19} />
            </div>

            <div>
              <h2>Recent Activity</h2>
              <p>Your latest task updates</p>
            </div>
          </div>

          {recentTasks.length === 0 ? (
            <div className="insight-empty">
              <Activity size={25} />
              <p>No recent activity yet.</p>
            </div>
          ) : (
            <div className="activity-list">
              {recentTasks.slice(0, 4).map((task) => (
                <div className="activity-item" key={task._id}>
                  <div className="activity-dot" />

                  <div className="activity-content">
                    <strong>{task.title}</strong>
                    <span>
                      Status: {task.status || "Not specified"}
                    </span>
                  </div>

                  <small>{getActivityDate(task)}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <div className="insight-card">
          <div className="insight-header">
            <div className="insight-heading-icon deadline-icon">
              <CalendarDays size={19} />
            </div>

            <div>
              <h2>Upcoming Deadlines</h2>
              <p>Tasks that need your attention</p>
            </div>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="insight-empty">
              <CheckCircle2 size={25} />
              <p>No pending deadlines. You're all caught up!</p>
            </div>
          ) : (
            <div className="deadline-list">
              {upcomingTasks.map((task) => {
                const label = getDeadlineLabel(task.dueDate);
                const isOverdue = label === "Overdue";

                return (
                  <div className="deadline-item" key={task._id}>
                    <div className="deadline-task-info">
                      <strong>{task.title}</strong>

                      <span>
                        <CalendarDays size={13} />
                        {formatDate(task.dueDate)}
                      </span>
                    </div>

                    <span
                      className={`dashboard-deadline-badge ${
                        isOverdue ? "overdue" : ""
                      }`}
                    >
                      {isOverdue && <AlertCircle size={13} />}
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
