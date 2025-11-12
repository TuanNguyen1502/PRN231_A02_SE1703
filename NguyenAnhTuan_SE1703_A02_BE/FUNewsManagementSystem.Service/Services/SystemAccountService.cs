using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;
using FUNewsManagementSystem.Repository.Repositories;

namespace FUNewsManagementSystem.Service.Services
{
    public class SystemAccountService : ISystemAccountService
    {
        private readonly ISystemAccountRepository _accounts;
        private readonly IPasswordHasher _hasher;
        private readonly INewsArticleRepository _articles;

        public SystemAccountService(
            ISystemAccountRepository accounts,
            IPasswordHasher hasher,
            INewsArticleRepository articles)
        {
            _accounts = accounts;
            _hasher = hasher;
            _articles = articles;
        }

        public async Task<bool> Create(AccountRequest request)
        {
            var account = new SystemAccount
            {
                AccountEmail = request.AccountEmail,
                AccountName = request.AccountName,
                AccountPassword = _hasher.HashPassword(request.AccountPassword),
                AccountRole = request.AccountRole
            };

            var created = await _accounts.Create(account);
            return created > 0;
        }

        public async Task<bool> Delete(int id)
        {
            var account = await _accounts.GetById(id);
            if (account == null)
                throw new KeyNotFoundException($"Account with ID {id} not found.");

            var userArticles = await _articles.GetByCreatedById(id);
            if (userArticles?.Any() == true)
                throw new InvalidOperationException("Cannot delete account with existing articles.");

            var deleted = await _accounts.Delete(account);
            return deleted > 0;
        }

        public async Task<List<SystemAccount>> GetAll()
        {
            var list = await _accounts.GetSystemAccounts();
            return list ?? new List<SystemAccount>();
        }

        public async Task<SystemAccount?> GetByEmail(string email)
        {
            return await _accounts.GetByEmail(email);
        }

        public async Task<SystemAccount?> GetById(int id)
        {
            return await _accounts.GetById(id);
        }

        public async Task<bool> Update(int id, AccountUpdateRequest request)
        {
            var account = await _accounts.GetById(id);
            if (account == null)
                throw new KeyNotFoundException($"Account with ID {id} not found.");

            if (!string.IsNullOrWhiteSpace(request.AccountEmail))
                account.AccountEmail = request.AccountEmail;

            if (!string.IsNullOrWhiteSpace(request.AccountName))
                account.AccountName = request.AccountName;

            if (!string.IsNullOrWhiteSpace(request.AccountPassword))
                account.AccountPassword = _hasher.HashPassword(request.AccountPassword);

            var updated = await _accounts.Update(account);
            return updated > 0;
        }
    }
}
