
import React, { useState } from "react";
import { LogOut, X, ShieldAlert } from "lucide-react";
import axios from "axios";
import { urls } from "../pages/urls";
import "./LogoutDialog.css";

const LogoutDialog = ({ open, onClose }) => {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);

      const access = localStorage.getItem("access");
      const refresh = localStorage.getItem("refresh");

      if (refresh) {
        await axios.post(
          urls.LOGOUT,
          { refresh },
          {
            headers: {
              Authorization: `Bearer ${access}`,
            },
          }
        );
      }
    } catch (error) {
      console.error(
        "Logout API error:",
        error.response?.data || error.message
      );
    } finally {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");

      window.location.href = "/";
    }
  };

  if (!open) return null;

  return (
    <div className="logout-overlay" onClick={loading ? undefined : onClose}>
      <div
        className="logout-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="logout-close"
          onClick={onClose}
          disabled={loading}
        >
          <X size={19} />
        </button>

        {/* Icon */}
        <div className="logout-icon">
          <LogOut size={28} />
        </div>

        {/* Content */}
        <div className="logout-content">
          <h2>Confirm Logout</h2>

          <p>
            Are you sure you want to logout from your account?
            You will need to login again to access your dashboard.
          </p>
        </div>

        {/* Actions */}
        <div className="logout-actions">
          <button
            className="logout-cancel-btn"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            className="logout-confirm-btn"
            onClick={handleLogout}
            disabled={loading}
          >
            {loading ? (
              <span className="logout-loading">
                <span className="logout-spinner" />
                Logging out...
              </span>
            ) : (
              <>
                <LogOut size={17} />
                Logout
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutDialog;
