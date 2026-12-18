import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../App.css";

const features = [
  {
    number: "01",
    icon: "✳",
    title: "Effortless Creation",
    description:
      "Create structured surveys with an intuitive question editor.",
  },
  {
    number: "02",
    icon: "◈",
    title: "Custom Styling",
    description:
      "Customize colors, typography, layouts and the survey experience.",
  },
  {
    number: "03",
    icon: "⌘",
    title: "Live Preview",
    description:
      "See your survey take shape instantly as you make changes.",
  },
  {
    number: "04",
    icon: "↗",
    title: "Smart Logic",
    description:
      "Guide respondents through personalized survey journeys.",
  },
];

function Features() {
    const sectionRef = useRef(null);

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(".feature-card", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: undefined,
    });
  }, sectionRef);

  return () => ctx.revert();
}, []);
  return (
    <section className="features-section" id="features" ref={sectionRef}>      <div className="section-heading">
        <p className="section-label">OUR FEATURES</p>
        <h2>
          Everything you need.
          <br />
          <span>Nothing you don't.</span>
        </h2>
        <p>
          Thoughtful tools that make creating and customizing surveys effortless.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <div className="feature-top">
              <span className="feature-icon">{feature.icon}</span>
              <span className="feature-number">{feature.number}</span>
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="feature-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Features;
