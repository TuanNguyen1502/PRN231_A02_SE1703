using FUNewsManagementSystem.Common.Common;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Service.Services;
using Microsoft.AspNetCore.Mvc;

namespace FUNewsManagementSystem.API.Controllers
{
    [Route("api/v1/categories")]
    [ApiController]
    public class CategoryController : ControllerBase
    {
        private readonly ICategoryService _categoryService;

        public CategoryController(ICategoryService categoryService)
        {
            _categoryService = categoryService;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CategoryRequest request)
        {
            var result = await _categoryService.Create(request);
            return result ? Ok(ApiResponse<string>.Success("Created category success")) : BadRequest(ApiResponse<string>.BadRequest("Create category failed"));
        }

        [HttpGet]
        public async Task<IActionResult> Gets([FromQuery] string? name = null, [FromQuery] int? parentCategoryId = null, [FromQuery] bool? isActive = null, [FromQuery] int pageCurrent = 1, [FromQuery] int pageSize = 10)
        {
            var result = await _categoryService.GetAll(name, parentCategoryId, isActive, pageCurrent, pageSize);
            return result != null ? Ok(ApiResponse<object>.Success("Get success", result)) : BadRequest(ApiResponse<string>.BadRequest("Get failed"));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _categoryService.GetById(id);
            return result != null ? Ok(ApiResponse<object>.Success("Get success", result)) : BadRequest(ApiResponse<string>.BadRequest("Get failed"));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CategoryRequest request)
        {
            var result = await _categoryService.Update(id, request);
            return result ? Ok(ApiResponse<string>.Success("Updated category success")) : BadRequest(ApiResponse<string>.BadRequest("Update category failed"));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _categoryService.Delete(id);
            return result ? Ok(ApiResponse<string>.Success("Deleted category success")) : BadRequest(ApiResponse<string>.BadRequest("Delete failed"));
        }

    }
}
