'use client'

import { useState } from 'react'
import type { StudioResponse } from '@/lib/studio'

const initialForm = {
  niche: 'AI builders / Web3 operators',
  audience: 'solo founders, creators, researchers',
  objective: 'turn research into repeatable high-quality X content',
  sourceContext:
    'I want a multi-agent workflow that turns raw notes, experiments, campaign findings, and operator lessons into publish-ready X threads and short posts.',
  references: 'https://x.com/...\nhttps://docs.example.com/...',
  tone: 'sharp, operator-style, practical',
  format: 'thread + short-post pack',
}

const agents = [
  ['01', 'Research', 'Extract durable signal from notes, links, docs, and raw operator context.'],
  ['02', 'Strategy', 'Shape hooks, pillars, POV, audience promise, and distribution angle.'],
  ['03', 'Writing', 'Draft threads, short posts, and variants with platform-native pacing.'],
  ['04', 'Editing', 'Compress, sharpen, de-risk, and package final publish assets.'],
]

export default function HomePage() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<StudioResponse | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = (await res.json()) as StudioResponse
      setData(json)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="shell">
      <section className="hero panel-glow">
        <nav className="topbar">
          <div className="brandmark">MX</div>
          <div className="navcopy">MiMo Orbit / 100T Application Build</div>
          <div className="status"><span /> Live MVP</div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="badge">Multi-agent workflow studio for X content</div>
            <h1>Turn raw operator notes into publish-ready X assets.</h1>
            <p>
              A premium AI workspace that simulates research, strategy, writing, and editing agents —
              structured to swap MiMo in as the primary reasoning model once approved.
            </p>
            <div className="hero-actions">
              <a href="#studio" className="btn small">Open Studio</a>
              <div className="metric"><b>4</b><span>specialist agents</span></div>
              <div className="metric"><b>0</b><span>API keys needed</span></div>
            </div>
          </div>

          <div className="orbit-card">
            <div className="orbit-ring" />
            <div className="orbit-core">MiMo</div>
            <div className="orbit-list">
              <span>Research signal</span>
              <span>Content strategy</span>
              <span>X-native drafting</span>
              <span>Final publish pack</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pipeline">
        {agents.map(([num, title, copy]) => (
          <div className="agent-step" key={title}>
            <span>{num}</span>
            <b>{title}</b>
            <p>{copy}</p>
          </div>
        ))}
      </section>

      <section className="workspace" id="studio">
        <form className="card form-card" onSubmit={onSubmit}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Input Brief</p>
              <h2>Campaign context</h2>
            </div>
            <span className="chip">Draft mode</span>
          </div>

          <label>Niche</label>
          <input className="input" value={form.niche} onChange={(e) => setForm({ ...form, niche: e.target.value })} />

          <div className="row">
            <div>
              <label>Audience</label>
              <input className="input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} />
            </div>
            <div>
              <label>Objective</label>
              <input className="input" value={form.objective} onChange={(e) => setForm({ ...form, objective: e.target.value })} />
            </div>
          </div>

          <label>Source Context</label>
          <textarea value={form.sourceContext} onChange={(e) => setForm({ ...form, sourceContext: e.target.value })} />

          <label>Reference Links / Notes</label>
          <textarea className="compact" value={form.references} onChange={(e) => setForm({ ...form, references: e.target.value })} />

          <div className="row">
            <div>
              <label>Tone</label>
              <input className="input" value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })} />
            </div>
            <div>
              <label>Output Format</label>
              <input className="input" value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })} />
            </div>
          </div>

          <button className="btn" disabled={loading}>
            {loading ? 'Running agent pipeline...' : 'Generate Content Workflow'}
          </button>
        </form>

        <aside className="outputs">
          <div className="card output-hero">
            <div>
              <p className="eyebrow">Output Workspace</p>
              <h2>Agent run preview</h2>
            </div>
            <p>
              Deterministic MVP output today. MiMo model adapter can plug into the same response contract later.
            </p>
          </div>

          {data ? (
            <div className="output-stack">
              <Output title="Research Agent" icon="🔎" body={data.research} />
              <Output title="Strategy Agent" icon="🧠" body={data.strategist} />
              <Output title="Writer Agent" icon="✍️" body={data.writer} />
              <Output title="Editor Agent" icon="🧹" body={data.editor} />
              <Output title="Final Publish Pack" icon="📦" body={data.finalPack} highlight />
              <Output title="Builder Notes" icon="📝" body={data.notes.join('\n')} />
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <h3>Ready to generate</h3>
              <p>Paste or edit brief, then run multi-agent pipeline. Outputs appear here as stacked agent cards.</p>
            </div>
          )}
        </aside>
      </section>

      <footer className="footer">
        Built as application-grade MVP for Xiaomi MiMo Orbit / 100T campaign. Designed for reasoning workflows, content ops, and agent evaluation.
      </footer>
    </main>
  )
}

function Output({ title, icon, body, highlight = false }: { title: string; icon: string; body: string; highlight?: boolean }) {
  return (
    <div className={highlight ? 'output highlight' : 'output'}>
      <h3><span>{icon}</span>{title}</h3>
      <pre>{body}</pre>
    </div>
  )
}
