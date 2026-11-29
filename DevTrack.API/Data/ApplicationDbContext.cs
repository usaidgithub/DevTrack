using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using DevTrack.API.Models;

namespace DevTrack.API.Data;

public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

    public DbSet<Project> Projects { get; set; }
    public DbSet<TaskItem> Tasks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Deadlines are calendar dates, not timestamps.
        modelBuilder.Entity<Project>()
            .Property(p => p.Deadline)
            .HasColumnType("date");

        modelBuilder.Entity<TaskItem>()
            .Property(t => t.DueDate)
            .HasColumnType("date");
    }
}