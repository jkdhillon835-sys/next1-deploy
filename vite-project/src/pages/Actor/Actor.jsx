import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Cards from "../../components/card/card";
import "./actor.css";

const Actor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actor, setActor] = useState(null);
  const [credits, setCredits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actorQuery, setActorQuery] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchActor = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/person/${id}?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`
        );
        const data = await res.json();
        setActor(data);
      } catch (err) {
        console.error("Failed to load actor profile:", err);
      }
    };

    const fetchCredits = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=4e44d9029b1270a757cddc766a1bcb63`
        );
        const data = await res.json();
        const filtered = (data.cast || []).filter(
          (movie) => movie.poster_path && movie.title
        );
        setCredits(filtered);
      } catch (err) {
        console.error("Failed to load filmography:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchActor();
    fetchCredits();
  }, [id]);

  const handleActorSearch = async (e) => {
    e.preventDefault();
    if (!actorQuery.trim()) return;

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/person?api_key=4e44d9029b1270a757cddc766a1bcb63&query=${encodeURIComponent(actorQuery)}`
      );
      const data = await res.json();

      if (data.results && data.results.length > 0) {
        navigate(`/actor/${data.results[0].id}`);
        setActorQuery("");
      } else {
        alert("No actor found.");
      }
    } catch (err) {
      console.error("Actor search failed:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="actor__profile">
      {/* ✅ Actor search bar */}
      <form onSubmit={handleActorSearch} className="actor__searchbar">
        <input
          type="text"
          placeholder="Search actor..."
          value={actorQuery}
          onChange={(e) => setActorQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {!id && (
        <div className="empty__message">
          Please search for an actor above.
        </div>
      )}

      {actor && (
        <div className="actor__header">
          <img
            className="actor__img"
            src={
              actor?.profile_path
                ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                : "/fallback.jpg"
            }
            alt={actor?.name || "Actor"}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/fallback.jpg";
            }}
          />
          <div>
            <h2>{actor.name}</h2>
            <p>{actor.biography || "No biography available."}</p>
          </div>
        </div>
      )}

      {id && (
        <>
          <h3>Filmography</h3>
          {loading ? (
            <div className="loading__message">Loading filmography...</div>
          ) : credits.length > 0 ? (
            <div className="list__cards">
              {credits.map((movie) => (
                <Cards key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="empty__message">No filmography found.</div>
          )}
        </>
      )}
    </div>
  );
};

export default Actor;






