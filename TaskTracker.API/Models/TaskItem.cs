namespace TaskTracker.API.Models
{
    public class TaskItem
    {
        public int Id { get; set; }
        public string Title  { get; set; } = string.Empty;
        public string AssignedTo { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending"; // Pending, InProgress, Completed
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    }
}
