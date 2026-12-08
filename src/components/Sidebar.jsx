import {
  LayoutDashboard,
  Users,
  UserCog,
  Building2,
  FolderKanban,
  Monitor,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import bvlogo from "../assets/bvlogo.png";
import LogoutDialog from "./LogoutDialog";
import "./Sidebar.css";
import { useState } from "react";

const menuByRole = {
  superadmin: [
    { label: "Dashboard", path: "/main/dashboard", icon: LayoutDashboard },
    {label:"Admin", path:"superadmin/admin/management",icon:Users},
    // { label: "Admins", path: "/main/admins", icon: UserCog },
    // { label: "Clients", path: "/main/clients", icon: Users },
    // { label: "Projects", path: "/main/projects", icon: FolderKanban },
    { label: "Machines", path: "/machines", icon: Monitor },
    { label: "Settings", path: "/main/settings", icon: Settings },
  ],

  admin: [
    { label: "Dashboard", path: "/main/dashboard", icon: LayoutDashboard },
    { label: "Clients", path: "/admin/client/management", icon: Users },
    { label: "Projects", path: "/admin/project/management", icon: FolderKanban },
    { label: "Machines", path: "/admin/machine/management", icon: Monitor },
    { label: "Settings", path: "/main/settings", icon: Settings },
  ],

  client: [
    { label: "Dashboard", path: "/main/dashboard", icon: LayoutDashboard },
    // { label: "Projects", path: "/main/projects", icon: FolderKanban },
    { label: "Machines", path: "/client/machines", icon: Monitor },
    { label: "Settings", path: "/main/settings", icon: Settings },
  ],

  customer: [
    { label: "Dashboard", path: "/main/dashboard", icon: LayoutDashboard },
    { label: "My Machines", path: "/main/machines", icon: Monitor },
    { label: "Settings", path: "/main/settings", icon: Settings },
  ],
};

const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const navigate = useNavigate();

  const [logoutOpen, setLogoutOpen] = useState(false);

  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  const role = savedUser?.role?.toLowerCase();

  const menuItems = menuByRole[role] || [];

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`sidebar 
          ${collapsed ? "sidebar-collapsed" : ""} 
          ${mobileOpen ? "sidebar-mobile-open" : ""}`}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-icon">
            <img src={bvlogo} alt="Vendora logo" />
          </div>

          <span className="logo-text">BVMachine</span>

          <button
            className="mobile-close-btn"
            onClick={() => setMobileOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        {/* User info */}
        <div className="sidebar-user">
          <div className="user-avatar">
            {savedUser?.first_name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="user-info">
            <h4>{savedUser?.first_name || savedUser?.username || "User"}</h4>
            <span>{role || "User"}</span>
          </div>
        </div>

        {/* Menu */}
        <div className="sidebar-menu">
          <p className="menu-heading">MENU</p>

          <nav>
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : ""}
                >
                  <Icon size={20} strokeWidth={1.9} />
                  <span className="link-label">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom */}
        <div className="sidebar-bottom">
          <button
            className="logout-link"
            onClick={() => setLogoutOpen(true)}
            title={collapsed ? "Logout" : ""}
          >
            <LogOut size={19} strokeWidth={1.9} />
            <span>Logout</span>
          </button>
        </div>

        {/* Desktop floating toggle */}
        <button
          className="sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </aside>

      <LogoutDialog open={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </>
  );
};

export default Sidebar;
