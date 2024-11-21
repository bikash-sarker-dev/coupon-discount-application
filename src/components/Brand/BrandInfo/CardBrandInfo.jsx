import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../auth/AuthProvider";
import RatingStar from "../rating/RatingStar";

const CardBrandInfo = ({ information }) => {
  const name = useContext(AuthContext);

  const {
    _id,
    brand_logo,
    brand_name,
    description,
    isSaleOn,
    rating,
    category,
  } = information;

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="2000"
      className=" sm:flex gap-7 border rounded-xl p-5 items-center my-5"
    >
      <div className="sm:w-1/5">
        <img src={brand_logo} alt="" className="border rounded-md" />
        <h3 className=" text-center font-semibold mt-2 text-gray-600">
          {brand_name}
        </h3>
      </div>
      <div className="sm:w-3/5">
        <h2 className="text-2xl font-bold">{brand_name}</h2>
        <p className="text-gray-600">{description}</p>
        <Link
          to={isSaleOn ? `/brand/${_id}` : "/"}
          className="btn btn-neutral my-3"
        >
          {" "}
          {isSaleOn ? "View Coupons" : "sale is on"}
        </Link>
      </div>
      <div className="sm:w-1/5">
        <div className="flex flex-col items-center justify-center">
          <p>{rating}</p>
          <RatingStar ratingValue={rating} />
        </div>
      </div>
    </div>
  );
};

export default CardBrandInfo;
