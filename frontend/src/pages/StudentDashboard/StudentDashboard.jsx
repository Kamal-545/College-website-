import { useRef } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { useFx, Bg3D } from "../../components/Fx3D";
import "./StudentDashboard.css";

// demo data – replace with your backend response
const tiles = [
  { icon: "📅", value: "92%", label: "Attendance" },
  { icon: "🎯", value: "8.4", label: "Current CGPA" },
  { icon: "📝", value: "3", label: "Assignments Due" },
  { icon: "📚", value: "6", label: "Subjects" },
];
const timetable = [
  ["09:00", "Data Structures", "Room 204"],
  ["10:00", "Database Systems", "Lab 2"],
  ["11:30", "Web Technologies", "Room 108"],
  ["02:00", "Mathematics", "Room 301"],
];
const links = [
  { icon: "📖", label: "Library" }, { icon: "📢", label: "Notices" },
  { icon: "🗓️", label: "Events" }, { icon: "💬", label: "Support" },
];

function StudentDashboard() {
  const ref = useRef(null);
  useFx(ref);
  const navigate = useNavigate();
  const id = sessionStorage.getItem("studentId");
  if (!id) return <Navigate to="/student-login" replace />;

  const name = id.includes("@") ? id.split("@")[0] : id;
  const signOut = () => { sessionStorage.removeItem("studentId"); navigate("/student-login"); };

  return (
    <>
      <Navbar />
      <main className="dash sec3d" ref={ref}>
        <Bg3D />
        <div className="container">
          <div className="dash-head tcard" data-r data-tilt>
            <div className="pop">
              <span className="dash-tag">STUDENT DASHBOARD</span>
              <h1>Welcome, {name}!</h1>
              <p>Signed in as {id}</p>
            </div>
            <button className="dash-out" onClick={signOut}>Sign out</button>
          </div>

          <div className="dash-tiles">
            {tiles.map((t, i) => (
              <div className="tcard dash-tile" key={t.label} data-r data-tilt style={{ "--i": i }}>
                <span className="t-icon pop">{t.icon}</span>
                <h3 className="pop">{t.value}</h3>
                <p>{t.label}</p>
              </div>
            ))}
          </div>

          <div className="dash-cols">
            <div className="tcard dash-card" data-r data-tilt>
              <h3 className="pop">Today&apos;s Timetable</h3>
              {timetable.map(([time, sub, room]) => (
                <div className="slot" key={time}>
                  <b>{time}</b><span>{sub}</span><em>{room}</em>
                </div>
              ))}
            </div>
            <div className="tcard dash-card" data-r data-tilt style={{ "--i": 2 }}>
              <h3 className="pop">Quick Links</h3>
              <div className="quick">
                {links.map((l) => (
                  <button key={l.label} type="button"><span>{l.icon}</span>{l.label}</button>
                ))}
              </div>
              <Link to="/" className="dash-home">← Back to Home</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default StudentDashboard;
