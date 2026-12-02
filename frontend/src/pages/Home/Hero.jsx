import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaLaptopCode,
  FaDatabase,
  FaShieldAlt,
  FaCogs,
  FaBuilding,
  FaChartLine,
} from "react-icons/fa";
import "./Hero.css";

const branches = [
  { name: "Computer Science", Icon: FaLaptopCode },
  { name: "Data Science", Icon: FaDatabase },
  { name: "Cyber Security", Icon: FaShieldAlt },
  { name: "Mechanical", Icon: FaCogs },
  { name: "Civil", Icon: FaBuilding },
  { name: "Data Analyst", Icon: FaChartLine },
];

const headline = ["Building Knowledge,", "Creating Future Leaders"];

function Hero() {
  const navigate = useNavigate();
  const sceneRef = useRef(null);

  // The whole 3D scene leans toward the cursor
  const handleMove = (e) => {
    const el = sceneRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const el = sceneRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  let word = 0;

  return (
    <section
      className="hero3d"
      id="home"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="container hero3d-grid">
        <div className="hero3d-text">
          <h1>
            {headline.map((line) => (
              <span className="h-line" key={line}>
                {line.split(" ").map((w) => (
                  <span className="h-word" key={w} style={{ "--w": word++ }}>
                    {w}&nbsp;
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p>
            Discover quality education, modern facilities and opportunities to
            achieve your goals.
          </p>

          <div className="hero3d-actions">
            <button className="btn-3d" onClick={() => navigate("/#courses")}>
              Explore Courses
            </button>
            <Link to="/student-login" className="btn-ghost">
              Student Login
            </Link>
          </div>
        </div>

        {/* 3D scene: a ring of B.Tech branch panels turning above a grid floor */}
        <div className="scene" ref={sceneRef} aria-label="B.Tech branches">
          <div className="floor" />

          <div className="core">
            <img src="/images/logo/college-logo.png" alt="" />
          </div>

          <div className="tilt">
            <ul className="ring">
              {branches.map(({ name, Icon }, i) => (
                <li className="panel" key={name} style={{ "--i": i }}>
                  <Icon />
                  <h3>{name}</h3>
                  <p>B.Tech</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
