import React from "react";
import "./index.css";
import Footer from "../../shared/Footer";
import { Link } from "react-router-dom";
import CardImg1 from '../../assets/img/managed-img/Fully Managed IT Support (1).jpg'
import CardImg2 from '../../assets/img/managed-img/Cybersecurity (1).jpg'
import CardImg3 from '../../assets/img/managed-img/IT Cost Optimisation.jpg'
import CardImg4 from '../../assets/img/managed-img/Business-Grade Internet (1).jpg'
import CardImg5 from '../../assets/img/managed-img/VoIP Solutions (2).jpg'
import CardImg6 from '../../assets/img/managed-img/IT Consultation (1).jpg'
import CardImg7 from '../../assets/img/managed-img/Managed Printing.jpg'
import CardImg8 from '../../assets/img/managed-img/AI & Automation Solutions.jpg'


function ManagedIt_Component() {
  return (
    <>
      <div class="container-fluid page-header mb-5 py-5">
        <div class="container text-start">
          <h1 class="display-3 text-white mb-3 animated slideInDown">
            Managed It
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
                Managed it
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container mt-4 mb-5">
        <div
          class="text-center text-lg-start wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <h6 class="text-secondary text-uppercase">Choose Us</h6>
          <h1 class="mb-5">Why Choose Us</h1>
        </div>
        <div className="row">
          <div className="col-md-3">
            <i class="fa fa-crown fa-2x text-primary"></i>
            <p className="mt-3">
              {" "}
              Official Crown Commercial Service Marketplace Supplier{" "}
            </p>
          </div>
          <div className="col-md-3">
            <i class="fa fa-briefcase fa-2x text-primary"></i>
            <p className="mt-3"> Public & private sector experience </p>
          </div>
          <div className="col-md-3">
            <i class="fa fa-users fa-2x text-primary"></i>
            <p className="mt-3"> UK-based support team </p>
          </div>
          <div className="col-md-3">
            <i class="fa fa-plug fa-2x text-primary"></i>
            <p className="mt-3">
              {" "}
              Punchout integration with your procurement system
            </p>
          </div>
        </div>
      </div>

      <div>
        <section class="hero-section text-white text-center">
          <div class="container">
            <h1 class="display-4 fw-bold mb-3">
              Managed IT Services – Reliable, Secure, and Tailored to Your Needs
            </h1>
            <p class="lead mb-4">
              Keep your organisation running at peak performance with our expert
              IT support, cybersecurity, and cloud solutions – trusted by UK
              businesses and the public sector.
            </p>
            <div class="d-grid gap-2 d-md-flex justify-content-center">
              <a
                href="#consultation-form"
                class="btn btn-custom-primary btn-lg px-4 me-md-2 bg-primary border-0"
                role="button"
              >
                Request a Consultation
              </a>
              <a
                href="tel:+44XXXXXXXXXX"
                class="btn btn-custom-secondary btn-lg px-4"
                role="button"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </section>
      </div>

      <div className="container mt-4">
        <div className="row">
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg1}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>Fully Managed IT Support</h2>
                <p>24/7 monitoring, helpdesk, and onsite visits.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg2}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>Cybersecurity</h2>
                <p>Threat protection, compliance, and risk management.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg3}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>IT Cost Optimisation</h2>
                <p>Reduce IT spend without compromising performance.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg4}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>Business-Grade Internet </h2>
                <p>High-speed, secure connectivity solutions.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg5}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>VoIP Solutions </h2>
                <p>Cloud-based telephony for modern workplaces.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg6}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>IT Consultation </h2>
                <p>Strategic IT planning and infrastructure design.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg7}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>Managed Printing </h2>
                <p>
                  Energy-efficient print services with sustainability focus.
                </p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div class="home-manage-card">
              <img
                src={CardImg8}
                alt=""
              />
              <div class="home-manage-card-content">
                <h2>AI & Automation Solutions </h2>
                <p>Smarter business operations powered by AI.</p>
              </div>
              <a href="#" class="button">
                Find out more <i className="fa fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        id="quick-enquiry"
        class="container-fluid px-0"
        style={{ margin: "6rem 0" }}
      >
        <div class="video wow fadeInUp" data-wow-delay="0.1s">
        
          <h1 class="text-white mb-4">Quick Contact Section</h1>
          <h3 class="text-white mb-0">
            A floating “Get Support” button in the bottom right corner linking
            to
          </h3>
        </div>
        <div
          class="container position-relative wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ marginTop: "-6rem" }}
        >
          <div class="row justify-content-center">
            <div class="col-lg-8">
              <div class="bg-light text-center p-5">
                <h1 class="mb-4">Get Support</h1>
                <form>
                  <div class="row g-3">
                    <div class="col-12 col-sm-6">
                      <input
                        type="text"
                        class="form-control border-0"
                        placeholder="Name"
                        style={{ height: "55px" }}
                      />
                    </div>
                    <div class="col-12 col-sm-6">
                      <input
                        type="email"
                        class="form-control border-0"
                        placeholder="Email"
                        style={{ height: "55px" }}
                      />
                    </div>
                    <div class="col-12 col-sm-6">
                      <input
                        type="text"
                        class="form-control border-0"
                        placeholder="Organisation"
                        style={{ height: "55px" }}
                      />
                    </div>

                    <div class="col-12 col-sm-6">
                      <div class="date" id="date1" data-target-input="nearest">
                        <input
                          type="text"
                          class="form-control border-0 datetimepicker-input"
                          placeholder="Service Needed"
                          style={{ height: "55px" }}
                        />
                      </div>
                    </div>
                    <div class="col-12">
                      <textarea
                        class="form-control border-0"
                        placeholder="Message"
                      ></textarea>
                    </div>
                    <div class="col-12">
                      <button class="btn btn-primary w-100 py-3" type="submit">
                        Submit
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="quick-contact-sticky">
        <a
          href="#quick-enquiry"
          class="btn btn-primary btn-lg btn-support rounded-pill shadow"
        >
          <i class="fas fa-comments me-2"></i> Get Support
        </a>
      </section>

      <Footer />
    </>
  );
}

export default ManagedIt_Component;
