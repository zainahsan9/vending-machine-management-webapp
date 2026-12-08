import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./SpeceficProjectMachines.css";
import { urls } from "../urls";
import MultiColumnList from "../../components/Lists";
import PageHeader from "../../components/Pageheader";
import axios from "axios";
import api from "../../api/axiosInstance";


const SpeceficProjectMachines = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const project = location.state?.project;

  console.log("project at machine:", project);

  const project_id = project?.project_id;

  const projectName = project?.project_name || "Project";

  const assignedToName = `${project?.assigned_to_details?.first_name || ""} ${
    project?.assigned_to_details?.last_name || ""
  }`.trim();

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

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchMachines(value);
  };

  const handleRowClick = (machine) => {
    navigate("/machine/detail", {
      state: { machine },
    });
  };

  return (
    <div className="admin-machine-page">
      {/* Page Header */}
      <PageHeader
        title="Vending Machines"
        subtitle={
          <>
            Viewing vending machines for{" "}
            <span className="project-name-highlight">{projectName}</span>{" "}
            assigned to{" "}
            <span className="assigned-user-highlight">
              {assignedToName || "Unassigned"}
            </span>
          </>
        }
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, email or phone..."
      />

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
    </div>
  );
};

export default SpeceficProjectMachines;
