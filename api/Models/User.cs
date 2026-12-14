namespace Models;

public class User
{
    public int Id { get; set; }
    public required string FirstName { get; set; }
    public required string LastName { get; set; }

    // the token's `sub` claim, e.g. "auth0|65f1a..." - links this row to an Auth0 login.
    // nullable because the seeded demo users have no Auth0 account
    public string? Auth0Id { get; set; }

    // navigation properties

    public ICollection<Reservation> Reservations { get; set; } = new List<Reservation>();
}