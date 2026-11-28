
namespace DevTrack.API.Models;

public class Project
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? Deadline { get; set; }

    // Foreign key connecting project to its owner
    public string? UserId { get; set; }

    // Navigation property
    public ApplicationUser? User { get; set; }

    // One project can have multiple tasks
    public ICollection<TaskItem> Tasks { get; set; }
        = new List<TaskItem>();
}
