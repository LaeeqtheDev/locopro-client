import React from "react";
import { Link } from "react-router-dom";
import { PuffLoader } from "react-spinners";
import PropertyCard from "../PropertyCard/PropertyCard";
import useProperties from "../../hooks/useProperties";
import "./Residencies.css";

const Residencies = () => {
  const { data, isError, isLoading } = useProperties();

  if (isError) {
    return (
      <div className="wrapper">
        <span>Error while fetching data</span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="wrapper flexCenter" style={{ height: "60vh" }}>
        <PuffLoader height="80" width="80" radius={1} color="#1f3e72" aria-label="puff-loading" />
      </div>
    );
  }

  return (
    <section id="residencies" className="r-wrapper">
      <div className="paddings innerWidth r-container">
        <div className="r-head">
          <h2 className="primaryText">Homes for sale now</h2>
          <Link to="/properties" className="r-all">
            See all {data.length} homes
          </Link>
        </div>
        <div className="home-grid">
          {data.slice(0, 8).map((card) => (
            <PropertyCard card={card} key={card.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Residencies;
