import React, { useEffect, useState } from "react";
import Navbar from "../../shared/TopNav";
import "./index.css";
import Footer from "../../shared/Footer";
import TopNav from "../../shared/TopNav";
import Header from "../../shared/Header";
import CookiePopup from "../../components/cookies";

function DefaultLayout(props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <main className="main-content">
        <TopNav />
        {/* <Header /> */}
        <div>{props.children}</div>
      </main>
      {showButton && (
        <button
          onClick={scrollToTop}
          className="btn back-to-top-btn position-fixed"
          title="Go to top"
        >
          <i className="fa fa-arrow-up"></i>
        </button>
      )}
       <CookiePopup />  
    </div>
  );
}

export default DefaultLayout;
