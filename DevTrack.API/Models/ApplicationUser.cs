
using Microsoft.AspNetCore.Identity;

namespace DevTrack.API.Models;

public class ApplicationUser : IdentityUser
{
    public string FullName { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // One user can have multiple projects
    public ICollection<Project> Projects { get; set; }
        = new List<Project>();
}
