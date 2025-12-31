import React, { useEffect, useState } from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "./card.css";
import { Link } from "react-router-dom";

const Cards = ({ movie }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchlist")) || [];
    } catch {
      return [];
    }
  });

  const isInWatchlist = movie && watchlist.includes(movie.id);

  const toggleWatchlist = (e) => {
    e.preventDefault();
    if (!movie || !movie.id) return;

    const updated = isInWatchlist
      ? watchlist.filter((id) => id !== movie.id)
      : [...watchlist, movie.id];

    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="cards">
        <SkeletonTheme color="#202020" highlightColor="#444">
          <Skeleton height={300} duration={2} />
        </SkeletonTheme>
      </div>
    );
  }

  if (!movie || !movie.poster_path || !movie.original_title) return null;

  return (
    <Link
      to={`/movie/${movie.id}`}
      style={{ textDecoration: "none", color: "white" }}
    >
      <div className="cards">
        <img
          className="cards__img"
          src={
            movie?.poster_path
              ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
              : "/fallback.jpg"
          }
          alt={movie?.original_title || "Movie Poster"}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/fallback.jpg";
          }}
        />
        <div className="cards__overlay">
          <div className="card__title">{movie.original_title}</div>
          <div className="card__runtime">
            {movie.release_date}
            <span className="card__rating">
              {movie.vote_average}
              <i className="fas fa-star" />
            </span>
          </div>
          <div className="card__description">
            {movie.overview ? movie.overview.slice(0, 118) + "..." : "No description available."}
          </div>
          <button
            className={`watchlist__btn ${isInWatchlist ? "on" : "off"}`}
            onClick={toggleWatchlist}
          >
            {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default Cards;




