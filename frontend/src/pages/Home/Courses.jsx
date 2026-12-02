
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";


const btechBranches = [
  {
    name: "Data Science",
    icon: "📈",
    description:
      "Learn to collect, model and interpret large data sets to support smart decisions.",
    focus: ["Machine Learning", "Statistics", "Big Data"],
    careers: "Data Scientist, ML Engineer",
  },
  {
    name: "Cyber Security",
    icon: "🔐",
    description:
      "Protect networks, systems and data from digital threats and attacks.",
    focus: ["Network Security", "Ethical Hacking", "Cryptography"],
    careers: "Security Analyst, Penetration Tester",
  },
  {
    name: "Computer Science",
    icon: "💻",
    description:
      "Build strong foundations in programming, algorithms and software development.",
    focus: ["Algorithms", "Software Engineering", "Operating Systems"],
    careers: "Software Developer, System Architect",
  },
  {
    name: "Mechanical Engineering",
    icon: "⚙️",
    description:
      "Design, analyse and manufacture machines and mechanical systems.",
    focus: ["Thermodynamics", "Machine Design", "Manufacturing"],
    careers: "Design Engineer, Production Engineer",
  },
  {
    name: "Civil Engineering",
    icon: "🏗️",
    description:
      "Plan and construct buildings, roads, bridges and other infrastructure.",
    focus: ["Structural Design", "Surveying", "Construction Management"],
    careers: "Site Engineer, Structural Designer",
  },
  {
    name: "Data Analytics",
    icon: "📊",
    description:
      "Turn raw data into clear insights using databases, reports and visualisation tools.",
    focus: ["SQL & Databases", "Data Visualisation", "Business Intelligence"],
    careers: "Data Analyst, BI Developer",
  },
];

const mbaBranches = [
  {
    name: "Finance",
    icon: "💰",
    description: "Financial management, investment and corporate finance.",
    focus: ["Investment", "Accounting", "Risk"],
    careers: "Financial Analyst, Banker",
  },
  {
    name: "Marketing",
    icon: "📣",
    description: "Brand building, market research and digital marketing.",
    focus: ["Branding", "Digital Marketing", "Sales"],
    careers: "Marketing Manager, Brand Executive",
  },
  {
    name: "Human Resources",
    icon: "🤝",
    description: "Talent management, leadership and organisational behaviour.",
    focus: ["Recruitment", "Training", "Policy"],
    careers: "HR Manager, Talent Partner",
  },
];

const mcaBranches = [
  {
    name: "Software Development",
    icon: "🧑‍💻",
    description: "Full-stack development, databases and software design.",
    focus: ["Web Development", "Databases", "Testing"],
    careers: "Full-Stack Developer, Software Engineer",
  },
  {
    name: "AI & Machine Learning",
    icon: "🤖",
    description: "Build intelligent applications using modern AI techniques.",
    focus: ["Deep Learning", "Python", "NLP"],
    careers: "AI Engineer, ML Developer",
  },
  {
    name: "Cloud Computing",
    icon: "☁️",
    description: "Deploy and manage scalable applications on the cloud.",
    focus: ["DevOps", "Virtualisation", "Cloud Security"],
    careers: "Cloud Engineer, DevOps Engineer",
  },
];

function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: 1,
      name: "B.Tech",
      fullName: "Bachelor of Technology",
      duration: "4 Years",
      eligibility: "10+2 with Mathematics and Physics",
      description:
        "Develop technical knowledge, practical skills and problem-solving abilities for engineering careers.",
      icon: "💻",
      branches: btechBranches,
    },
    {
      id: 2,
      name: "MBA",
      fullName: "Master of Business Administration",
      duration: "2 Years",
      eligibility: "Bachelor's Degree",
      description:
        "Learn business management, leadership, finance and decision-making skills.",
      icon: "📊",
      branches: mbaBranches,
    },
    {
      id: 3,
      name: "MCA",
      fullName: "Master of Computer Applications",
      duration: "2 Years",
      eligibility: "Bachelor's Degree with required Mathematics background",
      description:
        "Build advanced knowledge in programming, software development and computer applications.",
      icon: "🖥️",
      branches: mcaBranches,
    },
  ];

  // Close popup with Esc and lock page scroll while it is open
  useEffect(() => {
    if (!selectedCourse) return;
    const onKey = (e) => e.key === "Escape" && setSelectedCourse(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedCourse]);

  return (
    <section className="courses-section" id="courses">
      <div className="container">

        <div className="courses-heading">
          <span>OUR ACADEMIC PROGRAMS</span>
          <h2>Explore Our Courses</h2>
          <p>
            Choose the right course to build your knowledge
            and achieve your career goals.
          </p>
        </div>

        <div className="courses-grid">
          {courses.map((course) => (
            <div className="course-card" key={course.id}>

              <div className="course-icon">
                {course.icon}
              </div>

              <h3>{course.name}</h3>

              <h4>{course.fullName}</h4>

              <p className="course-description">
                {course.description}
              </p>

              <div className="course-info">
                <p>
                  <strong>Duration:</strong> {course.duration}
                </p>

                <p>
                  <strong>Eligibility:</strong> {course.eligibility}
                </p>
              </div>

              <button
                className="course-button"
                onClick={() => setSelectedCourse(course)}
              >
                View Course Details
              </button>

            </div>
          ))}
        </div>

      </div>
      {selectedCourse && (
        <div
          className="course-modal-overlay"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="course-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCourse.name} course details`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="course-modal-header">
              <div>
                <h3>{selectedCourse.name} Branches</h3>
                <p>
                  {selectedCourse.fullName} • {selectedCourse.duration}
                </p>
              </div>
              <button
                className="course-modal-close"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="course-modal-body">
              <p className="course-modal-eligibility">
                <strong>Eligibility:</strong> {selectedCourse.eligibility}
              </p>

              <div className="branch-grid">
                {selectedCourse.branches.map((branch) => (
                  <div className="branch-card" key={branch.name}>
                    <div className="branch-icon">{branch.icon}</div>
                    <h4>{branch.name}</h4>
                    <p>{branch.description}</p>

                    <div className="branch-tags">
                      {branch.focus.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <p className="branch-careers">
                      <strong>Careers:</strong> {branch.careers}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-modal-footer">
              <Link
                to="/#admissions"
                className="course-button course-modal-apply"
                onClick={() => setSelectedCourse(null)}
              >
                How to Apply
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Courses;
