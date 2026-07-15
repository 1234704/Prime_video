import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import movieData from "../data/movies";
import "../App.css";

function Home() {
  return (
    <>
      <Navbar />

      <div style={{ marginTop: "90px" }}>
        {movieData.map((section, index) => (
          <MovieRow
            key={index}
            title={section.category}
            movies={section.movies}
          />
        ))}
      </div>
    </>
  );
}

export default Home;