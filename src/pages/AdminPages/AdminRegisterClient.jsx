import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import { urls } from "../urls";
import "./AdminRegisterClient.css";
import api from "../../api/axiosInstance"


const AdminRegisterClient = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("access");

  // Mode + optional record passed via navigate("/...", { state: { mode, client } })
  const mode = location.state?.mode || "create";
  const client = location.state?.client || null;
  const isEdit = mode === "edit";

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    userpass: "",
    phone_number: "",
    address: "",
    created_by: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Prefill on edit + pull logged-in user id as created_by
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user") || "null");
    const loggedInUserId =
      savedUser?.user_id ?? savedUser?.id ?? savedUser?.userId ?? "";

    if (isEdit && client) {
      setFormData({
        first_name: client.first_name || "",
        last_name: client.last_name || "",
        username: client.username || "",
        email: client.email || "",
        userpass: "", // never pre-fill password on edit
        phone_number: client.phone_number || "",
        address: client.address || "",
        created_by: client.created_by ?? loggedInUserId,
      });
    } else {
      setFormData({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        userpass: "",
        phone_number: "",
        address: "",
        created_by: loggedInUserId,
      });
    }
  }, [isEdit, client]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Basic validation
    if (
      !formData.first_name ||
      !formData.last_name ||
      !formData.username ||
      !formData.email ||
      (!isEdit && !formData.userpass)
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      // Build payload — for edit, omit password if blank
      const payload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        username: formData.username,
        email: formData.email,
        phone_number: formData.phone_number,
        address: formData.address,
        created_by: Number(formData.created_by) || formData.created_by,
      };

      if (formData.userpass) {
        payload.userpass = formData.userpass;
      }

      if (isEdit && client?.user_id) {
        // ── EDIT ──────────────────────────────────
        await api.put(urls.SUPERADMIN_UPDATE_ADMIN(client.user_id), payload, {
        });
      } else {
        // ── CREATE ────────────────────────────────
        await api.post(
          urls.ADMIN_REGISTER_CLIENT,
          { ...payload, userpass: formData.userpass },
        );
      }

      setSuccess(true);
      setTimeout(() => navigate(-1), 900);
    } catch (err) {
      console.error("Save failed:", err);
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Couldn't save the client. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="arc-page">
      <div className="arc-header">
        <h2>{isEdit ? "Edit Client" : "Create Client"}</h2>
        <p>
          {isEdit
            ? "Update the details for this client account."
            : "Fill in the details to register a new client."}
        </p>
      </div>

      <form className="arc-form" onSubmit={handleSubmit} noValidate>
        <div className="arc-grid">
          <div className="arc-field">
            <label htmlFor="first_name">First Name</label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              placeholder="Enter first name"
              value={formData.first_name}
              onChange={handleChange}
            />
          </div>

          <div className="arc-field">
            <label htmlFor="last_name">Last Name</label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              placeholder="Enter last name"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>

          <div className="arc-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="arc-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="arc-field">
            <label htmlFor="userpass">
              Password{" "}
              {isEdit && (
                <span className="arc-optional">(leave blank to keep)</span>
              )}
            </label>
            <input
              id="userpass"
              name="userpass"
              type="password"
              placeholder={
                isEdit ? "New password (optional)" : "Enter password"
              }
              value={formData.userpass}
              onChange={handleChange}
            />
          </div>

          <div className="arc-field">
            <label htmlFor="phone_number">Phone Number</label>
            <input
              id="phone_number"
              name="phone_number"
              type="tel"
              placeholder="Enter phone number"
              value={formData.phone_number}
              onChange={handleChange}
            />
          </div>

          <div className="arc-field arc-field--full">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              rows={3}
              placeholder="Enter address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
        </div>

        {error && <div className="arc-alert arc-alert--error">{error}</div>}
        {success && (
          <div className="arc-alert arc-alert--success">
            Saved successfully. Redirecting…
          </div>
        )}

        <div className="arc-actions">
          <button
            type="button"
            className="arc-btn arc-btn--cancel"
            onClick={() => navigate(-1)}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="arc-btn arc-btn--primary"
            disabled={loading}
          >
            {loading
              ? isEdit
                ? "Updating…"
                : "Creating…"
              : isEdit
                ? "Update Client"
                : "Create Client"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminRegisterClient;
