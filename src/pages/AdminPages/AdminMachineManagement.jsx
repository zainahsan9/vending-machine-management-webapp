import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { urls } from "../urls";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import { useState, useEffect } from "react";
import axios from "axios";
import "./AdminMachineManagement.css";
import { Pencil, Trash2, X } from "lucide-react";
import api from "../../api/axiosInstance";

const AdminMachineManagement = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const project = location.state?.project;
  const project_id = project?.project_id;

  // ── Delete dialog state ─────────────────────────
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [machineToDelete, setMachineToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const handleEdit = (machine) => {
    navigate("/admin/create/machine", {
      state: { mode: "edit", machine },
    });
  };

  const handleDelete = (machine) => {
    setMachineToDelete(machine);
    setDeleteError(null);
    setDeleteOpen(true);
  };

  const closeDelete = () => {
    if (deleting) return;
    setDeleteOpen(false);
    setMachineToDelete(null);
    setDeleteError(null);
  };

  const confirmDelete = async () => {
    if (!machineToDelete) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      const token = localStorage.getItem("access");

      // ── API CALL: ADMIN_DELETE_VENDING_MACHINE ──
      await api.delete(
        urls.ADMIN_DELETE_VENDING_MACHINE(
          machineToDelete.id || machineToDelete.machine_id,
        ),
      );

      // Remove from local list without refetch
      setMachines((prev) =>
        prev.filter(
          (m) =>
            (m.id || m.machine_id) !==
            (machineToDelete.id || machineToDelete.machine_id),
        ),
      );

      setDeleteOpen(false);
      setMachineToDelete(null);
    } catch (err) {
      console.error("Delete failed:", err);
      setDeleteError(
        err?.response?.data?.message ||
          "Couldn't delete this machine. Please try again.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "id",
      label: "ID",
    },
    {
      key: "machine_name",
      label: "Name",
    },
    {
      key: "machine_code",
      label: "Serial Number",
    },
    {
      key: "available_quantity",
      label: "Available Items",
    },
    {
      key: "location",
      label: "Location",
    },
    {
      key: "deploy_status",
      label: "Deploy Status",
    },
    {
      key: "status",
      label: "Status",
    },
    {
      key: "actions",
      label: "Actions",
      align: "center",
      render: (machine) => (
        <div className="table-actions">
          <button
            type="button"
            className="action-btn edit-btn"
            title="Edit Machine"
            aria-label={`Edit ${machine.machine_name || "machine"}`}
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(machine);
            }}
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="action-btn delete-btn"
            title="Delete Machine"
            aria-label={`Delete ${machine.machine_name || "machine"}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(machine);
            }}
          >
            <Trash2 size={17} />
          </button>
        </div>
      ),
    },
  ];

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [machines, setMachines] = useState([]);

  const fetchMachines = async (searchValue = "") => {
    setLoading(true);

    try {
      const token = localStorage.getItem("access");

      const response = await api.get(urls.ADMIN_MACHINE, {
        params: {
          ...(project_id ? { project_id } : {}),
          search: searchValue || undefined,
        },
      });

      if (response.data.success) {
        setMachines(response.data.machines || []);
        console.log("Projects:", response.data.machines);
      }
    } catch (error) {
      console.error(
        "machines fetching error:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMachines();
  }, [project_id]);

  const handleSearch = (value) => {
    setSearch(value);
    fetchMachines(value);
  };

  const handleRowClick = (machine) => {
    navigate("/machine/detail", {
      state: { machine },
    });
  };

  const handleCreateMachineClick = () => {
    navigate("/admin/create/machine");
  };

  return (
    <div className="admin-machine-page">
      <PageHeader
        title="Vending Machines"
        subtitle="Monitor and manage vending machines"
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, serial number..."
      />

      <div className="create-admin-btn">
        <button onClick={handleCreateMachineClick}>Create Machine</button>
      </div>

      <div className="admin-list">
        <MultiColumnList
          columns={columns}
          data={machines}
          rowKey="id"
          loading={loading}
          emptyMessage="No machine found."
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
              {machineToDelete ? (
                <>
                  Are you sure you want to delete{" "}
                  <strong>
                    {machineToDelete.machine_name ||
                      machineToDelete.machine_code ||
                      "this machine"}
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

export default AdminMachineManagement;
