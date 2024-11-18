import React from "react";
import BrandInfo from "../components/Brand/BrandInfo/BrandInfo";
import PageTitleName from "../components/pageTitle/PageTitleName";

const BrandPage = () => {
  return (
    <main>
      <PageTitleName />
      <section>
        <BrandInfo />
      </section>
    </main>
  );
};

export default BrandPage;
