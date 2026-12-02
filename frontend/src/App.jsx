import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import StudentLogin from "./pages/StudentLogin/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";

// Scrolls to the #section in the URL, or to the top on a new page
function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
