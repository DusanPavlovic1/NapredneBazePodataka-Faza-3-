using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace backend.Models
{
    public class Course
    {
        [BsonId]
[BsonRepresentation(BsonType.ObjectId)]
public string? Id { get; set; }

        public string Title { get; set; }
        public string Description { get; set; }

        public List<Section> Sections { get; set; }
    }

    public class Section
    {
        public string Title { get; set; }
        public List<Lesson> Lessons { get; set; }
    }

    public class Lesson
    {
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        public string? FileUrl { get; set; }

        public string Title { get; set; }
        public string VideoUrl { get; set; }
        public string Content { get; set; }

        public List<Comment>? Comments { get; set; }
    }

    public class Comment
    {
        public string UserId { get; set; }
        public string Text { get; set; }
        public DateTime Date { get; set; }
    }
}