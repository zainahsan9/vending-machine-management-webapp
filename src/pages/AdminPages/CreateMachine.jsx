import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Monitor,
  Tag,
  FolderKanban,
  Package,
  Boxes,
  AlertTriangle,
  MapPin,
  ArrowLeft,
  Loader2,
  Check,
  Minus,
  Plus,
  X,
  Sparkles,
  Pencil,
} from "lucide-react";

import { urls } from "../urls";
import "./CreateMachine.css";
import MultiColumnList from "../../components/Lists";
import PageHeader from "../../components/Pageheader";
import api from "../../api/axiosInstance";

const CreateMachine = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("access");
  const admin = JSON.parse(localStorage.getItem("user") || "null");

  // ── Mode: "create" | "edit" ─────────────────────
  const mode = location.state?.mode || "create";
  const editingMachine = location.state?.machine || null;
  const isEdit = mode === "edit";

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    machine_name: "",
    machine_code: "",
    total_quantity: 0,
    available_quantity: 0,
    min_level_quantity: 0,
    location: "",
  });

  const columns = [
    { key: "project_id", label: "ID" },
    { key: "project_name", label: "Name" },
    { key: "project_address", label: "Address" },
    {
      key: "assigned_to",
      label: "Assigned To",
      render: (project) =>
        project.assigned_to_details?.username ? (
          <span className="assigned-user">
            {project.assigned_to_details.username}
          </span>
        ) : (
          <span className="not-assigned">Not Assigned</span>
        ),
    },
    {
      key: "deployed_status",
      label: "Status",
      render: (project) => {
        const isActive = project.deployed_status?.toLowerCase() === "active";
        return (
          <span
            className={`project-status ${
              isActive ? "status-active" : "status-inactive"
            }`}
          >
            <span className="status-dot"></span>
            {isActive ? "Active" : "Inactive"}
          </span>
        );
      },
    },
  ];

  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [showProjectAssignment, setShowProjectAssignment] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // ── Prefill form on edit ────────────────────────
  useEffect(() => {
    if (isEdit && editingMachine) {
      setFormData({
        machine_name: editingMachine.machine_name || "",
        machine_code: editingMachine.machine_code || "",
        total_quantity: editingMachine.total_quantity ?? 0,
        available_quantity: editingMachine.available_quantity ?? 0,
        min_level_quantity: editingMachine.min_level_quantity ?? 0,
        location: editingMachine.location || "",
      });

      // If the machine already belongs to a project, pre-select it
      if (editingMachine.project_id) {
        setSelectedProjectId(editingMachine.project_id);
        setShowProjectAssignment(true);
      }
    }
  }, [isEdit, editingMachine]);

  // ── Fetch admin's projects ──────────────────────
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setProjectsLoading(true);
        const response = await api.get(urls.ADMIN_CLIENT_PROJECTS, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const list =
          response.data.projects || response.data.data || response.data || [];
        setProjects(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, [token, admin?.user_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ── Counter handlers ────────────────────────────
  const adjustCounter = (name, delta) => {
    setFormData((prev) => {
      const current = Number(prev[name]) || 0;
      const next = Math.max(0, current + delta);

      if (
        name === "total_quantity" &&
        prev.available_quantity === prev.total_quantity
      ) {
        return { ...prev, total_quantity: next, available_quantity: next };
      }
      if (
        name === "available_quantity" &&
        next > Number(prev.total_quantity || 0)
      ) {
        return {
          ...prev,
          available_quantity: Number(prev.total_quantity || 0),
        };
      }
      return { ...prev, [name]: next };
    });
  };

  const setCounterValue = (name, value) => {
    const numeric = Math.max(0, Number(value) || 0);
    setFormData((prev) => {
      if (
        name === "total_quantity" &&
        prev.available_quantity === prev.total_quantity
      ) {
        return {
          ...prev,
          total_quantity: numeric,
          available_quantity: numeric,
        };
      }
      if (
        name === "available_quantity" &&
        numeric > Number(prev.total_quantity || 0)
      ) {
        return {
          ...prev,
          available_quantity: Number(prev.total_quantity || 0),
        };
      }
      return { ...prev, [name]: numeric };
    });
  };

  // ── Project assignment ──────────────────────────
  const handleEnableProjectAssignment = () => {
    setShowProjectAssignment(true);
  };

  const handleCancelProjectAssignment = () => {
    setShowProjectAssignment(false);
    setSelectedProjectId(null);
  };

  const handleProjectSelection = (selectedIds) => {
    setSelectedProjectId(
      selectedIds.length > 0 ? selectedIds[selectedIds.length - 1] : null,
    );
  };

  const handleSearch = (value) => {
    setSearch(value);
  };

  // ── Validate (shared by create + edit) ──────────
  const validate = () => {
    if (!formData.machine_name.trim()) {
      setError("Machine name is required.");
      return false;
    }
    if (!formData.machine_code.trim()) {
      setError("Machine code / serial number is required.");
      return false;
    }
    if (!formData.location.trim()) {
      setError("Location is required.");
      return false;
    }
    if (!formData.total_quantity) {
      setError("Total quantity is required.");
      return false;
    }
    return true;
  };

  // ── Build machine payload (shared) ──────────────
  const buildMachinePayload = () => ({
    machine_name: formData.machine_name.trim(),
    machine_code: formData.machine_code.trim(),
    total_quantity: Number(formData.total_quantity),
    available_quantity: Number(
      formData.available_quantity || formData.total_quantity,
    ),
    min_level_quantity: Number(formData.min_level_quantity || 0),
    location: formData.location.trim(),
  });

  // ── CREATE MODE ────────────────────────────────
  const handleCreate = async () => {
    const createRes = await api.post(
      urls.ADMIN_CREATE_MACHINE,
      buildMachinePayload(),
    );

    const newMachine =
      createRes.data.machine || createRes.data.data || createRes.data;
    const newMachineId = newMachine?.machine_id || newMachine?.id || null;

    // Optionally assign to project
    if (selectedProjectId && newMachineId) {
      await api.post(
        urls.ASSIGN_MACHINE_TO_PROJECT,
        {
          project_id: selectedProjectId,
          machine_ids: [newMachineId],
        },
      );
    }
  };

  // ── UPDATE MODE ────────────────────────────────
  const handleUpdate = async () => {
    const machineId =
      editingMachine?.machine_id || editingMachine?.id || editingMachine?.ID;
    if (!machineId) {
      throw new Error("Missing machine id for update.");
    }

    await api.put(
      urls.ADMIN_UPDATE_VENDING_MACHINE(machineId),
      buildMachinePayload(),
    );

    // If the user changed the project assignment during edit,
    // and there's still an assign endpoint — reassign.
    const previouslyAssigned = editingMachine?.project_id || null;
    if (selectedProjectId && selectedProjectId !== previouslyAssigned) {
      await api.post(urls.ASSIGN_MACHINE_TO_PROJECT, {
        project_id: selectedProjectId,
        machine_ids: [machineId],
      });
    }
  };

  // ── Unified submit ─────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validate()) return;

    try {
      setSubmitting(true);

      if (isEdit) {
        await handleUpdate();
      } else {
        await handleCreate();
      }

      setSuccess(true);
      setTimeout(() => navigate(-1), 1000);
    } catch (err) {
      console.error(`${isEdit ? "Update" : "Create"} machine failed:`, err);
      setError(
        err?.response?.data?.message ||
          (isEdit
            ? "Couldn't update the machine. Please try again."
            : "Couldn't create the machine. Please try again."),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedProject = projects.find(
    (p) => p.project_id === selectedProjectId,
  );

  return (
    <div className="cm-page">
      <button
        type="button"
        className="cm-back-btn"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <header className="cm-header">
        <div className="cm-header-icon">
          {isEdit ? <Pencil size={22} /> : <Sparkles size={22} />}
        </div>

        <div>
          <h2>{isEdit ? "Edit Machine" : "Create New Machine"}</h2>
          <p>
            {isEdit
              ? "Update this vending machine's details and project assignment."
              : "Register a new vending machine and optionally assign it to a project."}
          </p>
        </div>
      </header>

      <form className="cm-form" onSubmit={handleSubmit} noValidate>
        {/* Machine Details */}
        <section className="cm-card cm-card--details">
          <header className="cm-card-header">
            <span className="cm-card-icon">
              <Monitor size={18} />
            </span>
            <div>
              <h3>Machine Details</h3>
              <p>Identification and basic configuration.</p>
            </div>
          </header>

          <div className="cm-fields">
            <div className="cm-field">
              <label htmlFor="machine_name">Machine Name</label>
              <input
                id="machine_name"
                name="machine_name"
                type="text"
                placeholder="e.g. Juice Vending Machine"
                value={formData.machine_name}
                onChange={handleChange}
              />
            </div>

            <div className="cm-field">
              <label htmlFor="machine_code">
                <Tag size={13} /> Machine Code / Serial
              </label>
              <input
                id="machine_code"
                name="machine_code"
                type="text"
                placeholder="e.g. VM-008"
                value={formData.machine_code}
                onChange={handleChange}
              />
            </div>

            <div className="cm-field cm-field--full">
              <label htmlFor="location">
                <MapPin size={13} /> Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Blue Area, Islamabad"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* Quantity Counters */}
        <section className="cm-card cm-card--quantities">
          <header className="cm-card-header">
            <span className="cm-card-icon">
              <Boxes size={18} />
            </span>
            <div>
              <h3>Inventory Configuration</h3>
              <p>Set capacity and low-stock alert thresholds.</p>
            </div>
          </header>

          <div className="cm-fields cm-fields--3">
            <Counter
              id="total_quantity"
              label={
                <>
                  <Package size={13} /> Total Quantity
                </>
              }
              value={formData.total_quantity}
              onChange={(v) => setCounterValue("total_quantity", v)}
              onStep={(d) => adjustCounter("total_quantity", d)}
              step={10}
              hint="Full capacity"
            />

            <Counter
              id="available_quantity"
              label="Available Quantity"
              value={formData.available_quantity}
              onChange={(v) => setCounterValue("available_quantity", v)}
              onStep={(d) => adjustCounter("available_quantity", d)}
              step={10}
              hint="Currently stocked"
              max={Number(formData.total_quantity) || 0}
            />

            <Counter
              id="min_level_quantity"
              label={
                <>
                  <AlertTriangle size={13} /> Min Level
                </>
              }
              value={formData.min_level_quantity}
              onChange={(v) => setCounterValue("min_level_quantity", v)}
              onStep={(d) => adjustCounter("min_level_quantity", d)}
              step={5}
              hint="Low-stock alert"
            />
          </div>
        </section>

        {/* Project Assignment */}
        {!showProjectAssignment ? (
          <div className="cm-project-option">
            <div className="cm-project-option-info">
              <span className="cm-card-icon">
                <FolderKanban size={18} />
              </span>
              <div>
                <h3>Project Assignment</h3>
                <p>
                  Optional — you can assign this machine to a project now or do
                  it later.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="cm-project-add-btn"
              onClick={handleEnableProjectAssignment}
            >
              <Plus size={16} /> Assign to Project
            </button>
          </div>
        ) : (
          <section className="cm-card cm-card--project">
            <header className="cm-card-header">
              <span className="cm-card-icon">
                <FolderKanban size={18} />
              </span>
              <div>
                <h3>Assign to Project</h3>
                <p>Select one project to assign this machine.</p>
              </div>

              <button
                type="button"
                className="cm-clear-selection"
                onClick={handleCancelProjectAssignment}
                title="Cancel project assignment"
              >
                <X size={14} /> Cancel Assignment
              </button>
            </header>

            <PageHeader
              title="Projects"
              subtitle="Select one project to assign this machine."
              search={search}
              setSearch={handleSearch}
              placeholder="Search projects..."
            />

            <div className="admin-list cm-project-table">
              {projectsLoading ? (
                <div className="cm-project-loading">
                  <Loader2 size={20} className="cm-spin" />
                  Loading projects…
                </div>
              ) : (
                <MultiColumnList
                  columns={columns}
                  data={projects}
                  rowKey="project_id"
                  loading={loading}
                  emptyMessage="No projects found."
                  hoverZoom
                  selectable
                  selectionMode="single"
                  selectedKeys={selectedProjectId ? [selectedProjectId] : []}
                  onSelectionChange={handleProjectSelection}
                />
              )}
            </div>

            {selectedProjectId && (
              <div className="cm-selected-banner">
                <Check size={16} />
                <span>
                  Selected:{" "}
                  <strong>{selectedProject?.project_name || "Project"}</strong>
                </span>
              </div>
            )}
          </section>
        )}

        {error && <div className="cm-alert cm-alert--error">{error}</div>}
        {success && (
          <div className="cm-alert cm-alert--success">
            {isEdit ? "Machine updated" : "Machine created"}
            {selectedProjectId ? " and assigned to project" : ""}. Redirecting…
          </div>
        )}

        {/* Actions */}
        <div className="cm-actions">
          <button
            type="button"
            className="cm-btn cm-btn--cancel"
            onClick={() => navigate(-1)}
            disabled={submitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="cm-btn cm-btn--primary"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="cm-spin" />
                {isEdit
                  ? "Updating…"
                  : selectedProjectId
                    ? "Creating & Assigning…"
                    : "Creating…"}
              </>
            ) : isEdit ? (
              "Update Machine"
            ) : selectedProjectId ? (
              "Create & Assign"
            ) : (
              "Create Machine"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

/* Counter — reusable quantity input */
const Counter = ({
  id,
  label,
  value,
  onChange,
  onStep,
  step = 1,
  hint,
  max,
}) => {
  const handleInput = (e) => {
    const raw = e.target.value;
    if (raw === "") {
      onChange(0);
      return;
    }
    const num = Math.max(0, Number(raw) || 0);
    onChange(max != null ? Math.min(num, max) : num);
  };

  return (
    <div className="cm-field">
      <label htmlFor={id}>{label}</label>

      <div className="cm-counter">
        <button
          type="button"
          className="cm-counter-btn"
          onClick={() => onStep(-step)}
          aria-label="Decrease"
        >
          <Minus size={14} />
        </button>

        <input
          id={id}
          name={id}
          type="number"
          min="0"
          max={max}
          value={value}
          onChange={handleInput}
          className="cm-counter-input"
        />

        <button
          type="button"
          className="cm-counter-btn"
          onClick={() => onStep(step)}
          aria-label="Increase"
          disabled={max != null && value >= max}
        >
          <Plus size={14} />
        </button>
      </div>

      {hint && <span className="cm-counter-hint">{hint}</span>}
    </div>
  );
};

export default CreateMachine;
