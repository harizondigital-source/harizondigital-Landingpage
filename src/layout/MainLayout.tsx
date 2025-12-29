import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <main key={location.pathname} className="page">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
