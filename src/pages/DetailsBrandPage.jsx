import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLoaderData, useParams } from "react-router-dom";
import RatingStar from "../components/Brand/rating/RatingStar";
import Coupons from "../components/details/Coupons";
import PageTitleName from "../components/pageTitle/PageTitleName";

const DetailsBrandPage = () => {
  const fullInfo = useLoaderData();
  const { userId } = useParams();
  const singleCouponDetails = fullInfo.find(
    (singleBrand) => singleBrand._id === userId
  );

  const {
    _id,
    brand_logo,
    brand_name,
    description,
    isSaleOn,
    rating,
    category,
    shop_link,
    coupons,
  } = singleCouponDetails;
  console.log(coupons);

  return (
    <>
      <Helmet>
        <title>Coupon | Details</title>
      </Helmet>
      <PageTitleName />
      <section className="max-w-7xl mx-auto my-32">
        <div className="md:flex gap-6">
          <div className="sm:w-2/5">
            <img
              className="w-full border rounded-md"
              src={brand_logo}
              alt="brand logo missing"
            />
          </div>
          <div className="sm:w-3/5">
            <div>
              <h2 className="text-3xl font-bold ">{brand_name}</h2>
              <p className="text-gray-500 my-2">{description}</p>
            </div>
            <div>
              <h3 className="text-xl mt-3 flex gap-3">
                {" "}
                <strong>Rating : </strong> <RatingStar ratingValue={rating} />
              </h3>

              <h3 className="text-xl my-3">
                {" "}
                <strong>Category : </strong> {category}
              </h3>
              <h3 className="text-xl my-3">
                {" "}
                <strong>Shop Link : </strong>{" "}
                <Link
                  target="_blank"
                  className="text-base ml-1 underline text-blue-400"
                  to={`${shop_link}`}
                >
                  {shop_link}{" "}
                </Link>
              </h3>
            </div>
            <div>
              <h3 className="text-xl my-3 font-bold">
                Coupons : ({coupons.length})
              </h3>
              {coupons.map((coupon, i) => (
                <Coupons key={i} coupon={coupon} />
              ))}
            </div>
            <Link
              to="/brand"
              target="_bland"
              className="btn btn-info mt-5 px-8"
            >
              Use Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default DetailsBrandPage;
