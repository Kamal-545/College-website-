import { useRef } from "react";
import { useFx, Bg3D, Count } from "../../components/Fx3D";
import "./CollegeStats.css";

function CollegeStats() {
  const ref = useRef(null);
  useFx(ref);
  const stats = [
    { number: "25+", label: "Years of Excellence" },
    { number: "5000+", label: "Students" },
    { number: "200+", label: "Experienced Faculty" },
    { number: "20+", label: "Academic Programs" },
  ];

  return (
    <section className="stats-section sec3d alt" ref={ref}>
      <Bg3D />
      <div className="container">
        <div className="stats-heading" data-r>
          <span>OUR ACHIEVEMENTS</span>
          <h2>Our College at a Glance</h2>
          <p>Creating opportunities and building successful futures.</p>
        </div>
        <div className="stats-grid">
          {stats.map((item, i) => (
            <div className="stats-card tcard" key={item.label} data-r data-tilt style={{ "--i": i }}>
              <i className="ring" />
              <h3 className="pop"><Count value={item.number} /></h3>
              <p className="pop">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CollegeStats;
