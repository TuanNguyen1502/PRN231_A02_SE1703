using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public interface ISystemAccountRepository
    {
        Task<SystemAccount?> GetById(int id);
        Task<SystemAccount?> GetByEmail(string email);
        Task<int> Create(SystemAccount account);
        Task<int> Update(SystemAccount account);
        Task<int> Delete(SystemAccount account);
        Task<List<SystemAccount>> GetSystemAccounts();
    }
}
