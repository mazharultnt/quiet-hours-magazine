import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DemoBar from "./DemoBar.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

// নতুন পেজে গেলে উপরে স্ক্রল করে (hash link হলে নয়)
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <DemoBar />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}
