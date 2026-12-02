import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Departments", href: "/#departments" },
  { label: "Facilities", href: "/#facilities" },
  { label: "Gallery", href: "/#gallery" },
];

const importantLinks = [
  { label: "Student Login", href: "/student-login" },
];

const socials = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "LinkedIn", href: "#", Icon: FaLinkedinIn },
  { label: "X (Twitter)", href: "#", Icon: FaXTwitter },
  { label: "YouTube", href: "#", Icon: FaYoutube },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="f3d" aria-hidden="true">
        <i className="grid3d" /><i className="orb o1" /><i className="orb o2" />
        <i className="cube c1" /><i className="cube c2" /><i className="cube c3" /><i className="cube c4" />
      </div>
      <div className="container footer-grid">

        {/* About */}
        <div className="footer-col footer-about">
          <Link to="/" className="footer-logo">
            <img src="/images/logo/college-logo.png" alt="College Logo" />
            <div>
              <h3>COLLEGE</h3>
              <p>Excellence in Education</p>
            </div>
          </Link>

          <p className="footer-description">
            Providing quality education and a supportive learning
            environment to help students build knowledge, skills
            and confidence for their future careers.
          </p>

          <div className="footer-socials">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Important Links */}
        <div className="footer-col">
          <h4>Important Links</h4>
          <ul>
            {importantLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <FaMapMarkerAlt />
              <span>College Campus, Main Road, City, State - 000000</span>
            </li>
            <li>
              <FaPhoneAlt />
              <a href="tel:+910000000000">+91 00000 00000</a>
            </li>
            <li>
              <FaEnvelope />
              <a href="mailto:info@college.edu">info@college.edu</a>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© {year} College. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
