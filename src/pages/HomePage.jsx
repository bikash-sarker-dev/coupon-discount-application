import React from "react";
import CollectOffers from "../components/home/collectOffers/CollectOffers";
import Discounts from "../components/home/discounts/Discounts";
import HeroSlider from "../components/home/hero-slider/HeroSlider";
import SellOnBrand from "../components/home/sellOnBrand/SellOnBrand";
import TopBrandCoupons from "../components/home/topBrand/TopBrandCoupons";

const HomePage = () => {
  return (
    <main>
      <section>
        <HeroSlider />
      </section>
      <section className="max-w-7xl mx-auto my-32">
        <TopBrandCoupons />
      </section>
      <section className="max-w-7xl mx-auto my-32">
        <SellOnBrand />
      </section>
      <section
        style={{
          backgroundColor: "rgba(0,0,0,0.8)",
          backgroundImage: `url("./bg-sction.jpg")`,
        }}
        className="my-32 bg-blend-overlay bg-center bg-fixed"
      >
        <CollectOffers />
      </section>
      <section className="max-w-7xl mx-auto my-32">
        <Discounts />
      </section>
    </main>
  );
};

export default HomePage;
