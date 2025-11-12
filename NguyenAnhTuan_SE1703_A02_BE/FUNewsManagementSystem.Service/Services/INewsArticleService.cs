using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Service.Services
{
    public interface INewsArticleService
    {
        Task<FUNewsManagementSystem.Common.Common.Dtos.NewsArticleDto?> GetById(int id);
        Task<FUNewsManagementSystem.Common.Common.PageResult<FUNewsManagementSystem.Common.Common.Dtos.NewsArticleDto>> GetAll(string? title, int? categoryId, bool? newsStatus, int pageCurrent, int pageSize, int? createdById);
        Task<bool> Create(NewsArticleRequest request);
        Task<bool> Update(int id, NewsArticleRequest request);
        Task<bool> Delete(int id);
    }
}
