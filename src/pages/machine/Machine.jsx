import React, { useState, useEffect } from "react";
import StatCard from "../../components/Statcard";
import { Monitor, Activity,Wrench, CheckCircle } from "lucide-react";
import "./Machine.css";
import PageHeader from "../../components/Pageheader";
import axios from "axios";
import { urls } from "../urls";
import MultiColumnList from "../../components/Lists";
import api from "../../api/axiosInstance"

const Machine = () => {
  // ==============================
  // STATES
  // ==============================

  const [machines, setMachines] = useState([]);
  const [totalNumberOfMachines, setTotalNumberOfMachines] = useState("")
  const [activeMachineNumber,setActiveMachineNumber] = useState("")
  const [maintenanceMachineNumber,setMaintenanceMachineNumber] = useState("")
  const [assignedMachineNumbers , setAssignedMachineNumber] = useState("")
  console.log("total machines:",totalNumberOfMachines)


  const [loading, setLoading] = useState(false);

  // Search
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Filters
  const [deployStatus, setDeployStatus] = useState("");
  const [machineStatus, setMachineStatus] = useState("");
  const [projectId, setProjectId] = useState("");
  const [adminId, setAdminId] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalMachines, setTotalMachines] = useState(0);

  // ==============================
  // DEBOUNCED SEARCH
  // ==============================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // ==============================
  // FETCH ALL MACHINES API
  // ==============================

  const fetchAllMachines = async () => {
    try {
      setLoading(true);

      const response = await api.get(urls.SUPERADMIN_MACHINES_LIST, {
      
        params: {
          deploy_status: deployStatus || undefined,
          status: machineStatus || undefined,
          project_id: projectId || undefined,
          admin_id: adminId || undefined,
          search: debouncedSearch || undefined,
          page: currentPage,
          page_size: pageSize,
        },
      });

      const data = response.data;

      console.log("Machine data:", data);

      setMachines(data.machines || []);
      setTotalPages(data.total_pages || 1);
      setTotalMachines(data.total_machines || 0);
      setTotalNumberOfMachines(data.machine_stats.total_machines)
      setActiveMachineNumber(data.machine_stats.active_machines)
      setMaintenanceMachineNumber(data.machine_stats.maintenance_machines)
      setAssignedMachineNumber(data.machine_stats.assigned_machines)

    } catch (error) {
      console.error(
        "Error Fetching Machines:",
        error.response?.data || error.message,
      );

      setMachines([]);
      setTotalPages(1);
      setTotalMachines(0);
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever filters, search or page changes
  useEffect(() => {
    fetchAllMachines();
  }, [
    deployStatus,
    machineStatus,
    projectId,
    adminId,
    debouncedSearch,
    currentPage,
    pageSize,
  ]);

  // ==============================
  // SEARCH HANDLER
  // ==============================

  const handleSearch = (value) => {
    setSearch(value);
  };

  // ==============================
  // FILTER HANDLER
  // ==============================

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  // ==============================
  // CLEAR FILTERS
  // ==============================

  const clearFilters = () => {
    setDeployStatus("");
    setMachineStatus("");
    setProjectId("");
    setAdminId("");
    setSearch("");
    setDebouncedSearch("");
    setCurrentPage(1);
  };

  // ==============================
  // PAGINATION
  // ==============================

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getVisiblePages = () => {
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);

    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  };

  // ==============================
  // TABLE COLUMNS
  // ==============================

  const machineColumns = [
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
      label: "Code",
    },
    {
      key: "available_quantity",
      label: "Current Quantity",
    },
    {
      key: "location",
      label: "Location",
    },
    {
      key: "deploy_status",
      label: "Deploy Status",
      render: (machine) => (
        <span className={`machine-status-badge ${machine.deploy_status}`}>
          {machine.deploy_status === "Assign_to_client"
            ? "Assigned to Client"
            : machine.deploy_status}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (machine) => (
        <span className={`machine-status-badge ${machine.status}`}>
          {machine.status}
        </span>
      ),
    },
  ];

  // ==============================
  // UI
  // ==============================

  return (
    <div className="main">
      {/* STATS CARDS */}

      <div className="stats-grid">
        <StatCard
          title="Total Machines"
          value={totalNumberOfMachines}
          subtitle="Registered Machines"
          icon={Monitor}
          color="purple"
         
        />

        <StatCard
          title="Active Machine"
          value={activeMachineNumber}
          subtitle="Machine are currently running"
          icon={CheckCircle}
          color="blue"
          
        />

        <StatCard
          title="Maintenance"
          value={maintenanceMachineNumber}
          subtitle="Machines requiring maintenance"
          icon={Wrench}
          color="green"
       
        />

        <StatCard
          title="Assigned Machines"
          value={assignedMachineNumbers}
          subtitle="Machines assigned to clients"
          icon={Activity}
          color="orange"
   
        />
      </div>

      {/* PAGE HEADER */}

      <PageHeader
        title="Machines Management"
        subtitle="Monitor and manage all machines."
        search={search}
        setSearch={handleSearch}
        placeholder="Search by name or machine code..."
      />

      {/* FILTERS */}

      <div className="machine-filters">
        <select
          value={deployStatus}
          onChange={(e) => handleFilterChange(setDeployStatus, e.target.value)}
        >
          <option value="">All Deployment Status</option>
          <option value="warehouse">Warehouse</option>
          <option value="Assign_to_client">Assigned to Client</option>
          <option value="deployed">Deployed</option>
        </select>

        <select
          value={machineStatus}
          onChange={(e) => handleFilterChange(setMachineStatus, e.target.value)}
        >
          <option value="">All Machine Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="maintenance">Maintenance</option>
        </select>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={clearFilters}
        >
          Clear Filters
        </button>
      </div>

      {/* MACHINE LIST */}

      <div className="machines-list">
        <MultiColumnList
          columns={machineColumns}
          data={machines}
          rowKey="id"
          loading={loading}
          emptyMessage="No machines found."
        />
      </div>

      {/* PAGINATION */}

      <div className="machine-pagination">
        <div className="pagination-info">
          Showing {machines.length} of {totalMachines} machines
        </div>

        <div className="pagination-controls">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
            <option value={50}>50 per page</option>
            <option value={100}>100 per page</option>
          </select>

          <button
            type="button"
            disabled={currentPage === 1 || loading}
            onClick={() => handlePageChange(currentPage - 1)}
          >
            Previous
          </button>

          {getVisiblePages().map((page) => (
            <button
              type="button"
              key={page}
              className={currentPage === page ? "active" : ""}
              disabled={loading}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages || loading}
            onClick={() => handlePageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Machine;
