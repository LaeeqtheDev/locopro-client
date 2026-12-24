import React from "react";
import "./GetStarted.css";

const GetStarted = () => {
  return (
    <div id="get-started" className="g-wrapper">
      <div className="paddings innerWidth g-container">
        <div className="flexColCenter inner-container">
          <h2 className="primaryText">Tell us what you need</h2>
          <span className="secondaryText">
            Tell us what you're looking for and we'll send you the best price
            quotes for it.
            <br />
            Find your next home sooner.
          </span>
          <a className="button" href="mailto:adeelji525@gmail.com">
            Get started
          </a>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
