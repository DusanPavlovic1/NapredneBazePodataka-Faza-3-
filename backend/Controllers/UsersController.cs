using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Services;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly MongoService _mongoService;

        public UsersController(MongoService mongoService)
        {
            _mongoService = mongoService;
        }

        // ======================
        // REGISTER
        // ======================
        [HttpPost("register")]
        public IActionResult Register(User user)
        {
            user.Progress = new List<UserCourseProgress>(); // 🔥 BITNO

            var created = _mongoService.Register(user);

            if (created == null)
                return BadRequest("Username already exists");

            return Ok(created);
        }

        // ======================
        // LOGIN
        // ======================
        [HttpPost("login")]
        public IActionResult Login(User user)
        {
            var found = _mongoService.Login(user.Username, user.Password);

            if (found == null)
                return Unauthorized("Pogrešan username ili password");

            return Ok(found);
        }

        // ======================
        // ENROLL COURSE
        // ======================
        [HttpPost("{userId}/enroll/{courseId}")]
        public IActionResult Enroll(string userId, string courseId)
        {
            _mongoService.EnrollCourse(userId, courseId);
            return Ok("Enrolled");
        }

        // ======================
        // GET USER COURSES
        // ======================
        [HttpGet("{userId}/courses")]
        public IActionResult GetUserCourses(string userId)
        {
            var user = _mongoService.GetUserById(userId);

            if (user == null)
                return NotFound();

            // 🔥 AKO JE NULL → VRATI PRAZNU LISTU
            if (user.Progress == null)
                return Ok(new List<UserCourseProgress>());

            return Ok(user.Progress);
        }

        // ======================
        // COMPLETE LESSON
        // ======================
        [HttpPost("{userId}/courses/{courseId}/complete")]
        public IActionResult CompleteLesson(string userId, string courseId, [FromBody] string lessonTitle)
        {
            _mongoService.AddCompletedLesson(userId, courseId, lessonTitle);
            return Ok("Lesson marked as completed");
        }
    }
}