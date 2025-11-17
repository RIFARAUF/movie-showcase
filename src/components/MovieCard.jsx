import React from "react";

export default function MovieCard({ movie }) {
  return (
    <article className="card">
      <h3 className="movie-title">{movie.title}</h3>
      <p className="genre"><strong>Genre:</strong> {movie.genre}</p>
      <p className="why"><strong>Why I love it:</strong> {movie.why}</p>
    </article>
  );
}
