import React, { useState } from "react";

const Navigation = ({ onSearch, onCategoryChange, selectedCategory }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const categories = ["All", "Technology", "Lifestyle", "Travel", "Food", "Fitness", "Nature"];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-primary">Article</span>
          <span className="logo-secondary">Hub</span>
        </div>
        
        <div className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#trending" className="nav-link">Trending</a>
          <a href="#featured" className="nav-link">Featured</a>
          <a href="#about" className="nav-link">About</a>
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
        </form>
      </div>

      <div className="category-filter">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => onCategoryChange && onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;

