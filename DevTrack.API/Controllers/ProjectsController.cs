
using Microsoft.AspNetCore.Mvc;
using DevTrack.API.DTOs;
using DevTrack.API.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace DevTrack.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProjectsController : ControllerBase
{
    private string UserId =>
    User.FindFirstValue(ClaimTypes.NameIdentifier)!;
    private readonly ProjectService _projectService;

    public ProjectsController(ProjectService projectService)
    {
        _projectService = projectService;
    }

    // GET: api/projects
    [HttpGet]
    public async Task<IActionResult> GetProjects()
    {
        var projects = await _projectService.GetAll(UserId);

        return Ok(projects);
    }

    // GET: api/projects/1
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetProjectById(int id)
    {
        var project = await _projectService.GetById(id,UserId);

        if (project == null)
        {
            return NotFound(new
            {
                message = "Project not found"
            });
        }

        return Ok(project);
    }

    // POST: api/projects
    [HttpPost]
    public async Task<IActionResult> CreateProject(
        [FromBody] CreateProjectRequest request)
    {
        var project = await _projectService.Create(
            request.Name,
            request.Description,
            request.Deadline,
            UserId
        );

        return CreatedAtAction(
            nameof(GetProjectById),
            new { id = project.Id },
            project
        );
    }

    // PUT: api/projects/1
    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateProject(
        int id,
        [FromBody] UpdateProjectRequest request)
    {
        var project = await _projectService.Update(
            id,
            request.Name,
            request.Description,
            request.Deadline,
            UserId
        );

        if (project == null)
        {
            return NotFound(new
            {
                message = "Project not found"
            });
        }

        return Ok(project);
    }

    // DELETE: api/projects/1
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteProject(int id)
    {
        var deleted = await _projectService.Delete(id,UserId);

        if (!deleted)
        {
            return NotFound(new
            {
                message = "Project not found"
            });
        }

        return NoContent();
    }
}
