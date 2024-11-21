import React from "react";
import RegisterForm from "./RegisterForm";

const Register = () => {
  return (
    <div
      style={{
        backgroundImage: `url('./registerBg.jpg')`,
        backgroundColor: "rgba(0,0,0,0.8)",
      }}
      className="flex justify-center items-center lg:h-screen bg-no-repeat bg-cover bg-blend-overlay py-10 bg-bottom px-3"
    >
      <RegisterForm />
    </div>
  );
};

export default Register;
