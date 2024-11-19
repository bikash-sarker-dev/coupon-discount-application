import React from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";

const RegisterForm = () => {
  return (
    <div className="card bg-base-100 w-full max-w-md  shrink-0 shadow-2xl">
      <div className="p-8 pb-0">
        <h4 className="text-gray-400">LET'S GET YOU STARTED</h4>
        <h2 className="font-semibold text-2xl">Create an Account</h2>
      </div>
      <form className="card-body py-3">
        <div className="form-control">
          <label className="label">
            <span className="label-text">User Name</span>
          </label>
          <input
            type="text"
            name="username"
            placeholder="Enter User Name"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Photo Url</span>
          </label>
          <input
            type="text"
            placeholder="Enter photo url"
            name="photo"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input
            type="password"
            placeholder="password"
            name="password"
            className="input input-bordered"
            required
          />
          <label className="label">
            <a href="#" className="label-text-alt link link-hover">
              Forgot password?
            </a>
          </label>
        </div>
        <div className="form-control mt-6">
          <button className="btn btn-neutral">Register</button>
        </div>
        <div className="divider">OR</div>
        <div className="space-y-3">
          <button className="btn btn-block btn-sm h-10 bg-transparent">
            <FcGoogle className="text-xl" />
            Sign up with Google
          </button>
          <button className="btn btn-block btn-sm h-10 bg-transparent ">
            <FaGithub className="text-xl" />
            Sign up with Github
          </button>
        </div>
        <div>
          <p className="text-gray-600 text-center mt-2">
            Already have account?{" "}
            <Link className="font-semibold underline text-blue-400" to="/login">
              LOGIN HERE
            </Link>{" "}
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
