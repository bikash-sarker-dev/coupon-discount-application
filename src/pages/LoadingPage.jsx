import React from "react";
import { FallingLines } from "react-loader-spinner";

const LoadingPage = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div>
        <FallingLines
          color="#4fa94d"
          width="125"
          visible={true}
          ariaLabel="falling-circles-loading"
        />
      </div>
    </div>
  );
};

export default LoadingPage;
