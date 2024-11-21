import { updateProfile } from "firebase/auth";
import { useContext, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

const UpdateProfilePage = () => {
  const { user, setUser, setLoading, setIsImg } = useContext(AuthContext);
  const [userName, setUserName] = useState(user?.displayName);
  const [photoUrl, setPhotoUrl] = useState(user?.photoURL);

  const navigate = useNavigate();

  const handleChangeName = (e) => {
    setUserName(e.target.value);
  };

  const handleChangePhoto = (e) => {
    setPhotoUrl(e.target.value);
  };

  const handleProfileUpdate = (e) => {
    setIsImg(false);
    e.preventDefault();
    updateProfile(user, {
      displayName: userName,
      photoURL: photoUrl,
    })
      .then(() => {
        console.log("update profile");
        console.log(user);
        setUser(user);
        navigate("/my-profile");
        setIsImg(true);
      })
      .catch((error) => {
        console.log(error.message);
        setLoading(false);
      });
  };

  return (
    <>
      <Helmet>
        <title>Coupon | Update profile</title>
      </Helmet>
      <div className="my-24 lg:my-64 px-3 md:px-0">
        <h2 className="text-3xl text-center font-semibold  my-10">
          {" "}
          Edit Your Profile
        </h2>
        <div className="card bg-base-100 w-full max-w-xl border mx-auto shrink-0 ">
          <form onSubmit={handleProfileUpdate} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">
                  UserName
                </span>
              </label>
              <input
                type="text"
                defaultValue={userName}
                name="username"
                placeholder="Enter username"
                className="input input-bordered"
                onChange={handleChangeName}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">
                  Photo URL
                </span>
              </label>
              <input
                type="text"
                defaultValue={photoUrl}
                name="photo"
                placeholder="Enter photo url"
                className="input input-bordered"
                onChange={handleChangePhoto}
              />
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-neutral">Update</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default UpdateProfilePage;
