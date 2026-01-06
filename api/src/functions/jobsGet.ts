import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { getPool } from '../db';

/**
 * GET /jobs
 *
 * Returns an array of job description objects sorted by creation date (descending).
 */
export async function jobsGet(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      'SELECT TOP 100 Id, Title, Content, CreatedUtc FROM Jobs ORDER BY CreatedUtc DESC'
    );
    return { status: 200, jsonBody: result.recordset };
  } catch (err: any) {
    context.error(err);
    return { status: 500, jsonBody: { error: 'Server error' } };
  }
}

app.http('jobsGet', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'jobs',
  handler: jobsGet,
});