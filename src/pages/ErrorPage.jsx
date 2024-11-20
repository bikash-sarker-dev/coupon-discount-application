import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className=" text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <p className="text-xl font-medium ">Not Found Page</p>
        <Link className="btn btn-neutral mt-7" to="/">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
