
namespace DevTrack.API.DTOs;

public class TaskQueryParameters
{
    public string? Search { get; set; }

    public string? Status { get; set; }

    public string? Priority { get; set; }

    public int Page { get; set; } = 1;

    public int PageSize { get; set; } = 10;

    public string SortBy { get; set; } = "createdAt";

    public string SortOrder { get; set; } = "desc";
}
