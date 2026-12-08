import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CreateAdmin.css";
import { urls } from "../urls";
import axios from "axios";
import api from "../../api/axiosInstance"

const CreateAdmin = () => {
  const token = localStorage.getItem("access");

  const location = useLocation();
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(localStorage.getItem("user") || "null");
  const loggedInUserId = loggedInUser?.user_id;
  console.log("Loged in user id ::", loggedInUserId);

  const mode = location.state?.mode || "create";
  const admin = location.state?.admin || null;

  const [submitting, setSubmitting] = useState(false);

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

  // Populate form when editing an admin
  useEffect(() => {
    if (mode === "edit" && admin) {
      setFormData({
        first_name: admin.first_name || "",
        last_name: admin.last_name || "",
        username: admin.username || "",
        email: admin.email || "",
        userpass: "", // never pre-fill password on edit
        phone_number: admin.phone_number || "",
        address: admin.address || "",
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
        created_by: "",
      });
    }
  }, [mode, admin]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === "edit") {
      const updateData = { ...formData };

      delete updateData.created_by;

      if (!updateData.userpass) {
        delete updateData.userpass;
      }

      const response = await api.patch(
        urls.SUPERADMIN_UPDATE_ADMIN(admin.user_id),
        updateData,
      );

      // console.log("Admin updated:", response.data);

      alert("Admin updated successfully!");

      navigate(-1);
    } else {
      const createData = { ...formData };

      delete createData.created_by;

      const response = await api.post(
        urls.SUPERADMIN_CREATE_ADMIN,
        createData,
      );

      // console.log("Admin created:", response.data);

      alert("Admin created successfully!");

      navigate(-1);

      // console.log("Create admin:", createData);
    }
  };

  return (
    <div className="create-admin-page">
      <div className="create-admin-header">
        <h2>{mode === "edit" ? "Edit Admin" : "Create Admin"}</h2>
        <p>
          {mode === "edit"
            ? "Update the details for this admin account."
            : "Fill in the details to add a new admin account."}
        </p>
      </div>

      <form className="create-admin-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="first_name">First Name</label>
            <input
              id="first_name"
              name="first_name"
              placeholder="Enter first name"
              value={formData.first_name}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="last_name">Last Name</label>
            <input
              id="last_name"
              name="last_name"
              placeholder="Enter last name"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="userpass">Password</label>
            <input
              id="userpass"
              name="userpass"
              type="password"
              placeholder={
                mode === "edit"
                  ? "Leave blank to keep current password"
                  : "Enter password"
              }
              value={formData.userpass}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="phone_number">Phone Number</label>
            <input
              id="phone_number"
              name="phone_number"
              placeholder="Enter phone number"
              value={formData.phone_number}
              onChange={handleChange}
            />
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
            />
          </div>
        </div>

        <div className="create-admin-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button type="submit" className="btn-primary">
            {mode === "edit" ? "Update Admin" : "Create Admin"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateAdmin;
