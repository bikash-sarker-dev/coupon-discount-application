import React from "react";
import { Helmet } from "react-helmet-async";
import Login from "../components/Login/Login";

const LoginPage = () => {
  return (
    <section>
      <Helmet>
        <title>Coupon | Login</title>
      </Helmet>
      <Login />
    </section>
  );
};

export default LoginPage;
