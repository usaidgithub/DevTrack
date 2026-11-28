
using Microsoft.AspNetCore.Mvc;
using DevTrack.API.DTOs;
using DevTrack.API.Services;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.AspNetCore.Antiforgery;

namespace DevTrack.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;
    private readonly IAntiforgery _antiforgery;

    private const string CookieName = "access_token";


    public AuthController(
    AuthService authService,
    IAntiforgery antiforgery)
    {
        _authService = authService;
        _antiforgery = antiforgery;
    }

    // POST: api/auth/register

    [HttpPost("register")]
    public async Task<IActionResult> Register(
        [FromBody] RegisterRequest request)
    {
        var result = await _authService.Register(
            request.FullName,
            request.Email,
            request.Password
        );

        if (!result.Succeeded)
        {
            return BadRequest(new
            {
                errors = result.Errors.Select(error => error.Description)
            });
        }

        return Ok(new
        {
            message = "User registered successfully"
        });
    }

    // POST: api/auth/login

    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequest request)
    {
        var token = await _authService.Login(
            request.Email,
            request.Password
        );

        if (token == null)
        {
            return Unauthorized(new
            {
                message = "Invalid email or password"
            });
        }

        // Read the expiration time from the generated JWT
        var jwt = new JwtSecurityTokenHandler().ReadJwtToken(token);

        var cookieOptions = new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.None,
            Expires = new DateTimeOffset(jwt.ValidTo),
            Path = "/"
        };

        // Set the JWT as an HttpOnly cookie
        Response.Cookies.Append(
            CookieName,
            token,
            cookieOptions
        );

        return Ok(new
        {
            message = "Login successful"
        });
    }

    // POST: api/auth/logout

    [HttpPost("logout")]
    public IActionResult Logout()
    {
        Response.Cookies.Delete(
            CookieName,
            new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Path = "/"
            }
        );

        return Ok(new
        {
            message = "Logged out successfully"
        });
    }
    // GET: api/auth/me
    [Authorize]
    [HttpGet("me")]
    public IActionResult GetCurrentUser()
    {
        return Ok(new
        {
            id = User.FindFirstValue(ClaimTypes.NameIdentifier),
            fullName = User.FindFirstValue(ClaimTypes.Name),
            email = User.FindFirstValue(ClaimTypes.Email)
        });
    }

    // GET: api/auth/csrf
    [AllowAnonymous]
    [HttpGet("csrf")]
    public IActionResult GetCsrfToken()
    {
        var tokens = _antiforgery.GetAndStoreTokens(HttpContext);

        return Ok(new
        {
            requestToken = tokens.RequestToken
        });
    }
}
