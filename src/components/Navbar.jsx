
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="brand">
        <span className="brand-mark">S</span>
        SurveyFlow
      </a>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#about">About</a>
      </div>

      <a href="#get-started" className="nav-button">
        Get Started <span>↗</span>
      </a>
    </nav>
  );
}

export default Navbar;
