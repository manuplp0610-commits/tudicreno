import { Outlet } from "react-router-dom";
import Navbar from "../compenents/navbar/Navbar";
import Footer from "../compenents/footer/Footer";
import ScrollToTop from "../compenents/scrollToTop/ScrollToTop";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
