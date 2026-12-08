import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";


const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className={`dashboard-main ${collapsed ? "main-collapsed" : ""}`}>
        <Navbar onMenuClick={() => setMobileOpen(true)} />

        <section className="dashboard-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Layout;