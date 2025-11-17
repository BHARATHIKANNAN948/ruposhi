import React from "react";
import "./index.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "../../shared/Footer";
import Image01 from "../../assets/img/all/AI Strategy & Consulting (1).jpg";
import Image02 from "../../assets/img/all/Enterprise AI Platform Deployment (1).jpg";
import Image03 from "../../assets/img/all/Machine Learning & Deep Learning Solutions (1).jpg";
import Image04 from "../../assets/img/all/No-Code & Low-Code AI (1).jpg";
import Image05 from "../../assets/img/all/AI Infrastructure Optimisation.jpg";
import { Link } from "react-router-dom";

function ServiceComponent() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow:
      window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div class="container-fluid page-header service-page-header mb-5 py-5">
        <div class="container text-start">
          <h1 class="display-3 text-white mb-3 animated slideInDown">
            Services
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
                Services
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* <div
        class="container-fluid py-5 px-4 px-lg-0"
        style={{ overflow: "hidden" }}
      >
        <div class="row">
          <div class="col-lg-3 d-none d-lg-flex">
            <div class="d-flex align-items-center justify-content-center bg-primary w-100 h-100">
              <h1
                class="display-3 text-white m-0"
                style={{ transform: "rotate(-90deg)" }}
              >
                15 Years Experience
              </h1>
            </div>
          </div>
          <div class="col-md-12 col-lg-9">
            <div>
              <div
                class="text-center text-lg-start wow fadeInUp"
                data-wow-delay="0.1s"
              >
                <h6 class="text-secondary text-uppercase">Our Services</h6>
                <h1 class="mb-5">Explore Our Services</h1>
              </div>
              <div className="">
                <Slider {...settings}>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-headset fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Fully Managed IT Support</h4>
                    <h6>Keep Your Organisation Running Without Disruption</h6>
                    <p>
                      Our Fully Managed IT Support gives your business complete
                      peace of mind. We monitor, maintain, and optimise your
                      systems 24/7, ensuring that your IT infrastructure
                      performs at its best—so you can focus on your core
                      operations.
                    </p>
                    <h4>Key Features: </h4>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>24/7 remote
                      monitoring and proactive maintenance
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>On-site and
                      remote technical support
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Patch
                      management and updates
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>IT asset
                      management and inventory control
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Incident
                      response with guaranteed SLAs
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Speak to Our IT Support Team
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-shield-alt fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Cybersecurity</h4>
                    <h6>Protect Your Data. Protect Your Reputation</h6>
                    <p>
                      Cyber threats are evolving faster than ever. Our
                      cybersecurity services safeguard your organisation’s
                      critical systems, ensuring compliance with government
                      security frameworks and industry regulations.
                    </p>
                    <h5 className="mt-4 pt-2">Key Features: </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Network and
                      endpoint security monitoring
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Vulnerability
                      assessments and penetration testing
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Firewall and
                      intrusion prevention
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Email &
                      phishing protection
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Cybersecurity
                      awareness training for staff
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Book a Cybersecurity Assessment
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-chart-line fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">IT Cost Optimisation</h4>
                    <h6>Do More With Less—Without Sacrificing Quality</h6>
                    <p>
                      We help organisations reduce IT expenditure while
                      maintaining or improving service quality. Through audits,
                      vendor negotiation, and infrastructure optimisation, we
                      ensure you get maximum ROI.
                    </p>
                    <h5>Key Features: </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>IT
                      infrastructure cost analysis
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Cloud
                      migration cost reduction
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Software
                      licensing optimisation
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Vendor
                      contract renegotiation
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Consolidation
                      of tools and systems
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Request Your Cost Review
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-network-wired fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Business-Grade Internet</h4>
                    <h6>
                      Fast, Secure, and Reliable Connectivity for Critical
                      Operations
                    </h6>
                    <p>
                      Our Business-Grade Internet services deliver guaranteed
                      speeds, prioritised traffic, and enterprise-level
                      support—keeping your team connected at all times.
                    </p>
                    <h5>Key Features: </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Dedicated
                      leased lines and fibre broadband
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Guaranteed
                      uptime SLAs
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>QoS (Quality
                      of Service) for mission-critical apps
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>
                      Cyber-protected connection
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>24/7 network
                      monitoring
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Get a Custom Connectivity Quote
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-phone-volume fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">VoIP Solutions</h4>
                    <h6>
                      Modern, Cost-Effective Communication Without Boundaries
                    </h6>
                    <p>
                      Our VoIP systems bring enterprise-grade calling, video
                      conferencing, and collaboration tools into one streamlined
                      platform—designed for scalability and security.
                    </p>
                    <h5>Key Features: </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>HD voice and
                      video calls
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Unified
                      communications (voice, email, messaging)
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Call
                      recording and analytics
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>
                      Integration with Microsoft Teams & CRM
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Flexible
                      remote work setup
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Upgrade Your Communications Today
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-user-tie fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">IT Consultation </h4>
                    <h6>Strategic IT Guidance for Long-Term Success</h6>
                    <p>
                      From procurement planning to infrastructure overhauls, our
                      IT consultancy services help organisations make informed
                      decisions that align technology with strategic goals.
                    </p>
                    <h5>Key Features: </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>IT
                      infrastructure planning and design
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Cloud
                      adoption strategy
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Technology
                      roadmap creation
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Procurement
                      advice and vendor selection
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Risk and
                      compliance audits
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Book a Consultation
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-print fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">Managed Printing</h4>
                    <h6>
                      Smarter Printing for Cost Savings and a Greener Future
                    </h6>
                    <p>
                      Our Managed Printing solutions reduce operational costs,
                      improve document security, and support your organisation’s
                      sustainability goals. We help you implement
                      energy-efficient devices, reduce paper usage, and
                      streamline print workflows—without compromising
                      productivity.
                    </p>
                    <h5>Key Features: </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>
                      Energy-efficient, low-carbon printers & copiers
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Print fleet
                      monitoring and optimisation
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Secure print
                      release and user authentication
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Automated
                      supply replenishment
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Digital
                      document management to reduce paper use
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Start Your Green Printing Transformation
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                  <div class="bg-light p-4 slider-service">
                    <div
                      class="d-flex align-items-center justify-content-center border border-5 border-white mb-4"
                      style={{ width: "75px", height: "75px" }}
                    >
                      <i class="fa fa-robot fa-2x text-primary"></i>
                    </div>
                    <h4 class="mb-3">AI & Machine Learning Solutions </h4>
                    <h6>
                      Unlock the Power of Artificial Intelligence for Your
                      Organisation
                    </h6>
                    <p>
                      From strategy to deployment, we help public and private
                      sector clients harness AI for better decision-making,
                      improved efficiency, and transformative outcomes.
                    </p>
                    <h5>Our AI Services : </h5>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>
                      AI Strategy & Consulting
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Print fleet
                      Enterprise AI Platform Deployment
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Secure print
                      Machine Learning & Deep Learning Solutions
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Automated
                      No-Code & Low-Code AI
                    </p>
                    <p class="text-primary fw-medium">
                      <i class="fa fa-check text-success me-2"></i>Digital AI
                      Infrastructure Optimisation
                    </p>
                    <a href="" class="btn bg-white text-primary w-100 mt-2">
                      Learn More
                      <i class="fa fa-arrow-right text-secondary ms-2"></i>
                    </a>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      <div className="container">
        <div
          class="text-center mt-4 text-lg-start wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <h6 class="text-secondary text-uppercase">Our Services</h6>
          <h1 class="mb-5">Explore Our Services</h1>
        </div>
        <div className="row d-flex justify-content-center">
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-headset fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">Fully Managed IT Support</h4>
              <h6>Keep Your Organisation Running Without Disruption</h6>
              <p>
                Our Fully Managed IT Support gives your business complete peace
                of mind. We monitor, maintain, and optimise your systems 24/7,
                ensuring that your IT infrastructure performs at its best—so you
                can focus on your core operations.
              </p>
              <h4>Key Features: </h4>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>24/7 remote
                monitoring and proactive maintenance
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>On-site and remote
                technical support
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Patch management
                and updates
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>IT asset management
                and inventory control
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Incident response
                with guaranteed SLAs
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Speak to Our IT Support Team
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-shield-alt fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">Cybersecurity</h4>
              <h6>Protect Your Data. Protect Your Reputation</h6>
              <p>
                Cyber threats are evolving faster than ever. Our cybersecurity
                services safeguard your organisation’s critical systems,
                ensuring compliance with government security frameworks and
                industry regulations.
              </p>
              <h5 className="mt-4 pt-2">Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Network and
                endpoint security monitoring
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Vulnerability
                assessments and penetration testing
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Firewall and
                intrusion prevention
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Email & phishing
                protection
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Cybersecurity
                awareness training for staff
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Book a Cybersecurity Assessment
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-chart-line fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">IT Cost Optimisation</h4>
              <h6>Do More With Less—Without Sacrificing Quality</h6>
              <p>
                We help organisations reduce IT expenditure while maintaining or
                improving service quality. Through audits, vendor negotiation,
                and infrastructure optimisation, we ensure you get maximum ROI.
              </p>
              <h5>Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>IT infrastructure
                cost analysis
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Cloud migration
                cost reduction
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Software licensing
                optimisation
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Vendor contract
                renegotiation
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Consolidation of
                tools and systems
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Request Your Cost Review
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-network-wired fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">Business-Grade Internet</h4>
              <h6>
                Fast, Secure, and Reliable Connectivity for Critical Operations
              </h6>
              <p>
                Our Business-Grade Internet services deliver guaranteed speeds,
                prioritised traffic, and enterprise-level support—keeping your
                team connected at all times.
              </p>
              <h5>Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Dedicated leased
                lines and fibre broadband
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Guaranteed uptime
                SLAs
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>QoS (Quality of
                Service) for mission-critical apps
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Cyber-protected
                connection
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>24/7 network
                monitoring
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Get a Custom Connectivity Quote
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-phone-volume fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">VoIP Solutions</h4>
              <h6>Modern, Cost-Effective Communication Without Boundaries </h6>
              <p>
                Our VoIP systems bring enterprise-grade calling, video
                conferencing, and collaboration tools into one streamlined
                platform—designed for scalability and security.
              </p>
              <h5>Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>HD voice and video
                calls
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Unified
                communications (voice, email, messaging)
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Call recording and
                analytics
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Integration with
                Microsoft Teams & CRM
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Flexible remote
                work setup
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Upgrade Your Communications Today
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-user-tie fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">IT Consultation</h4>
              <h6>Strategic IT Guidance for Long-Term Success</h6>
              <p>
                From procurement planning to infrastructure overhauls, our IT
                consultancy services help organisations make informed decisions
                that align technology with strategic goals.
              </p>
              <h5>Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>IT infrastructure
                planning and design
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Cloud adoption
                strategy
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Technology roadmap
                creation
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Procurement advice
                and vendor selection
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Risk and compliance
                audits
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Book a Consultation
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-print fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3"> Managed Printing</h4>
              <h6>Smarter Printing for Cost Savings and a Greener Future </h6>
              <p>
                Our Managed Printing solutions reduce operational costs, improve
                document security, and support your organisation’s
                sustainability goals. We help you implement energy-efficient
                devices, reduce paper usage, and streamline print
                workflows—without compromising productivity.
              </p>
              <h5>Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Energy-efficient,
                low-carbon printers & copiers
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Print fleet
                monitoring and optimisation
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Secure print
                release and user authentication
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Automated supply
                replenishment
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Digital document
                management to reduce paper use
              </p>
              <a href="" class="btn bg-primary text-white w-100 mt-auto">
                Start Your Green Printing Transformation
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="service-card-new-show">
              <p>
                <i class="fa fa-robot fa-2x text-primary"></i>
              </p>
              <h4 class="mb-3">AI & Machine Learning Solutions </h4>
              <h6>
                Unlock the Power of Artificial Intelligence for Your
                Organisation{" "}
              </h6>
              <p>
                From strategy to deployment, we help public and private sector
                clients harness AI for better decision-making, improved
                efficiency, and transformative outcomes.
              </p>
              <h5>Key Features: </h5>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>AI Strategy &
                Consulting
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Enterprise AI
                Platform Deployment
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i>Machine Learning &
                Deep Learning Solutions
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i> No-Code & Low-Code
                AI
              </p>
              <p class="text-primary fw-medium">
                <i class="fa fa-check text-success me-2"></i> AI Infrastructure
                Optimisation
              </p>
              <a href="#ai" class="btn bg-primary text-white w-100 mt-auto">
                View more AI services
                <i class="fa fa-arrow-right text-white ms-2"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div style={{ textAlign: "justify" }}>
          <h4>
            Unlock the Power of Artificial Intelligence for Your Organisation
          </h4>
          <p>
            From strategy to deployment, we help public and private sector
            clients harness AI for better decision-making, improved efficiency,
            and transformative outcomes.
          </p>
          <h5>Why AI Matters for Your Organisation</h5>
          <p>
            Artificial Intelligence is no longer an emerging technology-it’s a
            critical driver of operational efficiency, innovation, and service
            quality. Whether you want to automate processes, analyse data at
            scale, or enable intelligent decision-making, Ruposhi Global
            delivers AI solutions tailored to your organisation’s goals.{" "}
          </p>
          <p id="ai">
            Industry analysts predict the global AI market will exceed $997
            billion by 2028, with widespread adoption across healthcare,
            government, finance, manufacturing, and retail. Early adopters are
            already reducing costs, improving service delivery, and gaining a
            competitive edge.
          </p>
        </div>
        <div
          class="text-center mt-4 text-lg-start wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <h6 class="text-secondary text-uppercase">AI Services</h6>
          <h1 class="mb-5">Explore Our AI Services</h1>
        </div>
        <div className="row d-flex justify-content-center">
          {/* <div className="col-md-4 mb-4">
            <div class="service-ai-card-hover">
              <div class="service-ai-card-hover__content">
                <h3 class="service-ai-card-hover__title">
                  AI Strategy & Consulting
                </h3>
                <p class="service-ai-card-hover__text">
                  We work with your leadership and IT teams to identify AI
                  opportunities, align them with business priorities, and create
                  a roadmap for adoption.
                </p>
                <a class="service-ai-card-hover__link">
                  <span>Learn How</span>
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              </div>
              <div class="service-ai-card-hover__extra">
                <p className="mt-5">1.AI readiness assessment </p>
                <p>2.Use case identification </p>
                <p>3.ROI and feasibility studies </p>
              </div>
              <img src={Image01} alt="" />
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div class="service-ai-card-hover">
              <div class="service-ai-card-hover__content">
                <h3 class="service-ai-card-hover__title">
                  Enterprise AI Platform Deployment
                </h3>
                <p class="service-ai-card-hover__text">
                  We implement scalable AI platforms that allow you to process,
                  analyse, and act on data efficiently.
                </p>
                <a class="service-ai-card-hover__link">
                  <span>Learn How</span>
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              </div>
              <div class="service-ai-card-hover__extra">
                <p className="mt-5">
                  1.Microsoft Azure AI, AWS SageMaker, IBM Watson, Google AI{" "}
                </p>
                <p>2.On-premise, cloud, or hybrid deployment </p>
                <p>3.Integration with existing IT infrastructure </p>
              </div>
              <img src={Image02} alt="" />
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div class="service-ai-card-hover">
              <div class="service-ai-card-hover__content">
                <h3 class="service-ai-card-hover__title">
                  Machine Learning & Deep Learning Solutions
                </h3>
                <p class="service-ai-card-hover__text">
                  From predictive analytics to computer vision, we build and
                  deploy models to meet your unique needs.
                </p>
                <a class="service-ai-card-hover__link">
                  <span>Learn How</span>
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              </div>
              <div class="service-ai-card-hover__extra">
                <p className="mt-5 pt-3 text-center">
                  1.Supervised, unsupervised, and reinforcement learning{" "}
                </p>
                <p>2.Image and video recognition </p>
                <p>3.Natural Language Processing (NLP) </p>
              </div>
              <img src={Image03} alt="" />
            </div>
          </div>
          <div className="col-md-2"></div>
          <div className="col-md-4 mb-4">
            <div class="service-ai-card-hover">
              <div class="service-ai-card-hover__content">
                <h3 class="service-ai-card-hover__title">
                  No-Code & Low-Code AI
                </h3>
                <p class="service-ai-card-hover__text">
                  We enable your teams to leverage AI without extensive coding
                  knowledge.
                </p>
                <a class="service-ai-card-hover__link">
                  <span>Learn How</span>
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              </div>
              <div class="service-ai-card-hover__extra">
                <p className="mt-3 pt-3">
                  1.Drag-and-drop AI tools for non-technical staff{" "}
                </p>
                <p>2.Automated model building and deployment </p>
                <p>3.Rapid prototyping and proof-of-concept delivery </p>
              </div>
              <img src={Image04} alt="" />
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div class="service-ai-card-hover">
              <div class="service-ai-card-hover__content">
                <h3 class="service-ai-card-hover__title">
                  AI Infrastructure Optimisation
                </h3>
                <p class="service-ai-card-hover__text">
                  We ensure your AI workloads run at maximum efficiency.
                </p>
                <a class="service-ai-card-hover__link">
                  <span>Learn How</span>
                  <svg
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              </div>
              <div class="service-ai-card-hover__extra">
                <p className="mt-5">1.GPU/TPU/VPU optimisation </p>
                <p>2.Virtualised AI infrastructure </p>
                <p>3.AI workload monitoring and cost control </p>
              </div>
              <img src={Image05} alt="" />
            </div>
          </div> */}
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="card">
              <img
                src={Image01}
                class="card-img-top"
                alt="..."
                style={{ height: "200px" }}
              />
              <div class="card-body text-start serv-cerd-final">
                <h5 class="card-title text-blue">AI Strategy & Consulting</h5>
                <p class="card-text m-0">
                  We work with your leadership and IT teams to identify AI
                  opportunities, align them with business priorities, and create
                  a roadmap for adoption.
                </p>
                <ul className="ai-serv-li">
                  <li>AI readiness assessment</li>
                  <li>Use case identification </li>
                  <li>ROI and feasibility studies </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="card">
              <img
                src={Image02}
                class="card-img-top"
                alt="..."
                style={{ height: "200px" }}
              />
              <div class="card-body text-start serv-cerd-final">
                <h5 class="card-title text-blue">Enterprise AI Platform Deployment</h5>
                <p class="card-text m-0">
                  We implement scalable AI platforms that allow you to process, analyse, and act on data efficiently. 
                </p>
                <ul className="ai-serv-li">
                  <li>Microsoft Azure AI, AWS SageMaker, IBM Watson, Google AI </li>
                  <li>On-premise, cloud, or hybrid deployment </li>
                  <li>Integration with existing IT infrastructure </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="card">
              <img
                src={Image03}
                class="card-img-top"
                alt="..."
                style={{ height: "200px" }}
              />
              <div class="card-body text-start serv-cerd-final">
                <h5 class="card-title text-blue">Machine Learning & Deep Learning Solutions </h5>
                <p class="card-text m-0">
                From predictive analytics to computer vision, we build and deploy models to meet your unique needs. 
                </p>
                <ul className="ai-serv-li">
                  <li>Supervised, unsupervised, and reinforcement learning </li>
                  <li>Image and video recognition </li>
                  <li>Natural Language Processing (NLP) </li>
                </ul>
              </div>
            </div>
          </div>
           <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="card">
              <img
                src={Image04}
                class="card-img-top"
                alt="..."
                style={{ height: "200px" }}
              />
              <div class="card-body text-start serv-cerd-final">
                <h5 class="card-title text-blue">No-Code & Low-Code AI </h5>
                <p class="card-text m-0">
                We enable your teams to leverage AI without extensive coding knowledge. 
                </p>
                <ul className="ai-serv-li">
                  <li>Drag-and-drop AI tools for non-technical staff </li>
                  <li>Automated model building and deployment </li>
                  <li>Rapid prototyping and proof-of-concept delivery </li>
                </ul>
              </div>
            </div>
          </div>
           <div className="col-md-6 col-lg-4 col-sm-12 mb-5">
            <div class="card">
              <img
                src={Image05}
                class="card-img-top"
                alt="..."
                style={{ height: "200px" }}
              />
              <div class="card-body text-start serv-cerd-final">
                <h5 class="card-title text-blue">AI Infrastructure Optimisation</h5>
                <p class="card-text m-0">
                We ensure your AI workloads run at maximum efficiency. 
                </p>
                <ul className="ai-serv-li">
                  <li>GPU/TPU/VPU optimisation </li>
                  <li>Virtualised AI infrastructure </li>
                  <li>AI workload monitoring and cost control </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="text-start mt-5 row d-flex justify-content-center">
          <h4 className="mb-4">Industry-Specific AI Applications </h4>

          <div className="col-md-6 col-lg-4 col-sm-12 mb-4">
            <div className="industry-card p-3">
              <i className="fas fa-city"></i>
              <h6 className="text-blue"> Public Sector & Smart Cities</h6>
              <span>
                Traffic management, public safety, energy efficiency.{" "}
              </span>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-4">
            <div className="industry-card p-3">
              <i className="fas fa-hospital"></i>
              <h6 className="text-blue"> Healthcare</h6>
              <span>
                Patient data analytics, treatment optimisation, smart
                telemonitoring
              </span>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-4">
            <div className="industry-card p-3">
              <i className="fas fa-coins"></i>
              <h6 className="text-blue"> Finance</h6>
              <span>Fraud detection, risk scoring, predictive modelling. </span>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-4">
            <div className="industry-card p-3">
              <i className="fas fa-store"></i>

              <h6 className="text-blue"> Retail</h6>
              <span>
                Customer behaviour analysis, demand forecasting, personalised
                recommendations.{" "}
              </span>
            </div>
          </div>
          <div className="col-md-6 col-lg-4 col-sm-12 mb-4">
            <div className="industry-card p-3">
              <i className="fas fa-industry"></i>

              <h6 className="text-blue"> Manufacturing</h6>
              <span>
                Predictive maintenance, quality control, worker safety
                monitoring.
              </span>
            </div>
          </div>
        </div>

        <div className="row text-start">
          <div className="col-md-12 col-lg-6 col-sm-12 mt-5 pt-3">
            <p className="rupo-serivice-choose">Why Choose Ruposhi</p>
            <h2 className="mt-4 text-primary">
              Why Choose Ruposhi Global for AI Services?{" "}
            </h2>
            <p>
              Whether you’re exploring AI for the first time or scaling an
              existing deployment, <br /> we provide the tools, expertise, and
              ongoing support you need.{" "}
            </p>
          </div>
          <div className="col-md-12 col-lg-6 col-sm-12">
            <div className="row">
              <div className="col-md-12 col-lg-6 col-sm-12 mt-4">
                <div className="card service-choose-card-main p-3">
                  <i className="fa-solid fa-network-wired"></i>
                  <h6>Vendor-Agnostic Expertise</h6>
                  <p>
                    We partner with leading AI technology providers like AWS,
                    Azure, IBM, NVIDIA, HPE, and Google.
                  </p>
                </div>
              </div>
              <div className="col-md-12 col-lg-6 col-sm-12 mt-4">
                <div className="card service-choose-card-main p-3">
                  <i className="fa-solid fa-route"></i>
                  <h6>End-to-End Delivery</h6>
                  <p>
                    {" "}
                    From consultation to deployment and ongoing management.{" "}
                  </p>
                </div>
              </div>
              <div className="col-md-12 col-lg-6 col-sm-12 mt-4">
                <div className="card service-choose-card-main p-3">
                  <i className="fa-solid fa-shield-halved"></i>
                  <h6>Security & Compliance Focus</h6>
                  <p>
                    AI implementations aligned with government data protection
                    and procurement requirements.
                  </p>
                </div>
              </div>
              <div className="col-md-12 col-lg-6 col-sm-12 mt-4">
                <div className="card service-choose-card-main p-3">
                  <i className="fa-solid fa-people-group"></i>
                  <h6>B2B & Public Sector Experience</h6>
                  <p>
                    Proven understanding of enterprise and government IT
                    procurement needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ServiceComponent;
