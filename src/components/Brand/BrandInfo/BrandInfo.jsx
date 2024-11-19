import React from "react";
import { useLoaderData } from "react-router-dom";
import CardBrandInfo from "./CardBrandInfo";

const BrandInfo = () => {
  const info = useLoaderData();

  return (
    <div className="my-8">
      <h2 className="text-3xl text-gray-800 font-bold mb-10 ">
        Coupon Card Information{" "}
      </h2>
      <div>
        {info.map((infoItem) => (
          <CardBrandInfo key={infoItem._id} information={infoItem} />
        ))}
      </div>
    </div>
  );
};

export default BrandInfo;
