import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./index.css";

function CookiePopup() {
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isClosed = sessionStorage.getItem("cookiePopupClosed");

    // Show popup only first time on home page
    if (location.pathname === "/" && !isClosed) {
      setShowPopup(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (showPopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showPopup]);

  const handleAccept = () => {
    sessionStorage.setItem("cookiePopupClosed", "true");
    setShowPopup(false);
  };

  const handleClose = () => {
    sessionStorage.setItem("cookiePopupClosed", "true");
    setShowPopup(false);
  };

  return (
    <>
      <div
        className="cookie-icon"
        onClick={() => setShowPopup(true)}
        title="Cookie Settings"
      >
        <i className="fa fa-cookie-bite"></i>
      </div>

      {showPopup && (
        <div className="cookie-overlay">
          <div className="cookie-popup">
            <div className="cookie-popup-content text-start">
              <i className="fa fa-cookie-bite cookie-popup-top-view"></i>
              <h5 className="mt-3">We value your privacy</h5>
              <p style={{textAlign:"justify"}}>
                We use cookies to enhance your browsing experience, serve
                personalised as or content, and analyse our traffic. By clicking
                "Accept All", you consent to our use of cookies.
              </p>
              <div className="actions">
                <button className="cookies-customise-btn">Customise</button>
                <button onClick={handleClose} className="cookies-customise-btn1">Reject All</button>
                <button onClick={handleAccept} className="cookies-customise-btn2">Accept All</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CookiePopup;
