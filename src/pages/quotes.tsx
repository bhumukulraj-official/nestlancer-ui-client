import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, FileText, PenLine, Search, ShieldCheck } from 'lucide-react'
import { useStore } from '../store'
import { href } from '../router'
import { Badge, Empty, Modal, Notice, PageHeader, StatusBadge } from '../components/ui'
import { byId, fmtDate, inrPaise, labelFor, quoteClientVisible, toneFor } from '../data'

/* ------------------------------------------------------------------ F10 */
export function QuotesPage() {
  const { data } = useStore()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [page, setPage] = useState(1)
  const visible = data.quotes.filter(quoteClientVisible)
  const pending = visible.filter((x) => x.status === 'VIEWED')
  const pills = [
    { v: 'ALL', label: 'All proposals', n: visible.length },
    { v: 'VIEWED', label: 'Awaiting decision', n: pending.length },
    { v: 'ACCEPTED', label: 'Accepted', n: visible.filter((x) => x.status === 'ACCEPTED').length },
  ]
  const rows = visible.filter((x) =>
    (filter === 'ALL' || x.status === filter) &&
    (!q.trim() || `${x.title} ${x.id} ${x.quoteNumber ?? ''} ${labelFor(x.status)}`.toLowerCase().includes(q.trim().toLowerCase())))
  const PER = 5
  const pages = Math.max(1, Math.ceil(rows.length / PER))
  const cur = Math.min(page, pages)
  const shown = rows.slice((cur - 1) * PER, cur * PER)
  return (
    <>
      <PageHeader fid="F10" eyebrow="Your work / Quotes" title="Proposals from the studio."
        lede="Client-visible quotes only — studio drafts and internal pending states never appear here."
        actions={pending.length ? <a className="btn btn-primary" href={href(`/quotes/${pending[0].id}`)}>Review pending proposal <ArrowRight size={15} aria-hidden /></a> : undefined} />
      {pending.length > 0 && (
        <div style={{ marginBottom: 16 }}><Notice tone="info" title={`${pending.length} proposal${pending.length === 1 ? ' is' : 's are'} awaiting your decision.`}>Open <a href={href(`/quotes/${pending[0].id}`)}><b>{pending[0].title}</b></a> to review scope, schedule and terms.</Notice></div>
      )}
      <div className="metrics">
        {[
          { l: 'Total proposals', v: visible.length, s: 'Sent to you by the studio' },
          { l: 'Pending decision', v: pending.length, s: 'Awaiting your review' },
          { l: 'Accepted', v: visible.filter((x) => x.status === 'ACCEPTED').length, s: 'Agreements in this demo' },
          { l: 'Declined', v: visible.filter((x) => x.status === 'DECLINED').length, s: 'Closed without agreement' },
        ].map((m) => <div className="metric" key={m.l}><div className="ml">{m.l}</div><div className="mv num">{m.v}</div><div className="ms">{m.s}</div></div>)}
      </div>
      <section className="card table-card" aria-label="Quotes list">
        <h2 className="card-title">All proposals</h2>
        <p className="card-sub">Totals come from integer paise in the fixture, shown as rupees.</p>
        <div className="toolbar" style={{ padding: '0 22px' }}>
          <div className="search-box" style={{ position: "relative" }}><Search size={16} aria-hidden style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }} />
            <input type="search" placeholder="Search proposal title or reference…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search quotes" style={{ paddingLeft: 36 }} />
          </div>
          <div className="pills" role="group" aria-label="Filter quotes by status">
            {pills.map((p) => <button key={p.v} type="button" className="pill" aria-pressed={filter === p.v} onClick={() => { setFilter(p.v); setPage(1) }}>{p.label}<span className="cnt num">{p.n}</span></button>)}
          </div>
        </div>
        {rows.length ? (
          <>
            <div className="rec-row rec-head" style={{ gridTemplateColumns: '2.2fr 1fr 1fr 1fr auto' }} aria-hidden>
              <span>Proposal</span><span>Status</span><span>Total</span><span>Valid until</span><span>Open</span>
            </div>
            {shown.map((x) => (
              <div className="rec-row" key={x.id} style={{ gridTemplateColumns: '2.2fr 1fr 1fr 1fr auto' }}>
                <span><a className="rec-title" href={href(`/quotes/${x.id}`)}>{x.title}</a><span className="rec-sub num" style={{ display: 'block' }}>{x.quoteNumber ?? x.id}</span></span>
                <span data-label="Status"><StatusBadge status={x.status} /></span>
                <span className="num" data-label="Total"><b>{inrPaise(x.totalPaise)}</b></span>
                <span className="muted small" data-label="Valid until">{fmtDate(x.validUntil)}</span>
                <span className="cell-act"><a className="btn btn-secondary btn-sm" href={href(`/quotes/${x.id}`)}>{x.status === 'VIEWED' ? 'Review proposal' : 'View proposal'} <ArrowRight size={14} aria-hidden /></a></span>
              </div>
            ))}
            {pages > 1 && (
              <div className="pills" style={{ justifyContent: 'center', padding: '16px 22px' }} aria-label="Quotes pages">
                <button type="button" className="pill" disabled={cur <= 1} onClick={() => setPage(cur - 1)} aria-label="Previous page">← Prev</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((pn) => <button key={pn} type="button" className="pill" aria-pressed={pn === cur} onClick={() => setPage(pn)}>{pn}</button>)}
                <button type="button" className="pill" disabled={cur >= pages} onClick={() => setPage(cur + 1)} aria-label="Next page">Next →</button>
                <span className="small muted">Page {cur} of {pages}</span>
              </div>
            )}
          </>
        ) : (
          <Empty title="No proposals match" body="Try another filter, or start a request and the studio will respond with a quote."
            action={<><button type="button" className="btn btn-secondary" onClick={() => { setQ(''); setFilter('ALL') }}>Clear search and filter</button>{' '}<a className="btn btn-primary" href={href('/requests/new')}>Start a request</a></>} />
        )}
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ F11 */
export function QuoteDetailPage({ id }: { id: string }) {
  const { data, acceptQuote, declineQuote, requestQuoteChanges } = useStore()
  const [declineReason, setDeclineReason] = useState('budgetConstraints')
  const [declineFeedback, setDeclineFeedback] = useState('')
  const [negArea, setNegArea] = useState('budget')
  const [negRequest, setNegRequest] = useState('')
  const [negNotes, setNegNotes] = useState('')
  const quote = byId(data.quotes, id)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [name, setName] = useState('')
  const [date, setDate] = useState('2026-12-26')
  const [errors, setErrors] = useState<{ terms?: string; name?: string; date?: string }>({})
  const [note, setNote] = useState('')
  const [outlineOpen, setOutlineOpen] = useState(false)
  const decisionRef = useRef<HTMLDivElement>(null)
  if (!quote || !quoteClientVisible(quote)) {
    return (
      <>
        <PageHeader fid="F11" eyebrow="Your work / Quote detail" title="Proposal not found." lede="That reference isn’t visible in this sample workspace." actions={<a className="btn btn-primary" href={href('/quotes')}>All proposals</a>} />
        <section className="card"><Empty title="Nothing to review" body="Studio drafts and pending quotes are intentionally invisible to clients. Browse visible proposals instead." action={<a className="btn btn-secondary" href={href('/quotes')}>Browse proposals</a>} /></section>
      </>
    )
  }
  const request = byId(data.requests, quote.requestId)
  const project = byId(data.projects, quote.projectId)
  const accepted = quote.status === 'ACCEPTED'
  const declined = quote.status === 'DECLINED'
  const changedReq = quote.status === 'CHANGES_REQUESTED'
  const subtotal = quote.subtotalPaise ?? quote.lineItems.reduce((s, li) => s + li.amountPaise, 0)
  const taxAmt = quote.taxAmountPaise ?? 0
  const taxPct = quote.taxPercentage ?? 0
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: typeof errors = {}
    if (!acceptTerms) er.terms = 'Confirm you have reviewed the example scope, schedule and terms.'
    if (name.trim().length < 2) er.name = 'Enter the sample legal name (demo only — not a real signature).'
    if (!date) er.date = 'Choose the sample signature date (ISO date).'
    setErrors(er)
    if (Object.keys(er).length) {
      requestAnimationFrame(() => document.getElementById(er.terms ? 'q-terms' : er.name ? 'q-name' : 'q-date')?.focus())
      return
    }
    acceptQuote(quote.id, name.trim(), date)
    setNote('accepted')
  }

  return (
    <>
      <PageHeader fid="F11" eyebrow="Your work / Quote detail" title={quote.title} lede={quote.summary}
        actions={<><Badge tone={toneFor(quote.status)}>{labelFor(quote.status) === 'Awaiting decision' ? 'Awaiting decision' : labelFor(quote.status)}</Badge><a className="btn btn-secondary" href={href('/quotes')}><ArrowLeft size={15} aria-hidden /> All proposals</a></>} />

      <section className="dark-strip" aria-label="Proposal totals">
        <div><div className="k">Proposal total</div><div className="v num">{inrPaise(quote.totalPaise)}</div><div className="s">Sample amount · Indian rupees</div></div>
        <div><div className="k">Initial deposit</div><div className="v num">{inrPaise(quote.depositPaise)}</div><div className="s">Work begins after confirmation</div></div>
        <div><div className="k">Valid until</div><div className="v">{fmtDate(quote.validUntil)}</div><div className="s">Review before you decide</div></div>
        {!accepted && <button type="button" className="btn btn-primary" onClick={() => decisionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>Review agreement <ArrowRight size={15} aria-hidden /></button>}
      </section>

      <div className="grid-main-rail">
        <div className="stack">
          <section className="card" aria-labelledby="incl-h">
            <h2 id="incl-h" className="card-title">What is included</h2>
            <p className="card-sub">A line-by-line look at the studio’s sample proposal.</p>
            <ul className="num-list">
              {quote.lineItems.map((li, i) => (
                <li key={li.label}><span className="n num">{String(i + 1).padStart(2, '0')}</span><span style={{ minWidth: 0 }}>{li.label}{li.quantity != null && li.unitPricePaise != null && <span className="rec-sub" style={{ display: 'block' }}>{li.quantity} × {inrPaise(li.unitPricePaise)}</span>}</span><span className="amt num">{inrPaise(li.amountPaise)}</span></li>
              ))}
              <li><span className="n" /><span style={{ color: 'var(--muted)' }}>Subtotal</span><span className="amt num">{inrPaise(subtotal)}</span></li>
              <li><span className="n" /><span style={{ color: 'var(--muted)' }}>Tax (GST {taxPct}%){taxPct === 0 ? ' — included / not applicable in sample' : ''}</span><span className="amt num">{inrPaise(taxAmt)}</span></li>
              <li style={{ borderBottom: 0 }}><span className="n" /><b>Total proposal</b><span className="amt num" style={{ fontSize: 17 }}>{inrPaise(quote.totalPaise)}</span></li>
            </ul>
          </section>

          <section className="card" aria-labelledby="sched-h">
            <h2 id="sched-h" className="card-title">Payment schedule</h2>
            <p className="card-sub">Amounts are stored in integer paise in this fixture; shown here as rupees.</p>
            <div className="schedule-grid">
              {quote.schedule.map((s, i) => (
                <div className="sched" key={s.label}>
                  <div className="sn num">{String(i + 1).padStart(2, '0')}</div>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{s.label}</div>
                  <div className="av num">{inrPaise(s.amountPaise)}</div>
                  <div className="as">{i === 0 ? 'Due upon acceptance' : 'Due upon prior milestone approval'}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}><Notice tone="info">Payment eligibility is decided by the server in a real portal; the schedule alone does not make an installment payable.</Notice></div>
          </section>

          <section className="card" aria-labelledby="scope-h">
            <h2 id="scope-h" className="card-title">Scope &amp; documents</h2>
            <p className="card-sub">Read the brief and inspect what a contract preview would contain.</p>
            <p style={{ marginTop: 0 }}>{quote.summary} The work is based on the request{' '}
              {request ? <a href={href(`/requests/${request.id}`)}>{request.title}</a> : '—'}. This is example copy only, not a binding agreement.</p>
            <div style={{ display: 'flex', gap: 13, alignItems: 'center', border: '1px solid var(--border)', borderRadius: 13, padding: '13px 15px', flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="tile sm"><FileText size={16} aria-hidden /></span>
              <span style={{ flex: '1 1 200px' }}><b style={{ fontSize: 14 }}>Quote document{quote.quoteNumber ? <> · <span className="num">{quote.quoteNumber}</span></> : ''}</b><span className="rec-sub" style={{ display: 'block' }}>PDF placeholder · versioned in the real portal</span></span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOutlineOpen(true)}>Preview <ArrowUpRight size={14} aria-hidden /></button>
            </div>
            <div style={{ display: 'flex', gap: 13, alignItems: 'center', border: '1px solid var(--border)', borderRadius: 13, padding: '13px 15px', flexWrap: 'wrap' }}>
              <span className="tile sm"><FileText size={16} aria-hidden /></span>
              <span style={{ flex: '1 1 200px' }}><b style={{ fontSize: 14 }}>{accepted && quote.contractNumber ? <>Signed service agreement · <span className="num">{quote.contractNumber}</span></> : 'Service agreement preview'}</b><span className="rec-sub" style={{ display: 'block' }}>{accepted && quote.signatureDate ? `Signed on ${fmtDate(quote.signatureDate)} · ` : ''}PDF placeholder · legal terms are illustrative in this demo</span></span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOutlineOpen(true)}>View outline <ArrowUpRight size={14} aria-hidden /></button>
            </div>
          </section>

          <div ref={decisionRef} style={{ scrollMarginTop: 90 }}>
            {accepted ? (
              <section className="card" aria-labelledby="acc-h">
                <h2 id="acc-h" className="card-title">Accepted in this demo</h2>
                <p className="card-sub">The sample quote now shows as Accepted. This created <b>no legal signature</b> and no charge.</p>
                {(quote.signatureName || quote.contractNumber) && (
                  <dl className="defs" style={{ marginBottom: 14 }}>
                    {quote.signatureName && <div className="row"><dt>Signed by (sample)</dt><dd>{quote.signatureName}</dd></div>}
                    {quote.signatureDate && <div className="row"><dt>Signature date</dt><dd>{fmtDate(quote.signatureDate)}</dd></div>}
                    {quote.contractNumber && <div className="row"><dt>Contract number</dt><dd className="num">{quote.contractNumber}</dd></div>}
                  </dl>
                )}
                {project ? (
                  <Notice tone="success" title="Project provisioned (fixture).">Follow <a href={href(`/projects/${project.id}`)}><b>{project.title}</b></a> — it starts at Pending payment until its deposit is confirmed.</Notice>
                ) : (
                  <Notice tone="warning" title="Provisioning pending.">No project is linked yet (<span className="num">projectId = null</span>). In a real portal the studio provisions the project after acceptance; we won’t invent one here.</Notice>
                )}
                <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {project && <a className="btn btn-primary" href={href(`/projects/${project.id}`)}>Open project <ArrowRight size={14} aria-hidden /></a>}
                  <a className="btn btn-secondary" href={href('/messages/thread/thread-support')}>Ask the studio</a>
                </div>
              </section>
            ) : declined ? (
              <section className="card" aria-labelledby="acc-h">
                <h2 id="acc-h" className="card-title">Declined in this demo</h2>
                <p className="card-sub">This proposal was closed as declined{quote.declineReason ? <> — reason recorded: <b>{quote.declineReason}</b></> : ''}. No agreement was created and nothing was charged.</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a className="btn btn-secondary" href={href('/messages/thread/thread-support')}>Talk to the studio</a>
                  <a className="btn btn-ghost" href={href('/requests/new')}>Start a revised request</a>
                </div>
              </section>
            ) : changedReq ? (
              <section className="card" aria-labelledby="acc-h">
                <h2 id="acc-h" className="card-title">Changes requested</h2>
                <p className="card-sub">You asked the studio to revise this proposal. In the real portal the studio would send a revised quote (new version) for your review — this demo only records the status.</p>
                <a className="btn btn-secondary" href={href('/messages/thread/thread-support')}>Discuss with the studio <ArrowRight size={14} aria-hidden /></a>
              </section>
            ) : (
              <section className="card" aria-labelledby="dec-h">
                <h2 id="dec-h" className="card-title">Review and decide</h2>
                <p className="card-sub">Understand the scope and payment schedule before any legal action.</p>
                <Notice tone="info" title="Signature is a serious action.">In the real product, acceptance requires agreed terms, a legal name and an ISO signature date. Here you can only simulate the flow.</Notice>
                <form onSubmit={submit} noValidate style={{ marginTop: 16 }}>
                  <div className="check-row" style={{ marginBottom: 6 }}>
                    <input id="q-terms" type="checkbox" checked={acceptTerms} onChange={(e) => { setAcceptTerms(e.target.checked); setErrors((x) => ({ ...x, terms: undefined })) }} aria-invalid={errors.terms ? true : undefined} aria-describedby={errors.terms ? 'q-terms-err' : undefined} />
                    <label htmlFor="q-terms">I have reviewed the example scope, schedule and terms above. I understand this is only a local prototype.</label>
                  </div>
                  {errors.terms && <p className="f-error" id="q-terms-err" role="alert" style={{ margin: '0 0 10px 30px' }}>⚠ {errors.terms}</p>}
                  <div className="form-grid">
                    <div className="field">
                      <label className="f-label" htmlFor="q-name">Full legal name (sample only)</label>
                      <input id="q-name" type="text" placeholder="Type a sample name" value={name} onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })) }} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'q-name-err' : 'q-name-help'} />
                      <p className="f-help" id="q-name-help">Do not enter a real signature; this local demonstration creates no agreement.</p>
                      {errors.name && <p className="f-error" id="q-name-err" role="alert">⚠ {errors.name}</p>}
                    </div>
                    <div className="field">
                      <label className="f-label" htmlFor="q-date">Signature date (sample only)</label>
                      <input id="q-date" type="date" value={date} onChange={(e) => { setDate(e.target.value); setErrors((x) => ({ ...x, date: undefined })) }} aria-invalid={errors.date ? true : undefined} aria-describedby={errors.date ? 'q-date-err' : undefined} />
                      {errors.date && <p className="f-error" id="q-date-err" role="alert">⚠ {errors.date}</p>}
                    </div>
                  </div>
                  {note === 'accepted' && <Notice tone="success">Accepted locally — see above. No agreement was signed.</Notice>}
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 6 }}>
                    <button type="submit" className="btn btn-primary">Simulate acceptance <ArrowRight size={15} aria-hidden /></button>
                    <button type="button" className="btn btn-secondary" onClick={() => setNote('changes')}>Negotiate changes</button>
                    <button type="button" className="btn btn-ghost" onClick={() => setNote('decline')}>Decline</button>
                  </div>
                  {note === 'changes' && (
                    <div className="field" style={{ marginTop: 16, marginBottom: 0, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                      <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>Negotiate changes</h3>
                      <p className="f-help" style={{ marginTop: 0 }}>Tell the studio what to revise. In this demo, submitting records the request on the quote only.</p>
                      <label className="f-label" htmlFor="neg-area">Area to change</label>
                      <select id="neg-area" value={negArea} onChange={(e) => setNegArea(e.target.value)}>
                        <option value="budget">Budget</option><option value="timeline">Timeline</option><option value="features">Features / scope</option><option value="terms">Terms</option>
                      </select>
                      <label className="f-label" htmlFor="neg-request">Requested change *</label>
                      <textarea id="neg-request" value={negRequest} onChange={(e) => setNegRequest(e.target.value)} rows={3} placeholder="e.g. Move the mid-project milestone after design approval…" required aria-label="Requested change" />
                      <label className="f-label" htmlFor="neg-notes">Notes (optional)</label>
                      <textarea id="neg-notes" value={negNotes} onChange={(e) => setNegNotes(e.target.value)} rows={2} aria-label="Negotiation notes" />
                      <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 12 }} disabled={!negRequest.trim()} onClick={() => requestQuoteChanges(quote.id)}>Send change request (demo)</button>
                    </div>
                  )}
                  {note === 'decline' && (
                    <div className="field" style={{ marginTop: 16, marginBottom: 0, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                      <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>Decline this quote</h3>
                      <p className="f-help" style={{ marginTop: 0 }}>A reason helps the studio respond. This closes the proposal in the demo only — nothing is charged.</p>
                      <label className="f-label" htmlFor="dec-reason">Reason</label>
                      <select id="dec-reason" value={declineReason} onChange={(e) => setDeclineReason(e.target.value)}>
                        <option value="budgetConstraints">Budget constraints</option><option value="timelineIssues">Timeline issues</option><option value="scopeDiscrepancy">Scope discrepancy</option><option value="other">Other</option>
                      </select>
                      <label className="f-label" htmlFor="dec-feedback">Feedback (optional)</label>
                      <textarea id="dec-feedback" value={declineFeedback} onChange={(e) => setDeclineFeedback(e.target.value)} rows={3} placeholder="Anything that would help a future proposal…" aria-label="Decline feedback" />
                      <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: 12 }} onClick={() => { const labels: Record<string, string> = { budgetConstraints: 'Budget constraints', timelineIssues: 'Timeline issues', scopeDiscrepancy: 'Scope discrepancy', other: 'Other' }; declineQuote(quote.id, labels[declineReason] ?? declineReason) }}>Record decline (demo)</button>
                    </div>
                  )}
                </form>
              </section>
            )}
          </div>
          {!accepted && !declined && !changedReq && (
            <div className="quote-action-bar">
              <span style={{ minWidth: 0 }}><b style={{ fontSize: 14 }}>Ready to decide?</b><span className="rec-sub" style={{ display: 'block' }}>Total {inrPaise(quote.totalPaise)} · valid until {fmtDate(quote.validUntil)}</span></span>
              <span style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => { setNote(''); decisionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>Accept &amp; sign</button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setNote('changes'); decisionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>Negotiate</button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setNote('decline'); decisionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>Decline</button>
              </span>
            </div>
          )}
        </div>

        <aside className="rail-stack" aria-label="Quote decision context">
          <section className="card">
            <p className="eyebrow">Decision guide</p>
            <div className="tile" style={{ marginBottom: 11 }}><PenLine size={18} aria-hidden /></div>
            <h2 className="card-title" style={{ fontSize: 16 }}>A thoughtful decision</h2>
            <ol className="journey">
              <li className="done"><span className="jt"><Check size={15} aria-hidden /></span><span><b>Read the full scope</b></span></li>
              <li className="done"><span className="jt"><Check size={15} aria-hidden /></span><span><b>Check dates and costs</b></span></li>
              <li className="now"><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>3</span><span><b>Ask for changes or accept</b></span></li>
            </ol>
            <a className="btn btn-secondary btn-block" href={href('/messages/thread/thread-support')} style={{ marginTop: 14 }}>Ask the studio <ArrowRight size={14} aria-hidden /></a>
          </section>
          <section className="card">
            <p className="eyebrow">At a glance</p>
            <dl className="defs">
              <div className="row"><dt><CalendarDays size={14} aria-hidden /> Sent</dt><dd>{fmtDate(quote.sentAt)}</dd></div>
              <div className="row"><dt><Clock3 size={14} aria-hidden /> Valid until</dt><dd>{fmtDate(quote.validUntil)}</dd></div>
              <div className="row"><dt><FileText size={14} aria-hidden /> Reference</dt><dd className="num">{quote.id}</dd></div>
              {quote.quoteNumber && <div className="row"><dt>Quote number</dt><dd className="num">{quote.quoteNumber}</dd></div>}
              {quote.revisionsIncluded != null && <div className="row"><dt>Revisions included</dt><dd className="num">{quote.revisionsIncluded}</dd></div>}
            </dl>
            <a className="link-arrow" href={href('/quotes')} style={{ marginTop: 12 }}>All proposals <ArrowUpRight size={14} aria-hidden /></a>
          </section>
          <p className="small muted" style={{ display: 'flex', gap: 7, margin: 0 }}><ShieldCheck size={15} aria-hidden /> Synthetic financial and legal content. No backend, charge or signature.</p>
        </aside>
      </div>

      {outlineOpen && (
        <Modal title="Service agreement — outline only" onClose={() => setOutlineOpen(false)} wide>
          <p className="muted" style={{ marginTop: 0 }}>This is a <b>document outline fallback</b>, not a signed PDF and not legal terms. A real agreement would be served under its own authorized scope.</p>
          <ol className="num-list">
            {['Parties and scope of work', 'Schedule, milestones and deliverables', 'Fees, taxes and payment schedule', 'Reviews, revisions and acceptance', 'Intellectual property and confidentiality', 'Termination and handover'].map((t, i) => (
              <li key={t}><span className="n num">{String(i + 1).padStart(2, '0')}</span>{t}</li>
            ))}
          </ol>
          <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setOutlineOpen(false)}>Close outline</button>
            {request && <a className="btn btn-ghost" href={href(`/requests/${request.id}`)}>Read the underlying brief</a>}
          </div>
        </Modal>
      )}
    </>
  )
}
