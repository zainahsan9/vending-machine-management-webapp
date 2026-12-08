import React, { useState, useEffect } from "react";
import {
  Users,
  Monitor,
  FolderKanban,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { urls } from "../urls";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import StatCard from "../../components/Statcard";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import "./AdminClientManagement.css";
import api from "../../api/axiosInstance"






const AdminClientManagement = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access");
  const admin = JSON.parse(localStorage.getItem("user"));

  // ── Delete dialog state ─────────────────────────
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [idsToDelete, setIdsToDelete] = useState([]); // supports single or bulk
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // EDIT
  const handleEdit = (user) => {
    navigate("/admin/register/client", {
      state: { mode: "edit", client: user },
    });
  };

  // DELETE — open dialog with a single id
  const handleDelete = (user) => {
    setIdsToDelete([user.user_id]);
    setDeleteError(null);
    setDeleteOpen(true);
  };

  const closeDelete = () => {
    if (deleting) return;
    setDeleteOpen(false);
    setIdsToDelete([]);
    setDeleteError(null);
  };

  const confirmDelete = async () => {
    if (!idsToDelete.length) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      await api.delete(urls.SUPERADMIN_DELETE_ADMIN, {
  
        data: { user_ids: idsToDelete },
      });

      setUsers((prev) =>
        prev.filter((u) => !idsToDelete.includes(u.user_id)),
      );

      setDeleteOpen(false);
      setIdsToDelete([]);
    } catch (err) {
      console.error("Delete failed:", err);
      setDeleteError(
        err?.response?.data?.message ||
          "Couldn't delete the selected client(s). Please try again.",
      );
    } finally {
      setDeleting(false);
    }
  };

  // Table columns
  const userColumns = [
    { key: "user_id", label: "ID" },
    {
      key: "name",
      label: "Name",
      render: (user) =>
        `${user.first_name || ""} ${user.last_name || ""}`.trim() || "-",
    },
    { key: "email", label: "Email Address" },
    { key: "phone_number", label: "Phone Number" },
    {
      key: "actions",
      label: "Actions",
      align: "center",
      render: (user) => (
        <div className="table-actions">
          <button
            type="button"
            className="action-btn edit-btn"
            title="Edit Client"
            aria-label={`Edit ${user.first_name || "client"}`}
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(user);
            }}
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="action-btn delete-btn"
            title="Delete Client"
            aria-label={`Delete ${user.first_name || "client"}`}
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

  // stats states
  const [totalClientNumbers, setTotalClientsNumber] = useState("");
  const [totalMachineNumber, setTotalMachineNumber] = useState("");
  const [totalProjectNumber, setTotalProjectNumber] = useState("");

  

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchStats = async () => {
    try {
      const response = await api.get(urls.ADMIN_DASHBOARD_STATS, {
      });
      setTotalClientsNumber(response.data.stats.total_clients);
      setTotalMachineNumber(response.data.stats.total_machines);
      setTotalProjectNumber(response.data.stats.total_projects);
    } catch (error) {
      console.log(
        "Error in fetching stats:",
        error.response?.data || error.message,
      );
    }
  };

  const fetchClients = async (searchValue = "") => {
    try {
      setLoading(true);
      const response = await api.get(
        urls.GET_ADMIN_CLIENTS(admin.user_id),
        {
          params: { search: searchValue || undefined },
        },
      );
      setUsers(response.data.clients || []);
    } catch (error) {
      console.error(
        "Error fetching clients:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    fetchClients(value);
  };

  useEffect(() => {
    fetchStats();
  });

  const handleRowClick = (client) => {
    navigate("/specefic/client/project", { state: { client } });
  };

  const handleRegisterButtonClick = () => {
    navigate("/admin/register/client", { state: { mode: "create" } });
  };

  // Helper text for the dialog
  const dialogTitle =
    idsToDelete.length > 1
      ? `Delete ${idsToDelete.length} clients?`
      : "Are you sure you want to delete?";

  const dialogBody =
    idsToDelete.length > 1
      ? `You're about to delete ${idsToDelete.length} clients. This action cannot be undone.`
      : null;

  return (
    <div className="dashboard-page">
      {/* Stats Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Clinets"
          value={totalClientNumbers}
          subtitle="Clients registered by you"
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Total Machines"
          value={totalMachineNumber}
          subtitle="Machines created by you"
          icon={Monitor}
          color="blue"
        />
        <StatCard
          title="Project"
          value={totalProjectNumber}
          subtitle="Project created by you"
          icon={FolderKanban}
          color="orange"
        />
      </div>

      <div className="create-admin-btn">
        <button onClick={handleRegisterButtonClick}>Register Client</button>
      </div>

      <PageHeader
        title="Clients"
        subtitle="Monitor and manage all clients."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, email or phone..."
      />

      <div className="client-list">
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

      {/* ── Delete Confirmation Dialog ── */}
      {deleteOpen && (
        <div
          className="delete-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          onClick={closeDelete}
        >
          <div
            className="delete-dialog"
            onClick={(e) => e.stopPropagation()}
          >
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
              {dialogTitle}
            </h3>

            <p className="delete-message">
              {dialogBody || (
                <>
                  Are you sure you want to delete this client? This action
                  cannot be undone.
                </>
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
                {deleting
                  ? "Deleting..."
                  : idsToDelete.length > 1
                  ? `Yes, delete ${idsToDelete.length}`
                  : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminClientManagement;