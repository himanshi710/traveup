import { packages } from "../data/travelData";

function Packages() {
  return (
    <section className="section packages-section" id="packages">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">
            Best Holiday Packages
          </span>

          <h2 className="section-title">
            Find Your Perfect Holiday
          </h2>

          <p className="section-text">
            Handpicked travel packages with comfortable stays,
            sightseeing and expert support.
          </p>
        </div>

        <div className="package-grid">
          {packages.map((item) => (
            <article className="package-card" key={item.id}>
              <div className="package-image">
                <img
                  src={item.image}
                  alt={item.name}
                />

                <span className="package-duration">
                  {item.duration}
                </span>
              </div>

              <div className="package-content">
                <div className="rating">
                  ★★★★★
                  <span> 4.9</span>
                </div>

                <h3>{item.name}</h3>

                <p className="package-location">
                  📍 {item.location}
                </p>

                <div className="package-bottom">
                  <div>
                    <small>Starting from</small>

                    <strong>{item.price}</strong>
                  </div>

                  <button className="primary-btn">
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;