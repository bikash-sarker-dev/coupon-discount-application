import React from "react";
import PageTitleName from "../components/pageTitle/PageTitleName";
import ProfileCard from "../components/profile/ProfileCard";

const MyProfilePage = () => {
  return (
    <div>
      <PageTitleName />
      <section className="max-w-7xl mx-auto">
        <ProfileCard />
      </section>
    </div>
  );
};

export default MyProfilePage;
