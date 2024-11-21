import { useContext } from "react";

import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../auth/AuthProvider";
import CollectOffers from "../components/home/collectOffers/CollectOffers";
import Discounts from "../components/home/discounts/Discounts";
import HeroSlider2 from "../components/home/hero-slider/HeroSlider2";
import SellOnBrand from "../components/home/sellOnBrand/SellOnBrand";
import TopBrandCoupons from "../components/home/topBrand/TopBrandCoupons";

const HomePage = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const handleSweet = () => {
    Swal.fire({
      title: user?.displayName,
      text: "welcome this website you login !",
      icon: "success",
    });
  };
  // console.log(location.state.success);

  if (location?.state?.success) {
    handleSweet();
  }

  return (
    <main>
      <Helmet>
        <title>Coupon | Home</title>
      </Helmet>
      <section>
        <HeroSlider2 />
      </section>
      <section className="max-w-7xl mx-auto my-24 md:my-32 ">
        <TopBrandCoupons />
      </section>
      <section className="max-w-7xl mx-auto my-24 md:my-32 px-3 lg:px-0">
        <SellOnBrand />
      </section>
      <section
        style={{
          backgroundColor: "rgba(0,0,0,0.8)",
          backgroundImage: `url("./bg-sction.jpg")`,
        }}
        className="my-24 md:my-32 bg-blend-overlay bg-center bg-fixed px-3 lg:px-0"
      >
        <CollectOffers />
      </section>
      <section className="max-w-7xl mx-auto my-24 md:my-32 px-3 lg:px-0">
        <Discounts />
      </section>
    </main>
  );
};

export default HomePage;
