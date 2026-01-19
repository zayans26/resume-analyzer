import { useEffect, useMemo, useState } from 'react'
import type { Resume, Job } from './api'
import { api } from './api'
import './App.css'

type Tab = 'resumes' | 'jobs'

export default function App() {
  const [tab, setTab] = useState<Tab>('resumes')

  return (
    <div className="container">
      <div className="shell">
        <header className="header">
          <div className="brand">
            <div className="logo" />
            <div className="hgroup">
              <h1>AI Resume Analyzer</h1>
              <p>Paste resumes + job descriptions • Store • Compare later with AI</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="badge"><span className="dot" /> Local API connected</span>
            <div className="tabs">
              <button
                className={tab === 'resumes' ? 'tab tabActive' : 'tab'}
                onClick={() => setTab('resumes')}
              >
                Resumes
              </button>
              <button
                className={tab === 'jobs' ? 'tab tabActive' : 'tab'}
                onClick={() => setTab('jobs')}
              >
                Jobs
              </button>
            </div>
          </div>
        </header>

        <main className="main">
          {tab === 'resumes' ? <ResumesPage /> : <JobsPage />}
        </main>
      </div>
    </div>
  )
}

function ResumesPage() {
  const [items, setItems] = useState<Resume[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const countLabel = useMemo(() => `${items.length} resume${items.length === 1 ? '' : 's'}`, [items.length])

  async function refresh() {
    setErr(null)
    setLoading(true)
    try {
      const data = await api.listResumes()
      setItems(data)
    } catch (e: any) {
      setErr(readableError(e))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [])

  async function onCreate() {
    setErr(null)
    if (!title.trim() || !content.trim()) {
      setErr('Please add a title and paste resume content.')
      return
    }
    setSaving(true)
    try {
      await api.createResume(title.trim(), content.trim())
      setTitle('')
      setContent('')
      await refresh()
    } catch (e: any) {
      setErr(readableError(e))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid">
      <section className="card">
        <div className="cardHeader">
          <h2 className="cardTitle">Create resume</h2>
          <p className="cardHint">Tip: paste plain text for now</p>
        </div>

        {err && <div className="error">{err}</div>}

        <div className="field">
          <div className="label">Title</div>
          <input
            className="input"
            placeholder="e.g., Zayan — SWE Intern (2026)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <div className="label">Content</div>
          <textarea
            className="textarea"
            placeholder="Paste resume text here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="btn btnPrimary" onClick={onCreate} disabled={saving}>
            {saving ? 'Saving…' : 'Create'}
          </button>
          <button className="btn btnGhost" onClick={refresh} disabled={loading || saving}>
            Refresh
          </button>
          <span className="badge">
            <span className="kbd">GET</span> /api/resumes • <span className="kbd">POST</span> /api/resumes
          </span>
        </div>
      </section>

      <section className="card">
        <div className="cardHeader">
          <h2 className="cardTitle">Saved resumes</h2>
          <p className="cardHint">{loading ? 'Loading…' : countLabel}</p>
        </div>

        {loading ? (
          <div className="empty">Loading resumes…</div>
        ) : items.length === 0 ? (
          <div className="empty">No resumes yet. Create one on the left.</div>
        ) : (
          <div className="list">
            {items.map(r => (
              <div key={r.id} className="item">
                <div className="itemTop">
                  <h3 className="itemTitle">{r.title}</h3>
                  <div className="itemMeta">{formatDate(r.createdUtc)}</div>
                </div>

                <details>
                  <summary className="summary">View content</summary>
                  <pre className="pre">{r.content}</pre>
                </details>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function JobsPage() {
  const [items, setItems] = useState<Job[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const countLabel = useMemo(() => `${items.length} job${items.length === 1 ? '' : 's'}`, [items.length])

  async function refresh() {
    setErr(null)
    setLoading(true)
    try {
      const data = await api.listJobs()
      setItems(data)
    } catch (e: any) {
      setErr(readableError(e))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [])

  async function onCreate() {
    setErr(null)
    if (!title.trim() || !content.trim()) {
      setErr('Please add a title and paste the job description.')
      return
    }
    setSaving(true)
    try {
      await api.createJob(title.trim(), content.trim())
      setTitle('')
      setContent('')
      await refresh()
    } catch (e: any) {
      setErr(readableError(e))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid">
      <section className="card">
        <div className="cardHeader">
          <h2 className="cardTitle">Create job</h2>
          <p className="cardHint">Tip: include skills and requirements</p>
        </div>

        {err && <div className="error">{err}</div>}

        <div className="field">
          <div className="label">Title</div>
          <input
            className="input"
            placeholder="e.g., Backend Developer Co-op"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <div className="label">Content</div>
          <textarea
            className="textarea"
            placeholder="Paste job description here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="btn btnPrimary" onClick={onCreate} disabled={saving}>
            {saving ? 'Saving…' : 'Create'}
          </button>
          <button className="btn btnGhost" onClick={refresh} disabled={loading || saving}>
            Refresh
          </button>
          <span className="badge">
            <span className="kbd">GET</span> /api/jobs • <span className="kbd">POST</span> /api/jobs
          </span>
        </div>
      </section>

      <section className="card">
        <div className="cardHeader">
          <h2 className="cardTitle">Saved jobs</h2>
          <p className="cardHint">{loading ? 'Loading…' : countLabel}</p>
        </div>

        {loading ? (
          <div className="empty">Loading jobs…</div>
        ) : items.length === 0 ? (
          <div className="empty">No jobs yet. Create one on the left.</div>
        ) : (
          <div className="list">
            {items.map(j => (
              <div key={j.id} className="item">
                <div className="itemTop">
                  <h3 className="itemTitle">{j.title}</h3>
                  <div className="itemMeta">{formatDate(j.createdUtc)}</div>
                </div>

                <details>
                  <summary className="summary">View content</summary>
                  <pre className="pre">{j.content}</pre>
                </details>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return iso
  }
}

function readableError(e: any) {
  // If our api helper throws plain text or HTML, surface something readable.
  const msg = typeof e?.message === 'string' ? e.message : String(e)
  return msg.length > 250 ? msg.slice(0, 250) + '…' : msg
}
