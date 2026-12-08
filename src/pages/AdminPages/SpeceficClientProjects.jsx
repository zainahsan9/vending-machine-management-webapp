import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MultiColumnList from "../../components/Lists";
import PageHeader from "../../components/Pageheader";
import axios from "axios";
import { urls } from "../urls";
import "./SpeceficClientProjects.css";
import { useState, useEffect } from "react";
import api from "../../api/axiosInstance"


const SpeceficClientProjects = () => {
  const navigate = useNavigate();
  const location = useLocation();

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

  const client = location.state?.client;
  const client_id = client?.user_id;

  const clientName =
    `${client?.first_name || ""} ${client?.last_name || ""}`.trim();

  console.log("client received at specefic:", client);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProject = async (searchValue = "") => {
    setLoading(true);

    try {
      const token = localStorage.getItem("access");

      const response = await api.get(urls.ADMIN_CLIENT_PROJECTS, {
        params: {
          ...(client_id ? { client_id } : {}),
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
      state: {
        project,
        client,
      },
    });
  };

  return (
    <div className="main-cls">
      {/* Page Header */}
      <PageHeader
        title="Project"
        subtitle={
          <>
            Viewing projects for{" "}
            <span className="client-name-highlight">
              {clientName || "Client"}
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

export default SpeceficClientProjects;
