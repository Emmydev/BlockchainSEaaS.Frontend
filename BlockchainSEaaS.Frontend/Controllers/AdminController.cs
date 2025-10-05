using BlockchainSEaaS.Frontend.Contract.Request;
using BlockchainSEaaS.Frontend.Contract.Response;
using Lending.Frontend.Contract.Request;
using Lending.Frontend.Contract.Response;
using Lending.Frontend.Services.Interface;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using RestSharp;
using System.Configuration;
using System.Net;

namespace Lending.Frontend.Controllers
{
    public class AdminController : Controller
    {
        private readonly IConfiguration _configuration;

        public AdminController(IIdentityService identityService, IConfiguration configuration)
        {
            _configuration = configuration;
        }
        public IActionResult Login()
        {
            HttpContext.Session.Clear();
            return View();
        }

        public IActionResult Dashboard()
        {
            var userId = HttpContext.Session.GetString("userId");
			if (string.IsNullOrEmpty(userId))
                return RedirectToAction("Login");

            SetViewBag();
            return View();
        }
      
		public IActionResult AddSensor()
		{
			if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
				return RedirectToAction("Login");

			SetViewBag();
			return View();
		}
		public IActionResult ViewSensors()
		{
			if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
				return RedirectToAction("Login");

			SetViewBag();
			return View();
		}
		public IActionResult AddUser()
		{
			if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
				return RedirectToAction("Login");

			SetViewBag();
			return View();
		}
		public IActionResult ViewUsers()
		{
			if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
				return RedirectToAction("Login");

			SetViewBag();
			return View();
		}
		public IActionResult Readings()
		{
			if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
				return RedirectToAction("Login");

			SetViewBag();
			return View();
		}

		[HttpPost]
        public async Task<JsonResult> ValidateUser([FromBody] LoginDetails loginDetails)
        {
            try
            {
				//            if(loginDetails.email.ToLower() == "olayinkaemmanuel52@gmail.com" && loginDetails.password.ToLower() == "test")
				//            {
				//	SetUserdetails();
				//	return Json(new { status = "success", message = "Successful" });
				//}
				//            else
				//            {
				//	return Json(new { status = "error", message = "Invalid username and password" });
				//}


				var client = new RestClient(_configuration["API:BaseURL"].ToString());
				var request = new RestRequest($"Authentication/Login", Method.Post);

				request.AddJsonBody(new
				{
					email = loginDetails.email,
					password = loginDetails.password
				});

				RestResponse response = await client.ExecuteAsync(request);

				var validateUser = JsonConvert.DeserializeObject<Response<AuthDetails>>(response.Content);

				if (!response.IsSuccessful)
					return Json(new { status = "error", message = validateUser.Message });

				SetUserdetails(validateUser.Result.UserDetails);
				return Json(new { status = "success", message = validateUser.Message });
			}
            catch (Exception ex)
            {
                return Json(new { status = "error", message = "Error Encountered!" });
            }
        }
        [HttpPost]
        public async Task<JsonResult> AddSensor([FromBody] SensorRequest sensorRequest)
        {
            try
            {
				try
				{
					var client = new RestClient(_configuration["API:BaseURL"].ToString());
					var request = new RestRequest($"Sensor/CreateSensor", Method.Post);

					request.AddJsonBody(new
					{
						name = sensorRequest.Name,
						type = sensorRequest.Type,
                        location = sensorRequest.Location
					});

					RestResponse response = await client.ExecuteAsync(request);

					if (!response.IsSuccessful)
					{
						return Json(new { status = "error", message = "Error encountered!" });
					}

					return Json(new { status = "success", message = "Successful" });
				}
				catch (Exception ex)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}
            }
            catch (Exception ex)
            {
                return Json(new { status = "error", message = "Error Encountered!" });
            }
        }

		[HttpGet]
		public async Task<JsonResult> GetAllSensors()
		{
			try
			{
				var client = new RestClient(_configuration["API:BaseURL"].ToString());
				var request = new RestRequest($"Sensor/GetAllSensors", Method.Get);

				RestResponse response = await client.ExecuteAsync(request);

				if (!response.IsSuccessful)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				var result = JsonConvert.DeserializeObject<Response<List<SensorDetails>>>(response.Content);
				if (result == null)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				return Json(new { status = "success", message = result.Message, result = result.Result });
			}
			catch (Exception ex)
			{
				return Json(new { status = "error", message = "Error encountered!" });
			}
		}

		[HttpGet]
		public async Task<JsonResult> GetAllReadings()
		{
			try
			{
				var client = new RestClient(_configuration["API:BaseURL"].ToString());
				var request = new RestRequest($"Sensor/GetAllSensorData", Method.Get);

				RestResponse response = await client.ExecuteAsync(request);

				if (!response.IsSuccessful)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				var result = JsonConvert.DeserializeObject<Response<List<SensorReading>>>(response.Content);
				if (result == null)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				return Json(new { status = "success", message = result.Message, result = result.Result });
			}
			catch (Exception ex)
			{
				return Json(new { status = "error", message = "Error encountered!" });
			}
		}
		[HttpGet]
		public async Task<JsonResult> GetDashboardCount()
		{
			try
			{
				var client = new RestClient(_configuration["API:BaseURL"].ToString());
				var request = new RestRequest($"Sensor/GetDashboardCount", Method.Get);

				RestResponse response = await client.ExecuteAsync(request);

				if (!response.IsSuccessful)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				var result = JsonConvert.DeserializeObject<Response<DashboardCount>>(response.Content);
				if (result == null)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				return Json(new { status = "success", message = result.Message, result = result.Result });
			}
			catch (Exception ex)
			{
				return Json(new { status = "error", message = "Error encountered!" });
			}
		}
		[HttpPost]
		public async Task<JsonResult> AddUser([FromBody] RegisterDto register)
		{
			try
			{
				try
				{
					var client = new RestClient(_configuration["API:BaseURL"].ToString());
					var request = new RestRequest($"User/Register", Method.Post);

					request.AddJsonBody(new
					{
						name = register.Name,
						role = register.Role,
						email = register.Email
					});

					RestResponse response = await client.ExecuteAsync(request);

					if (!response.IsSuccessful)
					{
						return Json(new { status = "error", message = "Error encountered!" });
					}

					return Json(new { status = "success", message = "Successful" });
				}
				catch (Exception ex)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}
			}
			catch (Exception ex)
			{
				return Json(new { status = "error", message = "Error Encountered!" });
			}
		}
		[HttpGet]
		public async Task<JsonResult> GetAllUsers()
		{
			try
			{
				var client = new RestClient(_configuration["API:BaseURL"].ToString());
				var request = new RestRequest($"User/GetAllUsers", Method.Get);

				RestResponse response = await client.ExecuteAsync(request);

				if (!response.IsSuccessful)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				var result = JsonConvert.DeserializeObject<Response<List<UserDetails>>>(response.Content);
				if (result == null)
				{
					return Json(new { status = "error", message = "Error encountered!" });
				}

				return Json(new { status = "success", message = result.Message, result = result.Result });
			}
			catch (Exception ex)
			{
				return Json(new { status = "error", message = "Error encountered!" });
			}
		}
		//[HttpPost("Admin/GetLoanAttempts")]
		//      public async Task<JsonResult> GetLoanAttempts([FromBody]GetRequest getRequest)
		//      {
		//          try
		//          {
		//              if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
		//                   return Json(new { status = "error", message = "Authentication Failed!" });

		//              var token = await _identityService.ValidateUser(_configuration["LendingAPI:Username"], _configuration["LendingAPI:Password"]);

		//              var client = new RestClient(_configuration["LendingAPI:BaseURL"].ToString());
		//              var request = new RestRequest($"loan/GetLoanAttempts?pageNumber={getRequest.pageNumber}&pageSize={getRequest.pageSize}&filter={getRequest.filter}", Method.Get);
		//              request.AddHeader("Authorization", $"Bearer {token.Result.authDetails.Token}");

		//              RestResponse response = await client.ExecuteAsync(request);

		//              if (response.StatusCode != HttpStatusCode.OK && response.StatusCode != HttpStatusCode.BadRequest)
		//              {
		//                  return Json(new { status = "error", message = "Error encountered!" });
		//              }

		//              var result = JsonConvert.DeserializeObject<Response<GetResponse<LoanAttempts>>>(response.Content);
		//              if (result == null)
		//              {
		//                  return Json(new { status = "error", message = "Error encountered!" });
		//              }

		//              return Json(new { status = "success", message = result.Message, result = result.Result });
		//          }
		//          catch (Exception ex)
		//          {
		//              return Json(new { status = "error", message = "Error encountered!" });
		//          }
		//      }

		//[HttpGet("Admin/GetDashboard")]
		//public async Task<JsonResult> GetDashboard()
		//{
		//    try
		//    {
		//        if (string.IsNullOrEmpty(HttpContext.Session.GetString("userId")))
		//            return Json(new { status = "error", message = "Authentication Failed!" });

		//        var token = await _identityService.ValidateUser(_configuration["LendingAPI:Username"], _configuration["LendingAPI:Password"]);

		//        var client = new RestClient(_configuration["LendingAPI:BaseURL"].ToString());
		//        var request = new RestRequest($"loan/GetDashboard", Method.Get);
		//        request.AddHeader("Authorization", $"Bearer {token.Result.authDetails.Token}");
		//        request.AddHeader("AuthorizationKey", _configuration["LendingAPI:AuthorizationKey"]);

		//        RestResponse response = await client.ExecuteAsync(request);
		//        var result = JsonConvert.DeserializeObject<Response<Dashboard>>(response.Content);

		//        if (result == null)
		//            return Json(new { status = "error", message = "Error Encountered!" });
		//        if (result.Status != "00")
		//            return Json(new { status = "error", message = result.Message });

		//        return Json(new { status = "success", message = result.Message, result = result.Result });
		//    }
		//    catch (Exception ex)
		//    {
		//        return Json(new { status = "error", message = "Error encountered!" });
		//    }
		//}

		private void SetUserdetails(UserDetails userDetails)
        {
			HttpContext.Session.SetString("userId", userDetails.Email);
			HttpContext.Session.SetString("userEmail", userDetails.Email);
			HttpContext.Session.SetString("firstName", userDetails.Name.Split(" ")[0]);
			HttpContext.Session.SetString("lastName", userDetails.Name.Split(" ")[1]);
			HttpContext.Session.SetString("role", userDetails.Role);

		}
        private void SetViewBag()
        {
            ViewBag.Name = $"{HttpContext.Session.GetString("firstName")} {HttpContext.Session.GetString("lastName")}";
            ViewBag.Role = HttpContext.Session.GetString("role");
        }
    }
}
