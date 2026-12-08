import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { urls } from "../urls";
import "./ProjectManagement";
import api from "../../api/axiosInstance"

const ProjectManagement = () => {
  const token = localStorage.getItem("access");

  const navigate = useNavigate();
  const location = useLocation();
  const client = location.state?.client;
  // console.log("Clinet Received:", client);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [project, setProjects] = useState([]);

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
      key: "deployed_status",
      label: "Status",
    },
  ];
  // Fetch users from API
  const fetchProjects = async (searchValue = "") => {
    try {
      setLoading(true);

      const response = await api.get(
        urls.GET_CLIENT_PROJECT(client.user_id),
        {
          params: {
            search: searchValue || undefined,
          },
        },
      );

      // console.log("project list:", response.data.projects);

      setProjects(response.data.projects || []);
    } catch (error) {
      console.error(
        "Error fetching clients:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  // Default: fetch all users
  useEffect(() => {
    fetchProjects();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchProjects(value);
  };

    const handleRowClick = (project) => {

    navigate("/superadmin/machine/management", {
      state: { project },
    });
  };

  return (
    <div className="main-cls">
      <PageHeader
        title="Project Management"
        subtitle="Monitor and manage all Projects."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name"
      />
      {/* Users List */}
      <div className="admin-list">
        <MultiColumnList
          columns={columns}
          data={project}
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

export default ProjectManagement;
