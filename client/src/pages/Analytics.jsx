
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  ChartNoAxesCombined,
  CheckCircle2,
  FolderKanban,
} from "lucide-react";

const COLORS = ["#16a34a", "#f59e0b", "#64748b"];

const Analytics = ({ tasks, projects }) => {
  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const statusData = ["To Do", "In Progress", "Completed"].map(
    (status) => ({
      name: status,
      value: tasks.filter((task) => task.status === status).length,
    })
  );

  const priorityData = ["Low", "Medium", "High"].map(
    (priority) => ({
      name: priority,
      value: tasks.filter((task) => task.priority === priority).length,
    })
  );

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">INSIGHTS</p>
          <h1>Analytics</h1>
          <p className="subtitle">
            Track workspace performance and task distribution.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon green">
            <ChartNoAxesCombined size={22} />
          </div>
          <p>Completion Rate</p>
          <h2>{completionRate}%</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <CheckCircle2 size={22} />
          </div>
          <p>Completed Tasks</p>
          <h2>{completed}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <FolderKanban size={22} />
          </div>
          <p>Total Projects</p>
          <h2>{projects.length}</h2>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h2>Task Status</h2>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                label
              >
                {statusData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="chart-legend">
            {statusData.map((item, index) => (
              <span key={item.name}>
                <i style={{ background: COLORS[index] }} />
                {item.name}: {item.value}
              </span>
            ))}
          </div>
        </div>

        <div className="analytics-card">
          <h2>Priority Distribution</h2>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="value"
                name="Tasks"
                fill="#16a34a"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
