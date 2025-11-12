
using FUNewsManagementSystem.Repository.Models;
using Microsoft.EntityFrameworkCore;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public class NewsArticleRepository : INewsArticleRepository
    {
        private readonly FUNewsManagementSystemContext _context;

        public NewsArticleRepository(FUNewsManagementSystemContext context)
        {
            _context = context;
        }

        public async Task<int> Create(NewsArticle newsArticle)
        {
            await _context.NewsArticles.AddAsync(newsArticle);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<int> Delete(NewsArticle newsArticle)
        {
            _context.NewsArticles.Remove(newsArticle);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<NewsArticle?> GetById(int id)
        {
            return await _context.NewsArticles
                .Include(n => n.Tags)
                .Include(n => n.Category)
                .Include(n => n.CreatedBy)
                .Include(n => n.UpdatedBy)
                .FirstOrDefaultAsync(n => n.NewsArticleId == id);
        }

        public async Task<NewsArticle?> GetByTitle(string title)
        {
            return await _context.NewsArticles.FirstOrDefaultAsync(n => n.NewsTitle == title);
        }

        public async Task<List<NewsArticle>> GetNewsArticles()
        {
            return await _context.NewsArticles
                .Include(n => n.Tags)
                .Include(n => n.Category)
                .Include(n => n.CreatedBy)
                .ToListAsync();
        }

        public async Task<FUNewsManagementSystem.Common.Common.PageResult<NewsArticle>> GetNewsArticlesPaged(string? title, int? categoryId, bool? newsStatus, int pageCurrent, int pageSize, int? createdById)
        {
            var query = _context.NewsArticles
                .Include(n => n.Tags)
                .Include(n => n.Category)
                .Include(n => n.CreatedBy)
                .AsQueryable();

            if (!string.IsNullOrEmpty(title))
            {
                query = query.Where(n => n.NewsTitle.Contains(title));
            }

            if (categoryId.HasValue)
            {
                query = query.Where(n => n.CategoryId == categoryId.Value);
            }

            if (newsStatus.HasValue)
            {
                query = query.Where(n => n.NewsStatus == newsStatus.Value);
            }

            if (createdById.HasValue)
            {
                query = query.Where(n => n.CreatedById == createdById.Value);
            }

            var total = await query.CountAsync();

            pageCurrent = pageCurrent < 1 ? 1 : pageCurrent;
            pageSize = pageSize < 1 ? 10 : pageSize;

            var items = await query.Skip((pageCurrent - 1) * pageSize).Take(pageSize).ToListAsync();

            var page = new FUNewsManagementSystem.Common.Common.PageResult<NewsArticle>
            {
                PageCurrent = pageCurrent,
                PageSize = pageSize,
                Total = total,
                Data = items
            };

            return page;
        }

        public async Task<int> Update(NewsArticle newsArticle)
        {
            _context.NewsArticles.Update(newsArticle);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<List<NewsArticle>> GetByCreatedById(int CreatedById)
        {
            return await _context.NewsArticles
                .Where(na => na.CreatedById == CreatedById)
                .ToListAsync();
        }
    }
}
