
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />

        <section className="how-section" id="how-it-works">
          <p className="section-label">HOW IT WORKS</p>

          <h2>
            From idea to insights.
            <br />
            Three simple steps.
          </h2>

          <div className="steps">
            <article>
              <span>01</span>
              <h3>Create your survey</h3>
              <p>Build your survey with questions that matter to your audience.</p>
            </article>

            <article>
              <span>02</span>
              <h3>Customize your design</h3>
              <p>Personalize colors, layouts and typography to match your brand.</p>
            </article>

            <article>
              <span>03</span>
              <h3>Collect feedback</h3>
              <p>Share your survey and gather meaningful responses.</p>
            </article>
          </div>
        </section>

        <section className="cta-section" id="get-started">
          <p className="section-label">READY TO BEGIN?</p>
          <h2>
            Make every
            <br />
            question count.
          </h2>

          <a href="mailto:hello@surveyflow.com" className="primary-button">
            Get Started ↗
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
