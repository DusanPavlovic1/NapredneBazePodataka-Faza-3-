import { useNavigate } from "react-router-dom";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import SchoolIcon from "@mui/icons-material/School";
import "./styles/HomePage.css"
function HomePage() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  return (
    <div className="home">

      {/* HERO */}
      <div className="hero">
        <div className="hero-content">

          <h1>
            Uči. Kreiraj. Napreduj.
          </h1>

          <p>
            Najmodernija platforma za online kurseve.
            Nauči nove veštine ili podeli svoje znanje sa drugima.
          </p>

          <div className="hero-buttons">

            {userId && (
              <button
                className="btn primary"
                onClick={() => navigate("/admin")}
              >
                <AddCircleIcon />
                Dodaj kurs
              </button>
            )}

            <button
              className="btn secondary"
              onClick={() => navigate("/courses")}
            >
              <SchoolIcon />
              Pregledaj kurseve
            </button>

          </div>

        </div>
      </div>
      <div className="features">

        <h2>Zašto baš naša platforma?</h2>

        <div className="features-grid">

          <div className="feature-card">
            <h3>Kvalitetni kursevi</h3>
            <p>Pristupite pažljivo kreiranim kursevima iz različitih oblasti.</p>
          </div>

          <div className="feature-card">
            <h3>Video + materijali</h3>
            <p>Učite kroz video lekcije i dodatne PDF/DOC materijale.</p>
          </div>

          <div className="feature-card">
            <h3>Napredak</h3>
            <p>Pratite svoj napredak i završavajte kurseve korak po korak.</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default HomePage;