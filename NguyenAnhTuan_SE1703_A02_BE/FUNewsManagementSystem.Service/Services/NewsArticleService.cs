using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using funewsmanagementsystem.repository.repositories;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Common.Common.Dtos;
using FUNewsManagementSystem.Repository.Models;
using FUNewsManagementSystem.Repository.Repositories;

namespace FUNewsManagementSystem.Service.Services
{
    public class NewsArticleService : INewsArticleService
    {
        private readonly INewsArticleRepository _repository;
        private readonly ITagRepository _tagRepository;

        public NewsArticleService(INewsArticleRepository repository, ITagRepository tagRepository)
        {
            _repository = repository;
            _tagRepository = tagRepository;
        }

        public async Task<bool> Create(NewsArticleRequest request)
        {
            try
            {
                var entity = new NewsArticle
                {
                    NewsTitle = request.NewsTitle,
                    Headline = request.Headline,
                    NewsContent = request.NewsContent,
                    NewsSource = request.NewsSource,
                    CategoryId = request.CategoryId,
                    NewsStatus = request.NewsStatus,
                    CreatedById = request.CreatedById,
                    CreatedDate = DateTime.UtcNow
                };

                if (request.TagNames != null && request.TagNames.Any())
                {
                    foreach (var tagName in request.TagNames.Distinct(StringComparer.OrdinalIgnoreCase))
                    {
                        // create Tag object; repository may handle duplicates when saving
                        entity.Tags.Add(new Tag { TagName = tagName.Trim() });
                    }
                }

                var result = await _repository.Create(entity);
                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}", ex);
            }
        }

        public async Task<bool> Delete(int id)
        {
            try
            {
                var existing = await _repository.GetById(id);
                if (existing == null) throw new Exception("News article not found.");
                var result = await _repository.Delete(existing);
                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}", ex);
            }
        }

        public async Task<FUNewsManagementSystem.Common.Common.PageResult<NewsArticleDto>> GetAll(string? title, int? categoryId, bool? newsStatus, int pageCurrent, int pageSize, int? createdById)
        {
            try
            {
                var page = await _repository.GetNewsArticlesPaged(title, categoryId, newsStatus, pageCurrent, pageSize, createdById);

                var dtoPage = new FUNewsManagementSystem.Common.Common.PageResult<NewsArticleDto>
                {
                    PageCurrent = page.PageCurrent,
                    PageSize = page.PageSize,
                    Total = page.Total,
                    Data = page.Data.Select(n => new NewsArticleDto
                    {
                        NewsArticleId = n.NewsArticleId,
                        NewsTitle = n.NewsTitle,
                        Headline = n.Headline,
                        CreatedDate = n.CreatedDate,
                        NewsContent = n.NewsContent,
                        NewsSource = n.NewsSource,
                        CategoryId = n.CategoryId,
                        NewsStatus = n.NewsStatus,
                        CreatedById = n.CreatedById,
                        UpdatedById = n.UpdatedById,
                        ModifiedDate = n.ModifiedDate,
                        Category = n.Category == null ? null : new CategoryDto
                        {
                            CategoryId = n.Category.CategoryId,
                            CategoryName = n.Category.CategoryName,
                            CategoryDescription = n.Category.CategoryDescription,
                            ParentCategoryId = n.Category.ParentCategoryId,
                            IsActive = n.Category.IsActive
                        },
                        TagCount = n.Tags?.Count ?? 0,
                        Tags = n.Tags?.Select(t => new TagDto { TagId = t.TagId, TagName = t.TagName }).ToList() ?? new List<TagDto>()
                    }).ToList()
                };

                return dtoPage;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}", ex);
            }
        }

    public async Task<NewsArticleDto?> GetById(int id)
        {
            try
            {
                var n = await _repository.GetById(id);
                if (n == null) return null;
                var dto = new NewsArticleDto
                {
                    NewsArticleId = n.NewsArticleId,
                    NewsTitle = n.NewsTitle,
                    Headline = n.Headline,
                    CreatedDate = n.CreatedDate,
                    NewsContent = n.NewsContent,
                    NewsSource = n.NewsSource,
                    CategoryId = n.CategoryId,
                    NewsStatus = n.NewsStatus,
                    CreatedById = n.CreatedById,
                    UpdatedById = n.UpdatedById,
                    ModifiedDate = n.ModifiedDate,
                    Category = n.Category == null ? null : new CategoryDto
                    {
                        CategoryId = n.Category.CategoryId,
                        CategoryName = n.Category.CategoryName,
                        CategoryDescription = n.Category.CategoryDescription,
                        ParentCategoryId = n.Category.ParentCategoryId,
                        IsActive = n.Category.IsActive
                    },
                    TagCount = n.Tags?.Count ?? 0,
                    Tags = n.Tags?.Select(t => new TagDto { TagId = t.TagId, TagName = t.TagName }).ToList() ?? new List<TagDto>()
                };
                return dto;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}", ex);
            }
        }

        public async Task<bool> Update(int id, NewsArticleRequest request)
        {
            try
            {
                var existing = await _repository.GetById(id);
                if (existing == null) throw new Exception("News article not found.");

                existing.NewsTitle = request.NewsTitle;
                existing.Headline = request.Headline;
                existing.NewsContent = request.NewsContent;
                existing.NewsSource = request.NewsSource;
                existing.CategoryId = request.CategoryId;
                existing.NewsStatus = request.NewsStatus;
                existing.UpdatedById = request.UpdatedById;
                existing.ModifiedDate = DateTime.UtcNow;
                existing.Tags.Clear();
                if (request.TagNames != null && request.TagNames.Any())
                {
                    foreach (var tagName in request.TagNames.Distinct(StringComparer.OrdinalIgnoreCase))
                    {
                        existing.Tags.Add(new Tag { TagName = tagName.Trim() });
                    }
                }

                var result = await _repository.Update(existing);
                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error: {ex.Message}", ex);
            }
        }
    }
}
