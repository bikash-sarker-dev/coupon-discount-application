import React from "react";
import { Helmet } from "react-helmet-async";
import PageTitleName from "../components/pageTitle/PageTitleName";
import ProfileCard from "../components/profile/ProfileCard";

const MyProfilePage = () => {
  return (
    <div>
      <Helmet>
        <title>Coupon | My-profile</title>
      </Helmet>
      <PageTitleName />
      <section className="max-w-7xl mx-auto px-3 lg:px-0">
        <ProfileCard />
      </section>
    </div>
  );
};

export default MyProfilePage;
