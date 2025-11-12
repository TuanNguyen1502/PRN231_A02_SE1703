
namespace FUNewsManagementSystem.Service.Services
{
    public interface IJwtService
    {
        string GenerateToken(string email, int role);
    }
}
