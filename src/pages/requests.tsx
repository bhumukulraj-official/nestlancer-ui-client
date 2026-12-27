import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, FileText, Lightbulb, Plus, Search, Send } from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { ArrowBtn, Empty, FilePreviewModal, Notice, PageHeader, StatusBadge } from '../components/ui'
import { budgetRange, byId, fmtDate, inrRupees, labelFor, type RequestRec } from '../data'

/* ------------------------------------------------------------------ F05 */
export function RequestsPage() {
  const { data } = useStore()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [hub, setHub] = useState<'requests' | 'projects'>('requests')
  const underReview = data.requests.filter((r) => ['SUBMITTED', 'UNDER_REVIEW'].includes(r.status)).length
  const quoted = data.requests.filter((r) => r.status === 'QUOTED').length
  const pills = [
    { v: 'ALL', label: 'All statuses', n: data.requests.length },
    { v: 'DRAFT', label: 'Draft', n: data.requests.filter((r) => r.status === 'DRAFT').length },
    { v: 'UNDER_REVIEW', label: 'Under review', n: underReview },
    { v: 'QUOTED', label: 'Quoted', n: quoted },
    { v: 'CONVERTED_TO_PROJECT', label: 'Converted to project', n: data.requests.filter((r) => r.status === 'CONVERTED_TO_PROJECT').length },
    { v: 'REJECTED', label: 'Rejected', n: data.requests.filter((r) => r.status === 'REJECTED').length },
  ]
  const matchFilter = (r: RequestRec) => filter === 'ALL' ? true : filter === 'UNDER_REVIEW' ? ['SUBMITTED', 'UNDER_REVIEW'].includes(r.status) : r.status === filter
  const rows = data.requests.filter((r) => matchFilter(r) && (!q.trim() || `${r.title} ${r.category} ${r.id} ${labelFor(r.status)}`.toLowerCase().includes(q.trim().toLowerCase())))
  const projRows = data.projects.filter((pr) => !q.trim() || `${pr.title} ${pr.category} ${labelFor(pr.status)}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <>
      <PageHeader fid="F05" eyebrow="Your work / Work Hub" title="Requests & projects, in one place."
        lede="All your service requests and active projects in one place — briefs you’ve sent, quotes that followed, and the projects they became."
        actions={<a className="btn btn-primary" href={href('/requests/new')}><Plus size={16} aria-hidden /> New request</a>} />
      <div className="metrics">
        {[
          { l: 'Total requests', v: data.requests.length, s: 'Draft through converted' },
          { l: 'Under review', v: underReview, s: 'With the studio right now' },
          { l: 'Quoted', v: quoted, s: 'Awaiting your decision' },
          { l: 'Projects', v: data.projects.length, s: 'Provisioned by the studio' },
        ].map((m) => (
          <div className="metric" key={m.l}><div className="ml">{m.l}</div><div className="mv num">{m.v}</div><div className="ms">{m.s}</div></div>
        ))}
      </div>
      <div className="tab-row" role="group" aria-label="Work Hub view" style={{ marginBottom: 18 }}>
        <button type="button" className="tab-btn" aria-pressed={hub === 'requests'} onClick={() => setHub('requests')}>Requests<span className="cnt num" style={{ background: 'var(--action-subtle)', color: 'var(--info-t)', borderRadius: 99, padding: '0 7px', fontSize: 11.5 }}>{data.requests.length}</span></button>
        <button type="button" className="tab-btn" aria-pressed={hub === 'projects'} onClick={() => setHub('projects')}>Projects<span className="cnt num" style={{ background: 'var(--action-subtle)', color: 'var(--info-t)', borderRadius: 99, padding: '0 7px', fontSize: 11.5 }}>{data.projects.length}</span></button>
      </div>
      <section className="card table-card" aria-label={hub === 'requests' ? 'Requests list' : 'Projects in Work Hub'}>
        <h2 className="card-title">{hub === 'requests' ? 'Your requests' : 'Your projects'}</h2>
        <p className="card-sub">{hub === 'requests' ? 'Budgets are shown in rupees, exactly as entered. A submitted request waits for the studio — there is nothing to “approve” on it.' : 'Projects are provisioned by the studio after quote acceptance. Open one to follow milestones and delivery.'}</p>
        <div className="toolbar" style={{ padding: '0 22px' }}>
          <div className="search-box" style={{ position: "relative" }}>
            <Search size={16} aria-hidden style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }} />
            <span className="sr-only">Search work items</span>
            <input type="search" placeholder="Search work items…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search work items" style={{ paddingLeft: 36 }} />
          </div>
          {hub === 'requests' && (
            <div className="pills" role="group" aria-label="Filter requests by status">
              {pills.map((pl) => <button key={pl.v} type="button" className="pill" aria-pressed={filter === pl.v} onClick={() => setFilter(pl.v)}>{pl.label}<span className="cnt num">{pl.n}</span></button>)}
            </div>
          )}
        </div>
        {hub === 'requests' ? (
          rows.length ? (
            <>
              <div className="rec-row rec-head" style={{ gridTemplateColumns: '2.2fr 1.1fr 1.2fr .9fr auto' }} aria-hidden>
                <span>Request</span><span>Status</span><span>Budget (₹)</span><span>Updated</span><span>Open</span>
              </div>
              {rows.map((r) => (
                <div className="rec-row" key={r.id} style={{ gridTemplateColumns: '2.2fr 1.1fr 1.2fr .9fr auto' }}>
                  <span><a className="rec-title" href={href(`/requests/${r.id}`)}>{r.title}</a><span className="rec-sub" style={{ display: 'block' }}>{r.category} · <span className="num">{r.id}</span></span></span>
                  <span data-label="Status"><StatusBadge status={r.status} /></span>
                  <span className="num" data-label="Budget">{budgetRange(r.budgetMinRupees, r.budgetMaxRupees)}</span>
                  <span className="muted small" data-label="Updated">{fmtDate(r.updatedAt)}</span>
                  <span className="cell-act"><a className="btn btn-secondary btn-sm" href={href(`/requests/${r.id}`)}>View brief <ArrowRight size={14} aria-hidden /></a></span>
                </div>
              ))}
            </>
          ) : (
            <Empty title="No requests match" body={q || filter !== 'ALL' ? 'Try a different search or filter — your requests haven’t disappeared.' : 'Start with a short brief and the studio can take it from there.'}
              action={q || filter !== 'ALL'
                ? <button type="button" className="btn btn-secondary" onClick={() => { setQ(''); setFilter('ALL') }}>Clear search and filter</button>
                : <a className="btn btn-primary" href={href('/requests/new')}>Start a request</a>} />
          )
        ) : (
          projRows.length ? projRows.map((pr) => (
            <div className="attention-row" key={pr.id} style={{ paddingLeft: 22, paddingRight: 22 }}>
              <span className="tile sm" aria-hidden>{pr.title.slice(0, 2)}</span>
              <span style={{ minWidth: 0 }}><a className="rec-title" href={href(`/projects/${pr.id}`)}>{pr.title}</a><span className="rec-sub" style={{ display: 'block' }}>Project · {labelFor(pr.status)} · Started {fmtDate(pr.startedAt)} · {pr.progress}%</span></span>
              <span style={{ marginLeft: 'auto' }}><StatusBadge status={pr.status} /></span>
              <a className="btn btn-secondary btn-sm" href={href(`/projects/${pr.id}`)}>Open project <ArrowRight size={13} aria-hidden /></a>
            </div>
          )) : (
            <Empty title="No projects match" body="Try a different search. Projects appear here once the studio provisions them from an accepted quote." action={<button type="button" className="btn btn-secondary" onClick={() => setQ('')}>Clear search</button>} />
          )
        )}
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ F06 */
const SAMPLE = {
  title: 'A clearer first-run experience', category: 'UI/UX design',
  description: 'Help new members finish setup in under five minutes with a friendly checklist, plain-language prompts and a save-and-resume option.',
  requirements: 'Welcome flow\nChecklist\nProgress reminders',
  min: '50000', max: '90000', start: '2027-01-20', deadline: '2027-03-15',
}
export function NewRequestPage() {
  const { addRequest } = useStore()
  const [f, setF] = useState({ title: '', category: '', description: '', requirements: '', min: '', max: '', start: '', deadline: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof typeof f, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [flexible, setFlexible] = useState(false)
  const firstInvalid = useRef<string | null>(null)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((s) => ({ ...s, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const validate = (forSubmit: boolean) => {
    const er: Partial<Record<keyof typeof f, string>> = {}
    if (forSubmit) {
      if (!f.title.trim()) er.title = 'Give your project a short title.'
      if (!f.category) er.category = 'Choose the kind of work.'
      if (f.description.trim().length < 20) er.description = 'A sentence or two helps the studio understand the outcome (20+ characters).'
      const min = Number(f.min), max = Number(f.max)
      if (!flexible) {
        if (!f.min || isNaN(min) || min <= 0) er.min = 'Enter a positive budget-from amount in rupees — or tick “Budget is flexible”.'
        else if (!f.max || isNaN(max) || max <= 0) er.max = 'Enter a positive budget-to amount in rupees — or tick “Budget is flexible”.'
        else if (max < min) er.max = 'Budget-to must be at least budget-from.'
      } else if ((f.min && (isNaN(min) || min <= 0)) || (f.max && (isNaN(max) || max <= 0)) || (f.min && f.max && max < min)) {
        er.max = 'Flexible budgets still need positive, ordered amounts when provided.'
      }
      if (!f.start) er.start = 'Choose a preferred start date.'
      if (!f.deadline) er.deadline = 'Choose an ideal deadline.'
      else if (f.start && f.deadline < f.start) er.deadline = 'Deadline should fall after the preferred start.'
    }
    setErrors(er)
    const first = (Object.keys(er) as (keyof typeof f)[]).find((k) => er[k])
    if (first) { firstInvalid.current = first; requestAnimationFrame(() => document.getElementById(`nr-${first}`)?.focus()) }
    return !first
  }
  const build = (status: string): RequestRec => ({
    id: 'req-demo-' + Date.now().toString(36),
    title: f.title.trim() || 'Untitled draft', category: f.category || 'Not set', status,
    description: f.description.trim() || 'No description yet — this is a local demo draft.',
    budgetMinRupees: Number(f.min) || 0, budgetMaxRupees: Number(f.max) || 0,
    createdAt: '2026-12-26', updatedAt: '2026-12-26',
    preferredStart: f.start || '2027-02-01', deadline: f.deadline || '2027-03-31',
    requirements: f.requirements.split('\n').map((s) => s.trim()).filter(Boolean),
    quoteId: null, projectId: null, budgetFlexible: flexible, budgetCurrency: 'INR',
  })
  const onSubmit = (status: string) => (e: React.FormEvent) => {
    e.preventDefault()
    if (submitted) return
    if (!validate(status === 'SUBMITTED')) return
    setSubmitted(true)
    const rec = build(status)
    addRequest(rec)
    setTimeout(() => navigate(`/requests/${rec.id}`), 350)
  }
  const err = (k: keyof typeof f) => errors[k] ? <p className="f-error" id={`nr-${k}-err`} role="alert">⚠ {errors[k]}</p> : null
  const inv = (k: keyof typeof f) => (errors[k] ? true : undefined)
  return (
    <>
      <PageHeader fid="F06" eyebrow="Your work / New request" title="Tell us what you have in mind."
        lede="Describe your project and save a draft. You can edit attachments and submit for quotes from the request page when you’re ready. Saving here stays in the local demo."
        actions={<button type="button" className="btn btn-secondary" onClick={() => { setF(SAMPLE); setErrors({}) }}><Lightbulb size={16} aria-hidden /> Fill sample brief</button>} />
      {Object.keys(errors).length > 0 && (
        <div style={{ marginBottom: 16 }}><Notice tone="danger" title="Please fix the highlighted fields.">We’ve focused the first one for you — nothing was submitted.</Notice></div>
      )}
      <div className="grid-main-rail">
        <form className="stack" onSubmit={onSubmit('SUBMITTED')} noValidate>
          <section className="card" aria-labelledby="nr-s1">
            <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start', marginBottom: 18 }}>
              <span className="tile sm num" aria-hidden>01</span>
              <div><h2 id="nr-s1" className="card-title">Brief</h2><p className="card-sub" style={{ marginBottom: 0 }}>Title, scope, and category for your intake. Start with the outcome, not technical requirements.</p></div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="f-label" htmlFor="nr-title">Project title *</label>
                <input id="nr-title" type="text" placeholder="e.g. A clearer booking experience" value={f.title} onChange={set('title')} aria-invalid={inv('title')} aria-describedby={errors.title ? 'nr-title-err' : undefined} />
                {err('title')}
              </div>
              <div className="field">
                <label className="f-label" htmlFor="nr-category">Kind of work *</label>
                <select id="nr-category" value={f.category} onChange={set('category')} aria-invalid={inv('category')} aria-describedby={errors.category ? 'nr-category-err' : undefined}>
                  <option value="">Select a category</option>
                  {['Web development', 'Web application', 'UI/UX design', 'Branding'].map((c) => <option key={c}>{c}</option>)}
                </select>
                {err('category')}
              </div>
            </div>
            <div className="field">
              <label className="f-label" htmlFor="nr-description">What should this project do? *</label>
              <textarea id="nr-description" placeholder="Describe the idea and the problem it solves…" value={f.description} onChange={set('description')} aria-invalid={inv('description')} aria-describedby={errors.description ? 'nr-description-err' : 'nr-desc-help'} />
              <p className="f-help" id="nr-desc-help">Include who it is for and what a successful result would look like.</p>
              {err('description')}
            </div>
          </section>

          <section className="card" aria-labelledby="nr-s2">
            <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start', marginBottom: 18 }}>
              <span className="tile sm num" aria-hidden>02</span>
              <div><h2 id="nr-s2" className="card-title">Budget</h2><p className="card-sub" style={{ marginBottom: 0 }}>Approximate range in INR. A quote will confirm the actual price.</p></div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="f-label" htmlFor="nr-min">Budget min {!flexible && '*'}</label>
                <input id="nr-min" type="number" min="0" inputMode="numeric" placeholder="50000" value={f.min} onChange={set('min')} aria-invalid={inv('min')} aria-describedby={errors.min ? 'nr-min-err' : undefined} />
                {err('min')}
              </div>
              <div className="field">
                <label className="f-label" htmlFor="nr-max">Budget max {!flexible && '*'}</label>
                <input id="nr-max" type="number" min="0" inputMode="numeric" placeholder="150000" value={f.max} onChange={set('max')} aria-invalid={inv('max')} aria-describedby={errors.max ? 'nr-max-err' : undefined} />
                {err('max')}
              </div>
            </div>
            <div className="field">
              <label className="f-label" htmlFor="nr-currency">Currency</label>
              <select id="nr-currency" value="INR" disabled aria-describedby="nr-currency-help">
                <option value="INR">INR — Indian rupees (₹)</option>
              </select>
              <p className="f-help" id="nr-currency-help">Quotes and payments for this studio engagement are in INR.</p>
            </div>
            <div className="check-row" style={{ marginBottom: 0 }}>
              <input id="nr-flexible" type="checkbox" checked={flexible} onChange={(e) => { setFlexible(e.target.checked); setErrors((er) => ({ ...er, min: undefined, max: undefined })) }} />
              <label htmlFor="nr-flexible"><b>Budget is flexible</b><span className="rec-sub" style={{ display: 'block' }}>Range is indicative — the studio can propose the right-sized scope.</span></label>
            </div>
          </section>

          <section className="card" aria-labelledby="nr-s3">
            <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start', marginBottom: 18 }}>
              <span className="tile sm num" aria-hidden>03</span>
              <div><h2 id="nr-s3" className="card-title">Timeline &amp; requirements</h2><p className="card-sub" style={{ marginBottom: 0 }}>Preferred dates and must-have items.</p></div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="f-label" htmlFor="nr-start">Preferred start *</label>
                <input id="nr-start" type="date" value={f.start} onChange={set('start')} aria-invalid={inv('start')} aria-describedby={errors.start ? 'nr-start-err' : undefined} />
                {err('start')}
              </div>
              <div className="field">
                <label className="f-label" htmlFor="nr-deadline">Deadline *</label>
                <input id="nr-deadline" type="date" value={f.deadline} onChange={set('deadline')} aria-invalid={inv('deadline')} aria-describedby={errors.deadline ? 'nr-deadline-err' : undefined} />
                {err('deadline')}
              </div>
            </div>
            <div className="field" style={{ marginBottom: 0, marginTop: 16 }}>
              <label className="f-label" htmlFor="nr-requirements">Requirements (one per line)</label>
              <textarea id="nr-requirements" placeholder={'Must-haves, integrations, constraints…'} value={f.requirements} onChange={set('requirements')} />
              <p className="f-help">One item per line. You can refine these with the studio later.</p>
            </div>
          </section>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <a className="btn btn-ghost" href={href('/requests')} style={{ marginRight: 'auto' }}><ArrowLeft size={15} aria-hidden /> Cancel</a>
            <button type="button" className="btn btn-secondary" onClick={onSubmit('DRAFT')} disabled={submitted}>Save demo draft</button>
            <button type="submit" className="btn btn-primary" disabled={submitted}>{submitted ? 'Adding to demo…' : <>Save &amp; submit demo request <ArrowRight size={15} aria-hidden /></>}</button>
          </div>
          <p className="small muted" style={{ margin: 0 }}>Demo only — saving adds a synthetic record in this tab. Submitting here does not create a project or message the studio.</p>
        </form>

        <aside className="rail-stack" aria-label="Live brief preview">
          <section className="card">
            <p className="eyebrow">Live brief preview</p>
            <div className="tile" style={{ marginBottom: 12 }}><Send size={18} aria-hidden /></div>
            <h2 className="card-title" style={{ fontSize: 16 }}>{f.title.trim() || 'Your project title will appear here'}</h2>
            <p className="card-sub">{f.description.trim() || 'Your description will help the studio understand the work and prepare a useful response.'}</p>
            <dl className="defs">
              <div className="row"><dt>Category</dt><dd>{f.category || 'Not set'}</dd></div>
              <div className="row"><dt>Budget range</dt><dd className="num">{flexible ? 'Flexible' : f.min && f.max ? `${inrRupees(Number(f.min))} – ${inrRupees(Number(f.max))}` : 'Not set'}</dd></div>
              <div className="row"><dt>Currency</dt><dd>INR (₹)</dd></div>
              <div className="row"><dt>Target</dt><dd>{f.deadline ? fmtDate(f.deadline) : 'Not set'}</dd></div>
            </dl>
          </section>
          <Notice tone="info">Submitting here only adds a synthetic record in this browser tab. No real request reaches Nestlancer.</Notice>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F07 */
export function RequestDetailPage({ id }: { id: string }) {
  const { data, submitDraft } = useStore()
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const r = byId(data.requests, id)
  if (!r) {
    return (
      <>
        <PageHeader fid="F07" eyebrow="Your work / Request detail" title="Request not found." lede="This reference isn’t in the sample workspace. If it came from a notification, the link may be stale in this demo." actions={<ArrowBtn to="/requests">All requests</ArrowBtn>} />
        <section className="card"><Empty title="No such request" body="We didn’t fabricate a brief to fill the gap. Browse your requests instead." action={<a className="btn btn-primary" href={href('/requests')}>Browse requests</a>} /></section>
      </>
    )
  }
  const quote = byId(data.quotes, r.quoteId)
  const project = byId(data.projects, r.projectId)
  const historyEvents: { label: string; note: string; date?: string; state: string }[] = [
    { label: 'Draft', note: 'Request created', date: r.createdAt, state: 'done' },
  ]
  if (r.status !== 'DRAFT') historyEvents.push({ label: 'Submitted', note: 'Submitted for review', date: r.createdAt, state: 'done' })
  if (['QUOTED', 'CONVERTED_TO_PROJECT'].includes(r.status)) historyEvents.push({ label: 'Under Review', note: 'Requirements reviewed by the studio', date: r.updatedAt, state: 'done' })
  if (quote) historyEvents.push({ label: 'Quoted', note: 'Quote sent to client', date: quote.sentAt, state: project ? 'done' : 'now' })
  if (project) historyEvents.push({ label: 'Converted To Project', note: 'Converted to project from accepted quote', date: project.startedAt, state: 'now' })
  if (r.status === 'SUBMITTED') historyEvents.push({ label: 'Under Review', note: 'Waiting for studio review', date: r.updatedAt, state: 'now' })
  const next = r.status === 'DRAFT'
    ? { title: 'Finish and submit when ready', body: 'This draft lives only in the demo. Submitting it locally moves it to “Submitted” — still no message reaches the studio.' }
    : r.status === 'SUBMITTED'
      ? { title: 'With the studio', body: 'Your brief is under review. The studio will respond with questions or a quote — there’s nothing for you to approve here.' }
      : r.status === 'QUOTED' && quote
        ? { title: 'A quote is ready', body: 'Review the scope, schedule and terms. Acceptance is a deliberate, separate step.' }
        : { title: 'Now a live project', body: 'This request was converted by the studio. Follow milestones, deliverables and payments in the project.' }
  return (
    <>
      <PageHeader fid="F07" eyebrow={`Your work / Request detail`} title={r.title} lede={r.description}
        actions={<><StatusBadge status={r.status} /><a className="btn btn-secondary" href={href('/requests')}><ArrowLeft size={15} aria-hidden /> All requests</a></>} />
      <div className="grid-main-rail">
        <div className="stack">
          <section className="card" aria-labelledby="brief-h">
            <h2 id="brief-h" className="card-title">The brief</h2>
            <p className="card-sub">Exactly as submitted in this sample workspace.</p>
            <p style={{ marginTop: 0 }}>{r.description}</p>
            <dl className="defs" style={{ marginTop: 8 }}>
              <div className="row"><dt>Category</dt><dd>{r.category}</dd></div>
              <div className="row"><dt>Budget range</dt><dd className="num">{budgetRange(r.budgetMinRupees, r.budgetMaxRupees)}</dd></div>
              <div className="row"><dt>Preferred start</dt><dd>{fmtDate(r.preferredStart)}</dd></div>
              <div className="row"><dt>Deadline</dt><dd>{fmtDate(r.deadline)}</dd></div>
              <div className="row"><dt>Reference</dt><dd className="num">{r.id}</dd></div>
              <div className="row"><dt>Created</dt><dd>{fmtDate(r.createdAt)}</dd></div>
              <div className="row"><dt>Submitted</dt><dd>{r.status === 'DRAFT' ? '—' : fmtDate(r.createdAt)}</dd></div>
              <div className="row"><dt>Last updated</dt><dd>{fmtDate(r.updatedAt)}</dd></div>
              <div className="row"><dt>Timeline</dt><dd>{r.timelineFlexible ? 'Flexible dates' : 'Fixed dates'}</dd></div>
              {r.budgetFlexible && <div className="row"><dt>Budget</dt><dd>Flexible (INR)</dd></div>}
            </dl>
          </section>
          <section className="card" aria-labelledby="req-h">
            <h2 id="req-h" className="card-title">Requirements</h2>
            <p className="card-sub">What success needs to include.</p>
            {r.requirements.length ? (
              <ul className="num-list">{r.requirements.map((x, i) => <li key={x}><span className="n num">{String(i + 1).padStart(2, '0')}</span>{x}</li>)}</ul>
            ) : <p className="muted">No requirements listed yet.</p>}
          </section>
          <section className="card" aria-labelledby="att-h">
            <h2 id="att-h" className="card-title">Attachments</h2>
            <p className="card-sub">Files attached to this brief in the sample workspace. Previews are metadata-only in this demo.</p>
            {(() => {
              const atts = data.files.filter((f) => f.category === 'Request attachment' && r.projectId && f.projectId === r.projectId)
              return atts.length ? atts.map((f) => (
                <div className="attention-row" key={f.id}>
                  <span className="tile sm"><FileText size={16} aria-hidden /></span>
                  <span><span className="rec-title" style={{ display: 'block' }}>{f.name}</span><span className="rec-sub">{f.type} · {f.size} · {fmtDate(f.updatedAt)}</span></span>
                  <button type="button" className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setFilePreview(f.id)}>Preview</button>
                </div>
              )) : <p className="muted" style={{ margin: 0 }}>No attachments on this brief in the demo data. Attachment upload is a separate step from the brief form.</p>
            })()}
          </section>
          <section className="card" aria-labelledby="hist-h">
            <h2 id="hist-h" className="card-title">Status history</h2>
            <p className="card-sub">Only real fixture dates are shown — no invented timeline.</p>
            <ol className="journey">
              {historyEvents.map((ev, i) => (
                <li key={ev.label + i} className={ev.state}>
                  <span className="jt">{ev.state === 'done' ? '✓' : i + 1}</span>
                  <span><b>{ev.label}</b><span>{ev.note}{ev.date ? ` · ${fmtDate(ev.date)}` : ''}</span></span>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="rail-stack" aria-label="Request next steps">
          <section className="card">
            <p className="eyebrow">Next step</p>
            <h2 className="card-title" style={{ fontSize: 16 }}>{next.title}</h2>
            <p className="card-sub" style={{ marginBottom: 14 }}>{next.body}</p>
            {r.status === 'DRAFT' && <button type="button" className="btn btn-primary btn-block" onClick={() => submitDraft(r.id)}>Submit demo draft <ArrowRight size={15} aria-hidden /></button>}
            {quote && <a className="btn btn-primary btn-block" href={href(`/quotes/${quote.id}`)} style={{ marginBottom: 9 }}>Open linked quote <ArrowRight size={15} aria-hidden /></a>}
            {project && <a className="btn btn-primary btn-block" href={href(`/projects/${project.id}`)} style={{ marginBottom: 9 }}>Open project <ArrowRight size={15} aria-hidden /></a>}
            <a className="btn btn-secondary btn-block" href={href('/messages/thread/thread-support')}>Ask the studio</a>
          </section>
          <Notice tone="info">Demo only — linked records come from the bundled fixture. No request was sent anywhere.</Notice>
        </aside>
      </div>
      {filePreview && <FilePreviewModal fileId={filePreview} onClose={() => setFilePreview(null)} />}
    </>
  )
}
