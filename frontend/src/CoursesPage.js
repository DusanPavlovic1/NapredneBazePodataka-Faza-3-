import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/CoursesPage.css"
function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  const fetchCourses = async () => {
    const res = await fetch("http://localhost:5111/api/Courses");
    const data = await res.json();
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses
    .filter((c) => c && c.title && c.title.trim() !== "")
    .filter((c, index, self) =>
      index === self.findIndex((t) => t.id === c.id)
    )
    .filter((c) =>
      c.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="courses-page">

      <div className="courses-header">
        <h1>Svi kursevi</h1>

        {!userId && (
          <p className="guest-info">
            Pregled kao gost — ulogujte se za više opcija
          </p>
        )}

        <div className="search-box">
          <input
            placeholder="Pretraži kurs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="courses-grid">
        {filteredCourses.map((course, index) => (
          <div
            key={course.id}
            className="course-card"
            onClick={() => navigate(`/courses/${course.id}`)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <h2>{course.title}</h2>
            <p>{course.description}</p>

            <span className="details-link">
              Pogledaj detalje
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
export default CoursesPage