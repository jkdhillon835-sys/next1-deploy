import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './review.css'

const Review = () => {
  const { id } = useParams();
  const [reviews, setReviews] = useState([]);
  const [draft, setDraft] = useState(() => localStorage.getItem(`draft-${id}`) || "");

  useEffect(() => {
    fetch(`/api/reviews/${id}`) // replace with your backend
      .then((res) => res.json())
      .then(setReviews);
  }, [id]);

  useEffect(() => {
    localStorage.setItem(`draft-${id}`, draft);
  }, [draft, id]);

  const submitReview = () => {
    const optimistic = { text: draft, id: Date.now() };
    setReviews((prev) => [optimistic, ...prev]);
    setDraft("");

    fetch(`/api/reviews/${id}`, {
      method: "POST",
      body: JSON.stringify(optimistic),
      headers: { "Content-Type": "application/json" },
    });
  };

  return (
    <div className="review__section">
      <h2>Reviews</h2>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Write your review..."
      />
      <button onClick={submitReview}>Submit</button>
      <ul>
        {reviews.map((r) => (
          <li key={r.id}>{r.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default Review;
