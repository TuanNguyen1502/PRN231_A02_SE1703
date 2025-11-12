using FUNewsManagementSystem.Repository.Configuration;
using FUNewsManagementSystem.Service.Configuration;

namespace FUNewsManagementSystem.API.Configuration
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddAppDI(this IServiceCollection services)
        {
            services.AddServiceDI().AddRepoDI().AddSwaggerDependencies();
            return services;
        }
    }
}
