import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { getPool } from '../db';

/**
 * GET /resumes
 *
 * Returns an array of resume objects sorted by creation date (descending).
 */
export async function resumesGet(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  try {
    const pool = await getPool();
    const result = await pool.request().query(
      'SELECT TOP 100 Id, Title, Content, CreatedUtc FROM Resumes ORDER BY CreatedUtc DESC'
    );
    return { status: 200, jsonBody: result.recordset };
  } catch (err: any) {
    context.error(err);
    return { status: 500, jsonBody: { error: 'Server error' } };
  }
}

app.http('resumesGet', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'resumes',
  handler: resumesGet,
});