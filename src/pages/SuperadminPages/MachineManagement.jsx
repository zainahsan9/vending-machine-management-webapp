import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { urls } from "../urls";
import "./MachineManagement.css"
import api from "../../api/axiosInstance"

const MachineManagement = () => {
  const token = localStorage.getItem("access");

  const navigate = useNavigate();
  const location = useLocation();
  const project = location.state?.project;
  // console.log("PROJECT received:", project);

  const [machines, setMachines] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const columns = [
    {
      key: "machine_id",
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


  const fetchMachine = async (searchValue = "") => {
    try {
      setLoading(true);

      const response = await api.get(
        urls.GET_PROJECTS_MACHINES(project.project_id),
        {
          params: {
            search: searchValue || undefined,
          },
        },
      );

      setMachines(response.data.machines || []);

      // console.log("Machines:", response.data);
    } catch (error) {
      console.error(
        "Error fetching clients:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMachine();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    fetchMachine(value);
  };


  const handleRowClick = (machine) => {

    navigate("/machine/detail", {
      state: { machine },
    });
  };

  return (

    <div className="main-cls">
      <PageHeader
        title="Vending Machines Management"
        subtitle="Monitor and manage all Vending Machines."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name"
      />

      <div className="machine-list">
        <MultiColumnList
          columns={columns}
          data={machines}
          rowKey="machine_id"
          loading={loading}
          emptyMessage="No machines found."
          hoverZoom
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default MachineManagement;
