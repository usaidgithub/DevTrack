
using DevTrack.API.Data;
using DevTrack.API.Models;
using DevTrack.API.DTOs;
using Microsoft.EntityFrameworkCore;

namespace DevTrack.API.Services;

public class TaskService
{
    private readonly ApplicationDbContext _context;

    public TaskService(ApplicationDbContext context)
    {
        _context = context;
    }

    // Get tasks belonging to a project owned by the user

    public async Task<PagedResult<TaskItem>> GetByProjectId(
        int projectId,
        string userId,
        TaskQueryParameters parameters)
    {
        var query = _context.Tasks
            .AsNoTracking()
            .Where(task =>
                task.ProjectId == projectId &&
                task.Project.UserId == userId);

        // Search by task title or description
        if (!string.IsNullOrWhiteSpace(parameters.Search))
        {
            var search = parameters.Search.Trim();

            query = query.Where(task =>
                task.Title.Contains(search) ||
                task.Description.Contains(search));
        }

        // Filter by status
        if (!string.IsNullOrWhiteSpace(parameters.Status))
        {
            query = query.Where(task =>
                task.Status == parameters.Status);
        }

        // Filter by priority
        if (!string.IsNullOrWhiteSpace(parameters.Priority))
        {
            query = query.Where(task =>
                task.Priority == parameters.Priority);
        }

        // Get total count before pagination
        var totalCount = await query.CountAsync();

        // Prevent invalid pagination values
        var page = Math.Max(1, parameters.Page);

        var pageSize = Math.Clamp(
            parameters.PageSize, 1, 50);

        // Sorting
        var sortBy = parameters.SortBy.ToLowerInvariant();
        var sortDescending =
            parameters.SortOrder.Equals(
                "desc",
                StringComparison.OrdinalIgnoreCase);

        IOrderedQueryable<TaskItem> orderedQuery = (sortBy, sortDescending) switch
        {
            ("title", false) =>
                query.OrderBy(task => task.Title),

            ("title", true) =>
                query.OrderByDescending(task => task.Title),

            ("duedate", false) =>
                query.OrderBy(task => task.DueDate),

            ("duedate", true) =>
                query.OrderByDescending(task => task.DueDate),

            ("createdat", false) =>
                query.OrderBy(task => task.CreatedAt),

            _ =>
                query.OrderByDescending(task => task.CreatedAt)
        };

        var tasks = await Queryable.ThenBy(orderedQuery, task => task.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return new PagedResult<TaskItem>
        {
            Items = tasks,
            Page = page,
            PageSize = pageSize,
            TotalCount = totalCount,
            TotalPages = (int)Math.Ceiling(
                totalCount / (double)pageSize)
        };
    }


    // Get a specific task only if its project belongs to the user
    public async Task<TaskItem?> GetById(
        int id,
        string userId)
    {
        return await _context.Tasks
            .AsNoTracking()
            .FirstOrDefaultAsync(task =>
                task.Id == id &&
                task.Project.UserId == userId);
    }

    // Create a task only inside the user's own project
    public async Task<TaskItem?> Create(
        int projectId,
        string title,
        string description,
        string status,
        string priority,
        DateTime? dueDate,
        string userId)
    {
        var projectExists = await _context.Projects
            .AnyAsync(project =>
                project.Id == projectId &&
                project.UserId == userId);

        if (!projectExists)
            return null;

        var task = new TaskItem
        {
            Title = title,
            Description = description,
            Status = status,
            Priority = priority,
            DueDate = dueDate,
            ProjectId = projectId
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return task;
    }

    // Update only a task belonging to the user's project
    public async Task<TaskItem?> Update(
        int id,
        string title,
        string description,
        string status,
        string priority,
        DateTime? dueDate,
        string userId)
    {
        var task = await _context.Tasks
            .FirstOrDefaultAsync(task =>
                task.Id == id &&
                task.Project.UserId == userId);

        if (task == null)
            return null;

        task.Title = title;
        task.Description = description;
        task.Status = status;
        task.Priority = priority;
        task.DueDate = dueDate;

        await _context.SaveChangesAsync();

        return task;
    }

    // Delete only a task belonging to the user's project
    public async Task<bool> Delete(
        int id,
        string userId)
    {
        var task = await _context.Tasks
            .FirstOrDefaultAsync(task =>
                task.Id == id &&
                task.Project.UserId == userId);

        if (task == null)
            return false;

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<PagedResult<TaskWithProjectResponse>> GetAllTasks(
    string userId,
    TaskQueryParameters parameters)
    {
        var query = _context.Tasks
            .AsNoTracking()
            .Where(task => task.Project.UserId == userId);

        // Search by task title or description
        if (!string.IsNullOrWhiteSpace(parameters.Search))
        {
            var search = parameters.Search.Trim();

            query = query.Where(task =>
                task.Title.Contains(search) ||
                task.Description.Contains(search));
        }

        // Filter by status
        if (!string.IsNullOrWhiteSpace(parameters.Status))
        {
            query = query.Where(task =>
                task.Status == parameters.Status);
        }

        // Filter by priority
        if (!string.IsNullOrWhiteSpace(parameters.Priority))
        {
            query = query.Where(task =>
                task.Priority == parameters.Priority);
        }

        var totalCount = await query.CountAsync();

        // Pagination
        var page = Math.Max(1, parameters.Page);
        var pageSize = Math.Clamp(parameters.PageSize, 1, 50);

        // Sorting
        var sortBy = parameters.SortBy.ToLowerInvariant();

        var sortDescending = parameters.SortOrder.Equals(
            "desc",
            StringComparison.OrdinalIgnoreCase);

        IOrderedQueryable<TaskItem> orderedQuery = (sortBy, sortDescending) switch
        {
            ("title", false) =>
                query.OrderBy(task => task.Title),

            ("title", true) =>
                query.OrderByDescending(task => task.Title),

            ("duedate", false) =>
                query.OrderBy(task => task.DueDate),

            ("duedate", true) =>
                query.OrderByDescending(task => task.DueDate),

            ("createdat", false) =>
                query.OrderBy(task => task.CreatedAt),

            _ =>
                query.OrderByDescending(task => task.CreatedAt)
        };

        var tasks = await orderedQuery
            .ThenBy(task => task.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(task => new TaskWithProjectResponse
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                DueDate = task.DueDate,
                CreatedAt = task.CreatedAt,
                ProjectId = task.ProjectId,
                ProjectName = task.Project.Name
            })
            .ToListAsync();

        return new PagedResult<TaskWithProjectResponse>
        {
            Items = tasks,
            Page = page,
            PageSize = pageSize,
            TotalCount = totalCount,
            TotalPages = (int)Math.Ceiling(
                totalCount / (double)pageSize)
        };
    }
}
