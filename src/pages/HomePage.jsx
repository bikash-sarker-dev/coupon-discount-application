import React from "react";
import HeroSlider from "../components/home/hero-slider/HeroSlider";
import TopBrandCoupons from "../components/home/topBrand/TopBrandCoupons";

const HomePage = () => {
  return (
    <main>
      <section>
        <HeroSlider />
      </section>
      <section className="max-w-7xl mx-auto my-24">
        <TopBrandCoupons />
      </section>
    </main>
  );
};

export default HomePage;
