
import { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Menu,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");

    navigate("/");
  };

  const fullName =
    `${user?.first_name || ""} ${user?.last_name || ""}`.trim() ||
    user?.username ||
    "User";

  const initials = fullName.charAt(0).toUpperCase();

  return (
    <header className="navbar">

      {/* Left section */}
      <div className="navbar-left">

        <button
          className="navbar-mobile-menu"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>

        {/* <div className="navbar-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search anything..."
          />

          <span className="search-shortcut">⌘ K</span>
        </div> */}

      </div>

      {/* Right section */}
      <div className="navbar-right">

        {/* Notifications */}
        <div className="navbar-dropdown-wrapper">

          <button
            className="navbar-icon-btn notification-btn"
            onClick={() => {
              setNotificationOpen(!notificationOpen);
              setProfileOpen(false);
            }}
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

          {notificationOpen && (
            <div className="navbar-dropdown notification-dropdown">
              <div className="dropdown-header">
                <h4>Notifications</h4>
                <span>Recent</span>
              </div>

              <div className="empty-notifications">
                <Bell size={24} />
                <p>No new notifications</p>
              </div>
            </div>
          )}

        </div>

        {/* Profile */}
        <div className="navbar-dropdown-wrapper">

          <button
            className="navbar-profile"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotificationOpen(false);
            }}
          >
            <div className="navbar-avatar">
              {initials}
            </div>

            <div className="navbar-user-info">
              <strong>{fullName}</strong>
              <span>{user?.role || "User"}</span>
            </div>

            <ChevronDown
              size={17}
              className={profileOpen ? "rotate-chevron" : ""}
            />
          </button>

          {profileOpen && (
            <div className="navbar-dropdown profile-dropdown">

              <div className="profile-dropdown-header">
                <div className="navbar-avatar">
                  {initials}
                </div>

                <div>
                  <strong>{fullName}</strong>
                  <span>{user?.email}</span>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button
                className="dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/main/profile");
                }}
              >
                <User size={18} />
                My Profile
              </button>

              <button
                className="dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/main/settings");
                }}
              >
                <Settings size={18} />
                Settings
              </button>

              <div className="dropdown-divider"></div>

              <button
                className="dropdown-item logout-dropdown-item"
                onClick={handleLogout}
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>
    </header>
  );
};

export default Navbar;
