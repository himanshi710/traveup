function Testimonials() {
  const reviews = [
    {
      name: "Priya Sharma",
      place: "Delhi",
      text: "Our Nepal trip was beautifully planned. Hotels, transport and sightseeing were excellent.",
    },
    {
      name: "Rahul Verma",
      place: "Mumbai",
      text: "The Travel X team was very helpful. We enjoyed a comfortable and memorable Bali holiday.",
    },
    {
      name: "Anjali Singh",
      place: "Lucknow",
      text: "Great service and transparent pricing. I would definitely book my next trip with them.",
    },
  ];

  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">
            Customer Reviews
          </span>

          <h2 className="section-title">
            What Our Travelers Say
          </h2>
        </div>

        <div className="testimonial-grid">
          {reviews.map((review) => (
            <article
              className="testimonial-card"
              key={review.name}
            >
              <div className="quote">“</div>

              <p>{review.text}</p>

              <div className="review-user">
                <div className="user-avatar">
                  {review.name.charAt(0)}
                </div>

                <div>
                  <h4>{review.name}</h4>

                  <span>{review.place}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;