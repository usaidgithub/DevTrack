using Npgsql;

namespace DevTrack.API.Data;

public static class PostgresConnectionString
{
    public static string Convert(string connectionString)
    {
        var uri = new Uri(connectionString);

        var credentials = uri.UserInfo.Split(':', 2);

        if (credentials.Length != 2)
            throw new InvalidOperationException(
                "Invalid PostgreSQL connection URL.");

        var builder = new NpgsqlConnectionStringBuilder
        {
            Host = uri.Host,
            Port = uri.Port,
            Database = uri.AbsolutePath.Trim('/'),
            Username = Uri.UnescapeDataString(credentials[0]),
            Password = Uri.UnescapeDataString(credentials[1]),
            SslMode = SslMode.Require
        };

        if (string.IsNullOrWhiteSpace(builder.Database))
            builder.Database = "postgres";

        return builder.ConnectionString;
    }
}