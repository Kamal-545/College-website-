import { Link } from "react-router-dom";
import "./Admissions.css";

const steps = [
  {
    title: "Register Online",
    text: "Create your application with basic details and choose your course and branch.",
  },
  {
    title: "Submit Documents",
    text: "Upload your mark sheets, ID proof and passport-size photograph.",
  },
  {
    title: "Merit & Counselling",
    text: "Shortlisted candidates are called for counselling and seat allotment.",
  },
  {
    title: "Confirm Admission",
    text: "Pay the admission fee and collect your student ID to complete enrolment.",
  },
];

const documents = [
  "10th and 12th mark sheets",
  "Transfer / Migration certificate",
  "Government ID proof",
  "Passport-size photographs",
  "Category certificate (if applicable)",
];

function Admissions() {
  return (
    <section className="admissions-section" id="admissions">
      <div className="container">

        <div className="admissions-heading">
          <span>ADMISSIONS OPEN</span>
          <h2>Begin Your Journey With Us</h2>
          <p>
            Follow a simple four-step process to secure your seat in
            B.Tech, MBA or MCA programs.
          </p>
        </div>

        <div className="admissions-layout">
          <ol className="admission-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="admission-documents">
            <h3>Documents Required</h3>
            <ul>
              {documents.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
            <Link to="/#contact" className="admission-button">
              Contact Admission Office
            </Link>
          </aside>
        </div>

      </div>
    </section>
  );
}

export default Admissions;
