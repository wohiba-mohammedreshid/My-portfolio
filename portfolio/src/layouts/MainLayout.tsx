import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import IntroLoader from "../components/IntroLoader";

function MainLayout() {
  return (
    <>
      <IntroLoader />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar />
      <div className="site-main">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

export default MainLayout;