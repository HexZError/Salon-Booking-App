using Microsoft.AspNetCore.Mvc;

namespace SalonApp.Controllers
{
    public class HomeController: Controller
    {
        public IActionResult Home()
        {
            return View();
        }
    }
}
