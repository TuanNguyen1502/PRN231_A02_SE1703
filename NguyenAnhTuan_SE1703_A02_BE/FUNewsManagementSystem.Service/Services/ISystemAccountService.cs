
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Service.Services
{
    public interface ISystemAccountService
    {
        Task<SystemAccount> GetById(int id);
        Task<SystemAccount> GetByEmail(string email);
        Task<List<SystemAccount>> GetAll();
        Task<bool> Create(AccountRequest request);
        Task<bool> Update(int id, AccountUpdateRequest account);
        Task<bool> Delete(int id);
    }
}
