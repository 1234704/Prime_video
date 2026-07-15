import { useState } from "react";
import PreviewModal from "./PreviewModal";
import "./MovieCard.css";

function MovieCard({ movie }) {

  const [showPreview, setShowPreview] = useState(false);

  return (
    <div
      className="movie-card"
      onMouseEnter={() => setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
    >
      <img src={movie.image} alt={movie.title} />

      {showPreview && <PreviewModal movie={movie} />}
    </div>
  );
}

export default MovieCard;