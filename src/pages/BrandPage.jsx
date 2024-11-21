import React from "react";
import BrandInfo from "../components/Brand/BrandInfo/BrandInfo";
import PageTitleName from "../components/pageTitle/PageTitleName";

const BrandPage = () => {
  return (
    <main>
      <PageTitleName />
      <section className="max-w-7xl mx-auto my-32 px-3 lg:px-0">
        <BrandInfo />
      </section>
    </main>
  );
};

export default BrandPage;
