import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { label: "Home", to: "/", id: "home" },
  { label: "About", to: "/#about", id: "about" },
  { label: "Departments", to: "/#departments", id: "departments" },
  { label: "Facilities", to: "/#facilities", id: "facilities" },
  { label: "Gallery", to: "/#gallery", id: "gallery" },
  { label: "Contact", to: "/#contact", id: "contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);
  const { pathname } = useLocation();

  const onHome = pathname === "/";
  const onLogin = pathname === "/student-login";
  const closeMenu = () => setMenuOpen(false);

  // Highlight the section currently visible on the home page
  useEffect(() => {
    if (!onHome) return;

    const updateActive = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      let current = "home";
      if (atBottom) {
        current = "contact";
      } else {
        navLinks.forEach(({ id }) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 140) current = id;
        });
      }
      setActiveId(current);
    };

    const frame = requestAnimationFrame(updateActive);
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActive);
    };
  }, [onHome]);

  // Compact the bar after the page starts scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 3D tilt: the bar leans toward the cursor and a gold glow follows it
  const handleMove = (e) => {
    const bar = barRef.current;
    if (!bar) return;
    const r = bar.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    bar.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    bar.style.setProperty("--ry", `${(x * 4).toFixed(2)}deg`);
    bar.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const bar = barRef.current;
    if (!bar) return;
    bar.style.setProperty("--rx", "0deg");
    bar.style.setProperty("--ry", "0deg");
    bar.style.setProperty("--gx", "50%");
  };

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-stage">
        <div
          className="navbar-bar"
          ref={barRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          {/* College Logo */}
          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-coin">
              <img src="/images/logo/college-logo.png" alt="College Logo" />
            </span>
            <span className="brand-text">
              <strong>COLLEGE</strong>
              <small>Excellence in Education</small>
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
          >
            <span />
            <span />
            <span />
          </button>

          {/* Navigation */}
          <nav id="site-nav" className={`nav-links ${menuOpen ? "active" : ""}`}>
            {navLinks.map(({ label, to, id }) => {
              const isActive = onHome && activeId === id;
              return (
                <Link
                  key={id}
                  to={to}
                  onClick={closeMenu}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className="nl-inner">
                    <span className="nl-face nl-front">{label}</span>
                    <span className="nl-face nl-back" aria-hidden="true">
                      {label}
                    </span>
                  </span>
                </Link>
              );
            })}

            <Link
              to="/student-login"
              className={`nav-cta ${onLogin ? "active" : ""}`}
              onClick={closeMenu}
            >
              Student Login
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
