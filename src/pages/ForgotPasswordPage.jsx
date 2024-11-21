import { useContext } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../auth/AuthProvider";

const ForgotPasswordPage = () => {
  const { resetPassword, setLoading } = useContext(AuthContext);

  const handleResetPassword = (e) => {
    e.preventDefault();
    console.log(e.target.email.value);
    let email = e.target.email.value;
    resetPassword(email)
      .then(() => {
        toast.success("Please your Email Check ?");
        setLoading(false);
      })
      .catch((error) => {
        const errorMessage = error.message;
        console.log(errorMessage);
        setLoading(false);
      });
  };

  return (
    <div className="my-32 lg:my-72  ">
      <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
        <h2 className="text-3xl font-semibold text-center pt-8">
          Forgot Password
        </h2>
        <form onSubmit={handleResetPassword} className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="email"
              className="input input-bordered"
              required
            />
          </div>

          <div className="form-control mt-6">
            <button className="btn btn-neutral">reset</button>
            <Link
              className="text-center text-blue-400 text-sm mt-3 underline"
              to="/login"
            >
              Back to login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
