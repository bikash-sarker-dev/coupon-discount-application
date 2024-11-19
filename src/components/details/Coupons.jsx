import React from "react";

const Coupons = ({ coupon }) => {
  const { condition, coupon_code, description, expiry_date } = coupon;
  return (
    <div className="border max-w-md p-3 rounded-xl my-4">
      <ul className="text-sm space-y-2">
        <li>
          {" "}
          <span className="font-medium ">Condition :</span> {condition}
        </li>
        <li>
          {" "}
          <span className="font-medium ">Coupon code :</span> {coupon_code}
        </li>
        <li>
          {" "}
          <span className="font-medium ">Discount Percent :</span> {description}
        </li>
        <li>
          {" "}
          <span className="font-medium ">Expiry_date :</span> {expiry_date}
        </li>
      </ul>
    </div>
  );
};

export default Coupons;
