import { Link } from "react-router-dom";
import "../assets/css/footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* Main Footer Content */}
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-col brand">
          <h3>HomeServeX</h3>
          <p>
            HomeServeX connects customers with trusted service providers for
            home maintenance, repairs, and professional services — fast,
            reliable, and secure.
          </p>
          <a href="#" className="read-more">
            Learn more →
          </a>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Electricians</li>
            <li>Plumbers</li>
            <li>Cleaning Services</li>
            <li>Home Repairs</li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Our Team</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>

            <li>
              <Link to="./help">Help Center</Link>
            </li>

            <li>
              <Link to="./safety">Safety Guidelines</Link>
            </li>

            <li>
              <Link to="./terms">Terms & Conditions</Link>
            </li>

            <li>
              <Link to="./privacy">Privacy Policy</Link>
            </li>

          </ul>
        </div>

        {/* Social */}
        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
            <li>LinkedIn</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © 2026 HomeServeX. All rights reserved.
        </p>
        <div className="footer-links">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Compliances</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;