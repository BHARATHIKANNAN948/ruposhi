import React, { useEffect, useState } from "react";
import "./index.css";
import Logo from "../../assets/img/all/rup HQ NON-transparent (1).png";
import { Link, NavLink } from "react-router-dom";

function TopNav() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Topbar */}
      <div className="container-fluid bg-light d-none d-lg-block">
        <div className="container">
          <div className="row align-items-center top-bar">
            <div className="col-lg-3 col-md-12 text-center text-lg-start p-0">
              <Link to={"/"} className="navbar-brand m-0 p-0">
                <img src={Logo} alt="" width="180" />
              </Link>
            </div>
            <div className="col-lg-9 col-md-12 text-end p-0">
              <div className="h-100 d-inline-flex align-items-center me-4">
                <i className="fa fa-map-marker-alt text-primary me-2"></i>
                <p className="m-0">15, Sparrow way, Canterbur, England</p>
              </div>
              <div className="h-100 d-inline-flex align-items-center me-4">
                <i className="far fa-envelope-open text-primary me-2"></i>
                <p className="m-0">sales@ruposhi.co.uk</p>
              </div>
              <div className="h-100 d-inline-flex align-items-center">
                <a
                  className="btn btn-sm-square bg-white text-primary me-1"
                  href=""
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  className="btn btn-sm-square bg-white text-primary me-1"
                  href=""
                >
                  <i className="fab fa-telegram-plane"></i>
                </a>
                {/* <a
                  className="btn btn-sm-square bg-white text-primary me-1"
                  href=""
                >
                  <i className="fa-brands fa-x-twitter"></i>
                </a>
                <a
                  className="btn btn-sm-square bg-white text-primary me-1"
                  href=""
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  className="btn btn-sm-square bg-white text-primary me-0"
                  href=""
                >
                  <i className="fab fa-instagram"></i>
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className="container-fluid nav-bar bg-light sticky-top shadow-sm">
        <nav
          // className={`navbar navbar-expand-lg navbar-light bg-white p-3 py-lg-0 px-lg-4 ${
          //   isSticky ? "container-fluid" : "container"
          // }`}
          className="navbar navbar-expand-lg navbar-light p-3 py-lg-0 px-lg-4"
        >
          <div className="container p-0">
            <Link
              to={"/"}
              className="navbar-brand d-flex align-items-center m-0 p-0 d-lg-none"
            >
              <img src={Logo} alt="" width="150" />
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="fa fa-bars"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav me-auto">
                {/* text-lg-start text-start */}
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `nav-item nav-link ${isActive ? "active" : ""}`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/managed-it"
                  className={({ isActive }) =>
                    `nav-item nav-link ${isActive ? "active" : ""}`
                  }
                >
                  Managed IT
                </NavLink>
                <div className="nav-item dropdown position-static">
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active" : ""}`
                    }
                    id="servicesDropdown"
                  >
                    Services
                  </NavLink>

                  <div
                    className="container dropdown-menu mega-menu border-0 shadow mt-0 p-4"
                    aria-labelledby="servicesDropdown"
                    style={{ marginLeft: "auto", marginRight: "auto" }}
                  >
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-3 col-md-6">
                          <h5 className="fw-bold mb-3 text-primary">
                            Fully Managed IT Support{" "}
                          </h5>
                          <p className="top-nav-drop-para">
                            Keep Your Organisation Running Without Disruption{" "}
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>
                                </div>
                                <div>
                                  {" "}
                                  24/7 remote monitoring and proactive
                                  maintenance
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  {" "}
                                  On-site and remote technical support{" "}
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Patch management and updates </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  IT asset management and inventory control{" "}
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Incident response with guaranteed SLAs{" "}
                                </div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6">
                          <h5 className="fw-bold mb-3 text-primary">
                            Cybersecurity
                          </h5>
                          <p className="top-nav-drop-para">
                            Protect Your Data. Protect Your Reputation.
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Network and endpoint security monitoring
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Vulnerability assessments and penetration
                                  testing
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Firewall and intrusion prevention</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Email & phishing protection</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Cybersecurity awareness training for staff
                                </div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6">
                          <h5 className="fw-bold mb-3 text-primary">
                            IT Cost Optimisation
                          </h5>
                          <p className="top-nav-drop-para">
                            Do More With Less—Without Sacrificing Quality
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>IT infrastructure cost analysis</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Cloud migration cost reduction</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Software licensing optimisation</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Vendor contract renegotiation</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Consolidation of tools and systems</div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6">
                          <h5 className="fw-bold mb-3 text-primary">
                            Business-Grade Internet
                          </h5>
                          <p className="top-nav-drop-para">
                            Fast, Secure, and Reliable Connectivity for Critical
                            Operations
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Dedicated leased lines and fibre broadband
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Guaranteed uptime SLAs</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  QoS (Quality of Service) for mission-critical
                                  apps
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Cyber-protected connection</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>24/7 network monitoring</div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6 mt-4">
                          <h5 className="fw-bold mb-3 text-primary">
                            VoIP Solutions
                          </h5>
                          <p className="top-nav-drop-para">
                            Modern, Cost-Effective Communication Without
                            Boundaries
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>HD voice and video calls</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Unified communications (voice, email,
                                  messaging)
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Call recording and analytics</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Integration with Microsoft Teams & CRM
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Flexible remote work setup</div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6 mt-4">
                          <h5 className="fw-bold mb-3 text-primary">
                            IT Consultation
                          </h5>
                          <p className="top-nav-drop-para">
                            Strategic IT Guidance for Long-Term Success
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>IT infrastructure planning and design</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Cloud adoption strategy</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Technology roadmap creation</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Procurement advice and vendor selection
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Risk and compliance audits</div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6 mt-4">
                          <h5 className="fw-bold mb-3 text-primary">
                            Managed Printing
                          </h5>
                          <p className="top-nav-drop-para">
                            Smarter Printing for Cost Savings and a Greener
                            Future
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Energy-efficient, low-carbon printers &
                                  copiers
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Print fleet monitoring and optimisation
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Secure print release and user authentication
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Automated supply replenishment</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Digital document management to reduce paper
                                  use
                                </div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-3 col-md-6 mt-4">
                          <h5 className="fw-bold mb-3 text-primary">
                            AI & Machine Learning Solutions
                          </h5>
                          <p className="top-nav-drop-para">
                            Unlock the Power of Artificial Intelligence for Your
                            Organisation
                          </p>
                          <Link to="/services/cloud">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>AI Strategy & Consulting</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/network">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>Enterprise AI Platform Deployment</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>
                                  Machine Learning & Deep Learning Solutions
                                </div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>No-Code & Low-Code AI</div>
                              </div>
                            </h6>
                          </Link>
                          <Link to="/services/support">
                            <h6 className="top-nav-drop-items-route mt-2">
                              <div className="d-flex gap-1">
                                <div>
                                  <i className="fas fa-chevron-right top-nav-drop-icon"></i>{" "}
                                </div>
                                <div>AI Infrastructure Optimisation</div>
                              </div>
                            </h6>
                          </Link>
                        </div>
                        <div className="col-lg-10 col-md-8 mt-4">
                          <p className="border"></p>
                        </div>
                        <div className="col-lg-2 col-md-4 pt-2">
                          <Link to="/services">
                            <button className="top-nav-explore-btn">
                              Explore Services{" "}
                              <i className="fas fa-chevron-right top-nav-drop-icon"></i>
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* <NavLink
                  to="/buy-tech"
                  className={({ isActive }) =>
                    `nav-item nav-link ${isActive ? "active" : ""}`
                  }
                >
                  Buy Tech
                </NavLink> */}
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `nav-item nav-link ${isActive ? "active" : ""}`
                  }
                >
                  Contact Us
                </NavLink>
              </div>
              <div className="mt-4 mt-lg-0 me-lg-n4 py-3 px-4 d-flex align-items-center">
                <div className="ms-3 text-start">
                  <a href="tel:+03333607663">
                    {" "}
                    <h5
                      className="m-0 top-nav-no text-white"
                      style={{ fontWeight: "lighter" }}
                    >
                      +033 33607663
                    </h5>
                  </a>
                </div>
              </div>
              {/* <div className="mt-4 mt-lg-0 me-lg-n4 py-3 px-4 bg-primary d-flex align-items-center">
                <div
                  className="d-flex flex-shrink-0 align-items-center justify-content-center bg-white"
                  style={{ width: "45px", height: "45px" }}
                >
                  <i className="fa fa-phone-alt text-primary fa-flip-horizontal"></i>
                </div>
                <div className="ms-3 text-start">
                  <p className="mb-1 text-white">Get In Touch</p>
                  <h5 className="m-0 text-white">+012 345 6789</h5>
                </div>
              </div> */}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

export default TopNav;
