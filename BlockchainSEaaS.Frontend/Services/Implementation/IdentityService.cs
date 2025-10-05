using Lending.Frontend.Contract.Response;
using Lending.Frontend.Services.Interface;
using Newtonsoft.Json;
using RestSharp;
using System.Net;

namespace Lending.Frontend.Services.Implementation
{
    public class IdentityService : IIdentityService
    {
        private readonly IConfiguration _configuration;

        public IdentityService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task<Response<AuthDetails>> ValidateUser(string email, string password)
        {
            try
            {
                var client = new RestClient(_configuration["LendingAPI:BaseURL"].ToString());
                var request = new RestRequest($"user/Login", Method.Post);

                request.AddJsonBody(new
                {
                    email = email,
                    password = password
                });

                RestResponse response = await client.ExecuteAsync(request);

                if (response.StatusCode != HttpStatusCode.OK && response.StatusCode != HttpStatusCode.BadRequest)
                {
                    //_logger.Error($"Error validating user || StatusCode: {response.StatusCode} || Content: " + response.Content);
                    return null;
                }

                var result = JsonConvert.DeserializeObject<Response<AuthDetails>>(response.Content);
                if (result == null)
                {
                    //_logger.Warn($"Error validating user || StatusCode: {response.StatusCode} ErrorMessage: {response.ErrorMessage}");
                    return null;
                }

                return result;
            }
            catch (Exception ex)
            {
                //_logger.Error($"Error occurred || {ex}");
                return null;
            }
        }
    }
}
