
import { useRef } from "react";
import { useFx, Bg3D } from "../../components/Fx3D";
import "./Facilities.css";

function Facilities() {
  const ref = useRef(null);
  useFx(ref);
  const facilities = [
    {
      icon: "📚",
      name: "Library",
      description:
        "A learning space with books and study resources.",
    },
    {
      icon: "💻",
      name: "Computer Labs",
      description:
        "Computer facilities for practical learning and programming.",
    },
    {
      icon: "🔬",
      name: "Laboratories",
      description:
        "Practical learning spaces for academic activities.",
    },
    {
      icon: "⚽",
      name: "Sports",
      description:
        "Sports and activities that encourage fitness and teamwork.",
    },
    {
      icon: "🏠",
      name: "Hostel",
      description:
        "Accommodation facilities for students.",
    },
    {
      icon: "🚌",
      name: "Transportation",
      description:
        "Transportation facilities for students and staff.",
    },
  ];

  return (
    <section className="facilities-section sec3d alt" id="facilities" ref={ref}>
      <Bg3D />
      <div className="container">

        <div className="facilities-heading" data-r>
          <span>CAMPUS FACILITIES</span>
          <h2>Facilities for Better Learning</h2>
          <p>
            Providing a supportive environment for
            learning, growth and student development.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div className="facility-card tcard" key={index} data-r data-tilt style={{ "--i": index }}>
              <div className="facility-icon pop">
                {facility.icon}
              </div>

              <div>
                <h3>{facility.name}</h3>
                <p>{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Facilities;
