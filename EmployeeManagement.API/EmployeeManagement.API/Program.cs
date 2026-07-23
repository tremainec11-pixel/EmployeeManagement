using EmployeeManagement.API.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// =====================
// DATABASE
// =====================

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

if (builder.Environment.IsProduction())
{
    // =====================
    // RENDER - POSTGRESQL
    // =====================
    options.UseNpgsql(connectionString);
}
else
{
    // =====================
    // LOCAL - SQL SERVER
    // =====================
    options.UseSqlServer(connectionString);
}


});

// =====================
// CONTROLLERS
// =====================

builder.Services.AddControllers();

// =====================
// CORS (ANGULAR)
// =====================

builder.Services.AddCors(options =>
{
options.AddPolicy("AllowAngular", policy =>
{
policy.WithOrigins(
"http://localhost:4200",
"https://employeemanagementa1.netlify.app"
)
.AllowAnyHeader()
.AllowAnyMethod();
});
});

// =====================
// SWAGGER
// =====================

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// =====================
// PIPELINE
// =====================

if (app.Environment.IsDevelopment())
{
app.UseSwagger();
app.UseSwaggerUI();
}

// =====================
// HTTPS
// =====================

app.UseHttpsRedirection();

// =====================
// CORS
// =====================

app.UseCors("AllowAngular");

app.UseAuthorization();

app.MapControllers();

app.Run();
