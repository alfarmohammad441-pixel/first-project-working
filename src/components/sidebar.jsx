import {
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarDays,
  CreditCard,
  LogOut,
  GraduationCap,
  ClipboardList,
  Award,
  Building2,
  Settings,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Authcontext } from "../context/Authcontext";

import "./sidebar.css";
function Sidebar({ isOpen, onNavigate }) {
  const navigate = useNavigate();
  const { role, setUsers } = useContext(Authcontext);
  function handleLogout() {
    localStorage.removeItem("user");
    setUsers(null);
    navigate("/");
  }

  return (
    <aside id="app-sidebar" className={`sidebar${isOpen ? " open" : ""}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">🎓</div>

        <div>
          <h2>SVU</h2>
          <span>Student Virtual University</span>
        </div>
      </div>
      <nav className="sidebar-menu">
        {role === "admin" ? (
          <>
            <p className="menu-title">ADMIN</p>
            <NavLink
              to="/dashboardadmin"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <LayoutDashboard size={19} />
              <span> Dashboard Admin</span>
            </NavLink>

            <NavLink
              to="/enrollments"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <ClipboardList size={19} />
              <span>Enrollments</span>
            </NavLink>

            <NavLink
              to="/students"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <GraduationCap size={19} />
              <span>Students</span>
            </NavLink>

            <NavLink to="/exams" className="sidebar-link" onClick={onNavigate}>
              <CalendarDays size={19} />
              <span>Exams</span>
            </NavLink>

            <NavLink
              to="/specalization"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <Award size={19} />
              <span>specalization</span>
            </NavLink>

            <NavLink to="/center" className="sidebar-link" onClick={onNavigate}>
              <Building2 size={19} />
              <span>Exam Centers</span>
            </NavLink>
          </>
        ) : (
          <>
            <p className="menu-title">MAIN</p>
            <NavLink
              to="/dashboard"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <LayoutDashboard size={19} />
              <span>Dashboard</span>
            </NavLink>

            <p className="menu-title">ACADEMIC</p>
            <NavLink
              to="/students"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <GraduationCap size={19} />
              <span>Students</span>
            </NavLink>

            <NavLink
              to="/subjects"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <BookOpen size={19} />
              <span>Subjects</span>
            </NavLink>

            <NavLink to="/exams" className="sidebar-link" onClick={onNavigate}>
              <CalendarDays size={19} />
              <span>Exams</span>
            </NavLink>

            <NavLink
              to="/payments"
              className="sidebar-link"
              onClick={onNavigate}
            >
              <CreditCard size={19} />
              <span>Payments</span>
            </NavLink>

            <NavLink to="/center" className="sidebar-link" onClick={onNavigate}>
              <Building2 size={19} />
              <span>Exam Centers</span>
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-bottom">
        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
