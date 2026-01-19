export type Resume = {
  id: string
  title: string
  content: string
  createdUtc: string
}

export type Job = {
  id: string
  title: string
  content: string
  createdUtc: string
}

type ResumeApi = {
  Id: string
  Title: string
  Content: string
  CreatedUtc: string
}

type JobApi = {
  Id: string
  Title: string
  Content: string
  CreatedUtc: string
}

async function http<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options)
  const text = await res.text()

  if (!res.ok) throw new Error(text || `Request failed: ${res.status}`)
  return text ? JSON.parse(text) : (undefined as T)
}

function normalizeResume(r: ResumeApi): Resume {
  return { id: r.Id, title: r.Title, content: r.Content, createdUtc: r.CreatedUtc }
}

function normalizeJob(j: JobApi): Job {
  return { id: j.Id, title: j.Title, content: j.Content, createdUtc: j.CreatedUtc }
}

export const api = {
  listResumes: async () => (await http<ResumeApi[]>('/api/resumes')).map(normalizeResume),
  createResume: (title: string, content: string) =>
    http<{ id: string; createdUtc: string }>('/api/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    }),

  listJobs: async () => (await http<JobApi[]>('/api/jobs')).map(normalizeJob),
  createJob: (title: string, content: string) =>
    http<{ id: string; createdUtc: string }>('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    })
}
