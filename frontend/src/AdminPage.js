import { useEffect, useState } from "react";
import "./styles/AdminPage.css"
function AdminPage() {
  const [courses, setCourses] = useState([]);
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newCourseDesc, setNewCourseDesc] = useState("");
  const [newSection, setNewSection] = useState({});
  const [newLesson, setNewLesson] = useState({});

  const fetchCourses = async () => {
    const res = await fetch("http://localhost:5111/api/Courses");
    const data = await res.json();
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);


  const addCourse = async () => {
    if (!newCourseTitle.trim() || !newCourseDesc.trim()) {
      alert("Unesite naziv i opis kursa");
      return;
    }

    await fetch("http://localhost:5111/api/Courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: newCourseTitle,
        description: newCourseDesc,
        sections: []
      })
    });

    setNewCourseTitle("");
    setNewCourseDesc("");
    fetchCourses();
  };

  const addSection = async (courseId) => {
    const title = newSection[courseId];

    if (!title || !title.trim()) {
      alert("Unesite naziv sekcije");
      return;
    }

    await fetch(`http://localhost:5111/api/Courses/${courseId}/sections`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        lessons: []
      })
    });

    setNewSection((prev) => ({ ...prev, [courseId]: "" }));
    fetchCourses();
  };


  const addLesson = async (courseId, sectionTitle) => {
    const lesson = newLesson[courseId + sectionTitle];

    await fetch(`http://localhost:5111/api/Courses/${courseId}/sections/${sectionTitle}/lessons`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: lesson?.title,
        videoUrl: lesson?.videoUrl,
        content: lesson?.content,
        fileUrl: lesson?.fileUrl,
        comments: []
      })
    });

    fetchCourses();
  };

  return (
    <div className="admin-page">

      <h1 className="admin-title">Admin Panel</h1>

      
      <div className="admin-card compact">

        <h2>Kreiranje kursa</h2>

        <input
          placeholder="Naziv kursa"
          value={newCourseTitle}
          onChange={(e) => setNewCourseTitle(e.target.value)}
        />

        <input
          placeholder="Opis kursa"
          value={newCourseDesc}
          onChange={(e) => setNewCourseDesc(e.target.value)}
        />

        <button onClick={addCourse}>Dodaj kurs</button>

      </div>

      <div className="admin-grid">

        {courses.map((course, index) => (
          <div
            key={course.id}
            className="admin-card"
            style={{ animationDelay: `${index * 0.08}s` }}
          >

            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <div className="block">
              <input
                placeholder="Nova sekcija"
                onChange={(e) =>
                  setNewSection({
                    ...newSection,
                    [course.id]: e.target.value
                  })
                }
              />

              <button onClick={() => addSection(course.id)}>
                Dodaj sekciju
              </button>
            </div>

  
            {course.sections?.map((section, sIndex) => (
              <div
                key={section.title}
                className="section"
                style={{ animationDelay: `${sIndex * 0.05}s` }}
              >

                <h3>{section.title}</h3>

                <input
                  placeholder="Naziv lekcije"
                  onChange={(e) =>
                    setNewLesson({
                      ...newLesson,
                      [course.id + section.title]: {
                        ...newLesson[course.id + section.title],
                        title: e.target.value
                      }
                    })
                  }
                />

                <input
                  placeholder="Video URL"
                  onChange={(e) =>
                    setNewLesson({
                      ...newLesson,
                      [course.id + section.title]: {
                        ...newLesson[course.id + section.title],
                        videoUrl: e.target.value
                      }
                    })
                  }
                />

                <input
                  placeholder="Opis"
                  onChange={(e) =>
                    setNewLesson({
                      ...newLesson,
                      [course.id + section.title]: {
                        ...newLesson[course.id + section.title],
                        content: e.target.value
                      }
                    })
                  }
                />

                <input
                  placeholder="Materijal link"
                  onChange={(e) =>
                    setNewLesson({
                      ...newLesson,
                      [course.id + section.title]: {
                        ...newLesson[course.id + section.title],
                        fileUrl: e.target.value
                      }
                    })
                  }
                />

                <button onClick={() => addLesson(course.id, section.title)}>
                  Dodaj lekciju
                </button>

                {section.lessons?.map((lesson) => (
                  <div key={lesson.title} className="lesson">
                    {lesson.title}
                  </div>
                ))}

              </div>
            ))}

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminPage