import React from "react";
import { Helmet } from "react-helmet-async";
import Register from "../components/register/Register";

const RegisterPage = () => {
  return (
    <section>
      <Helmet>
        <title>Coupon | Register</title>
      </Helmet>
      <Register />
    </section>
  );
};

export default RegisterPage;
