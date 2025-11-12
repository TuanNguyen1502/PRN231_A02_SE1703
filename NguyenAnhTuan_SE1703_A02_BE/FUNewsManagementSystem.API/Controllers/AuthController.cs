using FUNewsManagementSystem.Common.Common;
using FUNewsManagementSystem.Common.Requests;
using FUNewsManagementSystem.Service.Services;
using Microsoft.AspNetCore.Mvc;

namespace FUNewsManagementSystem.API.Controllers
{
    [Route("api/v1/auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IJwtService _jwtService;

        public AuthController(IAuthService authService, IJwtService jwtService)
        {
            _authService = authService;
            _jwtService = jwtService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var result = await _authService.Login(request);
            string token = _jwtService.GenerateToken(result.AccountEmail, result.AccountRole);
            return result != null ? Ok(ApiResponse<object>.Success("Login success", new
            {
                Token = token,
                role = result.AccountRole
            })) : BadRequest(ApiResponse<string>.BadRequest("Login failed"));
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            var result = await _authService.Register(request);
            return result ? Ok(ApiResponse<string>.Success("Register success")) : BadRequest(ApiResponse<string>.BadRequest("Register failed"));
        }
    }
}
