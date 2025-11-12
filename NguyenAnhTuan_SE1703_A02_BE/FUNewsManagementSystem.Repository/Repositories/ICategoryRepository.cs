using FUNewsManagementSystem.Common.Common;
using FUNewsManagementSystem.Repository.Models;

namespace funewsmanagementsystem.repository.repositories
{
    public interface ICategoryrepository
    {
        Task<Category?> GetById(int id);
        Task<Category?> GetByName(string name);
        Task<int> Create(Category category);
        Task<int> Update(Category category);
        Task<int> Delete(Category category);
        Task<List<Category>> GetCategories();

        // Paged and filtered categories
        Task<PageResult<Category>> GetCategoriesPaged(string? name, int? parentCategoryId, bool? isActive, int pageCurrent, int pageSize);
    }
}
