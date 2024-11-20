import React from "react";
import { NavLink } from "react-router-dom";

const NavItem = () => {
  return (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/brand">Brand</NavLink>
      </li>
      <li>
        <NavLink to="/my-profile">My-Profile</NavLink>
      </li>
      <li>
        <NavLink to="/about">About Dev</NavLink>
      </li>
    </>
  );
};

export default NavItem;
