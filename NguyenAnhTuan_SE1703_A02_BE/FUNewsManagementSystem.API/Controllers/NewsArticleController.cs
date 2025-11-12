using FUNewsManagementSystem.Common.Common;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Service.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FUNewsManagementSystem.API.Controllers
{
    [Route("api/v1/news-articles")]
    [ApiController]
    public class NewsArticleController : ControllerBase
    {
        private readonly INewsArticleService _service;

        public NewsArticleController(INewsArticleService service)
        {
            _service = service;
        }

        // [Authorize(Roles = "0")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] NewsArticleRequest request)
        {
            var result = await _service.Create(request);
            return result ? Ok(ApiResponse<object>.Success("Created success")) : BadRequest(ApiResponse<string>.BadRequest("Create failed"));
        }

        // [Authorize(Roles = "0")]
        [HttpGet]
        public async Task<IActionResult> Gets([FromQuery] string? title = null, [FromQuery] int? categoryId = null, [FromQuery] bool? newsStatus = null, [FromQuery] int pageCurrent = 1, [FromQuery] int pageSize = 10, [FromQuery] int? createdById = null)
        {
            var page = await _service.GetAll(title, categoryId, newsStatus, pageCurrent, pageSize, createdById);
            if (page == null) return BadRequest(ApiResponse<string>.BadRequest());
            return Ok(ApiResponse<object>.Success("Get Success", page));
        }

        // [Authorize(Roles = "0,1,2,3")]
        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var result = await _service.GetById(id);
            return result != null ? Ok(ApiResponse<object>.Success("Get Success", result)) : BadRequest(ApiResponse<string>.BadRequest());
        }

        // [Authorize(Roles = "0,1,2,3")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] NewsArticleRequest request)
        {
            var result = await _service.Update(id, request);
            return result ? Ok(ApiResponse<string>.Success("Updated success")) : BadRequest(ApiResponse<string>.BadRequest("Update failed"));
        }

        // [Authorize(Roles = "0")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.Delete(id);
            return result ? Ok(ApiResponse<string>.Success("Deleted success")) : BadRequest(ApiResponse<string>.BadRequest("Delete failed"));
        }
    }
}