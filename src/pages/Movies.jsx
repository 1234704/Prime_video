import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import Footer from "../components/Footer";
import moviesPage from "../data/moviesPage";

function Movies() {
  return (
    <>
      <Navbar />

      <div style={{ paddingTop: "90px" }}>
        {moviesPage.map((section, index) => (
          <MovieRow
            key={index}
            title={section.category}
            movies={section.movies}
          />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Movies;