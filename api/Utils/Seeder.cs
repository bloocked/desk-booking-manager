using Data;
using Microsoft.EntityFrameworkCore;
using Models;

namespace utils;

public class Seeder
{
    public static async Task Seed(ApiDbContext context)
    {
        // data persists in SQLite, so only seed an empty database
        if (await context.Desks.AnyAsync() || await context.Users.AnyAsync())
        {
            return;
        }

        var demo = new User { FirstName = "Demo", LastName = "User" };
        var john = new User { FirstName = "John", LastName = "Reservationer" };
        var ona = new User { FirstName = "Ona", LastName = "Kazlauskienė" };
        context.Users.AddRange(demo, john, ona);

        var desks = new[] { 101, 102, 103, 104, 105, 106 }.Select(n => new Desk { Number = n }).ToArray();
        context.Desks.AddRange(desks);

        // dates are relative to this week's Monday, so the demo data always lands on this and next week
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var monday = today.AddDays(-(((int)today.DayOfWeek + 6) % 7));
        DateOnly Day(int offset) => monday.AddDays(offset);

        context.Reservations.AddRange(
            // last week
            new Reservation { User = demo, Desk = desks[2], StartDate = Day(-5), EndDate = Day(-3) },
            // this week
            new Reservation { User = demo, Desk = desks[0], StartDate = Day(0), EndDate = Day(1) },
            new Reservation { User = john, Desk = desks[1], StartDate = Day(0), EndDate = Day(4) },
            new Reservation { User = ona, Desk = desks[2], StartDate = Day(2), EndDate = Day(2) },
            new Reservation { User = demo, Desk = desks[3], StartDate = Day(3), EndDate = Day(4) },
            // next week
            new Reservation { User = john, Desk = desks[0], StartDate = Day(7), EndDate = Day(9) },
            new Reservation { User = ona, Desk = desks[1], StartDate = Day(8), EndDate = Day(8) },
            new Reservation { User = demo, Desk = desks[4], StartDate = Day(7), EndDate = Day(7) }
        );

        context.Maintenances.AddRange(
            new Maintenance { Desk = desks[3], StartDate = Day(0), EndDate = Day(1) },
            new Maintenance { Desk = desks[2], StartDate = Day(4), EndDate = Day(4) },
            new Maintenance { Desk = desks[5], StartDate = Day(7), EndDate = Day(9) }
        );

        await context.SaveChangesAsync();
    }
}
