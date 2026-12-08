import React, { useState, useEffect } from "react";
import { Users, Monitor, FolderKanban, Activity } from "lucide-react";
import { urls } from "../urls";
import axios from "axios";
import api from "../../api/axiosInstance"

import StatCard from "../../components/Statcard";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";

const AdminDashboard = () => {
  const token = localStorage.getItem("access");

  const admin = JSON.parse(localStorage.getItem("user"));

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
  ];

  // console.log("Logged admin:", admin);

  // stats states
  const [totalClientNumbers, setTotalClientsNumber] = useState("");
  const [totalMachineNumber, setTotalMachineNumber] = useState("");
  const [totalProjectNumber, setTotalProjectNumber] = useState("");

  // admin dashboard stat
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchStats = async () => {
    try {
      const response = await api.get(urls.ADMIN_DASHBOARD_STATS, {
      });

      // console.log("data:",response.data)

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

  // Fetch users from API
  const fetchClients = async (searchValue = "") => {
    try {
      setLoading(true);

      const response = await api.get(urls.GET_ADMIN_CLIENTS(admin.user_id), {
        params: {
          search: searchValue || undefined,
        },
      });

      // console.log("Clients:", response.data.clients);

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

  // Default: fetch all users
  useEffect(() => {
    fetchClients();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchClients(value);
  };

  useEffect(() => {
    fetchStats();
  });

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

      {/* Page Header */}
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
          // onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
