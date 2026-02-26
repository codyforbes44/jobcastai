import { useEffect } from "react";
import { useLocation, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground scroll-pt-16">
      <Navbar />
      <main role="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
