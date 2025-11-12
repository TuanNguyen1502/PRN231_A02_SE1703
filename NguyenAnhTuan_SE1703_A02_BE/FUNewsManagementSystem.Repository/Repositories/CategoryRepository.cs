
using funewsmanagementsystem.repository.repositories;
using FUNewsManagementSystem.Repository.Models;
using Microsoft.EntityFrameworkCore;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public class CategoryRepository : ICategoryrepository
    {
        private readonly FUNewsManagementSystemContext _context;

        public CategoryRepository(FUNewsManagementSystemContext context)
        {
            _context = context;
        }

        public async Task<int> Create(Category category)
        {
            await _context.Categories.AddAsync(category);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<int> Delete(Category category)
        {
            _context.Categories.Remove(category);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<Category?> GetById(int id)
        {
            return await _context.Categories
                .Include(c => c.NewsArticles)
                .FirstOrDefaultAsync(c => c.CategoryId == id);
        }

        public async Task<Category?> GetByName(string name)
        {
            return await _context.Categories.FirstOrDefaultAsync(c => c.CategoryName == name);
        }

        public async Task<List<Category>> GetCategories()
        {
            return await _context.Categories.ToListAsync();
        }

        public async Task<FUNewsManagementSystem.Common.Common.PageResult<Category>> GetCategoriesPaged(string? name, int? parentCategoryId, bool? isActive, int pageCurrent, int pageSize)
        {
            var query = _context.Categories.AsQueryable();

            if (!string.IsNullOrEmpty(name))
            {
                query = query.Where(c => c.CategoryName.Contains(name));
            }

            if (parentCategoryId.HasValue)
            {
                query = query.Where(c => c.ParentCategoryId == parentCategoryId.Value);
            }

            if (isActive.HasValue)
            {
                query = query.Where(c => c.IsActive == isActive.Value);
            }

            var total = await query.CountAsync();

            pageCurrent = pageCurrent < 1 ? 1 : pageCurrent;
            pageSize = pageSize < 1 ? 10 : pageSize;

            var items = await query.Skip((pageCurrent - 1) * pageSize).Take(pageSize).ToListAsync();

            var page = new FUNewsManagementSystem.Common.Common.PageResult<Category>
            {
                PageCurrent = pageCurrent,
                PageSize = pageSize,
                Total = total,
                Data = items
            };

            return page;
        }

        public async Task<int> Update(Category category)
        {
            _context.Categories.Update(category);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }
    }
}
