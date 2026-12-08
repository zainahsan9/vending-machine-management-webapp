import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Tag,
  Package,
  Users,
} from "lucide-react";
import api from "../../api/axiosInstance"

import assembled from "../../assets/assembled.png";
import exploded from "../../assets/exploded.png";
import "./MachineDetail.css";


const MachineDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const machine = location.state?.machine;
  // console.log("Machine:", machine);

  const [isExploded, setIsExploded] = useState(false);

  if (!machine) {
    return (
      <div className="main-cls">
        <div className="machine-empty">
          <p>No machine data was passed.</p>
          <button
            className="btn-secondary"
            onClick={() => navigate(-1)}
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const createdDate = machine.created_at
    ? new Date(machine.created_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";

  const statusLabel = machine.status || "unknown";
  const statusClass =
    statusLabel.toLowerCase() === "active"
      ? "status--active"
      : statusLabel.toLowerCase() === "inactive"
      ? "status--inactive"
      : "status--neutral";

  return (
    <div className="main-cls">
      {/* Back link */}
      <button
        type="button"
        className="machine-back-btn"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} />
        Back
      </button>


      <div className="machine-main-detail">
        {/* ───────── LEFT — Details ───────── */}
        <section className="machine-info-card">
          <header className="machine-info-header">
            <div>
              <span className="machine-info-eyebrow">Machine</span>
              <h2 className="machine-info-title">
                {machine.machine_name || "Untitled Machine"}
              </h2>
              <p className="machine-info-code">
                <Tag size={14} />
                {machine.machine_code || "—"}
              </p>
            </div>

            <span className={`status-pill ${statusClass}`}>
              <span className="status-dot" />
              {statusLabel}
            </span>
          </header>

          <div className="machine-info-grid">
            {/* <InfoRow
              icon={<Boxes size={16} />}
              label="Total Quantity"
              value={machine.total_quantity ?? "—"}
            /> */}
            <InfoRow
              icon={<Package size={16} />}
              label="Available Items"
              value={machine.available_quantity ?? "—"}
            />
            {/* <InfoRow
              icon={<AlertTriangle size={16} />}
              label="Min Level"
              value={machine.min_level_quantity ?? "—"}
            /> */}
            <InfoRow
              icon={<Users size={16} />}
              label="Deploy Status"
              value={machine.deploy_status || "—"}
            />
            <InfoRow
              icon={<MapPin size={16} />}
              label="Location"
              value={machine.location || "—"}
            />
            {/* <InfoRow
              icon={<FolderKanban size={16} />}
              label="Project"
              value={machine.project?.project_name || "—"}
            /> */}
            {/* <InfoRow
              icon={<UserRound size={16} />}
              label="Owner"
              value={machine.owner?.username || "Unassigned"}
            /> */}
            {/* <InfoRow
              icon={<UserRound size={16} />}
              label="Created By"
              value={machine.created_by?.username || "—"}
            /> */}
            {/* <InfoRow
              icon={<Calendar size={16} />}
              label="Created At"
              value={createdDate}
            /> */}
          </div>
        </section>

        {/* ───────── RIGHT — Image ───────── */}
        <section className="machine-visual-card">
          <div
            className={`machine-visual-stage ${
              isExploded ? "is-exploded" : ""
            }`}
            onMouseEnter={() => setIsExploded(true)}
            onMouseLeave={() => setIsExploded(false)}
          >
            <img
              src={assembled}
              alt="Machine assembled"
              className="machine-visual-img machine-visual-img--assembled"
            />
            <img
              src={exploded}
              alt="Machine exploded view"
              className="machine-visual-img machine-visual-img--exploded"
            />

            <span className="machine-visual-hint">
              {isExploded ? "Exploded view" : "Hover to explore"}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};

/* Small helper component for the info rows */
const InfoRow = ({ icon, label, value }) => (
  <div className="info-row">
    <span className="info-row-icon">{icon}</span>
    <div className="info-row-text">
      <span className="info-row-label">{label}</span>
      <span className="info-row-value">{value}</span>
    </div>
  </div>
);

export default MachineDetail;