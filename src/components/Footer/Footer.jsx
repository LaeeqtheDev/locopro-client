import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="f-wrapper">
      <div className="paddings innerWidth flexCenter f-container">
        <div className="flexColStart f-left">
          <img src="/logo.webp" alt="LocoPro" width={120} height={53} loading="lazy" />
          <span className="secondaryText">
            Our vision is to make everyone's
            <br />
            search for a place to live effortless.
          </span>
        </div>

        <div className="flexColStart f-right">
          <span className="primaryText">Information</span>
          <span className="secondaryText">47 Gulzeb Colony, Samanabad, Lahore</span>
          <div className="flexCenter f-menu">
            <Link to="/properties">Properties</Link>
            <a href="mailto:LOCOPRO@GMAIL.COM">Contact</a>
            <span>© {new Date().getFullYear()} LocoPro</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
