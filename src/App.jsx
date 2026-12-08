import { useState } from 'react'
import { BrowserRouter,Routes , Route } from 'react-router-dom'
import Login from './pages/login/login'
import Layout from './components/layout'
import SuperAdminDashboard from "./pages/Dashboards/SuperAdminDashboard"
import AdminDashboard from './pages/Dashboards/AdminDashboard'
import Clientdashboard from './pages/Dashboards/Clientdashboard'
import CustomerDashboard from './pages/Dashboards/CustomerDashboard'
import Dashboard from './pages/Dashboards/Dashboard'
import Machine from './pages/machine/Machine'
import CreateAdmin from './pages/SuperadminPages/CreateAdmin'
import AdminManagement from './pages/SuperadminPages/AdminManagement'
import ClientManagement from './pages/SuperadminPages/ClientManagement'
import ProjectManagement from './pages/SuperadminPages/ProjectManagement'
import MachineManagement from './pages/SuperadminPages/MachineManagement'
import MachineDetail from './pages/machine/MachineDetail'
import AdminClientManagement from './pages/AdminPages/AdminClientManagement'
import AdminMachineManagement from './pages/AdminPages/AdminMachineManagement'
import AdminProjectManagement from './pages/AdminPages/AdminProjectManagement'
import AdminRegisterClient from './pages/AdminPages/AdminRegisterClient'
import CreateProject from './pages/AdminPages/CreateProject'
import CreateMachine from './pages/AdminPages/CreateMachine'
import SpeceficClientProjects from './pages/AdminPages/SpeceficClientProjects'
import SpeceficProjectMachines from './pages/AdminPages/SpeceficProjectMachines'
import Machines from './pages/ClientPages/Machines'
import ClientSpeceficMachines from './pages/ClientPages/ClientSpeceficMachines'



function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route element={<Layout/>}>        
        <Route path="/main/dashboard" element={<Dashboard/>}/>
        <Route path="superadmin/Dashboard" element={<SuperAdminDashboard/>}/>
        <Route path="admin/dashboard" element={<AdminDashboard/>}/>
        <Route path='client/dashboard' element={<Clientdashboard/>}/>
        <Route path='customer/dashboard' element={<CustomerDashboard/>}/>
        <Route path='/machines' element={<Machine/>}/>
        <Route path='superadmin/create/admin' element={<CreateAdmin/>}/>
        <Route path="superadmin/admin/management" element={<AdminManagement/>}/>
        <Route path='superadmin/client/management' element={<ClientManagement/>}/>
        <Route path='superadmin/project/management' element={<ProjectManagement/>}/>
        <Route path='superadmin/machine/management' element={<MachineManagement/>}/>
        <Route path='machine/detail' element={<MachineDetail/>}/>
        <Route path='admin/client/management' element={<AdminClientManagement/>}/>
        <Route path='admin/machine/management' element={<AdminMachineManagement/>}/>
        <Route path='admin/project/management' element={<AdminProjectManagement/>}/>
        <Route path='admin/register/client' element={<AdminRegisterClient/>}/>
        <Route path='admin/create/project' element={<CreateProject/>}/>
        <Route path='admin/create/machine' element={<CreateMachine/>}/>
        <Route path="specefic/client/project" element={<SpeceficClientProjects/>}/>
        <Route path="specefic/project/machines" element={<SpeceficProjectMachines/>}/>
        <Route path='client/machines' element={<Machines/>}/>
        <Route path='client/specefic/project/machines'element={<ClientSpeceficMachines/>}/>

        </Route>


      </Routes>
    </BrowserRouter>
  
  )
}

export default App
