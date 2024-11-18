import React from "react";
import { useLocation } from "react-router-dom";

const PageTitleName = () => {
  const pra = useLocation();
  let title = pra.pathname.slice(1);

  return (
    <div
      style={{
        backgroundImage: `url('./pageTitleBg.jpg')`,
        backgroundColor: "rgba(0,0,0,0.7)",
        backgroundSize: "100%",
      }}
      className="bg-blend-overlay py-32"
    >
      <h2 className="text-5xl font-bold capitalize text-center text-gray-200  bg-top">
        {title}
      </h2>
    </div>
  );
};

export default PageTitleName;
