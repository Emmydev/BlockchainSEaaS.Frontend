using BlockchainSEaaS.Frontend.Contract.Response;

namespace Lending.Frontend.Contract.Response
{
    public class AuthDetails
    {
        public string Token { get; set; }
        public string Expiration { get; set; }
        public UserDetails UserDetails { get; set; }
	}
}
