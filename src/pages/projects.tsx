import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, FileText, Lock, MessageCircle, X } from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { Badge, Empty, FilePreviewModal, Notice, PageHeader, StatusBadge } from '../components/ui'
import { byId, fmtDate, inrPaise, labelFor, paymentIsPayable, paymentLabel, paymentTone, toneFor } from '../data'

const tileFor = (accent: string) => accent === 'violet' ? 'violet' : accent === 'amber' ? 'amber' : accent === 'mint' ? 'mint' : ''

/* ------------------------------------------------------------------ F08 */
export function ProjectsPage() {
  const { data } = useStore()
  const [filter, setFilter] = useState('ALL')
  const [page, setPage] = useState(1)
  const pills = [
    { v: 'ALL', label: 'All projects', n: data.projects.length },
    { v: 'ACTIVE', label: 'In progress & review', n: data.projects.filter((p) => ['IN_PROGRESS', 'REVIEW'].includes(p.status)).length },
    { v: 'PENDING_PAYMENT', label: 'Awaiting deposit', n: data.projects.filter((p) => p.status === 'PENDING_PAYMENT').length },
    { v: 'COMPLETED', label: 'Completed', n: data.projects.filter((p) => p.status === 'COMPLETED').length },
  ]
  const rows = data.projects.filter((p) => filter === 'ALL' ? true : filter === 'ACTIVE' ? ['IN_PROGRESS', 'REVIEW'].includes(p.status) : p.status === filter)
  const PER = 4
  const pages = Math.max(1, Math.ceil(rows.length / PER))
  const cur = Math.min(page, pages)
  const shown = rows.slice((cur - 1) * PER, cur * PER)
  return (
    <>
      <PageHeader fid="F08" eyebrow="Your work / Projects" title="Projects the studio is running for you."
        lede="Projects start when the studio provisions them after an accepted quote — clients don’t create projects here."
        actions={<a className="btn btn-secondary" href={href('/requests')}>View requests</a>} />
      <div className="pills" role="group" aria-label="Filter projects" style={{ marginBottom: 18 }}>
        {pills.map((p) => <button key={p.v} type="button" className="pill" aria-pressed={filter === p.v} onClick={() => { setFilter(p.v); setPage(1) }}>{p.label}<span className="cnt num">{p.n}</span></button>)}
      </div>
      {rows.length ? (
        <>
        <div className="proj-grid">
          {shown.map((p) => (
            <a key={p.id} className="card proj-card" href={href(`/projects/${p.id}`)} style={{ color: 'inherit' }} aria-label={`Open project ${p.title}`}>
              <div className="proj-top">
                <span style={{ display: 'flex', alignItems: 'center', gap: 11 }}><span className={`tile ${tileFor(p.accent)}`} aria-hidden>{p.title.slice(0, 2)}</span><span className="rec-sub">{p.category}</span></span>
                <StatusBadge status={p.status} />
              </div>
              <span style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.3 }}>{p.title}</span>
              <span className="muted small" style={{ lineHeight: 1.55 }}>{p.summary}</span>
              <span>
                <span className="proj-meta"><span>Progress</span><b className="num" style={{ color: 'var(--fg)' }}>{p.progress}%</b></span>
                <span className="progress" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} style={{ display: 'block', marginTop: 6 }}><span style={{ width: p.progress + '%' }} /></span>
              </span>
              <span className="proj-meta"><span>Started {fmtDate(p.startedAt)} · Target {fmtDate(p.targetAt)} · Next: {p.nextStep}</span><ArrowUpRight size={15} aria-hidden /></span>
            </a>
          ))}
        </div>
        {pages > 1 && (
          <div className="pills" style={{ justifyContent: 'center', marginTop: 18 }} aria-label="Projects pages">
            <button type="button" className="pill" disabled={cur <= 1} onClick={() => setPage(cur - 1)} aria-label="Previous page">← Prev</button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((pn) => <button key={pn} type="button" className="pill" aria-pressed={pn === cur} onClick={() => setPage(pn)}>{pn}</button>)}
            <button type="button" className="pill" disabled={cur >= pages} onClick={() => setPage(cur + 1)} aria-label="Next page">Next →</button>
            <span className="small muted">Page {cur} of {pages}</span>
          </div>
        )}
        </>
      ) : (
        <section className="card"><Empty title="No projects in this filter" body="A project appears here once its quote is accepted and the studio provisions it. Start from a request if you have a new idea."
          action={<a className="btn btn-primary" href={href('/requests')}>Go to requests</a>} /></section>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ F09 */
const TABS = ['overview', 'progress', 'milestones', 'deliverables', 'messages', 'files'] as const
export function ProjectDetailPage({ id, tab }: { id: string; tab: string }) {
  const { data, reviewDeliverable, addProgressEntry } = useStore()
  const [progFilter, setProgFilter] = useState<'ALL' | 'MILESTONE' | 'UPDATE' | 'DELIVERABLE'>('ALL')
  const [fbText, setFbText] = useState('')
  const [changesId, setChangesId] = useState<string | null>(null)
  const [changesText, setChangesText] = useState('')
  const p = byId(data.projects, id)
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const [reviewedNote, setReviewedNote] = useState('')
  const milestones = useMemo(() => data.milestones.filter((m) => m.projectId === id).sort((a, b) => a.order - b.order), [data, id])
  if (!p) {
    return (
      <>
        <PageHeader fid="F09" eyebrow="Your work / Project detail" title="Project not found." lede="That reference isn’t in the sample workspace." actions={<a className="btn btn-primary" href={href('/projects')}>All projects</a>} />
        <section className="card"><Empty title="Nothing here" body="Projects are provisioned by the studio after quote acceptance. Browse your existing projects instead." action={<a className="btn btn-secondary" href={href('/projects')}>Browse projects</a>} /></section>
      </>
    )
  }
  const activeTab = (TABS as readonly string[]).includes(tab) ? tab : 'overview'
  const deliverables = data.deliverables.filter((d) => d.projectId === id)
  const payments = data.payments.filter((x) => x.projectId === id)
  const files = data.files.filter((f) => f.projectId === id)
  const thread = data.threads.find((t) => t.projectId === id)
  const nextPay = payments.find((x) => paymentIsPayable(x)) ?? payments.find((x) => x.status === 'PENDING_VERIFICATION')
  const progressEntries = (data.progressExtras ?? []).filter((e) => e.projectId === id && (progFilter === 'ALL' || e.kind === progFilter))
  const setTab = (t: string) => navigate(`/projects/${id}?tab=${t}`)
  const review = (did: string, status: string) => {
    reviewDeliverable(did, status)
    setReviewedNote(status === 'APPROVED' ? 'Demo review recorded: deliverable approved. This does not approve a milestone or settle any payment.' : 'Demo review recorded: changes requested on the deliverable only. No payment was unlocked.')
  }

  return (
    <>
      <PageHeader fid="F09" eyebrow="Your work / Project detail" title={p.title} lede={p.summary}
        actions={<><StatusBadge status={p.status} /><a className="btn btn-secondary" href={href('/projects')}><ArrowLeft size={15} aria-hidden /> All projects</a></>} />

      <section className="card" style={{ marginBottom: 19, padding: '18px 22px' }} aria-label="Project progress summary">
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className={`tile ${tileFor(p.accent)}`} aria-hidden>{p.title.slice(0, 2)}</span>
          <div style={{ flex: '1 1 260px', minWidth: 200 }}>
            <div className="proj-meta"><span>{p.category} · Started {fmtDate(p.startedAt)} · Target {fmtDate(p.targetAt)}</span><b className="num" style={{ color: 'var(--fg)' }}>{p.progress}%</b></div>
            <div className="progress" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Project progress" style={{ marginTop: 7 }}><span style={{ width: p.progress + '%' }} /></div>
          </div>
          <a className="btn btn-primary" href={href(p.nextPath.replace(/^\//, '/'))}>{p.nextStep} <ArrowRight size={15} aria-hidden /></a>
        </div>
      </section>

      {nextPay && (
        <div className="quote-action-bar" style={{ position: 'static', margin: '0 0 19px' }}>
          <span><b>Next payment: {inrPaise(nextPay.amountPaise)}</b><span className="rec-sub" style={{ display: 'block' }}>{nextPay.label} · Due {fmtDate(nextPay.dueAt)}</span></span>
          <span style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {paymentIsPayable(nextPay)
              ? <a className="btn btn-primary btn-sm" href={href(`/payments/${nextPay.id}/checkout`)}>Pay now</a>
              : <a className="btn btn-primary btn-sm" href={href(`/payments/${nextPay.id}/status`)}>View payment status</a>}
            {thread && <a className="btn btn-secondary btn-sm" href={href(`/messages/thread/${thread.id}`)}>Message</a>}
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTab('milestones')}>View milestones</button>
          </span>
        </div>
      )}

      <div className="grid-main-rail">
        <div className="stack">
          <div className="tab-row" role="group" aria-label="Project sections">
            {TABS.map((t) => {
              const cnt = t === 'deliverables' ? deliverables.length : t === 'files' ? files.length : t === 'milestones' ? milestones.length : t === 'messages' ? data.messages.filter((m) => m.threadId === (thread?.id ?? '')).length : t === 'progress' ? (data.progressExtras ?? []).filter((e) => e.projectId === id).length : 0
              return (
                <button key={t} type="button" className="tab-btn" aria-pressed={activeTab === t} onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t}{cnt > 0 && <span className="cnt num" style={{ background: 'var(--action-subtle)', color: 'var(--info-t)', borderRadius: 99, padding: '0 7px', fontSize: 11.5 }}>{cnt}</span>}{t === 'deliverables' && deliverables.some((d) => d.status === 'READY_FOR_REVIEW') && <Badge tone="warning">Review needed</Badge>}</button>
              )
            })}
          </div>
          {reviewedNote && <Notice tone="success" title="Review saved (demo).">{reviewedNote}</Notice>}

          {activeTab === 'overview' && (
            <>
              <section className="card" aria-labelledby="ov-stages">
                <h2 id="ov-stages" className="card-title">Work stages</h2>
                <p className="card-sub">Milestones describe the work — they are not invoices.</p>
                <ul className="num-list">
                  {milestones.map((m, i) => (
                    <li key={m.id}><span className="n num">{String(i + 1).padStart(2, '0')}</span><span><b style={{ fontSize: 14.5 }}>{m.title}</b><span className="rec-sub" style={{ display: 'block' }}>{m.description}</span></span><span style={{ marginLeft: 'auto' }}><StatusBadge status={m.status} /></span></li>
                  ))}
                </ul>
              </section>
              <section className="card" aria-labelledby="ov-track">
                <h2 id="ov-track" className="card-title">How to track this project</h2>
                <p className="card-sub">Progress uses the contract, delivery milestones, and file-review status — all from the same project record. Uploaded files stay in <b>Files</b>; delivery states stay in <b>Milestones</b> and <b>Deliverables</b>.</p>
                <form className="field" style={{ marginBottom: 0 }} onSubmit={(e) => { e.preventDefault(); if (!fbText.trim()) return; addProgressEntry(id, 'UPDATE', fbText.trim(), 'Client feedback'); setFbText('') }}>
                  <label className="f-label" htmlFor="proj-feedback">Project feedback</label>
                  <textarea id="proj-feedback" value={fbText} onChange={(e) => setFbText(e.target.value)} placeholder="Share feedback, decisions, or links for the studio…" rows={3} />
                  <button type="submit" className="btn btn-secondary btn-sm" style={{ marginTop: 10 }} disabled={!fbText.trim()}>Post feedback</button>
                </form>
              </section>
              <section className="card" aria-labelledby="ov-next">
                <h2 id="ov-next" className="card-title">What happens next</h2>
                <p className="card-sub" style={{ marginBottom: 0 }}>{p.nextStep} — open the relevant tab above. Deliverable reviews and payments are handled separately: reviewing work never settles a bill.</p>
              </section>
            </>
          )}

          {activeTab === 'progress' && (
            <section className="card" aria-labelledby="prog-h">
              <h2 id="prog-h" className="card-title">Progress feed</h2>
              <p className="card-sub">Milestone approvals, client updates, and deliverable reviews — newest first. Internal studio notes are not shown.</p>
              <div className="pills" role="group" aria-label="Filter progress feed" style={{ marginBottom: 14 }}>
                {([['ALL', 'All'], ['MILESTONE', 'Milestones'], ['UPDATE', 'Updates'], ['DELIVERABLE', 'Deliverables']] as const).map(([v, l]) => (
                  <button key={v} type="button" className="pill" aria-pressed={progFilter === v} onClick={() => setProgFilter(v)}>{l}</button>
                ))}
              </div>
              {progressEntries.length ? progressEntries.map((en) => (
                <article className="attention-row" key={en.id} style={{ alignItems: 'flex-start' }}>
                  <span className="tile sm" aria-hidden><FileText size={15} /></span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <b style={{ fontSize: 14 }}>{en.title}</b>
                    <span className="rec-sub" style={{ display: 'block' }}>{labelFor(en.kind)} · {fmtDate(en.at)}</span>
                    {en.description && <p style={{ margin: '6px 0 0', fontSize: 14 }}>{en.description}</p>}
                    {(en.criteria ?? []).length > 0 && (
                      <div style={{ marginTop: 8 }}>{(en.criteria ?? []).map((c) => (
                        <div className="check-row" key={c.label} style={{ marginBottom: 4 }}><input type="checkbox" checked={c.met} readOnly aria-label={`${c.met ? 'Met' : 'Not met'}: ${c.label}`} /><span style={{ fontSize: 13.5, color: c.met ? undefined : 'var(--muted)', textDecoration: c.met ? 'none' : 'line-through' }}>{c.label}</span></div>
                      ))}</div>
                    )}
                  </div>
                  <Badge tone="neutral">{labelFor(en.kind)}</Badge>
                </article>
              )) : <Empty title="No progress entries yet" body="Approved milestones, updates, and deliverable reviews will appear here." />}
            </section>
          )}

          {activeTab === 'milestones' && (
            <section className="card" aria-labelledby="ms-h">
              <h2 id="ms-h" className="card-title">Milestones</h2>
              <p className="card-sub">Locked stages open when the studio is ready — the date alone doesn’t unlock them.</p>
              {milestones.length ? <ul className="num-list">{milestones.map((m, i) => {
                const linkedPay = payments.find((x) => x.milestoneId === m.id)
                return (
                <li key={m.id}><span className="n num">{String(i + 1).padStart(2, '0')}</span><span><b>{m.title}</b><span className="rec-sub" style={{ display: 'block' }}>{m.description} · due {fmtDate(m.dueAt)}</span>
                  <span className="rec-sub" style={{ display: 'block' }}>Delivery: {labelFor(m.status)}{linkedPay ? <> · Payment: {labelFor(linkedPay.status)} ({inrPaise(linkedPay.amountPaise)}){paymentIsPayable(linkedPay) && <> — <a href={href(`/payments/${linkedPay.id}/checkout`)}>Pay now</a></>}</> : ' · No payment linked'}</span></span><span style={{ marginLeft: 'auto' }}><StatusBadge status={m.status} /></span></li>
                )})}</ul> : <Empty title="No milestones yet" body="Milestones appear when the studio provisions this project." />}
            </section>
          )}

          {activeTab === 'deliverables' && (
            <section className="card" aria-labelledby="del-h">
              <h2 id="del-h" className="card-title">Deliverables</h2>
              <p className="card-sub">Reviewing a deliverable changes only that deliverable — never a payment.</p>
              {deliverables.length ? deliverables.map((d) => {
                const file = byId(data.files, d.fileId)
                return (
                  <div key={d.id} style={{ border: '1px solid var(--border)', borderRadius: 13, padding: 16, marginBottom: 12, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    <span className="tile"><FileText size={18} aria-hidden /></span>
                    <div style={{ flex: '1 1 240px', minWidth: 200 }}>
                      <div style={{ display: 'flex', gap: 9, alignItems: 'center', flexWrap: 'wrap' }}><b>{d.title}</b><StatusBadge status={d.status} /></div>
                      <p className="small muted" style={{ margin: '5px 0 0' }}>{d.description} · {d.type} · updated {fmtDate(d.updatedAt)}{file ? ` · ${file.name} (${file.size})` : ''}</p>
                      {d.status === 'READY_FOR_REVIEW' && (
                        <div style={{ marginTop: 12 }}>
                          <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
                            <button type="button" className="btn btn-primary btn-sm" onClick={() => review(d.id, 'APPROVED')}><Check size={14} aria-hidden /> Approve (demo)</button>
                            <button type="button" className="btn btn-secondary btn-sm" aria-expanded={changesId === d.id} onClick={() => { setChangesId(changesId === d.id ? null : d.id); setChangesText('') }}><X size={14} aria-hidden /> Request changes</button>
                          </div>
                          {changesId === d.id && (
                            <form className="field" style={{ marginTop: 12, marginBottom: 0 }} onSubmit={(e) => { e.preventDefault(); if (!changesText.trim()) return; review(d.id, 'REVISION_REQUESTED'); setChangesId(null); setChangesText('') }}>
                              <label className="f-label" htmlFor={`chg-${d.id}`}>What should change?</label>
                              <textarea id={`chg-${d.id}`} value={changesText} onChange={(e) => setChangesText(e.target.value)} rows={3} placeholder="Describe the changes you’d like (demo only — sends nothing)." aria-label={`Requested changes for ${d.title}`} />
                              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                                <button type="submit" className="btn btn-primary btn-sm" disabled={!changesText.trim()}>Send change request</button>
                                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setChangesId(null)}>Cancel</button>
                              </div>
                            </form>
                          )}
                        </div>
                      )}
                    </div>
                    {file && <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFilePreview(file.id)}>Preview file</button>}
                  </div>
                )
              }) : <Empty title="No deliverables yet" body="When the studio sends work for review, it will appear here with its file reference." />}
            </section>
          )}

          {activeTab === 'messages' && (
            <section className="card" aria-labelledby="msg-h">
              <h2 id="msg-h" className="card-title">Project conversation</h2>
              <p className="card-sub">Studio-managed thread for this project.</p>
              {thread ? (
                <div>
                  <p style={{ marginTop: 0 }}><b>{thread.title}</b> <span className="muted small">· {labelFor(thread.kind)} · last: “{thread.preview}”</span></p>
                  <a className="btn btn-primary" href={href(`/messages/thread/${thread.id}`)}><MessageCircle size={15} aria-hidden /> Open conversation <ArrowRight size={14} aria-hidden /></a>
                </div>
              ) : <p className="muted">No project thread yet. <a href={href('/messages/thread/thread-support')}>Message the studio directly</a> instead.</p>}
            </section>
          )}

          {activeTab === 'files' && (
            <section className="card" aria-labelledby="files-h">
              <h2 id="files-h" className="card-title">Project files</h2>
              <p className="card-sub">Metadata only in this fixture — previews explain that honestly.</p>
              {files.length ? files.map((f) => (
                <div key={f.id} className="attention-row">
                  <span className="tile sm"><FileText size={16} aria-hidden /></span>
                  <span style={{ minWidth: 0 }}><span className="rec-title" style={{ display: 'block' }}>{f.name}</span><span className="rec-sub">{f.category} · {f.size} · {fmtDate(f.updatedAt)} · {f.status ?? 'READY'}</span></span>
                  <button type="button" className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setFilePreview(f.id)}>Preview</button>
                </div>
              )) : <Empty title="No files for this project yet" body="Project-scoped files will be listed here. The full library lives under Files." action={<a className="btn btn-secondary" href={href('/settings/files')}>Open Files library</a>} />}
            </section>
          )}
        </div>

        <aside className="rail-stack" aria-label="Project payments and help">
          <section className="card">
            <p className="eyebrow">Payments</p>
            <h2 className="card-title" style={{ fontSize: 16 }}>Installments</h2>
            <p className="card-sub">Eligibility comes from the server record (<span className="num">canPay</span>), not the due date.</p>
            {payments.length ? payments.map((pay) => (
              <div key={pay.id} style={{ padding: '11px 0', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'baseline' }}>
                  <b style={{ fontSize: 14 }}>{pay.label}</b><span className="num" style={{ fontWeight: 700 }}>{inrPaise(pay.amountPaise)}</span>
                </div>
                <div style={{ marginTop: 6, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Badge tone={paymentTone(pay)}>{paymentLabel(pay)}</Badge><span className="small muted">Due {fmtDate(pay.dueAt)}</span>
                </div>
                {pay.lockReason && <p className="small muted" style={{ margin: '7px 0 0' }}>{pay.lockReason}</p>}
                <div style={{ marginTop: 9 }}>
                  {paymentIsPayable(pay)
                    ? <a className="btn btn-primary btn-sm" href={href(`/payments/${pay.id}/checkout`)}>Go to checkout <ArrowRight size={13} aria-hidden /></a>
                    : <a className="link-arrow" href={href(`/payments/${pay.id}/status`)}>View status <ArrowUpRight size={14} aria-hidden /></a>}
                </div>
              </div>
            )) : <p className="muted small">No installments on this project yet.</p>}
          </section>
          <section className="card">
            <div className="tile" style={{ marginBottom: 11 }}><MessageCircle size={18} aria-hidden /></div>
            <h2 className="card-title" style={{ fontSize: 16 }}>Talk to the studio</h2>
            <p className="card-sub">{thread ? `Latest in “${thread.title}”: ${thread.preview}` : 'Use direct support — no peer DMs in this portal.'}</p>
            <a className="btn btn-secondary btn-block" href={href(thread ? `/messages/thread/${thread.id}` : '/messages/thread/thread-support')}>Open conversation <ArrowRight size={14} aria-hidden /></a>
          </section>
          <p className="small muted" style={{ margin: 0 }}>Demo only — milestone, deliverable and payment states stay separate, exactly as the rules require.</p>
        </aside>
      </div>
      {filePreview && <FilePreviewModal fileId={filePreview} onClose={() => setFilePreview(null)} />}
    </>
  )
}
