import React, { useState, useEffect } from "react";
import { Users, Monitor, FolderKanban, Activity, X } from "lucide-react";
import { urls } from "../urls";
import axios from "axios";
import api from "../../api/axiosInstance"

import StatCard from "../../components/Statcard";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import "./SuperAdminDashboard.css";

const SuperAdminDashboard = () => {
  const token = localStorage.getItem("access");

  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  // stats stats
  const [totaUsers, setTotalUsers] = useState("");
  const [totalMAchine, setTotalMachine] = useState("");
  const [deployedMachine, setDeployedMachine] = useState("");
  const [maintenenceMachine, setMaintenenceMachine] = useState("");

  const roles = [
    { label: "Admins", value: "admin" },
    { label: "Clients", value: "client" },
    { label: "Customers", value: "customer" },
  ];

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
    {
      key: "role",
      label: "Role",
      render: (user) => (
        <span className={`user-role-badge ${user.role?.toLowerCase()}`}>
          {user.role || "-"}
        </span>
      ),
    },
  ];

  // Fetch users from API
  const fetchAllUser = async (role = "", searchValue = "") => {
    try {
      setLoading(true);

      const response = await api.get(urls.SUPER_ADMIN_USER_LIST, {
        params: {
          role: role || undefined,
          search: searchValue || undefined,
        },
      });

      setUsers(response.data.users || []);
    } catch (error) {
      console.error(
        "Error fetching users:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  // Default: fetch all users
  useEffect(() => {
    fetchAllUser();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get(urls.SUPERADMIN_STATS, {
      });
      const data = response.data;
      // console.log("stats data:", data);
      setTotalUsers(data.total_users);
      setTotalMachine(data.total_machines);
      setDeployedMachine(data.deployed_machine);
      setMaintenenceMachine(data.under_maintenance);
    } catch (error) {
      console.log(
        "Error in fetching stats:",
        error.response?.data || error.message,
      );
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Role filter
  const handleRoleChange = (role) => {
    setSelectedRole(role);
    fetchAllUser(role, search);
  };

  // Clear selected role
  const clearRoleFilter = () => {
    setSelectedRole("");
    fetchAllUser("", search);
  };

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchAllUser(selectedRole, value);
  };

  return (
    <div className="dashboard-page">
      {/* Stats Cards */}
      <div className="stats-grid">
        <StatCard
          title="Total Users"
          value={totaUsers}
          subtitle="Registered administrators"
          icon={Users}
          color="purple"
        />

        <StatCard
          title="Total Machines"
          value={totalMAchine}
          subtitle="total machines"
          icon={Monitor}
          color="blue"
        />

        <StatCard
          title="Deployes Machines"
          value={deployedMachine}
          subtitle="machines are deployed"
          icon={Monitor}
          color="green"
        />

        <StatCard
          title="Under maintenance"
          value={maintenenceMachine}
          subtitle="machines under maintenance"
          icon={Activity}
          color="orange"
        />
      </div>

      {/* Page Header */}
      <PageHeader
        title="User Management"
        subtitle="Monitor and manage all registered users."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, email or phone..."
      />

      {/* Role Filter Buttons */}
      {/* <div className="role-filter-buttons">
        {roles.map((role) => (
          <button
            key={role.value}
            className={`role-filter-btn ${
              selectedRole === role.value ? "active" : ""
            }`}
            onClick={() => handleRoleChange(role.value)}
          >
            {role.label}
          </button>
        ))}
      </div> */}

      <div className="role-filter-buttons">
        {roles.map((role) => {
          const isSelected = selectedRole === role.value;

          return (
            <button
              key={role.value}
              className={`role-filter-btn ${isSelected ? "active" : ""}`}
              onClick={() => handleRoleChange(role.value)}
            >
              <span>{role.label}</span>

              {isSelected && (
                <span
                  className="role-filter-cancel"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearRoleFilter();
                  }}
                  title="Clear filter"
                >
                  <X size={14} strokeWidth={2.5} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Users List */}
      <div className="dashboard-list">
        <MultiColumnList
          columns={userColumns}
          data={users}
          rowKey="user_id"
          loading={loading}
          emptyMessage="No users found."
        />
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
