using Microsoft.AspNetCore.Mvc;

namespace Lending.Frontend.Controllers
{
    public class LoginController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
