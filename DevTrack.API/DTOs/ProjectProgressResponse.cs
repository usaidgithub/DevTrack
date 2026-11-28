
namespace DevTrack.API.DTOs;

public class ProjectProgressResponse
{
    public int ProjectId { get; set; }

    public string ProjectName { get; set; } = string.Empty;

    public int TotalTasks { get; set; }

    public int CompletedTasks { get; set; }

    public double ProgressPercentage { get; set; }
}
