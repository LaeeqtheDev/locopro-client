import React from "react";
import "./GetStarted.css";

const GetStarted = () => {
  return (
    <div id="get-started" className="g-wrapper">
      <div className="paddings innerWidth g-container">
        <div className="flexColCenter inner-container">
          <span className="primaryText">Get started with LocoPro</span>
          <span className="secondaryText">
            Tell us what you're looking for and we'll send you the best price
            quotes for it.
            <br />
            Find your next home sooner.
          </span>
          <button className="button">
            <a
              href="mailto:adeelji525@gmail.com"
              style={{ color: "white", textDecoration: "none" }}
            >
              Get Started
            </a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
