using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Services;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CoursesController : ControllerBase
    {
        private readonly MongoService _mongoService;

        public CoursesController(MongoService mongoService)
        {
            _mongoService = mongoService;
        }

        // GET svi kursevi
        [HttpGet]
        public IActionResult Get()
        {
            var courses = _mongoService.Get();
            return Ok(courses);
        }

        // POST novi kurs
        [HttpPost]
        public IActionResult Create(Course course)
        {
            _mongoService.Create(course);
            return Ok("Course created");
        }
        [HttpPost("{id}/sections")]
public IActionResult AddSection(string id, Section section)
{
    _mongoService.AddSection(id, section);
    return Ok("Section added");
}
[HttpPost("{id}/sections/{sectionTitle}/lessons")]
public IActionResult AddLesson(string id, string sectionTitle, Lesson lesson)
{
    _mongoService.AddLesson(id, sectionTitle, lesson);
    return Ok("Lesson added");
}
[HttpPost("{id}/sections/{sectionTitle}/lessons/{lessonTitle}/comments")]
public IActionResult AddComment(string id, string sectionTitle, string lessonTitle, Comment comment)
{
    _mongoService.AddComment(id, sectionTitle, lessonTitle, comment);
    return Ok("Comment added");
}
    }
}