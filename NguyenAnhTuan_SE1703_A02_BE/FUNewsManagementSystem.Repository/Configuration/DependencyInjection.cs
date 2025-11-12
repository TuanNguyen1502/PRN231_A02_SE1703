
using funewsmanagementsystem.repository.repositories;
using FUNewsManagementSystem.Repository.Repositories;
using Microsoft.Extensions.DependencyInjection;

namespace FUNewsManagementSystem.Repository.Configuration
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddRepoDI(this IServiceCollection services)
        {
            services.AddScoped<ICategoryrepository, CategoryRepository>();
            services.AddScoped<ISystemAccountRepository, SystemAccountRepository>();
            services.AddScoped<INewsArticleRepository, NewsArticleRepository>();
            services.AddScoped<ITagRepository, TagRepository>();

            return services;
        }
    }
}