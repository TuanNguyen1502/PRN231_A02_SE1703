using FUNewsManagementSystem.Common.Common;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Service.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;

namespace FUNewsManagementSystem.API.Controllers
{
    [Route("api/v1/system-accounts")]
    [ApiController]
    public class SystemAccountController : ControllerBase
    {
        private readonly ISystemAccountService _service;

        public SystemAccountController(ISystemAccountService service)
        {
            _service = service;
        }

        [Authorize(Roles = "0")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] AccountRequest request)
        {
            var result = await _service.Create(request);
            return result ? Ok(ApiResponse<object>.Success("Created success")) : BadRequest(ApiResponse<string>.BadRequest("Create failed"));
        }

        [HttpGet]
        [Authorize(Roles = "0")]
        public async Task<IActionResult> Gets()
        {
            var result = await _service.GetAll();
            return result != null ? Ok(ApiResponse<object>.Success("Get Success", result)) : BadRequest(ApiResponse<string>.BadRequest());
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "0,1,2,3")]
        public async Task<IActionResult> Get(int id)
        {
            var result = await _service.GetById(id);
            return result != null ? Ok(ApiResponse<object>.Success("Get Success", result)) : BadRequest(ApiResponse<string>.BadRequest());
        }

        [HttpPut("{id}")]
        [Authorize(Roles= "0,1,2,3")]
        public async Task<IActionResult> Update(int id, [FromBody] AccountUpdateRequest request)
        {
            var result = await _service.Update(id, request);
            return result ? Ok(ApiResponse<string>.Success("Updated success")) : BadRequest(ApiResponse<string>.BadRequest("Update failed"));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles= "0")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.Delete(id);
            return result ? Ok(ApiResponse<string>.Success("Deleted success")) : BadRequest(ApiResponse<string>.BadRequest("Delete failed"));
        }

        [HttpGet("profile")]
        [Authorize]
        public async Task<IActionResult> GetProfile()
        {
            // The token sets ClaimTypes.Name to the account email in JwtService.GenerateToken
            var email = User.FindFirst(ClaimTypes.Name)?.Value;
            if (string.IsNullOrEmpty(email)) return BadRequest(ApiResponse<string>.BadRequest("Cannot find user email in token"));

            var result = await _service.GetByEmail(email);
            return result != null ? Ok(ApiResponse<object>.Success("Get Profile Success", result)) : BadRequest(ApiResponse<string>.BadRequest("Profile not found"));
        }
    }
}
