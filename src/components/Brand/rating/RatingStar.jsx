// import PropTypes from "prop-types";
import React from "react";
import ReactStars from "react-rating-stars-component";

const RatingStar = ({ ratingValue }) => {
  return (
    <ReactStars
      count={5}
      value={ratingValue}
      size={26}
      isHalf={true}
      emptyIcon={<i className="far fa-star"></i>}
      halfIcon={<i className="fa fa-star-half-alt"></i>}
      fullIcon={<i className="fa fa-star"></i>}
      activeColor="#ffd700"
    />
  );
};
// RatingStar.propTypes = {
//   ratingValue: PropTypes.number,
// };
export default RatingStar;
