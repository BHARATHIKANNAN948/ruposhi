import React, { useEffect, useState } from "react";
import "./index.css";
import Footer from "../../shared/Footer";
import ContactUsImg from "../../assets/img/all/building.jpeg";
import ContactUsImg2 from "../../assets/img/all/building-2.webp";
import { Link } from "react-router-dom";

function Contactus_Component() {
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    if (popup) {
      document.body.classList.add("modal-open");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "auto";
    }

    // cleanup on unmount
    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "auto";
    };
  }, [popup]);

  const openPopup = () => {
    setPopup(true);
  };

  return (
    <>
      <div class="container-fluid page-header contact-page-header py-5">
        <div class="container text-start">
          <h1 class=" text-white mb-3 animated slideInDown">
            Thanks for your interest in RG
          </h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol class="breadcrumb text-uppercase">
              <li class="breadcrumb-item">
                <Link to={"/"} class="text-white">
                  Home
                </Link>
              </li>
              {/* <li class="breadcrumb-item">
                <a class="text-white" href="#">
                  Pages
                </a>
              </li> */}
              <li class="breadcrumb-item text-white active" aria-current="page">
                Contact Us
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* <div className="container text-start">
        <h6 class="text-secondary text-uppercase">Contact Us</h6>
        <h4 class="mb-4">
          We'd love to hear from you. Reach out for collaborations, bookings, or
          partnerships:
        </h4>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card p-4">
              <i className="fa fa-map-marker-alt fa-2x text-primary"></i>
              <h6 className="mt-3">Office Address:</h6>
              <p className="mt-2">123 Street, Lords, UK</p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card p-4">
              <i className="fa fa-phone-alt fa-2x text-primary"></i>
              <h6 className="mt-3">Connect Call:</h6>
              <p className="mt-2">+012 345 6789</p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card p-4">
              <i className="far fa-envelope-open fa-2x text-primary"></i>
              <h6 className="mt-3">Contact Mail Id:</h6>
              <p className="mt-2">info@example.com</p>
            </div>
          </div>
        </div>
      </div> */}

      <div class="container-xxl py-5">
        <div class="container">
          <div class="row">
            <div
              class="col-md-6 mt-4 text-start wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <h3>Connect Us</h3>
              <h4
                class="mb-4"
                style={{
                  color: "gray",
                  textAlign: "justify",
                  fontSize: "18px",
                  fontWeight: "lighter",
                }}
              >
                We’d love to hear from you! Whether you have a question, need
                support, or want to explore opportunities for collaboration, our
                team is here to help. Reach out to us for business inquiries,
                partnerships, or just to say hello we value every connection.
                Your feedback is important and helps us grow stronger. Get in
                touch today, and let’s start the conversation!
              </h4>

              <div className="row">
                <div className="col-md-6 mt-4">
                  <p>
                    <i className="fa fa-phone-alt fa-2x text-primary fa-flip-horizontal"></i>{" "}
                  </p>
                  <p>+03333607663</p>
                </div>
                <div className="col-md-6 mt-4">
                  <p>
                    <i className="far fa-envelope-open fa-2x text-primary"></i>
                  </p>
                  <p>sales@ruposhi.co.uk</p>
                </div>
              </div>
              <duv className="row mt-4">
                <h3>Visit Us</h3>
                <h4
                  class="mb-4"
                  style={{
                    color: "gray",
                    textAlign: "justify",
                    fontSize: "18px",
                    fontWeight: "lighter",
                  }}
                >
                  Come visit us at our office and explore how we can work
                  together. We’re always happy to welcome you in Canterbury!
                </h4>
                <div className="col-md-6 mt-2">
                  <div class="contact-us-map-card full">
                    <div class="content">
                      <h5 className=" text-secondary">Ruposhi</h5>
                      <p className="text-white">
                        {" "}
                        <div className="d-flex gap-2">
                          <div>
                            {" "}
                            <i className="fa fa-map-marker-alt text-primary"></i>
                          </div>
                          <div>
                            15, Block B Lakesview Business Park, Sparrow Way,
                            Canterbury, CT3 4AL, England.
                          </div>
                        </div>
                        <i className="fa fa-phone-alt text-primary fa-flip-horizontal"></i>{" "}
                        +03333607663
                      </p>
                      <a href="#" className="visit-contact-card-btn text-blue">
                        Map and Directions <i className="fa-solid fa-route"></i>
                      </a>
                    </div>
                    <div class="image">
                      <img src={ContactUsImg} alt="" />
                    </div>
                  </div>
                </div>
                <div className="col-md-6 mt-2">
                  <div class="contact-us-map-card full">
                    <div class="content">
                      <h5 className="text-secondary">Ruposhi</h5>
                      <p className="text-white">
                        {" "}
                        <div className="d-flex gap-2">
                          <div>
                            {" "}
                            <i className="fa fa-map-marker-alt text-primary"></i>
                          </div>
                          <div>
                            15, Block B Lakesview Business Park, Sparrow Way,
                            Canterbury, CT3 4AL, England.
                          </div>
                        </div>
                        <i className="fa fa-phone-alt text-primary fa-flip-horizontal"></i>{" "}
                        +03333607663
                      </p>
                      <a href="#" className="visit-contact-card-btn text-blue">
                        Map and Directions <i className="fa-solid fa-route"></i>
                      </a>
                    </div>
                    <div class="image">
                      <img src={ContactUsImg2} alt="" />
                    </div>
                  </div>
                </div>
              </duv>
            </div>
            <div class="col-md-6 mt-4 wow fadeInUp" data-wow-delay="0.1s">
              <div className="bg-light p-5 text-start">
                <h6 class="text-secondary text-uppercase">Get In Touch</h6>
                <h1 class="mb-4">How Can We Help You?</h1>
                <div class="h-100 d-flex align-items-center">
                  <div class="row g-3">
                    <div class="col-12 col-sm-6">
                      <p className="text-blue">First name :</p>
                      <input type="text" class="form-control" />
                    </div>
                    <div class="col-12 col-sm-6">
                      <p className="text-blue">Last name :</p>
                      <input
                        type="text"
                        class="form-control"
                        // placeholder="Name"
                      />
                    </div>
                    <div class="col-12 col-sm-6">
                      <p className="text-blue">Email Address:</p>
                      <input
                        type="email"
                        class="form-control"
                        // placeholder="Email"
                      />
                    </div>
                    <div class="col-12 col-sm-6">
                      <p className="text-blue">Company / Organization Name :</p>
                      <input
                        type="text"
                        class="form-control"
                        // placeholder="Organisation"
                      />
                    </div>

                    <div class="col-12 col-sm-6">
                      <p className="text-blue">Country :</p>
                      <select class="form-select">
                        <option selected>Select...</option>
                        <option value="1">Australia</option>
                        <option value="2">England</option>
                        <option value="3">India</option>
                      </select>
                    </div>
                    <div class="col-12 col-sm-6">
                      <p className="text-blue">Phone Number :</p>
                      <input
                        type="text"
                        class="form-control"
                        // placeholder="Organisation"
                      />
                    </div>
                    <div class="col-12 col-sm-12">
                      <p className="text-blue">How can we help?</p>
                      <select class="form-select">
                        <option selected>Select...</option>
                        <option value="1">I have a general question</option>
                        <option value="2">
                          I would like to speak with sales
                        </option>
                        <option value="3">I need technical support</option>
                      </select>
                    </div>
                    <div class="col-12">
                      <p className="text-blue">
                        I am interested in speaking to someone in more detail
                        about:
                      </p>
                      <textarea
                        class="form-control"
                        // placeholder="Message"
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <div className="d-flex gap-2">
                        <div>
                          <i
                            className="fa fa-exclamation-circle"
                            style={{ color: "orange", fontSize: "17px" }}
                          ></i>
                        </div>
                        <div style={{ textAlign: "justify", fontSize: "13px" }}>
                          <p>
                            {" "}
                            By filling out this form, you expressly consent to
                            the collection and processing by RUPOSHI of the
                            personal data you submitted for the purpose of this
                            request. Your rights and our commitments regarding
                            your personal data are detailed in our Privacy
                            Statement.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="col-12">
                      <button
                        class="btn btn-primary py-3 contact-popup-submit-btn"
                        type="submit"
                        onClick={openPopup}
                      >
                        Contact Me
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {popup && (
        <div
          className="modal fade show"
          id="staticBackdrop"
          tabIndex="-1"
          aria-labelledby="staticBackdropLabel"
          aria-hidden="true"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="staticBackdropLabel">
                  Thank you for your intrest in RUPOSHI managed services
                  solutions.
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setPopup(false)}
                ></button>
              </div>
              <div className="modal-body text-start">
                <div class="row g-3">
                  <div class="col-12 col-sm-6">
                    <p className="text-blue">First name :</p>
                    <input
                      type="text"
                      class="form-control"
                      // placeholder="Name"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div class="col-12 col-sm-6">
                    <p className="text-blue">Last name :</p>
                    <input
                      type="text"
                      class="form-control"
                      // placeholder="Name"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div class="col-12 col-sm-6">
                    <p className="text-blue">Email Address:</p>
                    <input
                      type="email"
                      class="form-control"
                      // placeholder="Email"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div class="col-12 col-sm-6">
                    <p className="text-blue">Company / Organization Name :</p>
                    <input
                      type="text"
                      class="form-control"
                      // placeholder="Organisation"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div class="col-12 col-sm-6">
                    <p className="text-blue">Job Title :</p>
                    <input
                      type="text"
                      class="form-control"
                      // placeholder="Organisation"
                      style={{ height: "55px" }}
                    />
                  </div>

                  <div class="col-12 col-sm-6">
                    <p className="text-blue">Country :</p>
                    <select class="form-select" style={{ height: "55px" }}>
                      <option selected>Select...</option>
                      <option value="1">Australia</option>
                      <option value="2">England</option>
                      <option value="3">India</option>
                    </select>
                  </div>
                  <div class="col-12 col-sm-6">
                    <p className="text-blue">Phone Number :</p>
                    <input
                      type="text"
                      class="form-control"
                      // placeholder="Organisation"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div class="col-12">
                    <p className="text-blue">
                      I am interested in speaking to someone in more detail
                      about:
                    </p>
                    <textarea
                      class="form-control"
                      // placeholder="Message"
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <div className="d-flex gap-2">
                      <div>
                        <i
                          className="fa fa-exclamation-circle"
                          style={{ color: "orange", fontSize: "17px" }}
                        ></i>
                      </div>
                      <div style={{ textAlign: "justify", fontSize: "13px" }}>
                        <p>
                          {" "}
                          By filling out this form, you expressly consent to the
                          collection and processing by RUPOSHI of the personal
                          data you submitted for the purpose of this request.
                          Your rights and our commitments regarding your
                          personal data are detailed in our Privacy Statement.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div class="col-12 text-center">
                    <button
                      class="btn btn-primary py-3 contact-popup-submit-btn"
                      type="submit"
                      onClick={() => setPopup(false)}
                    >
                      Get Start
                    </button>
                  </div>
                </div>
              </div>
              {/* <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setPopup(false)}
                >
                  Close
                </button>
              </div> */}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Contactus_Component;
