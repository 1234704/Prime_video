import { Link } from "react-router-dom";
import {
  FaSearch,
  FaChevronDown,
  FaTh,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT */}

      <div className="nav-left">
        <img
          className="logo"
          src="https://m.media-amazon.com/images/G/01/digital/video/acquisition/logo/pv_logo_white._CB548637580_.png"
          alt="Prime Video"
        />

        {/* Landing Page */}
        <Link to="/">Landing</Link>

        {/* Prime Video Home */}
        <Link to="/home">Home</Link>
       <Link to="/movies">Movies</Link>

<Link to="/tvshows">TV Shows</Link> 
       
      </div>

      {/* RIGHT */}

      <div className="nav-right">
        <FaSearch className="icon" />

        <div className="language">
          <span>EN</span>

          <FaChevronDown />

          <div className="language-menu">
            <div className="language-grid">

              <a href="#">Bahasa Indonesia</a>
              <a href="#">Italiano</a>
              <a href="#">Suomi</a>
              <a href="#">العربية</a>
              <a href="#">한국어</a>

              <a href="#">Bahasa Melayu</a>
              <a href="#">Magyar</a>
              <a href="#">Svenska</a>
              <a href="#">हिन्दी</a>
              <a href="#">தமிழ்</a>

              <a href="#">Dansk</a>
              <a href="#">Nederlands</a>
              <a href="#">Türkçe</a>
              <a href="#">తెలుగు</a>
              <a href="#">ไทย</a>

              <a href="#">Deutsch</a>
              <a href="#">Norsk</a>
              <a href="#">Wikang Filipino</a>
              <a href="#">日本語</a>
              <a href="#">简体中文</a>

              <a href="#">English</a>
              <a href="#">Polski</a>
              <a href="#">Čeština</a>
              <a href="#">繁體中文</a>

              <a href="#">Español</a>
              <a href="#">Português (Brasil)</a>
              <a href="#">Ελληνικά</a>

              <a href="#">Español Latinoamérica</a>
              <a href="#">Português (Portugal)</a>
              <a href="#">Русский</a>

              <a href="#">Français</a>
              <a href="#">Română</a>
              <a href="#">עברית</a>

            </div>
          </div>
        </div>

        <FaTh className="icon" />

        <FaUserCircle className="profile" />

        <button className="join-btn">Join Prime</button>
      </div>
    </nav>
  );
}

export default Navbar;