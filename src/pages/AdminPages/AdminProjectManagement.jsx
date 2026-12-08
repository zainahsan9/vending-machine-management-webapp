import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { urls } from "../urls";
import axios from "axios";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import "./AdminProjectManagement.css";
import api from "../../api/axiosInstance"

const AdminProjectManagement = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const columns = [
    {
      key: "project_id",
      label: "ID",
    },
    {
      key: "project_name",
      label: "Name",
    },
    {
      key: "project_address",
      label: "Address",
    },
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
            className={`project-status ${isActive ? "status-active" : "status-inactive"}`}
          >
            <span className="status-dot"></span>
            {isActive ? "Active" : "Inactive"}
          </span>
        );
      },
    },
  ];


  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProject = async (searchValue = "") => {
    setLoading(true);

    try {
      const token = localStorage.getItem("access");

      const response = await api.get(urls.ADMIN_CLIENT_PROJECTS, {
        params: {
         
          search: searchValue || undefined,
        },
      });

      if (response.data.success) {
        setProjects(response.data.projects || []);
        console.log("Projects:", response.data.projects);
      }
    } catch (error) {
      console.error(
        "Project fetching error:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchProject(value);
  };

  const handleRowClick = (project) => {
    navigate("/specefic/project/machines", {
      state: { project },
    });
  };

  const handleCreateProjectClick = () => {
    navigate("/admin/create/project");
  };

  return (
    <div className="main-cls">
      <div className="create-admin-btn">
        <button onClick={handleCreateProjectClick}>Create Project</button>
      </div>

      {/* Page Header */}
      <PageHeader
        title="Project"
        subtitle="Monitor and manage projects"
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, email or phone..."
      />

      <div className="admin-list">
        <MultiColumnList
          columns={columns}
          data={projects}
          rowKey="project_id"
          loading={loading}
          emptyMessage="No projects found."
          hoverZoom
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default AdminProjectManagement;
