using Microsoft.AspNetCore.Mvc;
using Services;

namespace Controllers;

[ApiController]
[Route("api/[controller]")]
public class HolidaysController : ControllerBase
{
    private readonly HolidayService _holidayService;

    public HolidaysController(HolidayService holidayService)
    {
        _holidayService = holidayService;
    }

    [HttpGet]
    public async Task<IActionResult> GetHolidays([FromQuery] int year)
    {
        if (year < 2000 || year > 2100)
        {
            return BadRequest("Year must be between 2000 and 2100");
        }

        return Ok(await _holidayService.GetHolidaysAsync(year));
    }
}
