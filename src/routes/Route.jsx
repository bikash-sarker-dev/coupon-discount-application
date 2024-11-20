import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import AboutDevPage from "../pages/AboutDevPage";
import BrandPage from "../pages/BrandPage";
import DetailsBrandPage from "../pages/DetailsBrandPage";
import ErrorPage from "../pages/ErrorPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import MyProfilePage from "../pages/MyProfilePage";
import RegisterPage from "../pages/RegisterPage";
import UpdateProfilePage from "../pages/UpdateProfilePage";
import PrivateRouteBrandCoupon from "./PrivateRouteBrandCoupon";
import PrivateRouteMyProfile from "./PrivateRouteMyProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
        loader: () => fetch("/couponData.json"),
      },
      {
        path: "/brand",
        element: <BrandPage />,
        loader: () => fetch("/couponData.json"),
      },
      {
        path: "brand/:userId",
        element: (
          <PrivateRouteBrandCoupon>
            <DetailsBrandPage />
          </PrivateRouteBrandCoupon>
        ),
        loader: () => fetch("/couponData.json"),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRouteMyProfile>
            {" "}
            <MyProfilePage />
          </PrivateRouteMyProfile>
        ),
      },
      {
        path: "/my-profile/update",
        element: <UpdateProfilePage />,
      },

      {
        path: "/about",
        element: <AboutDevPage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />,
      },
    ],
  },
]);

export default router;
