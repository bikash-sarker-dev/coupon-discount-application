import { updateProfile } from "firebase/auth";
import { useContext, useState } from "react";
import { FaGithub, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../auth/AuthProvider";

const RegisterForm = () => {
  const [passShow, setPassShow] = useState(false);
  const [passType, setPassType] = useState("password");
  const { registerAccount, setUser, setLoading, googleSignUp } =
    useContext(AuthContext);

  const navigate = useNavigate();

  // password show
  const handlePasswordShow = () => {
    if (!passShow) {
      setPassType("text");
    } else {
      setPassType("password");
    }
    setPassShow(!passShow);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    let formValue = new FormData(e.target);
    let userName = formValue.get("username");
    let email = formValue.get("email");
    let photo = formValue.get("photo");
    let password = formValue.get("password");

    let upperCase = /^(?=.*[A-Z])/;
    let lowerCase = /^(?=.*[a-z])/;

    if (password.length < 6) {
      return toast.warn("The password length must be at least 6 character");
    } else if (upperCase.test(password) === false) {
      return toast.warn("Must have an Uppercase letter in the password");
    } else if (lowerCase.test(password) === false) {
      return toast.warn("Must have a Lowercase letter in the password");
    }

    // firebase register function working
    registerAccount(email, password)
      .then((response) => {
        let user = response.user;
        // profile update function working
        updateProfile(user, {
          displayName: userName,
          photoURL: photo,
        })
          .then((result) => {
            navigate("/", { state: { success: true } });
          })
          .catch((err) => {
            console.log(err.message);
          });
        setUser(user);
      })
      .catch((error) => {
        const errorMessage = error.message;

        if (errorMessage.includes("auth/email-already-in-use")) {
          toast.error(
            " Your Email already in use in website . Please new email address again try !"
          );
        }

        setLoading(false);
      });
  };

  // google login
  const handleGoogleLogin = () => {
    googleSignUp()
      .then((result) => {
        let user = result.user;
        setUser(user);
        navigate("/", { state: { success: true } });
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <div className="card bg-base-100 w-full max-w-md  shrink-0 shadow-2xl my-10">
      <div className="p-8 pb-0">
        <h4 className="text-gray-400">LET'S GET YOU STARTED</h4>
        <h2 className="font-semibold text-2xl">Create an Account</h2>
      </div>
      <form onSubmit={handleRegisterSubmit} className="card-body py-3">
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
        <div className="form-control relative">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <label
            onClick={handlePasswordShow}
            className="label absolute right-3 top-10 cursor-pointer"
          >
            <span className="label-text">
              {passShow ? (
                <FaRegEye className="text-xl " />
              ) : (
                <FaRegEyeSlash className="text-xl " />
              )}
            </span>
          </label>
          <input
            type={passType}
            placeholder="password"
            name="password"
            className="input input-bordered"
            required
          />
        </div>
        <div className="form-control mt-6">
          <button className="btn btn-neutral">Register</button>
        </div>
      </form>
      <div className="divider px-8">OR</div>
      <div className=" sm:flex gap-4 justify-center text-center space-y-3 sm:space-y-0">
        <button
          onClick={handleGoogleLogin}
          className="btn  btn-sm h-10 bg-transparent"
        >
          <FcGoogle className="text-xl" />
          Sign up with Google
        </button>
        <button className="btn  btn-sm h-10 bg-transparent ">
          <FaGithub className="text-xl" />
          Sign up with Github
        </button>
      </div>
      <div>
        <p className="text-gray-600 text-center mt-2 pb-3">
          Already have account?{" "}
          <Link className="font-semibold underline text-blue-400 " to="/login">
            LOGIN HERE
          </Link>{" "}
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
