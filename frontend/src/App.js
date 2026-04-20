import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import AdminPage from "./AdminPage";
import CoursesPage from "./CoursesPage";
import HomePage from "./HomePage";
import CourseDetailsPage from "./CourseDetailsPage";
import LoginPage from "./LoginPage";
import Navbar from "./Navbar";

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = () => {
      setUserId(localStorage.getItem("userId"));
    };

    checkUser();

    window.addEventListener("storage", checkUser);

    return () => window.removeEventListener("storage", checkUser);
  }, []);

  // 🔥 LOGOUT
  const logout = () => {
    localStorage.removeItem("userId");
    setUserId(null);
    alert("Uspešno ste se odjavili!");
    navigate("/login");
  };

  return (
    <>
      <Navbar userId={userId} setUserId={setUserId} />
      {/* ROUTES */}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailsPage />} />
      </Routes>
    </>
  );
}

export default AppWrapper;