import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminCatalog from "./pages/AdminCatalog";
import AdminUsers from "./pages/AdminUsers";
import AdminAudit from "./pages/AdminAudit";
import Landing from "./pages/Landing";

function App() {
  return <BrowserRouter><AuthProvider><Routes>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
    <Route element={<ProtectedRoute allowedRoles={["admin"]}/> }><Route path="/admin" element={<AdminDashboard/>}/><Route path="/admin/catalog" element={<AdminCatalog/>}/><Route path="/admin/users" element={<AdminUsers/>}/><Route path="/admin/audit" element={<AdminAudit/>}/></Route>
    <Route element={<ProtectedRoute allowedRoles={["manager"]}/> }><Route path="/manager" element={<ManagerDashboard/>}/></Route>
    <Route element={<ProtectedRoute allowedRoles={["employee"]}/> }><Route path="/employee" element={<EmployeeDashboard/>}/></Route>
    <Route path="/unauthorized" element={<main className="auth-page"><section className="auth-card"><p className="eyebrow">ACCESS DENIED</p><h1>This area is restricted</h1><p>Your account does not have permission to open this page.</p><a className="button-link" href="/">Return to your workspace</a></section></main>}/>
    <Route path="/" element={<Landing/>}/><Route path="*" element={<Landing/>}/>
  </Routes></AuthProvider></BrowserRouter>;
}
export default App;
