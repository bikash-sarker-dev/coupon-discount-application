import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import slide1 from "../../../assets/images/slideImage/slide1.jpg";
import slide2 from "../../../assets/images/slideImage/slide2.jpg";
import slide3 from "../../../assets/images/slideImage/slide3.jpg";

const HeroSlider = () => {
  var settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div className="lg:h-[600px] mb-14 w-full">
      <Slider {...settings}>
        <div className="w-full">
          <img src={slide1} className="w-full lg:h-[600px] object-center" />
        </div>
        <div className="w-full">
          <img src={slide2} className="w-full lg:h-[600px] object-center" />
        </div>
        <div className="w-full">
          <img src={slide3} className="w-full lg:h-[600px] object-center" />
        </div>
      </Slider>
    </div>
  );
};

export default HeroSlider;
