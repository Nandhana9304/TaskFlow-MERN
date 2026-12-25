
import { useMemo, useState } from "react";
import {
  Search,
  ListTodo,
  CalendarDays,
  Trash2,
  Pencil,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const MyTasks = ({ tasks, onEditTask, onDeleteTask }) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const getDeadlineStatus = (task) => {
    if (!task.dueDate) return null;

    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    if (task.status === "Completed") {
      return { label: "Completed", type: "completed", icon: CheckCircle2 };
    }

    if (dueDate < today) {
      return { label: "Overdue", type: "overdue", icon: AlertCircle };
    }

    if (dueDate.getTime() === today.getTime()) {
      return { label: "Due Today", type: "today", icon: Clock };
    }

    return { label: "Upcoming", type: "upcoming", icon: CalendarDays };
  };

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>My Tasks</h1>
          <p className="subtitle">
            Manage, organize and track all your tasks.
          </p>
        </div>
      </div>

      <div className="task-filters">
        <div className="task-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="section-heading">
        <div>
          <h2>All Tasks ({filteredTasks.length})</h2>
          <p>Your tasks and their current progress.</p>
        </div>
      </div>

      <div className="all-tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <ListTodo size={38} />
            <h3>No tasks found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const deadline = getDeadlineStatus(task);
            const DeadlineIcon = deadline?.icon;

            return (
              <div className="all-task-card" key={task._id}>
                <div className="all-task-main">
                  <div className="all-task-title">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description provided."}</p>
                  </div>

                  <div className="all-task-meta">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <span
                      className={`status ${task.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {task.status}
                    </span>
                  </div>

                  {task.dueDate && (
                    <div className="task-deadline-info">
                      <div className="task-due-date">
                        <CalendarDays size={15} />
                        <span>
                          {new Date(task.dueDate).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>

                      {deadline && (
                        <span className={`deadline-badge ${deadline.type}`}>
                          <DeadlineIcon size={14} />
                          {deadline.label}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="task-card-actions">
                  <button
                    className="icon-action edit-action"
                    onClick={() => onEditTask(task)}
                    title="Edit task"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="icon-action delete-action"
                    onClick={() => onDeleteTask(task._id)}
                    title="Delete task"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyTasks;
