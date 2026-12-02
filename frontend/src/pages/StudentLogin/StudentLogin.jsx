import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash, FaUserGraduate, FaLock } from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./StudentLogin.css";

const features = [
  "View latest notices and announcements",
  "Stay updated with college events",
  "Open your student dashboard",
];

function StudentLogin() {
  const [form, setForm] = useState({ studentId: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [shake, setShake] = useState(false);
  const tiltRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const next = {};
    const id = form.studentId.trim();

    if (!id) next.studentId = "Student ID or email is required";
    else if (id.includes("@") && !/^\S+@\S+\.\S+$/.test(id))
      next.studentId = "Enter a valid email address";
    else if (!id.includes("@") && id.length < 4)
      next.studentId = "Student ID must be at least 4 characters";

    if (!form.password) next.password = "Password is required";
    else if (form.password.length < 6)
      next.password = "Password must be at least 6 characters";

    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      setShake(true);
      return;
    }

    setLoading(true);
    // TODO: replace this timeout with your backend call, e.g.
    // axios.post("/api/student/login", { studentId, password })
    setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("studentId", form.studentId.trim());
      setFlipped(true); // card flips to the welcome face
    }, 1100);
  };

  const signOut = () => {
    sessionStorage.removeItem("studentId");
    setFlipped(false);
    setForm({ studentId: "", password: "", remember: false });
  };

  // card leans toward the cursor
  const handleMove = (e) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <>
      <Navbar />

      <main className="login-section">
        {/* floating 3D shapes behind the card */}
        <span className="shape s1" aria-hidden="true" />
        <span className="shape s2" aria-hidden="true" />
        <span className="shape s3" aria-hidden="true" />
        <span className="shape s4" aria-hidden="true" />

        <div
          className="login-tilt"
          ref={tiltRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          <div className={`login-flip ${flipped ? "is-flipped" : ""}`}>

            {/* FRONT: sign-in */}
            <div className="login-face login-front" inert={flipped}>
              <div className="login-info">
                <span className="info-coin">
                  <img src="/images/logo/college-logo.png" alt="College Logo" />
                </span>
                <h2>Student Portal</h2>
                <p>Sign in to stay connected with your college.</p>
                <ul>
                  {features.map((item, i) => (
                    <li key={item} style={{ "--d": i }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <form
                className={`login-form ${shake ? "shake" : ""}`}
                onSubmit={handleSubmit}
                onAnimationEnd={(e) => e.target === e.currentTarget && setShake(false)}
                noValidate
              >
                <h1>Student Login</h1>
                <p className="login-subtitle">Enter your details to continue</p>

                <div className={`field ${errors.studentId ? "has-error" : ""}`}>
                  <FaUserGraduate className="field-icon" />
                  <input
                    id="studentId"
                    name="studentId"
                    type="text"
                    placeholder=" "
                    value={form.studentId}
                    onChange={handleChange}
                    autoComplete="username"
                    aria-invalid={!!errors.studentId}
                  />
                  <label htmlFor="studentId">Student ID / Email</label>
                  <span className="field-line" />
                </div>
                {errors.studentId && (
                  <span className="login-error" role="alert">{errors.studentId}</span>
                )}

                <div className={`field ${errors.password ? "has-error" : ""}`}>
                  <FaLock className="field-icon" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder=" "
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    aria-invalid={!!errors.password}
                  />
                  <label htmlFor="password">Password</label>
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                  <span className="field-line" />
                </div>
                {errors.password && (
                  <span className="login-error" role="alert">{errors.password}</span>
                )}

                <div className="login-options">
                  <label className="remember-me">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={form.remember}
                      onChange={handleChange}
                    />
                    Remember me
                  </label>
                  <a href="#forgot" onClick={(e) => e.preventDefault()}>
                    Forgot password?
                  </a>
                </div>

                <button type="submit" className="login-submit" disabled={loading}>
                  {loading ? <span className="spinner" aria-label="Signing in" /> : "Login"}
                </button>

                <Link to="/" className="back-home">
                  ← Back to Home
                </Link>
              </form>
            </div>

            {/* BACK: shown after a successful login */}
            <div className="login-face login-back" inert={!flipped}>
              <svg className="check" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" />
                <path d="M14 27l8 8 16-17" />
              </svg>
              <h2>Welcome back</h2>
              <p>
                Signed in as <strong>{form.studentId.trim()}</strong>
              </p>
              <Link to="/student-dashboard" className="login-submit as-link">Open Dashboard</Link>
              <button type="button" className="link-btn" onClick={signOut}>
                Sign out
              </button>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default StudentLogin;
