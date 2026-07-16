import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import Footer from "../components/Footer";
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
      <Footer />
    </>
  );
}

export default Home;