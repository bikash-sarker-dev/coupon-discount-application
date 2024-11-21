import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import slide1 from "../../../assets/images/slideImage/slide1.jpg";
import slide2 from "../../../assets/images/slideImage/slide2.jpg";
import slide3 from "../../../assets/images/slideImage/slide3.jpg";

const HeroSlider2 = () => {
  return (
    <div className="lg:h-[700px] mb-14 w-full">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img
            className=" lg:h-[700px] w-full object-center"
            src={slide1}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className=" lg:h-[700px] w-full object-center"
            src={slide2}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className=" lg:h-[700px] w-full object-center"
            src={slide3}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className=" lg:h-[700px] w-full object-center"
            src={slide3}
            alt=""
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HeroSlider2;
