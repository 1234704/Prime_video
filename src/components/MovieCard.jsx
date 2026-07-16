import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>
          {movie.year} • {movie.duration}
        </p>

        <span className="rating">{movie.rating}</span>

        <p className="description">{movie.description}</p>
      </div>
    </div>
  );
}

export default MovieCard;