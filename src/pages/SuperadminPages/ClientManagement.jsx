import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { urls } from "../urls";
import "./ClientManagement.css";
import api from "../../api/axiosInstance"

const ClientManagement = () => {
  const token = localStorage.getItem("access");

  const navigate = useNavigate();

  const location = useLocation();
  const admin = location.state?.admin;

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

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

   const handleRowClick = (client) => {

    navigate("/superadmin/project/management", {
      state: { client },
    });
  };


  return (
    <div className="main-cls">
      <PageHeader
        title="Client Management"
        subtitle="Monitor and manage all registered clients."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, email or phone..."
      />
      {/* Users List */}
      <div className="admin-list">
        <MultiColumnList
          columns={userColumns}
          data={users}
          rowKey="user_id"
          loading={loading}
          emptyMessage="No users found."
          hoverZoom
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default ClientManagement;
