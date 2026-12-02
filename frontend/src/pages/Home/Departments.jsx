
import { useRef } from "react";
import { useFx, Bg3D } from "../../components/Fx3D";
import "./Departments.css";

function Departments() {
  const ref = useRef(null);
  useFx(ref);
  const departments = [
    {
      icon: "💻",
      name: "Engineering",
      description:
        "Develop technical knowledge, engineering skills and practical experience.",
    },
    {
      icon: "📊",
      name: "Management",
      description:
        "Learn business management, leadership and professional skills.",
    },
    {
      icon: "🖥️",
      name: "Computer Applications",
      description:
        "Build knowledge in programming, software development and technology.",
    },
  ];

  return (
    <section className="departments-section sec3d" id="departments" ref={ref}>
      <Bg3D />
      <div className="container">

        <div className="departments-heading" data-r>
          <span>OUR DEPARTMENTS</span>
          <h2>Explore Our Departments</h2>
          <p>
            Discover learning opportunities and develop
            the skills needed for your future.
          </p>
        </div>

        <div className="departments-grid">
          {departments.map((department, index) => (
            <div className="department-card tcard" key={index} data-r data-tilt style={{ "--i": index }}>
              <div className="department-icon pop">
                {department.icon}
              </div>

              <h3>{department.name}</h3>

              <p>{department.description}</p>

              <a href="#contact">Contact Department →</a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Departments;
