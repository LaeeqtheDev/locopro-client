import React from "react";
import { HiLocationMarker } from "react-icons/hi";
import "./SearchBar.css";

const SearchBar = ({ filter, setFilter, onSearch }) => {
  return (
    <form
      className="search-bar"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSearch) onSearch();
      }}
    >
      <HiLocationMarker className="search-pin" size={24} aria-hidden="true" />
      <input
        placeholder="Area or type of home"
        aria-label="Search by area, city or type of home"
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <button className="button" type="submit">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
