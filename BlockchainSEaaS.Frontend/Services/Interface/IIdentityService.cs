using Lending.Frontend.Contract.Response;

namespace Lending.Frontend.Services.Interface
{
    public interface IIdentityService
    {
        Task<Response<AuthDetails>> ValidateUser(string email, string password);
    }
}
