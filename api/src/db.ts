import sql from 'mssql';

// Maintain a single connection pool across function invocations.
// See https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-sql?tabs=typescript for guidance.
let pool: sql.ConnectionPool | undefined;

/**
 * Returns the existing SQL connection pool or creates a new one using the
 * connection string provided in the environment.  The `SQL_CONNECTION_STRING`
 * must be defined in local.settings.json or in the function app’s Application
 * Settings.
 */
export async function getPool(): Promise<sql.ConnectionPool> {
  if (pool) {
    return pool;
  }
  const connectionString = process.env.SQL_CONNECTION_STRING;
  if (!connectionString) {
    throw new Error('SQL_CONNECTION_STRING is not defined');
  }
  pool = await sql.connect(connectionString);
  return pool;
}