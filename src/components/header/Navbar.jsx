import { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import Logo from "../../assets/images/couponLogo.png";
import { AuthContext } from "../../auth/AuthProvider";
import NavItem from "./NavItem";

const Navbar = () => {
  const [scroll, setScroll] = useState(false);
  const location = useLocation();

  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    location.state = { success: false };
    logOut()
      .then(() => {
        toast.success("Successfully LogOut !");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 5);
    });
  });

  return (
    <div
      className={`${
        scroll ? "sticky w-full bg-slate-400" : "max-w-7xl"
      } navbar bg-base-100  mx-auto py-5 `}
    >
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[99999] mt-3 w-52 p-2 shadow"
          >
            <NavItem />
          </ul>
        </div>
        <Link to="/" className=" text-xl hidden sm:block">
          <img className="w-12" src={Logo} alt="project logo image" />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <NavItem />
        </ul>
      </div>

      <div className="navbar-end ">
        {user && user?.email ? (
          <div className="space-x-3">
            <div className="flex items-center gap-3">
              <span className="text-[10px] hidden md:block">{user?.email}</span>
              <img
                className="w-12 h-12 rounded-full  object-cover border-2 border-green-500"
                src={user?.photoURL}
                alt=""
              />

              <button
                onClick={handleLogOut}
                className="btn btn-neutral btn-sm md:btn-md"
              >
                LogOut
              </button>
            </div>
          </div>
        ) : (
          <div className="space-x-1 sm:space-x-3">
            <Link to="/login" className="btn btn-neutral  btn-sm md:btn-md">
              login
            </Link>
            <Link to="/register" className="btn btn-neutral btn-sm md:btn-md">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
