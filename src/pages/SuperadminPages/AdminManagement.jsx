import React from "react";
import { useState, useEffect } from "react";
import { urls } from "../urls";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { Pencil, Trash2, X } from "lucide-react";
import "./AdminManagement.css";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosInstance"

const AdminManagement = () => {
  const token = localStorage.getItem("access");

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  // ── Delete dialog state (inline) ─────────────────
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // Table columns
  const userColumns = [
    {
      key: "user_id",
      label: "ID",
    },
    {
      key: "name",
      label: "Name",
      render: (user) =>
        `${user.first_name || ""} ${user.last_name || ""}`.trim() || "-",
    },
    {
      key: "email",
      label: "Email Address",
    },
    {
      key: "phone_number",
      label: "Phone Number",
    },
    {
      key: "actions",
      label: "Actions",
      render: (user) => (
        <div className="table-actions">
          <button
            className="action-btn edit-btn"
            title="Edit Admin"
            onClick={(e) => {
              e.stopPropagation();
              handleClickEditAdmin(user);
            }}
          >
            <Pencil size={17} />
          </button>

          <button
            className="action-btn delete-btn"
            title="Delete Admin"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(user);
            }}
          >
            <Trash2 size={17} />
          </button>
        </div>
      ),
    },
  ];

  // Fetch users from API
  const fetchAdmins = async (searchValue = "") => {
    try {
      setLoading(true);

      const response = await api.get(urls.SUPER_ADMIN_USER_LIST, {
        params: {
          role: "admin",
          search: searchValue || undefined,
        },
      });

      // console.log("admin list:", response.data.users);

      setUsers(response.data.users || []);
    } catch (error) {
      console.error(
        "Error fetching users:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  // Default: fetch all users
  useEffect(() => {
    fetchAdmins();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchAdmins(value);
  };

  //   create admin handler
  const handleClickCreateAdmin = () => {
    navigate("/superadmin/create/admin", {
      state: {
        mode: "create",
        admin: null,
      },
    });
  };

  //   edit admin details
  const handleClickEditAdmin = (user) => {
    navigate("/superadmin/create/admin", {
      state: {
        mode: "edit",
        admin: user,
      },
    });
  };

  // Delete handler (implement API later)
  // ── Delete dialog state (inline) ─────────────────
  const handleDelete = (user) => {
    setUserToDelete(user);
    setDeleteError(null);
    setDeleteOpen(true);
  };

  const closeDelete = () => {
    if (deleting) return;
    setDeleteOpen(false);
    setUserToDelete(null);
    setDeleteError(null);
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      const response = await api.delete(urls.SUPERADMIN_DELETE_ADMIN, {
        data: {
          user_ids: [userToDelete.user_id],
        },
      });

      // console.log("Admin deleted successfully:", response.data);

      // Remove deleted admin from the current list
      setUsers((prevUsers) =>
        prevUsers.filter((user) => user.user_id !== userToDelete.user_id),
      );

      // Close dialog and reset selected admin
      setDeleteOpen(false);
      setUserToDelete(null);
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error.message);

      setDeleteError(
        error.response?.data?.message ||
          "Couldn't delete this admin. Please try again.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleRowClick = (admin) => {

    navigate("/superadmin/client/management", {
      state: { admin },
    });
  };

  return (
    <div className="main-cls">
      {/* Page Header */}

      <div className="create-admin-btn">
        <button onClick={handleClickCreateAdmin}>Create Admin</button>
      </div>

      <PageHeader
        title="Admin Management"
        subtitle="Monitor and manage all registered admins."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, email or phone..."
      />

      {/* Users List */}
      <div className="admin-list">
        <MultiColumnList
          columns={userColumns}
          data={users}
          rowKey="user_id"
          loading={loading}
          emptyMessage="No users found."
          hoverZoom
          onRowClick={handleRowClick}
        />
      </div>
      {/* ── Delete Confirmation Dialog (inline) ── */}
      {deleteOpen && (
        <div
          className="delete-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          onClick={closeDelete}
        >
          <div className="delete-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="delete-close"
              onClick={closeDelete}
              disabled={deleting}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="delete-icon">
              <Trash2 size={24} />
            </div>

            <h3 id="delete-title" className="delete-title">
              Are you sure you want to delete?
            </h3>

            <p className="delete-message">
              {userToDelete ? (
                <>
                  Are you sure you want to delete{" "}
                  <strong>
                    {`${userToDelete.first_name || ""} ${
                      userToDelete.last_name || ""
                    }`.trim() || userToDelete.email}
                  </strong>
                  ? This action cannot be undone.
                </>
              ) : (
                "This action cannot be undone."
              )}
            </p>

            {deleteError && <p className="delete-error">{deleteError}</p>}

            <div className="delete-actions">
              <button
                type="button"
                className="delete-btn-cancel"
                onClick={closeDelete}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-btn-confirm"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;
