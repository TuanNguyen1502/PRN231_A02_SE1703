using FUNewsManagementSystem.Repository.Models;
using Microsoft.EntityFrameworkCore;

namespace FUNewsManagementSystem.Repository.Repositories
{
    public class TagRepository : ITagRepository
    {
        private readonly FUNewsManagementSystemContext _context;

        public TagRepository(FUNewsManagementSystemContext context)
        {
            _context = context;
        }

        public async Task<int> Create(Tag tag)
        {
            await _context.Tags.AddAsync(tag);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<int> Delete(Tag tag)
        {
            _context.Tags.Remove(tag);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }

        public async Task<Tag?> GetById(int id)
        {
            return await _context.Tags.FindAsync(id);
        }

        public async Task<Tag?> GetByName(string name)
        {
            return await _context.Tags.FirstOrDefaultAsync(t => t.TagName == name);
        }

        public async Task<List<Tag>> GetTags()
        {
            return await _context.Tags.ToListAsync();
        }

        public async Task<int> Update(Tag tag)
        {
            _context.Tags.Update(tag);
            var result = await _context.SaveChangesAsync();
            return result > 0 ? 1 : 0;
        }
    }
}
