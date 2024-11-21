import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../auth/AuthProvider";

const ProfileCard = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="my-16">
      <div className="card bg-base-100 max-w-md mx-auto shadow-xl border pt-7">
        <figure>
          <img
            className="w-48 h-48 rounded-full border"
            src={user?.photoURL}
            alt="Shoes"
          />
        </figure>
        <div className="card-body px-2 sm:px-10">
          <div>
            <h2 className="card-title">
              {" "}
              UserName:{" "}
              <span className="font-medium text-gray-600">
                {user?.displayName}
              </span>
            </h2>
          </div>

          <div>
            <h2 className="card-title"> Email: </h2>
            <span className="font-medium text-gray-600 text-wrap ">
              {user?.email}
            </span>
          </div>

          <div className="card-actions justify-end">
            <Link
              to="/my-profile/update"
              className="btn  btn-neutral btn-block mt-3"
            >
              Edit Profile{" "}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
