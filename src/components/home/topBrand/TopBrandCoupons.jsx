import React from "react";
import Marquee from "react-fast-marquee";
import { useLoaderData } from "react-router-dom";
import BrandLogoShow from "./BrandLogoShow";

const TopBrandCoupons = () => {
  const couponData = useLoaderData();

  return (
    <div data-aos="fade-up" data-aos-duration="3000">
      <div className="head text-center px-2">
        <h2 className="font-bold text-3xl md:text-4xl my-3">
          Top Brand Coupons
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto my-2">
          The brand carefree and make astounding discounts and save money . get
          your flights,smartPhone, footwear, electronics and everything anviled
          online. save biggest with coupons and discount offers{" "}
        </p>
      </div>
      <div className=" my-12">
        <Marquee pauseOnHover={true}>
          <div className="flex  flex-wrap">
            {couponData.map((logo) => (
              <BrandLogoShow logo={logo} key={logo._id} />
            ))}
          </div>
        </Marquee>
      </div>
    </div>
  );
};

export default TopBrandCoupons;
