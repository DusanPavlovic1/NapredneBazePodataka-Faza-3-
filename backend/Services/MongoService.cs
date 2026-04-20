using MongoDB.Driver;
using MongoDB.Bson;
using backend.Models;

namespace backend.Services
{
    public class MongoService
    {
        private readonly IMongoCollection<Course> _courses;
        private readonly IMongoCollection<User> _users;

        public MongoService(IConfiguration config)
        {
            var client = new MongoClient(config["MongoDB:ConnectionString"]);
            var database = client.GetDatabase(config["MongoDB:DatabaseName"]);

            _courses = database.GetCollection<Course>("Courses");
            _users = database.GetCollection<User>("Users");
        }

        // ======================
        // COURSES
        // ======================

        public List<Course> Get() =>
            _courses.Find(c => true).ToList();

        public void Create(Course course) =>
            _courses.InsertOne(course);

        public void AddSection(string courseId, Section section)
        {
            var filter = Builders<Course>.Filter.Eq(c => c.Id, courseId);

            var update = Builders<Course>.Update.Push(c => c.Sections, section);

            _courses.UpdateOne(filter, update);
        }

        public void AddLesson(string courseId, string sectionTitle, Lesson lesson)
        {
            var filter = Builders<Course>.Filter.And(
                Builders<Course>.Filter.Eq(c => c.Id, courseId),
                Builders<Course>.Filter.ElemMatch(c => c.Sections, s => s.Title == sectionTitle)
            );

            var update = Builders<Course>.Update.Push("Sections.$.Lessons", lesson);

            _courses.UpdateOne(filter, update);
        }

        public void AddComment(string courseId, string sectionTitle, string lessonTitle, Comment comment)
        {
            var filter = Builders<Course>.Filter.And(
                Builders<Course>.Filter.Eq(c => c.Id, courseId),
                Builders<Course>.Filter.ElemMatch(c => c.Sections, s => s.Title == sectionTitle),
                Builders<Course>.Filter.ElemMatch("Sections.Lessons",
                    Builders<Lesson>.Filter.Eq(l => l.Title, lessonTitle))
            );

            var update = Builders<Course>.Update.Push(
                "Sections.$[section].Lessons.$[lesson].Comments",
                comment
            );

            var arrayFilters = new List<ArrayFilterDefinition>
            {
                new BsonDocumentArrayFilterDefinition<BsonDocument>(
                    new BsonDocument("section.Title", sectionTitle)
                ),
                new BsonDocumentArrayFilterDefinition<BsonDocument>(
                    new BsonDocument("lesson.Title", lessonTitle)
                )
            };

            _courses.UpdateOne(filter, update, new UpdateOptions { ArrayFilters = arrayFilters });
        }

        // ======================
        // USERS
        // ======================

        public void CreateUser(User user)
        {
            _users.InsertOne(user);
        }

       public void EnrollCourse(string userId, string courseId)
{
    var user = _users.Find(u => u.Id == userId).FirstOrDefault();

    if (user == null)
        return;

    // 🔥 ako Progress ne postoji → napravi ga
    if (user.Progress == null)
    {
        user.Progress = new List<UserCourseProgress>();
    }

    // 🔥 spreči duplikate
    if (user.Progress.Any(p => p.CourseId == courseId))
        return;

    user.Progress.Add(new UserCourseProgress
    {
        CourseId = courseId,
        CompletedLessons = new List<string>()
    });

    _users.ReplaceOne(u => u.Id == userId, user);
}

        public void AddCompletedLesson(string userId, string courseId, string lessonTitle)
{
    var filter = Builders<User>.Filter.And(
        Builders<User>.Filter.Eq(u => u.Id, userId),
        Builders<User>.Filter.ElemMatch(u => u.Progress, p => p.CourseId == courseId)
    );

    var update = Builders<User>.Update.Push("Progress.$.CompletedLessons", lessonTitle);

    _users.UpdateOne(filter, update);
}
    // 🔐 REGISTER
public User Register(User user)
{
    // proveri da li postoji username
    var existing = _users.Find(u => u.Username == user.Username).FirstOrDefault();

    if (existing != null)
        return null;

    _users.InsertOne(user);
    return user;
}

// 🔐 LOGIN
public User Login(string username, string password)
{
    return _users
        .Find(u => u.Username == username && u.Password == password)
        .FirstOrDefault();
}
  public User GetUserById(string userId)
{
    return _users.Find(u => u.Id == userId).FirstOrDefault();
}  
    }
}