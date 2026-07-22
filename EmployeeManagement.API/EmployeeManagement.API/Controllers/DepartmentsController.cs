using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DepartmentsController : ControllerBase
    {

        private readonly ApplicationDbContext _context;


        public DepartmentsController(ApplicationDbContext context)
        {
            _context = context;
        }



        // GET api/departments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Department>>> GetDepartments()
        {
            return await _context.Departments
                .Include(d => d.Employees)
                .ToListAsync();
        }



        // GET api/departments/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Department>> GetDepartment(int id)
        {

            var department = await _context.Departments
                .Include(d => d.Employees)
                .FirstOrDefaultAsync(d => d.Id == id);


            if(department == null)
                return NotFound();


            return department;

        }


        // POST api/departments
        [HttpPost]
public async Task<ActionResult<Department>> CreateDepartment(
    Department department)
{

    if(!ModelState.IsValid)
    {
        return BadRequest(ModelState);
    }


    _context.Departments.Add(department);

    await _context.SaveChangesAsync();


    return CreatedAtAction(
        nameof(GetDepartment),
        new { id = department.Id },
        department
    );

}





        // PUT api/departments/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDepartment(
            int id,
            Department department)
        {

            var existing =
                await _context.Departments.FindAsync(id);


            if(existing == null)
                return NotFound();



            existing.Name = department.Name;

            existing.Description = department.Description;


            await _context.SaveChangesAsync();


            return NoContent();

        }





        // DELETE api/departments/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDepartment(int id)
        {

            var department =
                await _context.Departments.FindAsync(id);



            if(department == null)
                return NotFound();



            _context.Departments.Remove(department);

            await _context.SaveChangesAsync();


            return NoContent();

        }

    }
}