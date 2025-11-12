using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Service.Services
{
    public interface IAuthService
    {
        Task<SystemAccount> Login(LoginRequest request);
        Task<bool> Register(RegisterRequest request);
    }
}
