import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

const PrivateRouteMyProfile = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (user && user.email) {
    return children;
  }
  return <Navigate to="/login" state={location.pathname}></Navigate>;
};

export default PrivateRouteMyProfile;
