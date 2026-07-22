namespace EmployeeManagement.API.Models
{
    public class Position
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public decimal Salary { get; set; }
    }
}