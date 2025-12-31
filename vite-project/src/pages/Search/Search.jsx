import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Cards from "../../components/card/card"; // ✅ Make sure this path is correct
import './search.css';

const Search = () => {
  const [results, setResults] = useState([]);
  const { search } = useLocation();
  const query = new URLSearchParams(search).get("q");

  useEffect(() => {
    if (query) {
      fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`)
        .then((res) => res.json())
        .then((data) => setResults(data.results || []))
        .catch((err) => console.error("Search fetch error:", err));
    }
  }, [query]);

  return (
    <div className="movie__list">
      <h2 className="list__title">Search Results for "{query}"</h2>
      <div className="list__cards">
        {results.length > 0 ? (
          results.map((movie) => (
            <Cards key={movie.id} movie={movie} />
          ))
        ) : (
          <p>No results found.</p>
        )}
      </div>
    </div>
  );
};

export default Search;

