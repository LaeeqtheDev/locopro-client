import React from "react";
import "./Companies.css";

const Companies = () => {
  return (
    <section className="c-wrapper">
      <div className="paddings innerWidth flexColCenter companies-container">
        <span className="secondaryText c-caption">
          Trusted by leading property and real estate groups
        </span>
        <div className="flexCenter c-logos">
          <img src="/prologis.png" alt="Prologis" />
          <img src="/tower.png" alt="Tower" />
          <img src="/equinix1.png" alt="Equinix" />
          <img src="/realty.png" alt="Realty" />
        </div>
      </div>
    </section>
  );
};

export default Companies;
