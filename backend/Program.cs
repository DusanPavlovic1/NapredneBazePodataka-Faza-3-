using backend.Services;

var builder = WebApplication.CreateBuilder(args);

// ✅ SERVICES (OVDE IDE SVE)

builder.Services.AddControllers();
builder.Services.AddSingleton<MongoService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy.AllowAnyOrigin()
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});

// ❗ OVO MORA POSLE SERVISA
var app = builder.Build();

// ✅ MIDDLEWARE

app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

app.Run();