
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public interface INewsArticleRepository
    {
        Task<NewsArticle?> GetById(int id);
        Task<NewsArticle?> GetByTitle(string title);
        Task<int> Create(NewsArticle newsArticle);
        Task<int> Update(NewsArticle newsArticle);
        Task<int> Delete(NewsArticle newsArticle);
        Task<List<NewsArticle>> GetNewsArticles();
        Task<FUNewsManagementSystem.Common.Common.PageResult<NewsArticle>> GetNewsArticlesPaged(string? title, int? categoryId, bool? newsStatus, int pageCurrent, int pageSize, int? createdById);
        Task<List<NewsArticle>> GetByCreatedById(int CreatedById);
    }
}
