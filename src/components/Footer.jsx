import "../App.css";

function Footer() {
  return (
    <footer className="footer" id="about">
      <a href="#" className="brand">
        <span className="brand-mark">S</span>
        SurveyFlow
      </a>

      <p>Make every question count.</p>

      <div className="footer-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#get-started">Get Started</a>
      </div>

      <span className="copyright">
        © {new Date().getFullYear()} SurveyFlow. All rights reserved.
      </span>
    </footer>
  );
}

export default Footer;