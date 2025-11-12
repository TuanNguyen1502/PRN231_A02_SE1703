
using FUNewsManagementSystem.Service.Services;
using Microsoft.Extensions.DependencyInjection;

namespace FUNewsManagementSystem.Service.Configuration
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddServiceDI(this IServiceCollection services)
        {
            services.AddScoped<ISystemAccountService, SystemAccountService>();
            services.AddScoped<IAuthService, AuthService>();
            services.AddScoped<IJwtService, JwtService>();
            services.AddScoped<ICategoryService, CategoryService>();
            services.AddScoped<INewsArticleService, NewsArticleService>();
            services.AddScoped<ITagService, TagService>();
            services.AddScoped<IPasswordHasher, PasswordHasher>();
            return services;
        }
    }

}