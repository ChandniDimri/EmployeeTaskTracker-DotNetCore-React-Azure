using Microsoft.EntityFrameworkCore;
using TaskTracker.API.Data;
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();


// Register Dbcontext with Dependency Injection (Scoped lifetime by default)
builder.Services.AddDbContext<AppDbContext>(options =>
options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Enable CORS so our Rect frontend  can call this API

builder.Services.AddCors(options =>
{ 
options.AddPolicy("AllowReactApp", policy =>
policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

builder.Services.AddEndpointsApiExplorer();





// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi

builder.Services.AddSwaggerGen();
var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}



app.UseHttpsRedirection();
app.UseCors("AllowReactApp"); // Must be before Map controller

app.UseAuthorization();

app.MapControllers();

app.Run();
