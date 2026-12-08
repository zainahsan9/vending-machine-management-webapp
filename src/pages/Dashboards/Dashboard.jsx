
import { useState } from "react";
import { Menu } from "lucide-react";



import AdminDashboard from "./AdminDashboard";
import SuperAdminDashboard from "./SuperAdminDashboard";
import Clientdashboard from "./Clientdashboard";
import CustomerDashboard from "./CustomerDashboard";


import "./Dashboard.css";

const Dashboard = () => {
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");
  const role = savedUser?.role?.toLowerCase();



  const renderDashboard = () => {
    switch (role) {
      case "superadmin":
        return <SuperAdminDashboard />;

      case "admin":
        return <AdminDashboard />;

      case "client":
        return <Clientdashboard />;

      case "customer":
        return <CustomerDashboard />;

      default:
        return <h2>Invalid user role</h2>;
    }
  };

  return (
    <div className="dashboard-layout">


      <main>


        <section className="dashboard-content">
          {renderDashboard()}
        </section>

      </main>
    </div>
  );
};

export default Dashboard;
