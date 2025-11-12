using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;
using FUNewsManagementSystem.Repository.Repositories;

namespace FUNewsManagementSystem.Service.Services
{
    public class TagService : ITagService
    {
        private readonly ITagRepository _repository;

        public TagService(ITagRepository repository)
        {
            _repository = repository;
        }

        public async Task<bool> Create(TagRequest request)
        {
            var existingTag = await _repository.GetByName(request.TagName);
            if (existingTag != null)
            {
                throw new InvalidOperationException($"A tag with the name '{request.TagName}' already exists.");
            }

            var newTag = new Tag
            {
                TagName = request.TagName,
                Note = request.Note
            };

            var created = await _repository.Create(newTag);
            return created > 0;
        }

        public async Task<bool> Delete(int id)
        {
            var tag = await _repository.GetById(id);
            if (tag == null)
            {
                throw new KeyNotFoundException($"Tag with ID {id} was not found.");
            }

            var deleted = await _repository.Delete(tag);
            return deleted > 0;
        }

        public async Task<List<Tag>> GetAll()
        {
            var tags = await _repository.GetTags();
            return tags ?? new List<Tag>();
        }

        public async Task<Tag> GetById(int id)
        {
            var tag = await _repository.GetById(id);
            if (tag == null)
            {
                throw new KeyNotFoundException($"Tag with ID {id} does not exist.");
            }

            return tag;
        }

        public async Task<bool> Update(int id, TagRequest request)
        {
            var tag = await _repository.GetById(id);
            if (tag == null)
            {
                throw new KeyNotFoundException($"Tag with ID {id} was not found.");
            }

            if (!string.IsNullOrWhiteSpace(request.TagName))
                tag.TagName = request.TagName;

            if (!string.IsNullOrWhiteSpace(request.Note))
                tag.Note = request.Note;

            var updated = await _repository.Update(tag);
            return updated > 0;
        }
    }
}
