const BASE_URL = "http://192.168.18.25:8000/api/v1/vmms"



export const urls = {
    LOGIN :  `${BASE_URL}/login/`,
    LOGOUT: `${BASE_URL}/logout/`,
    TOKEN_REFRESH: `${BASE_URL}/token/refresh/`,
    SUPER_ADMIN_USER_LIST: `${BASE_URL}/superadmin/users/`,
    SUPERADMIN_STATS:`${BASE_URL}/superadmin/get/stats/`,
    SUPERADMIN_MACHINES_LIST:`${BASE_URL}/superadmin/all-vending-machines/`,
    SUPERADMIN_CREATE_ADMIN:`${BASE_URL}/create/admin/`,
    SUPERADMIN_UPDATE_ADMIN: (userId) =>`${BASE_URL}/update/admin/${userId}/`,
    SUPERADMIN_DELETE_ADMIN: `${BASE_URL}/delete/admin/`,
    GET_ADMIN_CLIENTS: (userId) =>`${BASE_URL}/admin/${userId}/clients/`,
    GET_CLIENT_PROJECT: (userId) => `${BASE_URL}/client/${userId}/projects/`,
    GET_PROJECTS_MACHINES: (projectId) => `${BASE_URL}/project/${projectId}/machines/`,
    ADMIN_DASHBOARD_STATS:`${BASE_URL}/admin/dashboard/stats/`,
    ADMIN_CLIENT_PROJECTS: `${BASE_URL}/admin/client/projects/`,
    ADMIN_MACHINE:`${BASE_URL}/admin/vending-machines/`,
    ADMIN_REGISTER_CLIENT:`${BASE_URL}/create/client/`,
    ADMIN_CREATE_PROJECT:`${BASE_URL}/admin/create/project/`,
    ADMIN_CREATE_MACHINE:`${BASE_URL}/create/vending/machine/`,
    ASSIGN_MACHINE_TO_PROJECT:`${BASE_URL}/assign/machines/to/project/`,
    ADMIN_DELETE_VENDING_MACHINE: (machineId)=>`${BASE_URL}/admin/vending-machines/${machineId}/delete/`,
    ADMIN_UPDATE_VENDING_MACHINE:(machineId)=> `${BASE_URL}/admin/vending-machines/${machineId}/update/`,
    CLIENT_DASHBOARD_STATS:`${BASE_URL}/client/dashboard/stats/`,
    CLIENT_PROJECTS: `${BASE_URL}/client/projects/`,
    CLIENT_ALL_MACHINES: `${BASE_URL}/client/machines/`,
    CLIENT_PROJECT_MACHINES: (projectId) =>
  `${BASE_URL}/client/projects/${projectId}/machines/`,

}