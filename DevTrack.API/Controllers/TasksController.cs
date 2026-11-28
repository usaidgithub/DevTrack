
using Microsoft.AspNetCore.Mvc;
using DevTrack.API.DTOs;
using DevTrack.API.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace DevTrack.API.Controllers;

[ApiController]
[Route("api")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly TaskService _taskService;

    private string UserId =>
    User.FindFirstValue(ClaimTypes.NameIdentifier)!;


    public TasksController(TaskService taskService)
    {
        _taskService = taskService;
    }

    // GET: api/projects/1/tasks

    [HttpGet("projects/{projectId:int}/tasks")]
    public async Task<IActionResult> GetProjectTasks(
        int projectId,
        [FromQuery] TaskQueryParameters parameters)
    {
        var tasks = await _taskService.GetByProjectId(
            projectId,
            UserId,
            parameters
        );

        return Ok(tasks);
    }


    // POST: api/projects/1/tasks
    [HttpPost("projects/{projectId:int}/tasks")]
    public async Task<IActionResult> CreateTask(
        int projectId,
        [FromBody] CreateTaskRequest request)
    {
        var task = await _taskService.Create(
            projectId,
            request.Title,
            request.Description,
            request.Status,
            request.Priority,
            request.DueDate,
            UserId
        );

        if (task == null)
        {
            return NotFound(new
            {
                message = "Project not found"
            });
        }

        return CreatedAtAction(
            nameof(GetTaskById),
            new { id = task.Id },
            task
        );
    }

    // GET: api/tasks/1
    [HttpGet("tasks/{id:int}")]
    public async Task<IActionResult> GetTaskById(int id)
    {
        var task = await _taskService.GetById(id, UserId);

        if (task == null)
        {
            return NotFound(new
            {
                message = "Task not found"
            });
        }

        return Ok(task);
    }

    // PUT: api/tasks/1
    [HttpPut("tasks/{id:int}")]
    public async Task<IActionResult> UpdateTask(
        int id,
        [FromBody] UpdateTaskRequest request)
    {
        var task = await _taskService.Update(
            id,
            request.Title,
            request.Description,
            request.Status,
            request.Priority,
            request.DueDate,
            UserId
        );

        if (task == null)
        {
            return NotFound(new
            {
                message = "Task not found"
            });
        }

        return Ok(task);
    }

    // DELETE: api/tasks/1
    [HttpDelete("tasks/{id:int}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var deleted = await _taskService.Delete(id, UserId);

        if (!deleted)
        {
            return NotFound(new
            {
                message = "Task not found"
            });
        }

        return NoContent();
    }

    // GET: api/tasks
    [HttpGet("tasks")]
    public async Task<IActionResult> GetAllTasks(
        [FromQuery] TaskQueryParameters parameters)
    {
        var tasks = await _taskService.GetAllTasks(
            UserId,
            parameters
        );

        return Ok(tasks);
    }
}
