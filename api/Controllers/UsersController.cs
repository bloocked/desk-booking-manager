using Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DTOs.Users;
using Microsoft.AspNetCore.Authorization;
using Models;
using System.Security.Claims;

namespace Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly ApiDbContext _context;

    public UsersController(ApiDbContext context)
    {
        _context = context;
    }

    // "me" is a resource whose identity comes from the token, not the URL.
    // That's why the client never needs to know (or can fake) its own numeric id.
    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetMe()
    {
        var auth0Id = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Auth0Id == auth0Id);
        if (user == null)
        {
            // logged in with Auth0, but no profile in our DB yet -> the client should PUT /me
            return NotFound();
        }

        return Ok(ToDto(user));
    }

    // PUT = "create or replace the resource at this URL". It is idempotent: sending it twice
    // gives the same result, which makes it safe for the frontend to call on every login.
    // 201 when the user was created, 200 when updated (RFC 9110, section 9.3.4).
    // GET must stay "safe" (no side effects), so creating the user does not happen in GET.
    [Authorize]
    [HttpPut("me")]
    public async Task<IActionResult> PutMe(UserUpdateDto dto)
    {
        var auth0Id = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Auth0Id == auth0Id);

        if (user == null)
        {
            user = new User
            {
                Auth0Id = auth0Id,
                FirstName = dto.FirstName,
                LastName = dto.LastName
            };
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetMe), ToDto(user));
        }

        user.FirstName = dto.FirstName;
        user.LastName = dto.LastName;
        await _context.SaveChangesAsync();
        return Ok(ToDto(user));
    }

    // :int so "me" can never be mistaken for an id
    [Authorize]
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetUser(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null)
        {
            return NotFound();
        }

        return Ok(ToDto(user));
    }

    private static UserResponseDto ToDto(User user) => new()
    {
        Id = user.Id,
        FirstName = user.FirstName,
        LastName = user.LastName
    };
}
