import { useRef } from "react";
import { useFx, Bg3D } from "../../components/Fx3D";
import "./AboutCollege.css";

function AboutCollege() {
  const ref = useRef(null);
  useFx(ref);
  const features = ["Experienced Faculty", "Modern Laboratories", "Career Development", "Student Activities"];

  return (
    <section className="about-section sec3d" id="about" ref={ref}>
      <Bg3D />
      <div className="container about-container">
        <div className="about-image about-stage" data-r data-tilt>
          <div className="frame">
            <img src="/images/banners/college-campus.png" alt="College Campus" />
          </div>
          <div className="image-label">Excellence in Education</div>
          <span className="float-badge fb1">🎓</span>
          <span className="float-badge fb2">🏆</span>
          <span className="float-badge fb3">📚</span>
          <div className="cube3d" aria-hidden="true">
            <span>🎓</span><span>📚</span><span>🔬</span><span>🏆</span><span>💡</span><span>⚽</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag" data-r>ABOUT OUR COLLEGE</span>
          <h2 data-r style={{ "--i": 1 }}>Building a Better Future Through Quality Education</h2>
          <p data-r style={{ "--i": 2 }}>
            Our college provides quality education and a supportive learning environment for students.
            We focus on academic knowledge and practical skills.
          </p>
          <p data-r style={{ "--i": 3 }}>
            Our goal is to help students develop confidence, knowledge and the skills needed for their future careers.
          </p>
          <div className="about-features">
            {features.map((feature, i) => (
              <div className="feature-item tcard" key={feature} data-r data-tilt style={{ "--i": i + 3 }}>
                <span>✓</span>{feature}
              </div>
            ))}
          </div>
          <button className="about-button" data-r style={{ "--i": 8 }}>Learn More</button>
        </div>
      </div>
    </section>
  );
}

export default AboutCollege;
