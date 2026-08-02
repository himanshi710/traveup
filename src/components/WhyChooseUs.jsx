function WhyChooseUs() {
  const features = [
    {
      icon: "✈️",
      title: "Best Packages",
      text: "Carefully designed travel packages for every type of traveler.",
    },
    {
      icon: "💰",
      title: "Best Price",
      text: "Get memorable travel experiences at affordable prices.",
    },
    {
      icon: "🛡️",
      title: "Safe Travel",
      text: "Your bookings and travel plans are handled with care.",
    },
    {
      icon: "📞",
      title: "24/7 Support",
      text: "Our travel experts are always ready to help you.",
    },
  ];

  return (
    <section className="section why-section" id="about">
      <div className="container">
        <div className="why-layout">
          <div className="why-image">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80"
              alt="Travel adventure"
            />
          </div>

          <div className="why-content">
            <span className="section-tag">
              Why Choose Travel X
            </span>

            <h2 className="section-title">
              We Make Every Journey Special
            </h2>

            <p>
              From choosing the destination to returning home,
              our travel experts help you at every step.
            </p>

            <div className="features-grid">
              {features.map((feature) => (
                <div
                  className="feature-card"
                  key={feature.title}
                >
                  <div className="feature-icon">
                    {feature.icon}
                  </div>

                  <div>
                    <h3>{feature.title}</h3>

                    <p>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;