import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { Authcontext } from "../context/Authcontext";

const ProtectedRoute = ({ children, roles }) => {
  const { role, authenticated } = useContext(Authcontext);

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }
  if (!roles.includes(role)) {
    return <Navigate to="/dashboardadmin" replace />;
  }
  return children;
};

export default ProtectedRoute;