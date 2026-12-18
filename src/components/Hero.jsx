
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../App.css";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-tag, .hero-title, .hero-description, .hero-actions", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: "power3.out",
      });

      gsap.from(".preview-card", {
        y: 55,
        opacity: 0,
        duration: 1.1,
        delay: 0.6,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-content">
        <div className="hero-tag">
          <span className="status-dot"></span>
          THE SMARTER WAY TO COLLECT FEEDBACK
        </div>

        <h1 className="hero-title">
          Ask better.
          <br />
          <span>Understand more.</span>
        </h1>

        <p className="hero-description">
          Create beautiful surveys, collect meaningful feedback,
          and turn every response into an opportunity to grow.
        </p>

        <div className="hero-actions">
          <a href="#get-started" className="primary-button">
            Start building <span>↗</span>
          </a>
          <a href="#features" className="secondary-button">
            Explore features <span>↓</span>
          </a>
        </div>

        <div className="hero-note">
          <span>✓</span> Simple to create
          <span>✓</span> Easy to customize
          <span>✓</span> Built for insights
        </div>
      </div>

      <div className="hero-visual">
        <div className="preview-glow"></div>
        <div className="preview-card">
          <div className="preview-top">
            <span className="preview-logo">S</span>
            <span>Customer Feedback</span>
            <span className="preview-menu">•••</span>
          </div>

          <div className="preview-progress">
            <span></span>
          </div>

          <div className="preview-body">
            <p className="preview-step">QUESTION 01 OF 04</p>
            <h3>How was your experience with us?</h3>
            <p className="preview-subtitle">
              Your feedback helps us improve.
            </p>

            <div className="preview-option selected">
              <span>😊</span> Excellent
              <span className="option-check">✓</span>
            </div>
            <div className="preview-option"><span>🙂</span> Good</div>
            <div className="preview-option"><span>😐</span> Average</div>
            <div className="preview-option"><span>🙁</span> Needs improvement</div>

            <button className="preview-submit">Continue <span>→</span></button>
          </div>
        </div>

        <div className="floating-note">
          <span className="floating-icon">✦</span>
          <div>
            <strong>Feedback received!</strong>
            <small>Your insights matter.</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
