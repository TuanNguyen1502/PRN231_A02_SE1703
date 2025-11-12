
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Repository.Models;

namespace FUNewsManagementSystem.Service.Services
{
    public interface ITagService
    {
        Task<Tag> GetById(int id);
        Task<List<Tag>> GetAll();
        Task<bool> Create(TagRequest request);
        Task<bool> Update(int id, TagRequest request);
        Task<bool> Delete(int id);
    }
}
