import React from "react";
import PageTitleName from "../components/pageTitle/PageTitleName";
import ProfileCard from "../components/profile/ProfileCard";

const MyProfilePage = () => {
  return (
    <div>
      <PageTitleName />
      <section className="max-w-7xl mx-auto px-3 lg:px-0">
        <ProfileCard />
      </section>
    </div>
  );
};

export default MyProfilePage;
