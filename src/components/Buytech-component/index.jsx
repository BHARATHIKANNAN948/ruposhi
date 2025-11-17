import React from "react";
import "./index.css";
import Footer from "../../shared/Footer";
import BuyImage1 from "../../assets/img/buy/Laptops & Desktops.jpg";
import BuyImage2 from "../../assets/img/buy/Monitors & Accessories.jpg";
import BuyImage3 from "../../assets/img/buy/Networking & Storage.jpg";
import BuyImage4 from "../../assets/img/buy/Printers & Scanners.jpg";
import BuyImage5 from "../../assets/img/buy/Software & Licensing.jpg";
import BuyImage6 from "../../assets/img/buy/Office Supplies.jpg";
import BuyImage7 from "../../assets/img/buy/Audio & Video Equipment.jpg";
import BuyImage8 from "../../assets/img/buy/SALES.jpg";
import { Link } from "react-router-dom";

function BuyTech_Component() {
  return (
    <>
      <div class="container-fluid page-header buy-page-header mb-5 py-5">
        <div class="container text-start">
          <h1 class="display-3 text-white mb-3 animated slideInDown">
            Buy Tech
          </h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol class="breadcrumb text-uppercase">
              <li class="breadcrumb-item">
                 <Link to={'/'} class="text-white">
                  Home
                </Link>
              </li>
              {/* <li class="breadcrumb-item">
                <a class="text-white" href="#">
                  Pages
                </a>
              </li> */}
              <li class="breadcrumb-item text-white active" aria-current="page">
                Buy Tech
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        <h3>“Business-Grade Technology & Office Supplies – Delivered Fast”</h3>
        <p>
          From laptops to printers, networking gear to software, we supply
          everything your organisation needs – with competitive pricing for B2B
          and government buyers.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <a href="#products" className="cta-btns-buy">Browse Products</a>
          <a href="#quick-enquiry" className="cta-btns-buy" >Request a Quote </a>
        </div>

        <div className="row mt-4 text-start" id="products">
          <h5>Main Category :</h5>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage1}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white">
                    Laptops & Desktops
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Business-grade models from trusted brands.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage2}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white pt-1">
                    Monitors & Accessories
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    High-quality displays and ergonomic peripherals.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage3}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white">
                    Networking & Storage{" "}
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Routers, switches, servers, and storage devices.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage4}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white">
                    Printers & Scanners
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Energy-efficient, enterprise-ready devices.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage5}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white">
                    Software & Licensing
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Microsoft, Adobe, security suites, and more.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage6}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white">
                    Office Supplies
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Everyday essentials for the workplace.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage7}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white pt-1">
                    Audio & Video Equipment{" "}
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Headsets, webcams, conference gear.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <div className="col-md-3 mt-4">
            <article class="buy-tech-card">
              <img
                class="buy-tech-card__background"
                src={BuyImage8}
                alt="Photo of Cartagena's cathedral at the background and some colonial style houses"
                width="1920"
                height="2193"
              />
              <div class="buy-tech-card__content | flow">
                <div class="buy-tech-card__content--container | flow">
                  <h2 class="buy-tech-card__title text-white pt-1">
                    Clearance & Special Offers
                  </h2>
                  <p class="buy-tech-card__description text-secondary mt-4">
                    Discounts on selected items.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className="text-start mt-5">
          <h5>B2B / Government Buyer Features :</h5>

          <p>
            <i className="fa-solid fa-dot-circle cta-dot-i"></i> Punchout-Ready
            for Crown Marketplace and eProcurement.
          </p>

          <p>
            <i className="fa-solid fa-dot-circle cta-dot-i"></i> Bulk order
            discounts.
          </p>

          <p>
            <i className="fa-solid fa-dot-circle cta-dot-i"></i> Account-based
            pricing for repeat customers.
          </p>

          <p>
            <i className="fa-solid fa-dot-circle cta-dot-i"></i> UK-wide
            delivery with priority options.
          </p>
        </div>
      </div>
      <div
        id="quick-enquiry"
        class="container-fluid px-0"
        style={{ margin: "6rem 0" }}
      >
        <div class="video wow fadeInUp" data-wow-delay="0.1s">
          <h1 class="text-white mb-4">Request a Quote</h1>
          <h3 class="text-white mb-0">
            "Need something specific? We can source it for you."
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
                <h1 class="mb-4">Request a Quote </h1>
                <form>
                  <div class="row g-3">
                    <div class="col-12 col-sm-6">
                      <input
                        type="text"
                        class="form-control border-0"
                        placeholder="product details"
                        style={{ height: "55px" }}
                      />
                    </div>
                    <div class="col-12 col-sm-6">
                      <input
                        type="text"
                        class="form-control border-0"
                        placeholder="brand"
                        style={{ height: "55px" }}
                      />
                    </div>

                    <div class="col-12 col-sm-6">
                      <div class="date" id="date1" data-target-input="nearest">
                        <input
                          type="text"
                          class="form-control border-0 datetimepicker-input"
                          placeholder="quantity"
                          style={{ height: "55px" }}
                        />
                      </div>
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

      <Footer />
    </>
  );
}

export default BuyTech_Component;
