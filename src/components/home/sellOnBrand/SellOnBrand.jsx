import React from "react";
import { useLoaderData } from "react-router-dom";
import SellCart from "./SellCart";

const SellOnBrand = () => {
  const couponData = useLoaderData();
  let userTrueCoupon = couponData.filter((isTrue) => isTrue.isSaleOn === true);

  return (
    <div data-aos="fade-up" data-aos-duration="2000">
      <div className="head text-center">
        <h2 className="font-bold text-4xl my-3">Brand ON Sell</h2>
        <p className="text-gray-500 max-w-xl mx-auto my-2">
          The brand carefree and make astounding discounts and save money . get
          your flights,smartPhone, footwear, electronics and everything anviled
          online. save biggest with coupons and discount offers{" "}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 my-12">
        {userTrueCoupon.map((couponCard) => (
          <SellCart couponCard={couponCard} key={couponCard._id} />
        ))}
      </div>
    </div>
  );
};

export default SellOnBrand;
