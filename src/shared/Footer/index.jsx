import React from "react";
import "./index.css";
import Logo from "../../assets/img/all/rup HQ NON-transparent (1).png";
import Certicate from "../../assets/img/Scroll imges/certificates/cyber-essentials-logo-png_seeklogo-527334 copy .png";
import { Link } from "react-router-dom";
import LogoSlider from "./logo";

function Footer() {
  return (
    <>
      <div
        class="container-fluid bg-dark footer pt-5 mt-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="conatiner">
          <LogoSlider />
        </div>
        <div class="container py-5 text-start">
          <div class="row g-5">
            <div class="col-lg-3 col-md-6 text-center">
              <img src={Logo} alt="LOGO-IMG" height="70" />
              <p className="mt-2" style={{ textAlign: "justify",color:"black" }}>
                From the latest business-grade hardware to expert managed IT
                services – Ruposhi Global delivers everything you need to work
                smarter, faster, and more securely, all under one roof.
              </p>
            </div>
            <div class="col-lg-3 col-md-6">
              <h4 class="mb-4">Address</h4>
              <div className="d-flex">
                <div>
                  <i class="fa fa-map-marker-alt me-4 text-blue"></i>
                </div>
                <div>
                  {" "}
                  <p class="mb-2" style={{ textAlign: "justify",color:"black" }}>
                    15, Block B Lakesview Business Park, Sparrow Way,
                    Canterbury, CT3 4AL, England.
                  </p>
                </div>
              </div>

              <p class="mb-2" style={{color:"black"}}>
                <i class="fa fa-phone-alt fa-flip-horizontal me-3 text-blue"></i>
                +03333607663
              </p>
              <p class="mb-2" style={{color:"black"}}>
                <i class="fa fa-envelope me-3 text-blue"></i>sales@ruposhi.co.uk
              </p>
            </div>
            <div class="col-lg-3 col-md-6">
              <h4 class="mb-4">Services</h4>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i> Fully
                Managed IT Support
              </Link>
              <a class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i>{" "}
                Cybersecurity
              </a>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i> IT Cost
                Optimisation
              </Link>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i>{" "}
                Business-Grade Internet
              </Link>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i> VoIP
                Solutions
              </Link>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i> IT
                Consultation
              </Link>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i> Managed
                Printing
              </Link>
              <Link class="btn btn-link" to={"/services"}>
                <i class="fas fa-chevron-right text-secondary"></i> AI & Machine
                Learning Solutions
              </Link>
            </div>
            <div class="col-lg-3 col-md-6">
              <h4 class="mb-4">Follow Us</h4>
              <div class="d-flex pt-2">
                {/* <a
                  class="btn btn-outline-light btn-social"
                  target="_blank"
                  href=""
                >
                  <i className="fa-brands fa-x-twitter"></i>
                </a> */}
                <a
                  class="btn btn-outline-light btn-social"
                  target="_blank"
                  href="https://www.facebook.com/ruposhiglobal"
                >
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a
                  class="btn btn-outline-light btn-social"
                  href="#"
                >
                  <i className="fab fa-telegram-plane"></i>
                </a>
                {/* <a
                  class="btn btn-outline-light btn-social"
                  target="_blank"
                  href=""
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  class="btn btn-outline-light btn-social"
                  target="_blank"
                  href="https://www.linkedin.com/company/ruposhi-global/about/"
                >
                  <i class="fab fa-linkedin-in"></i>
                </a> */}
              </div>
              <div className="mt-4">
                <img src={Certicate} alt="" width='130' />
              </div>
            </div>
          </div>
        </div>

        <div class="container ">
          <div class="copyright">
            <div class="row">
              <div class="col-md-12 col-lg-8 col-xl-6 text-center text-md-start mb-3 mb-md-0 footer-copy-check"  style={{color:"black"}}>
                <strong> © {new Date().getFullYear()}</strong>, Ruposhi Global Limited, Company number 14162541. All Rights Reserved.
              </div>
              <div class="col-md-12 col-lg-4 col-xl-6 text-center text-md-end" style={{color:"black"}}>
               <Link to={"/privacy-policy"} target="_blank" style={{color:"black"}}> Privacy Policy</Link> / <Link to={"/terms&conditions"} style={{color:"black"}} target="_blank">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
