import React from "react";
import { Helmet } from "react-helmet-async";
import BrandInfo from "../components/Brand/BrandInfo/BrandInfo";
import PageTitleName from "../components/pageTitle/PageTitleName";

const BrandPage = () => {
  return (
    <main>
      <Helmet>
        <title>Coupon | Brand</title>
      </Helmet>
      <PageTitleName />
      <section className="max-w-7xl mx-auto my-32 px-3 lg:px-0">
        <BrandInfo />
      </section>
    </main>
  );
};

export default BrandPage;
