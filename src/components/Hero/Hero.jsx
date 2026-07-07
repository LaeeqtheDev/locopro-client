import "./Hero.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";
import SearchBar from "../SearchBar/SearchBar";

const popularAreas = ["DHA", "Gulberg", "Model Town", "Johar Town"];

const Hero = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (value) => {
    navigate("/properties", { state: { filter: value ?? search } });
  };

  return (
    <section className="hero-wrapper">
      <div className="hero-overlay" />
      <div className="paddings innerWidth hero-container">
        <span className="hero-eyebrow">Lahore's property marketplace</span>
        <h1>Find your perfect home</h1>
        <p>Search houses, apartments, and plots for sale across Lahore.</p>

        <div className="hero-search-card">
          <SearchBar filter={search} setFilter={setSearch} onSearch={() => handleSearch()} />
        </div>

        <div className="flexCenter hero-areas">
          <span className="hero-areas-label">Popular areas:</span>
          {popularAreas.map((area) => (
            <button
              key={area}
              className="hero-area-chip"
              onClick={() => handleSearch(area)}
            >
              {area}
            </button>
          ))}
        </div>

        <div className="flexCenter hero-stats">
          <div className="flexColCenter hero-stat">
            <span>
              <CountUp start={0} end={250} duration={2} />+
            </span>
            <span className="secondaryText">Properties Listed</span>
          </div>
          <div className="flexColCenter hero-stat">
            <span>
              <CountUp start={0} end={40} duration={2} />+
            </span>
            <span className="secondaryText">Areas Covered</span>
          </div>
          <div className="flexColCenter hero-stat">
            <span>
              <CountUp start={0} end={1200} duration={2} />+
            </span>
            <span className="secondaryText">Happy Buyers</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
