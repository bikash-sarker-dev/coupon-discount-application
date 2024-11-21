import AOS from "aos";
import "aos/dist/aos.css";
import { useContext } from "react";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "../auth/AuthProvider";
import Footer from "../components/footer/Footer";
import Navbar from "../components/header/Navbar";
import LoadingPage from "../pages/LoadingPage";

const RootLayout = () => {
  const { loading } = useContext(AuthContext);
  AOS.init();
  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <header>
        <Navbar />
      </header>
      {loading ? <LoadingPage /> : <Outlet />}
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default RootLayout;
