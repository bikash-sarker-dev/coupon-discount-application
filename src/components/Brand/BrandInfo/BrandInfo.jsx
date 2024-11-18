import React from "react";
import { useLoaderData } from "react-router-dom";
import CardBrandInfo from "./CardBrandInfo";

const BrandInfo = () => {
  const info = useLoaderData();
  console.log(info);
  return (
    <div className="my-8">
      <h2 className="text-3xl text-gray-800 font-bold">
        Coupon Card Information{" "}
      </h2>
      <CardBrandInfo />
    </div>
  );
};

export default BrandInfo;
