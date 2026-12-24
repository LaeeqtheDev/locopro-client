import "./Hero.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
      <div className="hero-panel">
        <img className="hero-photo" src="/homes/hero.webp" alt="" width="1600" height="1000" fetchpriority="high" />
        <div className="hero-container">
          <h1>Find your perfect home in Lahore</h1>
          <p>Houses, apartments and villas for sale, with the full price on every one.</p>

          <div className="hero-search-card">
            <SearchBar filter={search} setFilter={setSearch} onSearch={() => handleSearch()} />
          </div>

          <div className="hero-areas">
            {popularAreas.map((area) => (
              <button key={area} type="button" className="hero-area-chip" onClick={() => handleSearch(area)}>
                {area}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
