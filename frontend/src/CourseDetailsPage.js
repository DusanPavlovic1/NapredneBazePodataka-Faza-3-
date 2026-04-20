import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import DownloadIcon from "@mui/icons-material/Download";

import "./styles/CourseDetailsPage.css";

function CourseDetailsPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [finished, setFinished] = useState(false);

  const fetchCourse = async () => {
    const res = await fetch("http://localhost:5111/api/Courses");
    const data = await res.json();

    const found = data.find((c) => c.id === id);
    setCourse(found || null);
  };

  useEffect(() => {
    fetchCourse();

    const completed =
      JSON.parse(localStorage.getItem("completedCourses")) || [];

    if (completed.includes(id)) {
      setFinished(true);
    }
  }, [id]);

  const finishCourse = () => {
    setFinished(true);

    const completed =
      JSON.parse(localStorage.getItem("completedCourses")) || [];

    if (!completed.includes(id)) {
      completed.push(id);
      localStorage.setItem("completedCourses", JSON.stringify(completed));
    }
  };

  if (!course) return <div className="loading">Loading course...</div>;

  return (
    <div className="course-details-page">

      <div className="course-header">
        <h1>{course.title}</h1>
        <p>{course.description}</p>

        <button
          className={`finish-btn ${finished ? "done" : ""}`}
          onClick={finishCourse}
        >
          <CheckCircleIcon />
          {finished ? "Kurs završen" : "Završi kurs"}
        </button>

        {finished && (
          <div className="finished-banner">
            Kurs je uspešno završen
          </div>
        )}
      </div>

      <div className="course-content">

        {course.sections?.map((section, index) => (
          <div
            key={section.title}
            className="section-card"
            style={{ animationDelay: `${index * 0.08}s` }}
          >

            <h2>
              <MenuBookIcon />
              {section.title}
            </h2>

            {section.lessons?.map((lesson) => (
              <div key={lesson.title} className="lesson-card">

                <h3>
                  {lesson.title}
                </h3>

                {lesson.content && <p>{lesson.content}</p>}

                <div className="lesson-links">

                  {lesson.videoUrl && (
                    <a href={lesson.videoUrl} target="_blank" rel="noreferrer">
                      <PlayCircleIcon fontSize="small" />
                      Video
                    </a>
                  )}

                  {lesson.fileUrl && (
                    <a href={lesson.fileUrl} target="_blank" rel="noreferrer">
                      <DownloadIcon fontSize="small" />
                      Materijal
                    </a>
                  )}

                </div>

              </div>
            ))}

          </div>
        ))}

      </div>

    </div>
  );
}

export default CourseDetailsPage;