import React from "react";
import { Link } from "react-router-dom";

const BrandLogoShow = ({ logo }) => {
  const { brand_logo, _id } = logo;
  return (
    <Link
      to="/brand"
      className="sm:max-w-64 md:max-w-sm max-w-40 border rounded-xl mx-2  "
    >
      <img className="w-full rounded-xl h-full" src={brand_logo} alt="" />
    </Link>
  );
};

export default BrandLogoShow;
