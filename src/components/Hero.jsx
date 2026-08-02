function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <span className="hero-tag">
          ✈ Discover the world with Travel X
        </span>

        <h1>
          Your Journey Begins
          <span> With Us</span>
        </h1>

        <p>
          Explore beautiful destinations, enjoy memorable experiences,
          and create stories that stay with you forever.
        </p>

        <div className="hero-buttons">
          <a href="#packages" className="primary-btn">
            Explore Packages →
          </a>

          <a href="#destinations" className="secondary-btn">
            View Destinations
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>10K+</strong>
            <span>Happy Travelers</span>
          </div>

          <div>
            <strong>50+</strong>
            <span>Destinations</span>
          </div>

          <div>
            <strong>8+</strong>
            <span>Years Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;