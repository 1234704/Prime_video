import "./PreviewModal.css";
import { FaPlus, FaPlay } from "react-icons/fa";

function PreviewModal({ movie }) {
  return (
    <div className="preview">

      <img
        src={movie.image}
        alt={movie.title}
        className="preview-img"
      />

      <div className="preview-body">

        <h2>{movie.title}</h2>

        <button className="watch-btn">
          <FaPlay />
          Watch Now
        </button>

        <div className="preview-icons">
          <button className="circle">
            <FaPlus />
          </button>
        </div>

        <div className="movie-info">
          <span>{movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.duration}</span>
        </div>

        <p>{movie.description}</p>

      </div>

    </div>
  );
}

export default PreviewModal;