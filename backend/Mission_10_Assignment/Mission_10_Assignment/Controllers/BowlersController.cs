using Dapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using Mission_10_Assignment.Models;

namespace Mission_10_Assignment.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BowlersController : ControllerBase
{
    private readonly IConfiguration _config;

    public BowlersController(IConfiguration config)
    {
        _config = config;
    }

    private SqliteConnection CreateConnection()
    {
        var connectionString = _config.GetConnectionString("BowlingLeague");
        return new SqliteConnection(connectionString);
    }

    /// <summary>
    /// Get all bowlers on the Marlins or Sharks teams.
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Bowler>>> GetBowlers()
    {
        const string sql = """
            SELECT b.BowlerID, b.BowlerLastName, b.BowlerFirstName, b.BowlerMiddleInit,
                   b.BowlerAddress, b.BowlerCity, b.BowlerState, b.BowlerZip,
                   b.BowlerPhoneNumber, t.TeamName
            FROM Bowlers b
            INNER JOIN Teams t ON b.TeamID = t.TeamID
            WHERE t.TeamName IN ('Marlins', 'Sharks')
            ORDER BY t.TeamName, b.BowlerLastName, b.BowlerFirstName
            """;

        using var conn = CreateConnection();
        var bowlers = await conn.QueryAsync<Bowler>(sql);
        return Ok(bowlers);
    }
}
