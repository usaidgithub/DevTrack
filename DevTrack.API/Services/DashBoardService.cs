
using DevTrack.API.Data;
using DevTrack.API.DTOs;
using Microsoft.EntityFrameworkCore;

namespace DevTrack.API.Services;

public class DashboardService
{
    private readonly ApplicationDbContext _context;

    public DashboardService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<DashboardSummaryResponse> GetSummary(
        string userId)
    {
        // Only consider projects owned by this user
        var userProjects = _context.Projects
            .Where(project => project.UserId == userId);

        // Only consider tasks belonging to this user's projects
        var userTasks = _context.Tasks
            .Where(task => task.Project.UserId == userId);

        var now = DateTime.UtcNow;

        var totalProjects = await userProjects.CountAsync();

        var totalTasks = await userTasks.CountAsync();

        var todoTasks = await userTasks.CountAsync(
            task => task.Status == "Todo");

        var inProgressTasks = await userTasks.CountAsync(
            task => task.Status == "In Progress");

        var completedTasks = await userTasks.CountAsync(
            task => task.Status == "Completed");

        var overdueTasks = await userTasks.CountAsync(
            task =>
                task.DueDate.HasValue &&
                task.DueDate.Value < now &&
                task.Status != "Completed");

        // Calculate progress for every project
        var projectStats = await userProjects
            .AsNoTracking()
            .Select(project => new
            {
                project.Id,
                project.Name,

                TotalTasks = project.Tasks.Count(),

                CompletedTasks = project.Tasks.Count(
                    task => task.Status == "Completed")
            })
            .ToListAsync();

        var projectProgress = projectStats.Select(project =>
            new ProjectProgressResponse
            {
                ProjectId = project.Id,
                ProjectName = project.Name,
                TotalTasks = project.TotalTasks,
                CompletedTasks = project.CompletedTasks,

                ProgressPercentage = project.TotalTasks == 0
                    ? 0
                    : Math.Round(
                        (double)project.CompletedTasks /
                        project.TotalTasks * 100, 1)
            }).ToList();

        return new DashboardSummaryResponse
        {
            TotalProjects = totalProjects,
            TotalTasks = totalTasks,
            TodoTasks = todoTasks,
            InProgressTasks = inProgressTasks,
            CompletedTasks = completedTasks,
            OverdueTasks = overdueTasks,
            ProjectProgress = projectProgress
        };
    }
}
