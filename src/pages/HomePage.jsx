import { useContext } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../auth/AuthProvider";
import CollectOffers from "../components/home/collectOffers/CollectOffers";
import Discounts from "../components/home/discounts/Discounts";
import HeroSlider from "../components/home/hero-slider/HeroSlider";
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
  if (location?.state?.success) {
    handleSweet();
  }

  return (
    <main>
      <section>
        <HeroSlider />
      </section>
      <section className="max-w-7xl mx-auto my-24 md:my-32 px-3">
        <TopBrandCoupons />
      </section>
      <section className="max-w-7xl mx-auto my-24 md:my-32 px-3">
        <SellOnBrand />
      </section>
      <section
        style={{
          backgroundColor: "rgba(0,0,0,0.8)",
          backgroundImage: `url("./bg-sction.jpg")`,
        }}
        className="my-24 md:my-32 bg-blend-overlay bg-center bg-fixed px-3"
      >
        <CollectOffers />
      </section>
      <section className="max-w-7xl mx-auto my-24 md:my-32 px-3">
        <Discounts />
      </section>
    </main>
  );
};

export default HomePage;
