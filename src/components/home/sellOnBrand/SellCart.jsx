import React from "react";

const SellCart = ({ couponCard }) => {
  const { brand_logo, brand_name, coupons, category } = couponCard;

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="2000"
      className="card bg-base-100  shadow-xl border"
    >
      <figure className="max-w-72 rounded-none p-5 pt-7 sm:mx-auto ">
        <img className="w-full border" src={brand_logo} alt={brand_name} />
      </figure>
      <div className="card-body py-3 pb-7">
        <h2 className="card-title font-bold text-xl">{brand_name}</h2>
        <p className="font-medium text-gray-700">Category : {category}</p>
        <p className="font-medium text-gray-700">
          Total Coupons: ({coupons.length})
        </p>
      </div>
    </div>
  );
};

export default SellCart;
