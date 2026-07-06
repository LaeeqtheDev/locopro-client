import React from 'react'
import { HiLocationMarker } from 'react-icons/hi'

const SearchBar = ({ filter, setFilter, onSearch }) => {
  return (
    <div className="flexCenter search-bar">
      <HiLocationMarker color="var(--blue)" size={25} />
      <input
        placeholder="Search by title/city/country..."
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch && onSearch()}
      />
      <button className="button" onClick={() => onSearch && onSearch()}>
        Search
      </button>
    </div>
  )
}

export default SearchBar
