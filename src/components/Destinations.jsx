import { destinations } from "../data/travelData";

function Destinations() {
  return (
    <section className="section destinations" id="destinations">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">
            Popular Destinations
          </span>

          <h2 className="section-title">
            Explore The World With Us
          </h2>

          <p className="section-text">
            Choose your dream destination and enjoy a perfectly planned
            holiday experience.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <article
              className="destination-card"
              key={destination.id}
            >
              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="destination-overlay">
                <h3>{destination.name}</h3>

                <p>{destination.tours}</p>

                <a href="#packages">
                  Explore →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Destinations;