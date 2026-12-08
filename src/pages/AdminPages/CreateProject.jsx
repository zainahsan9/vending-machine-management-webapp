import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FolderKanban,
  MapPin,
  Check,
  Users,
  Loader2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import { urls } from "../urls";
import "./CreateProject.css";
import api from "../../api/axiosInstance"


const CreateProject = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access");
  const admin = JSON.parse(localStorage.getItem("user") || "null");

  const [formData, setFormData] = useState({
    project_name: "",
    project_address: "",
    assigned_to: null, // null = unassigned
    deployed_status: "inactive",
  });

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // ── Fetch users to assign ────────────────────────
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setUsersLoading(true);
        const response = await api.get(
          urls.GET_ADMIN_CLIENTS?.(admin?.user_id) ||
            `${urls.BASE}/users`,
        );
        const list =
          response.data.clients ||
          response.data.users ||
          response.data.data ||
          [];
        console.log("USER LIST IN PROJECT:",list)
        setUsers(list);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setUsersLoading(false);
      }
    };

    fetchUsers();
  }, [token, admin?.user_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectUser = (user) => {
    setFormData((prev) => ({
      ...prev,
      // toggle: click again to unassign
      assigned_to: prev.assigned_to === user.user_id ? null : user.user_id,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.project_name.trim()) {
      setError("Project name is required.");
      return;
    }
    if (!formData.project_address.trim()) {
      setError("Project address is required.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        project_name: formData.project_name.trim(),
        project_address: formData.project_address.trim(),
        assigned_to: formData.assigned_to, // number or null
        deployed_status: formData.deployed_status,
      };

      // ── API CALL ─────────────────────────────────
      await api.post(urls.ADMIN_CREATE_PROJECT, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccess(true);
      setTimeout(() => navigate(-1), 900);
    } catch (err) {
      console.error("Create project failed:", err);
      setError(
        err?.response?.data?.message ||
          "Couldn't create the project. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedUser = users.find((u) => u.user_id === formData.assigned_to);

  return (
    <div className="cp-page">
      {/* Back */}
      <button
        type="button"
        className="cp-back-btn"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* Header */}
      <header className="cp-header">
        <div className="cp-header-icon">
          <Sparkles size={22} />
        </div>
        <div>
          <h2>Create New Project</h2>
          <p>Set up a new vending project and assign it to a client.</p>
        </div>
      </header>

      <form className="cp-form" onSubmit={handleSubmit} noValidate>
        {/* ── Project Details Card ── */}
        <section className="cp-card cp-card--details">
          <header className="cp-card-header">
            <span className="cp-card-icon">
              <FolderKanban size={18} />
            </span>
            <div>
              <h3>Project Details</h3>
              <p>Basic information about the project.</p>
            </div>
          </header>

          <div className="cp-fields">
            <div className="cp-field">
              <label htmlFor="project_name">Project Name</label>
              <input
                id="project_name"
                name="project_name"
                type="text"
                placeholder="e.g. Islamabad Vending Project"
                value={formData.project_name}
                onChange={handleChange}
              />
            </div>

            <div className="cp-field">
              <label htmlFor="project_address">
                <MapPin size={13} /> Project Address
              </label>
              <input
                id="project_address"
                name="project_address"
                type="text"
                placeholder="e.g. Blue Area, Islamabad"
                value={formData.project_address}
                onChange={handleChange}
              />
            </div>

            <div className="cp-field">
              <label htmlFor="deployed_status">Deployed Status</label>
              <div className="cp-status-toggle">
                {["active", "inactive"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`cp-status-btn ${
                      formData.deployed_status === status ? "is-active" : ""
                    } cp-status-btn--${status}`}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        deployed_status: status,
                      }))
                    }
                  >
                    <span className="cp-status-dot" />
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Assign Users Card ── */}
        <section className="cp-card cp-card--users">
          <header className="cp-card-header">
            <span className="cp-card-icon">
              <Users size={18} />
            </span>
            <div>
              <h3>Assign to Client</h3>
              <p>
                {formData.assigned_to
                  ? `Currently assigned to ${selectedUser?.first_name || "a user"}`
                  : "Optional — leave unassigned if not ready"}
              </p>
            </div>
          </header>

          <div className="cp-user-list">
            {usersLoading ? (
              <div className="cp-user-loading">
                <Loader2 size={20} className="cp-spin" />
                Loading clients…
              </div>
            ) : users.length === 0 ? (
              <div className="cp-user-empty">
                <p>No clients available to assign yet.</p>
              </div>
            ) : (
              <>
                {/* Unassigned option */}
                <button
                  type="button"
                  className={`cp-user-item ${
                    formData.assigned_to === null ? "is-selected" : ""
                  }`}
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, assigned_to: null }))
                  }
                >
                  <div className="cp-user-avatar cp-user-avatar--none">
                    <Users size={16} />
                  </div>
                  <div className="cp-user-info">
                    <span className="cp-user-name">Unassigned</span>
                    <span className="cp-user-meta">
                      Project will not be linked to a client
                    </span>
                  </div>
                  <span className="cp-user-check">
                    {formData.assigned_to === null && <Check size={16} />}
                  </span>
                </button>

                {/* User list */}
                {users.map((user, idx) => {
                  const initials =
                    `${user.first_name?.[0] || ""}${
                      user.last_name?.[0] || ""
                    }`.toUpperCase() || "?";
                  const isSelected = formData.assigned_to === user.user_id;

                  return (
                    <button
                      key={user.user_id || idx}
                      type="button"
                      className={`cp-user-item ${
                        isSelected ? "is-selected" : ""
                      }`}
                      onClick={() => handleSelectUser(user)}
                      style={{ animationDelay: `${idx * 40}ms` }}
                    >
                      <div className="cp-user-avatar">{initials}</div>
                      <div className="cp-user-info">
                        <span className="cp-user-name">
                          {`${user.first_name || ""} ${
                            user.last_name || ""
                          }`.trim() || user.username}
                        </span>
                        <span className="cp-user-meta">
                          {user.email || user.username}
                        </span>
                      </div>
                      <span className="cp-user-check">
                        {isSelected && <Check size={16} />}
                      </span>
                    </button>
                  );
                })}
              </>
            )}
          </div>
        </section>

        {/* Alerts */}
        {error && <div className="cp-alert cp-alert--error">{error}</div>}
        {success && (
          <div className="cp-alert cp-alert--success">
            Project created successfully. Redirecting…
          </div>
        )}

        {/* Actions */}
        <div className="cp-actions">
          <button
            type="button"
            className="cp-btn cp-btn--cancel"
            onClick={() => navigate(-1)}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cp-btn cp-btn--primary"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="cp-spin" />
                Creating…
              </>
            ) : (
              "Create Project"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProject;