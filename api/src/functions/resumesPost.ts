import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../db';
import sql from 'mssql';

/**
 * POST /resumes
 *
 * Accepts a JSON body with `title` and `content` properties and inserts a new
 * resume record into the Resumes table.  Returns the generated ID and
 * creation timestamp.
 */
export async function resumesPost(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  try {
    const body = (await request.json()) as { title?: string; content?: string };
    if (!body || !body.title || !body.content) {
      return { status: 400, jsonBody: { error: 'title and content are required' } };
    }
    const id = uuidv4();
    const createdUtc = new Date().toISOString();
    const pool = await getPool();
    await pool
      .request()
      .input('Id', sql.UniqueIdentifier, id)
      .input('Title', sql.NVarChar(200), body.title)
      .input('Content', sql.NVarChar(sql.MAX), body.content)
      .input('CreatedUtc', sql.DateTime2, createdUtc)
      .query('INSERT INTO Resumes (Id, Title, Content, CreatedUtc) VALUES (@Id, @Title, @Content, @CreatedUtc)');
    return { status: 201, jsonBody: { id, createdUtc } };
  } catch (err: any) {
    context.error(err);
    return { status: 500, jsonBody: { error: 'Server error' } };
  }
}

app.http('resumesPost', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'resumes',
  handler: resumesPost,
});