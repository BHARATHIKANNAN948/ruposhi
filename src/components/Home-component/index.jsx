import React, { useRef, useState } from "react";
import CardImage1 from "../../assets/img/all/buynow.jpg";
import CardImage2 from "../../assets/img/all/it.jpg";
import Video from "../../assets/img/video/005 Ruposhi Global  Your IT Solutions Partner_1080p.mp4";
import "./index.css";
import Footer from "../../shared/Footer";
import { Link } from "react-router-dom";

function Home_Component() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  return (
    <>
      {/* <div
        id="spinner"
        class="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center"
      >
        <div
          class="spinner-border text-primary"
          style={{width: "3rem", height: "3rem"}}
          role="status"
        >
          <span class="sr-only">Loading...</span>
        </div>
      </div> */}

      {/* <div class="container-fluid mb-5 d-flex m-0 p-0">
        <div className="home-page-header p-3">
          <div class="container text-start">
            <h1 class="display-3 mb-3" style={{ color: "#6383e8" }}>
              "Your Complete IT & Office Solutions Partner – Trusted by Business
              & Government"
            </h1>
            <p className="text-white">
              Official Crown Commercial Service Marketplace Supplier
            </p>
            <nav aria-label="breadcrumb animated slideInDown">
              <ol class="breadcrumb text-uppercase">
                <li class="breadcrumb-item text-primary">
                  "From the latest business-grade hardware to expert managed IT
                  services – Ruposhi Global delivers everything you need to work
                  smarter, faster, and more securely, all under one roof."
                </li>
              </ol>
            </nav>
          </div>
        </div>
        <div>
          <video width="100%" height="auto" autoPlay muted loop playsInline>
            <source src={Video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div> */}
      <div className="d-flex position-relative">
        <div className="text-white home-page-header banner-bg-main">
          <div class="container text-start m-5">
            <h1 className="mb-3 text-blue banner-main-header">
              "Your Complete IT & Office Solutions Partner – Trusted by Business
              & Government"
            </h1>
            <p className="text-white">
              Official Crown Commercial Service Marketplace Supplier
            </p>
            <nav aria-label="breadcrumb animated slideInDown">
              <ol class="breadcrumb text-uppercase">
                <li class="breadcrumb-item text-primary banner-main-para">
                  "From the latest business-grade hardware to expert managed IT
                  services – Ruposhi Global delivers everything you need to work
                  smarter, faster, and more securely, all under one roof."
                </li>
              </ol>
            </nav>
            <button
              className="banner-play-button"
              data-bs-toggle="modal"
              data-bs-target="#staticBackdrop"
            >
              {" "}
              <i className="fas fa-play"></i> Watch video
            </button>
          </div>
        </div>

        <div
          className="position-absolute top-0 end-0 w-100 h-100 d-none d-md-block"
          style={{ zIndex: 1 }}
        >
          <video
            ref={videoRef}
            className="w-100 h-100"
            autoPlay
            muted
            loop
            playsInline
            style={{ objectFit: "cover" }}
          >
            <source src={Video} type="video/mp4" />
          </video>
        </div>
        <div
          className="position-absolute bottom-0 end-0 translate-middle-x mb-3 d-flex gap-3 d-none d-md-block"
          style={{ zIndex: 2 }}
        >
          <button
            onClick={togglePlayPause}
            className="btn banner-video-play-btn"
          >
            {isPlaying ? (
              <i className="fas fa-pause"></i>
            ) : (
              <i className="fas fa-play"></i>
            )}
          </button>
        </div>
      </div>

      <div
        class="modal fade"
        id="staticBackdrop"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabindex="-1"
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <video width="100%" height="auto" controls>
                {" "}
                <source src={Video} type="video/mp4" /> Your browser does not
                support the video tag.{" "}
              </video>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-primary rounded-1"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        {/* <div className="row">
          <div className="col-md-6 mt-5">
            <div class="card home-card">
              <div class="home-card-image">
                <img src={CardImage1} />
              </div>
              <div class="home-card-text">
                <h2 class="home-card-title">Buy Tech</h2>
                <p class="home-card-body">
                  Explore our wide range of business-grade laptops, desktops,
                  printers, networking equipment, software, and office supplies
                  – all from trusted brands and available for fast delivery.
                  Competitive pricing for B2B and public sector buyers.
                </p>
              </div>
              <div class="home-card-price">Shop Now</div>
            </div>
          </div>
          <div className="col-md-6 mt-5">
            <div class="card home-card">
              <div class="home-card-image">
                <img src={CardImage2} />
              </div>
              <div class="home-card-text">
                <h2 class="home-card-title">Managed IT</h2>
                <p class="home-card-body">
                  Keep your business running smoothly with 24/7 monitoring,
                  expert support, cybersecurity, cloud solutions, and IT cost
                  optimisation – tailored to your needs. From small businesses
                  to large government departments, we deliver reliable,
                  compliant IT services.
                </p>
              </div>
              <Link to={'/managed-it'}>
              <div class="home-card-price">Learn More</div></Link>
            </div>
          </div>
        </div> */}

        <div className="row">
          <div className="col-md-6 mb-4">
            <div class="hm-task d-flex flex-column justify-content-between text-center w-100" draggable="true">
              <h2 class="text-blue">Buy Tech</h2>
              <p class="home-card-body">
                Explore our wide range of business-grade laptops, desktops,
                printers, networking equipment, software, and office supplies –
                all from trusted brands and available for fast delivery.
                Competitive pricing for B2B and public sector buyers.
              </p>
              <div className="mt-auto">
              <Link to={"https://shop.ruposhi.co.uk/"} target="_blank">
                <button className="hm-task-btn">Shop now</button>
              </Link>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div class="hm-task d-flex flex-column justify-content-between text-center w-100" draggable="true">
              <h2 class="text-blue">Managed IT</h2>
              <p class="home-card-body">
                Keep your business running smoothly with 24/7 monitoring, expert
                support, cybersecurity, cloud solutions, and IT cost
                optimisation – tailored to your needs. From small businesses to
                large government departments, we deliver reliable, compliant IT
                services.
              </p>

              <div className="mt-auto">
              <Link to={"/services"}>
                <button className="hm-task-btn">Learn More</button>
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home_Component;

// <div class="container-fluid home-page-header mb-5 py-5">
//       <div class="container text-start">
//         <h1 class="display-3 mb-3" style={{ color: "#6383e8" }}>
//           "Your Complete IT & Office Solutions Partner – Trusted by Business &
//           Government"
//         </h1>
//         <p className="text-white">
//           Official Crown Commercial Service Marketplace Supplier
//         </p>
//         <nav aria-label="breadcrumb animated slideInDown">
//           <ol class="breadcrumb text-uppercase">
//             <li class="breadcrumb-item text-primary">
//               "From the latest business-grade hardware to expert managed IT
//               services – Ruposhi Global delivers everything you need to work
//               smarter, faster, and more securely, all under one roof."
//             </li>
//           </ol>
//         </nav>
//       </div>
//     </div>

//   <div className="container-fluid mb-5 m-0 p-0 position-relative">
//   {/* Video background */}
//   <video
//     className="w-100"
//     autoPlay
//     muted
//     loop
//     playsInline
//     style={{
//       objectFit: "cover",
//       height: "100vh", // full height
//     }}
//   >
//     <source src={Video} type="video/mp4" />
//     Your browser does not support the video tag.
//   </video>

//   {/* Overlay content */}
//   <div
//     className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
//     style={{
//       background: "linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5))", // dark overlay for readability
//     }}
//   >
//     <div className="container text-start text-white p-5">
//       <h1 className="display-3 mb-3" style={{ color: "#6383e8" }}>
//         Your Complete IT & Office Solutions Partner – Trusted by Business
//         & Government
//       </h1>
//       <p className="lead">
//         Official Crown Commercial Service Marketplace Supplier
//       </p>
//       <nav aria-label="breadcrumb" className="animated slideInDown">
//         <ol className="breadcrumb text-uppercase">
//           <li className="breadcrumb-item text-white">
//             From the latest business-grade hardware to expert managed IT
//             services – Ruposhi Global delivers everything you need to work
//             smarter, faster, and more securely, all under one roof.
//           </li>
//         </ol>
//       </nav>
//     </div>
//   </div>
// </div>
