
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Service.Services
{
    public interface ICategoryService
    {
        Task<Category> GetById(int id);
        Task<FUNewsManagementSystem.Common.Common.PageResult<Category>> GetAll(string? name, int? parentCategoryId, bool? isActive, int pageCurrent, int pageSize);
        Task<bool> Create(CategoryRequest request);
        Task<bool> Update(int id, CategoryRequest request);
        Task<bool> Delete(int id);
    }
}
