import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

const PrivateRouteBrandCoupon = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();
  console.log(location);

  if (user && user.email) {
    return children;
  }

  return (
    <Navigate to="/login" state={location.pathname}>
      PrivateRouteBrandCoupon
    </Navigate>
  );
};

export default PrivateRouteBrandCoupon;
