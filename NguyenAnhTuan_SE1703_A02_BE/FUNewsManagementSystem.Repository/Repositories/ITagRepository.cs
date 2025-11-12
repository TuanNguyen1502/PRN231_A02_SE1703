
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public interface ITagRepository
    {
        Task<Tag?> GetById(int id);
        Task<Tag?> GetByName(string name);
        Task<int> Create(Tag tag);
        Task<int> Update(Tag tag);
        Task<int> Delete(Tag tag);
        Task<List<Tag>> GetTags();
    }
}
