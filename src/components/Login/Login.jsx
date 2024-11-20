import { useContext } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../auth/AuthProvider";

const Login = () => {
  const { loginAccount, setUser, setLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    let formValue = new FormData(e.target);
    let email = formValue.get("email");
    let password = formValue.get("password");
    console.log({ email, password });

    loginAccount(email, password)
      .then((res) => {
        const user = res.user;
        navigate(location.state ? location.state : "/");
      })
      .catch((error) => {
        const messageError = error.message;
        toast.error(messageError);
        setLoading(false);
      });
  };
  return (
    <div
      style={{
        backgroundImage: `url('./pageTitleBg.jpg')`,
        backgroundColor: "rgba(0,0,0,0.8)",
      }}
      className="flex justify-center items-center h-screen bg-no-repeat bg-cover bg-blend-overlay py-10 bg-right"
    >
      <div className="card bg-base-100 w-full max-w-md  shrink-0 shadow-2xl">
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
