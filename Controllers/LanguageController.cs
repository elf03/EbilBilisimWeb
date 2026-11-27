
using Microsoft.AspNetCore.Localization;
using Microsoft.AspNetCore.Mvc;

namespace EBilBilisimWeb.Controllers;

public class LanguageController : Controller
{
    [HttpGet]
    public IActionResult SetLanguage(string culture, string returnUrl = "/")
    {
        if (culture != "tr" && culture != "en")
        {
            culture = "tr";
        }

        Response.Cookies.Append(
            CookieRequestCultureProvider.DefaultCookieName,
            CookieRequestCultureProvider.MakeCookieValue(
                new RequestCulture(culture)
            ),
            new CookieOptions
            {
                Expires = DateTimeOffset.UtcNow.AddYears(1),
                IsEssential = true,
                SameSite = SameSiteMode.Lax
            }
        );

        if (Url.IsLocalUrl(returnUrl))
        {
            return LocalRedirect(returnUrl);
        }

        return RedirectToAction("Index", "Home");
    }
}
