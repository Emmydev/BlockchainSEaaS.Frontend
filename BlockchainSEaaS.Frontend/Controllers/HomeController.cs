using Lending.Frontend.Contract.Response;
using Lending.Frontend.Models;
using Lending.Frontend.Services.Interface;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using RestSharp;
using System.Diagnostics;
using System.Net;

namespace Lending.Frontend.Controllers
{
    [Route("/")]
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly IConfiguration _configuration;
        private readonly IIdentityService _identityService;

        public HomeController(ILogger<HomeController> logger, IConfiguration configuration, IIdentityService identityService)
        {
            _logger = logger;
            _configuration = configuration;
            _identityService = identityService;
        }

        public IActionResult Index()
        {
            HttpContext.Session.Clear();
            return View();
        }
        
        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        [HttpGet("Error")]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}