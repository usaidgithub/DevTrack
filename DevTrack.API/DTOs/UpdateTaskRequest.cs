using System.ComponentModel.DataAnnotations;

namespace DevTrack.API.DTOs;

public class UpdateTaskRequest
{
    [Required]
    [StringLength(150, MinimumLength = 3)]
    public string Title { get; set; } = string.Empty;

    [StringLength(1000)]
    public string Description { get; set; } = string.Empty;

    [RegularExpression("^(Todo|In Progress|Completed)$")]
    public string Status { get; set; } = "Todo";

    [RegularExpression("^(Low|Medium|High)$")]
    public string Priority { get; set; } = "Medium";

    public DateTime? DueDate { get; set; }
}