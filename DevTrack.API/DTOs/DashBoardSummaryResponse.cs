
namespace DevTrack.API.DTOs;

public class DashboardSummaryResponse
{
    public int TotalProjects { get; set; }

    public int TotalTasks { get; set; }

    public int TodoTasks { get; set; }

    public int InProgressTasks { get; set; }

    public int CompletedTasks { get; set; }

    public int OverdueTasks { get; set; }

    public List<ProjectProgressResponse> ProjectProgress { get; set; }
        = new();
}
