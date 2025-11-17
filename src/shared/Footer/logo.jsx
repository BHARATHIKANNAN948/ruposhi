import React from "react";
import "./index.css";
import partnerImg01 from "../../assets/img/Scroll imges/partners/Acronis-logo.svg";
import partnerImg02 from "../../assets/img/Scroll imges/partners/Amazon_Web_Services_Logo.svg.png";
import partnerImg03 from "../../assets/img/Scroll imges/partners/CCS_2935_Supplier_AW_300dpi.png";
import partnerImg04 from "../../assets/img/Scroll imges/partners/OLED-logo_BK.png";
import partnerImg05 from "../../assets/img/Scroll imges/partners/Webroot-logo-global-icon-color.svg";
import partnerImg06 from "../../assets/img/Scroll imges/partners/avepoint-logo-png_seeklogo-349766.png";
import partnerImg07 from "../../assets/img/Scroll imges/partners/hpe_greenlake_grn_pos_rgb.svg";
import partnerImg08 from "../../assets/img/Scroll imges/partners/ibm.svg";
import partnerImg09 from "../../assets/img/Scroll imges/partners/idB0Z0jZ1G_logos.png";
import partnerImg10 from "../../assets/img/Scroll imges/partners/introduction-to-destination-ai-for-partners.png";
import partnerImg11 from "../../assets/img/Scroll imges/partners/logo.png";
import partnerImg12 from "../../assets/img/Scroll imges/partners/microsoft-cloud-solution-provider-logo-png_seeklogo-487560.png";
import Certificate01 from "../../assets/img/Scroll imges/certificates/cyber-essentials-logo-png_seeklogo-527334.png";
import Certificate02 from "../../assets/img/Scroll imges/certificates/image copy.png";
import Certificate03 from "../../assets/img/Scroll imges/certificates/image.png";

const logos = [
  partnerImg01,
  partnerImg02,
  partnerImg03,
  partnerImg04,
  partnerImg05,
  partnerImg06,
];

const partner2 = [
  partnerImg07,
  partnerImg08,
  partnerImg09,
  partnerImg10,
  partnerImg11,
  partnerImg12,
];
const certificate = [Certificate02,Certificate01,Certificate03,partnerImg03];

function LogoSlider() {
  return (
    <div className="container">
      <h2 className="text-blue">Our Partners</h2>
      <div className="logo-slider">
        <div className="slide-track">
          {logos.concat(logos).map((logo, index) => (
            <div className="slide" key={index}>
              <img src={logo} alt={`logo-${index}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="logo-slider-part">
        <div className="slide-track-part">
          {partner2.concat(partner2).map((logo, index) => (
            <div className="slide-part" key={index}>
              <img src={logo} alt={`logo-${index}`} />
            </div>
          ))}
        </div>
      </div>

       <h2 className="text-blue mt-4">Certificates</h2>

      <div className="logo-slider-certificate">
        <div className="slide-track-certificate">
          {certificate.concat(certificate).map((logo, index) => (
            <div className="slide-certificate" key={index}>
              <img src={logo} alt={`logo-${index}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LogoSlider;
