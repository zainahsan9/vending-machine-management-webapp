import React from "react";
import PageHeader from "../../components/Pageheader";
import MultiColumnList from "../../components/Lists";
import axios from "axios";
import { urls } from "../urls";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Machines.css"
import api from "../../api/axiosInstance"


const Machines = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [machines, setMachines] = useState([]);
  const [machineLoading, setMachineLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchClientMachines = async (searchValue = "") => {
    try {
      setMachineLoading(true);

      const token = localStorage.getItem("access");

      const response = await api.get(urls.CLIENT_ALL_MACHINES, {
        params: {
          page: 1,
          page_size: 100,
          search: searchValue,
        },
      });

      // console.log("machines:", response.data);

      if (response.data.success) {
        setMachines(response.data.machines || []);
      }
    } catch (error) {
      console.error(
        "Error fetching client machines:",
        error.response?.data || error.message,
      );
    } finally {
      setMachineLoading(false);
    }
  };

  useEffect(() => {
    fetchClientMachines();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    fetchClientMachines(value);
  };

  const handleRowClick = (machine) => {
    navigate("/machine/detail", {
      state: { machine },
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
    // {
    //   key: "actions",
    //   label: "Actions",
    //   align: "center",
    //   render: (machine) => (
    //     <div className="table-actions">
    //       <button
    //         type="button"
    //         className="action-btn edit-btn"
    //         title="Edit Machine"
    //         aria-label={`Edit ${machine.machine_name || "machine"}`}
    //         onClick={(e) => {
    //           e.stopPropagation();
    //           handleEdit(machine);
    //         }}
    //       >
    //         <Pencil size={17} />
    //       </button>

    //       <button
    //         type="button"
    //         className="action-btn delete-btn"
    //         title="Delete Machine"
    //         aria-label={`Delete ${machine.machine_name || "machine"}`}
    //         onClick={(e) => {
    //           e.stopPropagation();
    //           handleDelete(machine);
    //         }}
    //       >
    //         <Trash2 size={17} />
    //       </button>
    //     </div>
    //   ),
    // },
  ];

  return (
    <div className="main-cls">
      <PageHeader
        title="Vending Machines"
        subtitle="Monitor and manage vending machines"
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
          emptyMessage="No machine found."
          hoverZoom
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default Machines;
