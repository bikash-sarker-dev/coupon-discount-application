import React from "react";

const CardDiscount = ({ discount }) => {
  const { brand_name, coupons } = discount;
  return (
    <div
      data-aos="fade-up"
      data-aos-duration="2000"
      className="card bg-base-100 border"
    >
      <div className="card-body">
        <h2 className="card-title font-bold">{brand_name}</h2>

        <p>
          {" "}
          <strong>Discount : </strong> {coupons[0].description}
        </p>
      </div>
    </div>
  );
};

export default CardDiscount;
