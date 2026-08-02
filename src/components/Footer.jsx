function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="footer-logo">
              Travel<span>X</span>
            </a>

            <p>
              Making travel easy, comfortable and memorable
              with customized holiday packages.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#destinations">Destinations</a>
            <a href="#packages">Packages</a>
            <a href="#about">About Us</a>
          </div>

          <div>
            <h3>Popular Tours</h3>

            <a href="#packages">Nepal Tour</a>
            <a href="#packages">Bhutan Tour</a>
            <a href="#packages">Bali Tour</a>
            <a href="#packages">Dubai Tour</a>
          </div>

          <div>
            <h3>Contact</h3>

            <p>📞 +91 99999 99999</p>
            <p>✉️ info@travelx.com</p>
            <p>📍 New Delhi, India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Travel X. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;