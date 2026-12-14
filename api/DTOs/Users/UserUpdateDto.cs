using System.ComponentModel.DataAnnotations;

namespace DTOs.Users;

public class UserUpdateDto
{
    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = null!;

    // password sign-ups in Auth0 have no family_name, so an empty last name is allowed
    [MaxLength(100)]
    public string LastName { get; set; } = "";
}
