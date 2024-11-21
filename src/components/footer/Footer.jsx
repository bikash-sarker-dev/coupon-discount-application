import React from "react";
import { FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../assets/images/couponLogo.png";

const Footer = () => {
  return (
    <div className="bg-neutral text-neutral-content">
      <div className="md:flex justify-between footer  p-10 max-w-7xl mx-auto">
        <aside>
          <img className="w-16 " src={logo} alt="logo" />
          <h4 className="font-semibold text-lg">
            {" "}
            Coupon Collecting Application
          </h4>
          <p className="max-w-sm">
            Collecting Application designed to help users easily find and use
            discount coupons for popular e-commerce shops
          </p>
        </aside>

        <nav>
          <h6 className="footer-title">Company</h6>
          <Link to="/" className="link link-hover">
            Home
          </Link>
          <Link to="/brand" className="link link-hover">
            Brand
          </Link>
          <Link to="/my-profile" className="link link-hover">
            My profile
          </Link>
          <Link to="/about" className="link link-hover">
            About Us
          </Link>
        </nav>
        <nav>
          <h6 className="footer-title">Social</h6>
          <div className="grid grid-flow-col gap-4">
            <FaGoogle className="text-xl" />
          </div>
        </nav>
      </div>

      <div className="footer-center  p-4 border-t">
        <aside>
          <p className="py-4">
            Copyright © {new Date().getFullYear()} - All right reserved by A
            Coupon Collecting Application
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Footer;
