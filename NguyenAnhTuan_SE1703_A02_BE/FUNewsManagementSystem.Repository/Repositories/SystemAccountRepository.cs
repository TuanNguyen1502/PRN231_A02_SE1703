using FUNewsManagementSystem.Repository.Models;
using Microsoft.EntityFrameworkCore;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public class SystemAccountRepository : ISystemAccountRepository
    {
        private readonly FUNewsManagementSystemContext _context;

        public SystemAccountRepository(FUNewsManagementSystemContext context)
        {
            _context = context;
        }

        public async Task<int> Create(SystemAccount account)
        {
            await _context.SystemAccounts.AddAsync(account);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<int> Delete(SystemAccount account)
        {
            _context.SystemAccounts.Remove(account);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<SystemAccount?> GetById(int id)
        {
            return await _context.SystemAccounts.FindAsync(id);
        }

        public async Task<int> Update(SystemAccount account)
        {
            _context.SystemAccounts.Update(account);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<List<SystemAccount>> GetSystemAccounts()
        {
            return await _context.SystemAccounts.ToListAsync();
        }

        public async Task<SystemAccount?> GetByEmail(string email)
        {
            return await _context.SystemAccounts.FirstOrDefaultAsync(a => a.AccountEmail == email);
        }
    }
}
