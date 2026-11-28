
using DevTrack.API.Data;
using DevTrack.API.Models;
using Microsoft.EntityFrameworkCore;

namespace DevTrack.API.Services;

public class ProjectService
{
    private readonly ApplicationDbContext _context;

    public ProjectService(ApplicationDbContext context)
    {
        _context = context;
    }

    // Get projects belonging to a user
    public async Task<List<Project>> GetAll(string userId)
    {
        return await _context.Projects
            .AsNoTracking()
            .Where(project => project.UserId == userId)
            .ToListAsync();
    }

    // Get a project belonging to a user
    public async Task<Project?> GetById(int id, string userId)
    {
        return await _context.Projects
            .FirstOrDefaultAsync(project =>
                project.Id == id &&
                project.UserId == userId);
    }

    // Create a project for a user
    public async Task<Project> Create(
    string name,
    string description,
    DateTime? deadline,
    string userId)
    {
        var project = new Project
        {
            Name = name,
            Description = description,
            Deadline = deadline,
            UserId = userId
        };

        _context.Projects.Add(project);

        await _context.SaveChangesAsync();

        return project;
    }

    // Update a user's project
    public async Task<Project?> Update(
    int id,
    string name,
    string description,
    DateTime? deadline,
    string userId)
    {
        var project = await _context.Projects
            .FirstOrDefaultAsync(project =>
                project.Id == id &&
                project.UserId == userId);

        if (project == null)
        {
            return null;
        }

        project.Name = name;
        project.Description = description;
        project.Deadline = deadline;

        await _context.SaveChangesAsync();

        return project;
    }

    // Delete a user's project
    public async Task<bool> Delete(int id, string userId)
    {
        var project = await _context.Projects
            .FirstOrDefaultAsync(project =>
                project.Id == id &&
                project.UserId == userId);

        if (project == null)
        {
            return false;
        }

        _context.Projects.Remove(project);

        await _context.SaveChangesAsync();

        return true;
    }
}
