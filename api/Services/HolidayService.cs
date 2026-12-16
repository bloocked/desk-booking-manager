using DTOs.Holidays;
using Microsoft.Extensions.Caching.Memory;

namespace Services;

// Lithuanian public holidays from Nager.Date (https://date.nager.at), free and no key.
// Holidays don't change during a year, so each year is fetched once and cached.
public class HolidayService
{
    private readonly HttpClient _httpClient;
    private readonly IMemoryCache _cache;
    private readonly ILogger<HolidayService> _logger;

    public HolidayService(HttpClient httpClient, IMemoryCache cache, ILogger<HolidayService> logger)
    {
        _httpClient = httpClient;
        _cache = cache;
        _logger = logger;
    }

    public async Task<List<HolidayDto>> GetHolidaysAsync(int year)
    {
        if (_cache.TryGetValue(year, out List<HolidayDto>? cached) && cached != null)
        {
            return cached;
        }

        try
        {
            var holidays = await _httpClient.GetFromJsonAsync<List<HolidayDto>>($"PublicHolidays/{year}/LT") ?? [];
            _cache.Set(year, holidays, TimeSpan.FromDays(1));
            return holidays;
        }
        catch (Exception e) when (e is HttpRequestException or TaskCanceledException)
        {
            // if the holiday API is down, bookings still work (not cached, so the next call retries)
            _logger.LogWarning(e, "Could not load holidays for {Year}", year);
            return [];
        }
    }

    // the first holiday between the two dates (both included), or null
    public async Task<HolidayDto?> FindHolidayAsync(DateOnly startDate, DateOnly endDate)
    {
        for (var year = startDate.Year; year <= endDate.Year; year++)
        {
            var holiday = (await GetHolidaysAsync(year))
                .FirstOrDefault(h => h.Date >= startDate && h.Date <= endDate);
            if (holiday != null) return holiday;
        }
        return null;
    }
}
