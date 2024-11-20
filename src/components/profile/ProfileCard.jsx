import { useContext } from "react";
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
        <div className="card-body">
          <h2 className="card-title">{user?.displayName}</h2>
          <p>{user?.email}</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
