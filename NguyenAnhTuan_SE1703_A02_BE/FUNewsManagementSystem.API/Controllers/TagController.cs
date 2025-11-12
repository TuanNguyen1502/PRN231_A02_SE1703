using FUNewsManagementSystem.Common.Common;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Service.Services;
using Microsoft.AspNetCore.Mvc;

namespace FUNewsManagementSystem.API.Controllers
{
    [Route("api/v1/tags")]
    [ApiController]
    public class TagController : ControllerBase
    {
        private readonly ITagService _tagService;

        public TagController(ITagService tagService)
        {
            _tagService = tagService;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] TagRequest request)
        {
            var result = await _tagService.Create(request);
            return result ? Ok(ApiResponse<string>.Success("Created tag success")) : BadRequest(ApiResponse<string>.BadRequest("Create tag failed"));
        }

        [HttpGet]
        public async Task<IActionResult> Gets()
        {
            var result = await _tagService.GetAll();
            return result != null ? Ok(ApiResponse<object>.Success("Get success", result)) : BadRequest(ApiResponse<string>.BadRequest("Get failed"));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _tagService.GetById(id);
            return result != null ? Ok(ApiResponse<object>.Success("Get success", result)) : BadRequest(ApiResponse<string>.BadRequest("Get failed"));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] TagRequest request)
        {
            var result = await _tagService.Update(id, request);
            return result ? Ok(ApiResponse<string>.Success("Updated tag success")) : BadRequest(ApiResponse<string>.BadRequest("Update tag failed"));
        }
    }
}
