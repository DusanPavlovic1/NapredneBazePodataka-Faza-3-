using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace backend.Models
{
    public class User
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string? Username { get; set; }

        public string? Password { get; set; }

        public List<UserCourseProgress>? Progress { get; set; } = new();
    }

    public class UserCourseProgress
    {
        public string CourseId { get; set; }

        public List<string>? CompletedLessons { get; set; } = new();
    }
}