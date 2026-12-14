using Enums;

namespace DTOs.Reservations;

public class ReservationResponseDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    // only filled for logged-in callers, so anonymous visitors don't see who booked what
    public string? UserName { get; set; }
    public int DeskId { get; set; }
    public DateOnly StartDate { get; set; }
    public DateOnly EndDate { get; set; }
    public ReservationStatus Status { get; set; }
}