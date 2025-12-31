import React, { useState } from "react";
import "./header.css";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../../theme/ThemeContext";

const Header = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  return (
    <div className="header">
      <div className="headerLeft">
        <Link to="/">
          <img
            className="header_icon"
            src="https://upload.wikimedia.org/wikipedia/commons/6/69/IMDB_Logo_2016.svg"
            alt="IMDb Logo"
          />
        </Link>
        <Link to="/movies/popular"><span>Popular</span></Link>
        <Link to="/movies/top-rated"><span>Top Rated</span></Link>
        <Link to="/movies/upcoming"><span>Upcoming</span></Link>
        <Link to="/watchlist"><span>Watchlist</span></Link>
        <Link to="/reviews/76600"><span>Reviews</span></Link>
        <Link to="/actor"><span>Actor Profile</span></Link>
      </div>

      <form className="headerSearch" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* ✅ Theme selector */}
      <div className="themeControls">
        <label htmlFor="themeSelect" style={{ marginRight: 8 }}>Theme:</label>
        <select
          id="themeSelect"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="auto">Auto</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="high-contrast">High Contrast</option>
        </select>
      </div>
    </div>
  );
};

export default Header;







