
import React, { useState, useEffect } from "react";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { urls } from "../urls";
import { useNavigate, useLocation } from "react-router-dom";
import "./ClientSpeceficMachines.css";
import api from "../../api/axiosInstance"

const ClientSpeceficMachines = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const project = location.state?.project;
  const projectId = project?.project_id;
  const projectName = project?.project_name || "Project";

  // console.log("Projecttt", project);

  const [machines, setMachines] = useState([]);
  const [machineLoading, setMachineLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchClientProjectMachines = async (
    projectId,
    searchValue = ""
  ) => {
    if (!projectId) return;

    try {
      setMachineLoading(true);

      const token = localStorage.getItem("access");

      const response = await api.get(
        urls.CLIENT_PROJECT_MACHINES(projectId),
        {
          params: {
            page: 1,
            page_size: 100,
            search: searchValue,
          },
        }
      );

      // console.log("Project machines:", response.data);

      if (response.data.success) {
        setMachines(response.data.machines || []);
      }
    } catch (error) {
      console.error(
        "Error fetching project machines:",
        error.response?.data || error.message
      );

      setMachines([]);
    } finally {
      setMachineLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      fetchClientProjectMachines(projectId);
    }
  }, [projectId]);

  const handleSearch = (value) => {
    setSearch(value);
    fetchClientProjectMachines(projectId, value);
  };

  const handleRowClick = (machine) => {
    navigate("/machine/detail", {
      state: { machine, project },
    });
  };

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

  return (
    <div className="main-cls">
      <PageHeader
        title="Vending Machines"
         subtitle={
    <>
      Viewing machines for{" "}
      <span className="project-name-highlight">{projectName}</span>
    </>
  }
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name, serial number..."
      />

      <div className="machines-list">
        <MultiColumnList
          columns={columns}
          data={machines}
          rowKey="id"
          loading={machineLoading}
          emptyMessage="No machines found."
          hoverZoom
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default ClientSpeceficMachines;
