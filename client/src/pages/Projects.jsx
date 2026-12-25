
import { useState } from "react";
import {
  FolderKanban,
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  ListTodo,
} from "lucide-react";

const Projects = ({
  projects,
  tasks,
  onAddProject,
  onEditProject,
  onDeleteProject,
}) => {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  const getProjectTasks = (projectId) =>
    tasks.filter((task) => {
      const taskProjectId =
        typeof task.project === "object"
          ? task.project?._id
          : task.project;

      return taskProjectId === projectId;
    });

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>Projects</h1>
          <p className="subtitle">
            Organize your work and track project progress.
          </p>
        </div>

        <button className="primary-button" onClick={onAddProject}>
          <Plus size={18} />
          Create Project
        </button>
      </div>

      <div className="task-filters">
        <input
          className="project-search"
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="section-heading">
        <div>
          <h2>All Projects ({filteredProjects.length})</h2>
          <p>Manage your projects and associated tasks.</p>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="empty-state">
          <FolderKanban size={38} />
          <h3>No projects found</h3>
          <p>Create a project to organize your tasks.</p>
          <button className="primary-button" onClick={onAddProject}>
            <Plus size={17} />
            Create Project
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const projectTasks = getProjectTasks(project._id);
            const completed = projectTasks.filter(
              (task) => task.status === "Completed"
            ).length;

            const progress =
              projectTasks.length > 0
                ? Math.round((completed / projectTasks.length) * 100)
                : 0;

            return (
              <div className="project-card" key={project._id}>
                <div className="project-card-header">
                  <div
                    className="project-icon"
                    style={{ backgroundColor: project.color || "#16A34A" }}
                  >
                    <FolderKanban size={22} />
                  </div>

                  <div className="project-actions">
                    <button
                      className="icon-action edit-action"
                      onClick={() => onEditProject(project)}
                      title="Edit project"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="icon-action delete-action"
                      onClick={() => onDeleteProject(project._id)}
                      title="Delete project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description || "No description provided."}
                </p>

                <div className="project-task-count">
                  <span>
                    <ListTodo size={15} />
                    {projectTasks.length} Tasks
                  </span>

                  <span>{completed} Completed</span>
                </div>

                <div className="progress-info">
                  <span>Progress</span>
                  <strong>{progress}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="project-footer">
                  <CalendarDays size={14} />
                  Created{" "}
                  {new Date(project.createdAt).toLocaleDateString()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Projects;
