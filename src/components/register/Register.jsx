import React from "react";
import RegisterForm from "./RegisterForm";

const Register = () => {
  return (
    <div
      style={{
        backgroundImage: `url('./registerBg.jpg')`,
        backgroundColor: "rgba(0,0,0,0.8)",
        // backgroundSix: "100%",
      }}
      className="flex justify-center items-center h-screen bg-no-repeat bg-cover bg-blend-overlay py-10 bg-bottom"
    >
      <RegisterForm />
    </div>
  );
};

export default Register;
