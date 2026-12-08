import React from "react";
import StatCard from "../../components/Statcard";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { useState, useEffect } from "react";
import { urls } from "../urls";
import {
  Users,
  Monitor,
  CircleCheck,
  Wrench,
} from "lucide-react";
import { useNavigate } from "react-router-dom"
import api from "../../api/axiosInstance"

const Clientdashboard = () => {
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    total_projects: 0,
    total_machines: 0,
    active_machines: 0,
    inactive_machines: 0,
    maintenance_machines: 0,
  });

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchClientProjects = async (searchValue = "") => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("access");

      const response = await api.get(urls.CLIENT_PROJECTS, {
       
        params: {
          page: 1,
          page_size: 100,
          search: searchValue,
        },
      });

      // console.log("Client project:", response.data);

      if (response.data.success) {
        setProjects(response.data.projects || []);
      }
    } catch (error) {
      console.error(
        "Error fetching client projects:",
        error.response?.data || error.message,
      );

      setError(error.response?.data?.message || "Failed to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientProjects();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("access");

      const response = await api.get(urls.CLIENT_DASHBOARD_STATS, {
      });

      if (response.data.success) {
        setStats(response.data.stats || response.data);
      }
    } catch (error) {
      console.error(
        "Error fetching client dashboard stats:",
        error.response?.data || error.message,
      );
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchClientProjects(value);
  };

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
    // {
    //   key: "assigned_to",
    //   label: "Assigned To",
    //   render: (project) =>
    //     project.assigned_to_details?.username ? (
    //       <span className="assigned-user">
    //         {project.assigned_to_details.username}
    //       </span>
    //     ) : (
    //       <span className="not-assigned">Not Assigned</span>
    //     ),
    // },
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

    const handleRowClick = (project) => {
    navigate("/client/specefic/project/machines", {
      state: { project },
    });
  };

  return (
    <div className="main-cls">
      {/* Stats Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Project"
          value={stats.total_projects}
          subtitle="Project assigned to you"
          icon={Users}
          color="purple"
        />

        <StatCard
          title="Total Machines"
          value={stats.total_machines}
          subtitle="Machine Registered on your behalf"
          icon={Monitor}
          color="blue"
        />

        <StatCard
          title="Active Machines"
          value={stats.active_machines}
          subtitle="Machines are working"
          icon={CircleCheck}
          color="orange"
        />
        {/* <StatCard
          title="Inactive Machines"
          value={stats.inactive_machines}
          subtitle="Machines are inactive"
          icon={CircleX}
          color="orange"
        /> */}
        <StatCard
          title="Under maintenance"
          value={stats.maintenance_machines}
          subtitle="Machines under maintenance"
          icon={Wrench}
          color="orange"
        />
      </div>

      <PageHeader
        title="Projects"
        subtitle="Monitor and manage all Projects."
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

export default Clientdashboard;
