import { useContext, useState } from "react";
import { FaGithub, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../auth/AuthProvider";

const Login = () => {
  const [passShow, setPassShow] = useState(false);
  const [passType, setPassType] = useState("password");
  const { loginAccount, setUser, setLoading, googleSignUp } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  let typeVale;

  // password show
  const handlePasswordShow = () => {
    if (!passShow) {
      setPassType("text");
    } else {
      setPassType("password");
    }
    setPassShow(!passShow);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    let formValue = new FormData(e.target);
    let email = formValue.get("email");
    let password = formValue.get("password");

    loginAccount(email, password)
      .then((res) => {
        const user = res.user;
        navigate(location.state ? location.state : "/", {
          state: { success: true },
        });
      })
      .catch((error) => {
        const messageError = error.message;
        if (messageError.includes("auth/invalid-credential")) {
          toast.error("Email or password not mach !");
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
    <div
      style={{
        backgroundImage: `url('./pageTitleBg.jpg')`,
        backgroundColor: "rgba(0,0,0,0.8)",
      }}
      className="flex justify-center items-center lg:h-screen bg-no-repeat bg-cover bg-blend-overlay py-10 bg-right px-3"
    >
      <div className="card bg-base-100 w-full max-w-md  shrink-0 shadow-2xl ">
        <div className="p-8 pb-0">
          <h4 className="text-gray-400">WELCOME BACK</h4>
          <h2 className="font-semibold text-2xl">Log In to your Account</h2>
        </div>
        <form onSubmit={handleLoginSubmit} className="card-body py-3">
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

          <div className="form-control relative">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <label
              onClick={handlePasswordShow}
              className="label absolute right-3 inset-y-0 cursor-pointer"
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
            <label className="label">
              <Link
                to="/forgot-password"
                className="label-text-alt link link-hover"
              >
                Forgot password?
              </Link>
            </label>
          </div>
          <div className="form-control mt-6">
            <button className="btn btn-neutral">Login</button>
          </div>
          <div className="divider">OR</div>
        </form>
        <div className="space-y-3 px-8">
          <button
            onClick={handleGoogleLogin}
            className="btn btn-block btn-sm h-10 bg-transparent"
          >
            <FcGoogle className="text-xl" />
            Sign up with Google
          </button>
          <button className="btn btn-block btn-sm h-10 bg-transparent ">
            <FaGithub className="text-xl" />
            Sign up with Github
          </button>
        </div>
        <div>
          <p className="text-gray-600 text-center mt-2 pb-3">
            New User ?{" "}
            <Link
              className="font-semibold underline text-blue-400"
              to="/register"
            >
              REGISTER HERE
            </Link>{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
