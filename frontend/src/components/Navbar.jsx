import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, AppWindow, ScrollText, LogOut } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const home = user?.role === "admin" ? "/admin" : user?.role === "manager" ? "/manager" : "/employee";

  return (
    <nav className="navbar">
      <Link className="brand" to={home}><span className="brand-mark">A</span><span>AccessFlow<small>ACCESS GOVERNANCE</small></span></Link>
      <div className="nav-links">
        <Link to={home}><LayoutDashboard size={17}/> Overview</Link>
        {user?.role === "admin" && <><Link to="/admin/catalog"><AppWindow size={17}/> Catalog</Link><Link to="/admin/users"><Users size={17}/> People</Link><Link to="/admin/audit"><ScrollText size={17}/> Audit</Link></>}
      </div>
      <div className="navbar-user"><div className="avatar">{user?.fullName?.[0]?.toUpperCase()}</div><span className="user-summary"><b>{user?.fullName}</b><small>{user?.role}</small></span><button className="icon-button" aria-label="Log out" title="Log out" onClick={() => { logout(); navigate("/login"); }}><LogOut size={18}/></button>
      </div>
    </nav>
  );
};

export default Navbar;
