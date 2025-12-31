import React, { useEffect, useState } from "react";
import "./movie.css";
import { useParams } from "react-router-dom";
import Cards from "../card/card";

const MovieList = () => {
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { type } = useParams();

  useEffect(() => {
    getData();
  }, [type]);

  const getData = () => {
    setLoading(true);

    const endpointMap = {
      "popular": "popular",
      "top-rated": "top_rated",
      "upcoming": "upcoming"
    };

    const endpoint = endpointMap[type] || "popular";

    fetch(`https://api.themoviedb.org/3/movie/${endpoint}?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`)
      .then((res) => res.json())
      .then((data) => {
        setMovieList(data.results || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setMovieList([]);
        setLoading(false);
      });
  };

  return (
    <div className="movie__list">
      <h2 className="list__title">{(type || "popular").replace("-", " ").toUpperCase()}</h2>
      {loading ? (
        <div className="loading__message">Loading movies...</div>
      ) : movieList.length > 0 ? (
        <div className="list__cards">
          {movieList.map((movie) => (
            <Cards key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty__message">No movies found in this category.</div>
      )}
    </div>
  );
};

export default MovieList;

