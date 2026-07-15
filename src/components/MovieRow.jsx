import MovieCard from "./MovieCard";
import "./MovieRow.css";

function MovieRow({ title, movies }) {
  return (
    <section className="movie-row">
      <div className="row-header">
        <h2>{title}</h2>
        <span className="see-more">
          See more <span className="arrow">›</span>
        </span>
      </div>

      <div className="movie-list">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default MovieRow;