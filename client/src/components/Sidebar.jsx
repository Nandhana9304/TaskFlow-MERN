
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Zap,
} from "lucide-react";

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Tasks", icon: CheckSquare },
    { name: "Projects", icon: FolderKanban },
    { name: "Analytics", icon: ChartNoAxesCombined },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Zap size={22} />
        </div>
        <span>TaskFlow</span>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`menu-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="profile">
          <div className="avatar">NB</div>
          <div>
            <strong>TaskFlow User</strong>
            <small>Workspace Member</small>
          </div>
          <LogOut size={17} className="logout-icon" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
