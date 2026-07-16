import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import Footer from "../components/Footer";
import tvshows from "../data/tvshows";

function TvShows() {
  return (
    <>
      <Navbar />

      <div style={{ paddingTop: "90px" }}>
        {tvshows.map((section, index) => (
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

export default TvShows;