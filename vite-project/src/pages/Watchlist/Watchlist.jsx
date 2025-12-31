import React, { useEffect, useState } from "react";
import Cards from "../../components/card/card";
import "./watchlist.css";

const Watchlist = () => {
  const [watchlistIds, setWatchlistIds] = useState([]);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlistIds(stored);
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      const promises = watchlistIds.map((id) =>
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`)
          .then((res) => res.json())
      );
      const results = await Promise.all(promises);
      setMovies(results.filter((m) => m && m.id)); // filter out failed fetches
    };

    if (watchlistIds.length > 0) {
      fetchMovies();
    } else {
      setMovies([]);
    }
  }, [watchlistIds]);

  return (
    <div className="movie__list">
      <h2 className="list__title">Your Watchlist</h2>
      <div className="list__cards">
        {movies.length > 0 ? (
          movies.map((movie) => <Cards key={movie.id} movie={movie} />)
        ) : (
          <div className="empty__watchlist">No movies in your watchlist yet.</div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;


