
using funewsmanagementsystem.repository.repositories;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Service.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryrepository _categoryrepository;

        public CategoryService(ICategoryrepository categoryrepository)
        {
            _categoryrepository = categoryrepository;
        }

        public async Task<bool> Create(CategoryRequest request)
        {
            try
            {
                var cateExisting = await _categoryrepository.GetByName(request.CategoryName);
                if (cateExisting != null) throw new Exception($"Category name already exist with name {request.CategoryName}");
                cateExisting = new Category
                {
                    CategoryName = request.CategoryName,
                    CategoryDescription = request.CategoryDescription,
                    ParentCategoryId = request.ParentCategoryId,
                    IsActive = true,
                };
                var result = await _categoryrepository.Create(cateExisting);
                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}");
            }
        }

        public async Task<bool> Delete(int id)
        {
            try
            {
                var cateExisting = await _categoryrepository.GetById(id);
                if (cateExisting == null) throw new Exception("Category do not exist");
                if (cateExisting.NewsArticles != null && cateExisting.NewsArticles.Count > 0)
                    throw new Exception("Cannot delete category with assigned news articles.");
                var result = await _categoryrepository.Delete(cateExisting);
                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}");
            }
        }

        public async Task<FUNewsManagementSystem.Common.Common.PageResult<Category>> GetAll(string? name, int? parentCategoryId, bool? isActive, int pageCurrent, int pageSize)
        {
            try
            {
                var result = await _categoryrepository.GetCategoriesPaged(name, parentCategoryId, isActive, pageCurrent, pageSize);
                return result;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}");
            }
        }

        public async Task<Category> GetById(int id)
        {
            try
            {
                var cateExisting = await _categoryrepository.GetById(id);
                if (cateExisting == null) throw new Exception("Category do not exist");
                return cateExisting;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}");
            }
        }

        public async Task<bool> Update(int id, CategoryRequest reuqest)
        {
            try
            {
                var cateExisting = await _categoryrepository.GetById(id);
                if (cateExisting == null) throw new Exception("Category do not exist");
                if (!string.IsNullOrEmpty(reuqest.CategoryName)) cateExisting.CategoryName = reuqest.CategoryName;
                if (!string.IsNullOrEmpty(reuqest.CategoryDescription)) cateExisting.CategoryDescription = reuqest.CategoryDescription;
                if (reuqest.ParentCategoryId >= 1) cateExisting.ParentCategoryId = reuqest.ParentCategoryId;
                if (reuqest.IsActive != null) cateExisting.IsActive = reuqest.IsActive.Value;
                var result = await _categoryrepository.Update(cateExisting);
                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}");
            }
        }
    }
}
