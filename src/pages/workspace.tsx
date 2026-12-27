import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight, Bell, Briefcase, Check, CreditCard, FileText, MessageCircle, Plus, Search, Sparkles, Wallet } from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { Badge, buildSearchItems, Empty, Notice, PageHeader, SearchResults, StatusBadge } from '../components/ui'
import { byId, fmtDate, inrPaise, labelFor, paymentIsPayable, relTime, SCREENS } from '../data'

/* ------------------------------------------------------------------ F03 */
export function OverviewPage({ demoUnavailable = false }: { demoUnavailable?: boolean }) {
  const { data } = useStore()
  const activeProjects = data.projects.filter((p) => p.status !== 'COMPLETED')
  const awaitingReview = data.quotes.filter((q) => q.status === 'VIEWED').length + data.deliverables.filter((d) => d.status === 'READY_FOR_REVIEW').length
  const readyToPay = data.payments.filter(paymentIsPayable)
  const unreadMsgs = data.threads.reduce((s, t) => s + t.unread, 0)
  const unreadNotes = data.notifications.filter((n) => !n.read).length
  const invoicedPaid = data.invoices.filter((i) => i.status === 'PAID').reduce((s, i) => s + i.amountPaise, 0)
  const collected = data.payments.filter((p) => p.status === 'COMPLETED').reduce((s, p) => s + p.amountPaise, 0)
  const pendingAmt = data.payments.filter((p) => paymentIsPayable(p) || p.status === 'PENDING_VERIFICATION').reduce((s, p) => s + p.amountPaise, 0)
  const pendingQuote = data.quotes.find((q) => q.status === 'VIEWED')
  const reviewDeliverable = data.deliverables.find((d) => d.status === 'READY_FOR_REVIEW')
  const hero = pendingQuote
    ? { title: 'One decision moves your work forward.', body: 'A new proposal is ready. Take a moment to review the scope, schedule and terms before you decide.', cta: 'Review the proposal', to: `/quotes/${pendingQuote.id}`, cardTitle: 'New proposal', cardSub: pendingQuote.title }
    : reviewDeliverable
      ? { title: 'Your work is ready for a look.', body: 'A deliverable is waiting for your review. Nothing else moves until you have had your say.', cta: 'Review the work', to: `/projects/${reviewDeliverable.projectId}?tab=deliverables`, cardTitle: 'Ready for review', cardSub: reviewDeliverable.title }
      : { title: 'Everything is up to date.', body: 'Nothing needs your decision right now. Start a request when the next idea lands.', cta: 'Start a request', to: '/requests/new', cardTitle: 'All caught up', cardSub: 'No decisions awaiting you' }

  const attention: { icon: typeof FileText; tone: string; title: string; sub: string; cta: string; to: string }[] = []
  if (pendingQuote) attention.push({ icon: FileText, tone: '', title: 'A proposal is ready for your decision', sub: `${pendingQuote.title} · ${inrPaise(pendingQuote.totalPaise)} · valid to ${fmtDate(pendingQuote.validUntil)}`, cta: 'Review quote', to: `/quotes/${pendingQuote.id}` })
  for (const d of data.deliverables.filter((x) => x.status === 'READY_FOR_REVIEW')) {
    const proj = byId(data.projects, d.projectId)
    attention.push({ icon: Check, tone: 'violet', title: `Review ${d.title}`, sub: `${proj?.title ?? ''} · new deliverable`, cta: 'Review work', to: `/projects/${d.projectId}?tab=deliverables` })
  }
  for (const p of readyToPay) {
    const proj = byId(data.projects, p.projectId)
    attention.push({ icon: Wallet, tone: 'amber', title: 'A project deposit is available', sub: `${proj?.title ?? ''} · ${inrPaise(p.amountPaise)}`, cta: 'View deposit', to: `/payments/${p.id}/checkout` })
  }

  const metrics = [
    { icon: Briefcase, tile: '', label: 'Active projects', value: String(activeProjects.length), sub: 'Across your current work' },
    { icon: Sparkles, tile: 'violet', label: 'Awaiting review', value: String(awaitingReview), sub: 'Quotes and deliverables' },
    { icon: CreditCard, tile: 'amber', label: 'Ready to pay', value: demoUnavailable ? '—' : String(readyToPay.length), sub: demoUnavailable ? 'Temporarily unavailable' : 'Server-eligible in demo data' },
    { icon: MessageCircle, tile: 'green', label: 'Unread messages', value: String(unreadMsgs), sub: 'From your studio threads' },
  ]

  return (
    <>
      <PageHeader fid="F03" eyebrow="Saturday, 26 December 2026" title={`Good to see you, ${data.client.displayName}.`}
        lede="The important things first: what is moving, what needs you, and what comes next."
        actions={<a className="btn btn-primary" href={href('/requests/new')}>Start a request <Plus size={16} aria-hidden /></a>} />

      <section className="hero" aria-label="Your next move">
        <span className="hero-eyebrow"><Sparkles size={14} aria-hidden /> YOUR NEXT MOVE</span>
        <h2>{hero.title}</h2>
        <p>{hero.body}</p>
        <a className="btn btn-primary" href={href(hero.to)} style={{ background: '#fff', color: '#2448e0' }}>{hero.cta} <ArrowRight size={16} aria-hidden /></a>
        <div className="hero-fine">Clear steps. No surprises. Your project stays in your hands.</div>
        <div className="hero-card back" aria-hidden><p className="small muted" style={{ letterSpacing: '.14em', fontWeight: 700 }}>PROJECT JOURNEY</p></div>
        <div className="hero-card" aria-hidden>
          <div className="tile sm"><FileText size={16} /></div>
          <h3>{hero.cardTitle}</h3><p>{hero.cardSub}</p>
          <p style={{ color: 'var(--action)', fontWeight: 700, marginTop: 12, display: 'flex', gap: 6, alignItems: 'center' }}>Awaiting your review <ArrowUpRight size={14} /></p>
        </div>
      </section>

      <div className="metrics">
        {metrics.map((m) => (
          <div className="metric" key={m.label}>
            <div className={`tile ${m.tile}`}><m.icon size={19} aria-hidden /></div>
            <div className="ml" style={{ marginTop: 12 }}>{m.label}</div>
            <div className="mv num">{m.value}</div>
            <div className="ms">{m.sub}</div>
          </div>
        ))}
      </div>

      <section className="card" aria-label="Workspace pulse" style={{ marginBottom: 19, padding: '18px 22px' }}>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: '1 1 300px', minWidth: 240 }}>
            <p className="eyebrow" style={{ marginBottom: 6 }}>Workspace pulse · Pipeline &amp; billing</p>
            <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
              <span><span className="rec-sub" style={{ display: 'block' }}>Invoiced (paid)</span><b className="num">{inrPaise(invoicedPaid)}</b></span>
              <span><span className="rec-sub" style={{ display: 'block' }}>Collected</span><b className="num">{inrPaise(collected)}</b></span>
              <span><span className="rec-sub" style={{ display: 'block' }}>Pending</span><b className="num">{inrPaise(pendingAmt)}</b></span>
            </div>
          </div>
          <div aria-label="Live workbench queues (demo snapshot)" style={{ flex: '1 1 300px' }}>
            <p className="rec-sub" style={{ margin: '0 0 8px' }}><b style={{ color: 'var(--fg)' }}>Live workbench</b> · one queue at a time · demo snapshot</p>
            <div className="pills">
              <a className="pill" href={href('/quotes')} style={{ textDecoration: 'none' }}>Quotes to review<span className="cnt num">{data.quotes.filter((q) => q.status === 'VIEWED').length}</span></a>
              <a className="pill" href={href('/payments')} style={{ textDecoration: 'none' }}>Pay now<span className="cnt num">{readyToPay.length}</span></a>
              <a className="pill" href={href('/projects')} style={{ textDecoration: 'none' }}>Active projects<span className="cnt num">{activeProjects.length}</span></a>
              <a className="pill" href={href('/messages')} style={{ textDecoration: 'none' }}>Inbox<span className="cnt num">{unreadMsgs}</span></a>
            </div>
          </div>
        </div>
      </section>

      {demoUnavailable && (
        <div style={{ marginBottom: 19 }}>
          <Notice tone="warning" title="One summary slice is unavailable.">
            The “Ready to pay” count failed to load in this simulated partial outage — shown as unavailable, <b>not zero</b>. Everything else on this page is unaffected.{' '}
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate('/dashboard')} style={{ marginLeft: 6 }}>Retry</button>
          </Notice>
        </div>
      )}
      <div className="grid-main-rail">
        <div className="stack">
          <section className="card" aria-labelledby="awaiting-h" style={{ paddingTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'baseline' }}>
              <div><h2 id="awaiting-h" className="card-title">Awaiting you</h2><p className="card-sub" style={{ marginBottom: 6 }}>Decisions that can keep work moving.</p></div>
              <a className="link-arrow" href={href('/notifications')}>All notifications <ArrowRight size={15} aria-hidden /></a>
            </div>
            {attention.length ? attention.map((a, i) => (
              <a className="attention-row" key={a.title} href={href(a.to)}>
                <span className={`tile ${a.tone}`}><a.icon size={18} aria-hidden /></span>
                <span style={{ minWidth: 0 }}><span className="rec-title" style={{ display: 'block' }}>{a.title}</span><span className="rec-sub">{a.sub}</span></span>
                <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, flex: '0 0 auto' }}>
                  <span style={{ color: 'var(--action)', fontWeight: 700, fontSize: 13.5 }}>{a.cta} <ArrowRight size={14} aria-hidden style={{ verticalAlign: -2 }} /></span>
                  <span className="num muted small">{String(i + 1).padStart(2, '0')}</span>
                </span>
              </a>
            )) : <p className="muted" style={{ padding: '14px 0 4px', margin: 0 }}>Nothing needs you right now. When the studio sends a quote, a deliverable or a payment, it will appear here with a direct link.</p>}
          </section>

          <section aria-labelledby="your-projects-h">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <div><h2 id="your-projects-h" style={{ margin: '0 0 3px', fontSize: 19 }}>Your projects</h2><p className="muted small" style={{ margin: 0 }}>A simple view of progress and what’s next.</p></div>
              <a className="link-arrow" href={href('/projects')}>View all projects <ArrowRight size={15} aria-hidden /></a>
            </div>
            <div className="two-col">
              {data.projects.filter((p) => p.status === 'IN_PROGRESS' || p.status === 'REVIEW').map((p) => (
                <a key={p.id} className="card proj-card" href={href(`/projects/${p.id}`)} style={{ color: 'inherit' }}>
                  <div className="proj-top"><span className="tile sm" aria-hidden>{p.title.slice(0, 2)}</span><StatusBadge status={p.status} /></div>
                  <span className="rec-sub">{p.category}</span>
                  <span style={{ fontWeight: 700, fontSize: 16.5, lineHeight: 1.3 }}>{p.title}</span>
                  <span className="muted small" style={{ lineHeight: 1.5 }}>{p.summary}</span>
                  <span>
                    <span className="proj-meta"><span>Progress</span><b className="num" style={{ color: 'var(--fg)' }}>{p.progress}%</b></span>
                    <span className="progress" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`${p.title} progress`} style={{ display: 'block', marginTop: 6 }}><span style={{ width: p.progress + '%' }} /></span>
                  </span>
                  <span className="proj-meta"><span>Target {fmtDate(p.targetAt)}</span><ArrowUpRight size={15} aria-hidden /></span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <aside className="rail-stack" aria-label="Workspace context">
          <section className="card">
            <p className="eyebrow" style={{ marginBottom: 8 }}>Your work at a glance</p>
            <h2 className="card-title" style={{ fontSize: 16 }}>From idea to handover</h2>
            <p className="card-sub">Every step has a place, an owner and a next action.</p>
            <ol className="journey">
              {[
                { t: 'Share your brief', s: 'Your idea becomes a request', cls: 'done', Icon: Check },
                { t: 'Review the quote', s: 'Scope, terms and schedule', cls: pendingQuote ? 'now' : 'done', Icon: FileText },
                { t: 'Pay the deposit', s: 'Work begins once confirmed', cls: readyToPay.length ? 'now' : '', Icon: Wallet },
                { t: 'Review and finish', s: 'Milestones and handover', cls: '', Icon: Sparkles },
              ].map((j) => (
                <li key={j.t} className={j.cls}><span className="jt"><j.Icon size={16} aria-hidden /></span><span><b>{j.t}</b><span>{j.s}</span></span></li>
              ))}
            </ol>
            <a className="link-arrow" href={href('/requests')} style={{ marginTop: 14 }}>Explore your work <ArrowRight size={15} aria-hidden /></a>
          </section>
          <section className="card">
            <div className="tile" style={{ marginBottom: 12 }}><MessageCircle size={19} aria-hidden /></div>
            <h2 className="card-title" style={{ fontSize: 16 }}>Need a hand?</h2>
            <p className="card-sub">Message the studio directly about a quote, payment or a project.</p>
            <a className="btn btn-secondary btn-block" href={href('/messages/thread/thread-support')}>Open support thread <ArrowRight size={15} aria-hidden /></a>
          </section>
          <section className="card" aria-label="Latest updates">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
              <h2 className="card-title" style={{ fontSize: 16 }}>Latest updates</h2>
              <a className="link-arrow" href={href('/notifications')}>View all <ArrowRight size={13} aria-hidden /></a>
            </div>
            {data.notifications.slice(0, 4).map((n) => (
              <a key={n.id} className="attention-row" href={href(n.path)} style={{ padding: '10px 0' }}>
                <span style={{ minWidth: 0 }}><span className="rec-title" style={{ display: 'block', fontSize: 13.5 }}>{n.title}</span><span className="rec-sub">{relTime(n.createdAt)}</span></span>
                {!n.read && <span className="unread-dot" aria-label="Unread" style={{ marginLeft: 'auto' }} />}
              </a>
            ))}
          </section>
          <a className="attention-row" href={href('/notifications')} style={{ padding: '4px 6px' }}>
            <Bell size={16} aria-hidden /><span className="small muted">{unreadNotes} unread notification{unreadNotes === 1 ? '' : 's'}</span><ArrowRight size={15} style={{ marginLeft: 'auto' }} aria-hidden />
          </a>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F04 */
export function SearchPage() {
  const { data } = useStore()
  const items = useMemo(() => buildSearchItems(data), [data])
  const [q, setQ] = useState('')
  return (
    <>
      <PageHeader fid="F04" eyebrow="Workspace / Search" title="Find anything in your workspace."
        lede="Search screens and the sample records in this workspace. Press Enter to open the first match." />
      <section className="card" style={{ maxWidth: 760 }}>
        <label className="f-label" htmlFor="search-page-input">Search</label>
        <div className="search-box" style={{ maxWidth: 'none' }}>
          <Search size={18} aria-hidden />
          <input id="search-page-input" type="search" placeholder="Try “storefront”, “quote” or “invoice”…" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); const first = items.filter((i) => !q.trim() || `${i.group} ${i.title} ${i.sub}`.toLowerCase().includes(q.trim().toLowerCase()))[0]; if (first) navigate(first.to) } }} />
        </div>
        <p className="f-help">Tip: press <span className="kbd">Ctrl</span> + <span className="kbd">K</span> anywhere to open the same search as a dialog. Only screens and records you can access in this demo are listed — there is no peer messaging or admin search here.</p>
        <div style={{ marginTop: 8 }}><SearchResults query={q} items={items} /></div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------- screen index */
const REF_GLOBS = import.meta.glob<string>('../../design/refs/*.png', { eager: false, query: '?url', import: 'default' })
function useRefUrl(path: string): string | undefined {
  const key = '../../' + path
  const [url, setUrl] = useState<string | undefined>(undefined)
  useEffect(() => {
    let alive = true
    REF_GLOBS[key]?.().then((u) => { if (alive) setUrl(u as unknown as string) }).catch(() => undefined)
    return () => { alive = false }
  }, [key])
  return url
}
function ScreenCard({ s }: { s: (typeof SCREENS)[number] }) {
  const url = useRefUrl(s.desktopRef)
  return (
    <section className="card" aria-label={`${s.id} ${s.title}`}>
      {url && <img className="index-thumb" src={url} alt={`Reference capture for ${s.id} ${s.title}`} loading="lazy" style={{ marginBottom: 14 }} />}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <Badge tone="info">{s.id}</Badge><span className="rec-sub">{s.section}</span>
      </div>
      <h2 className="card-title" style={{ marginTop: 8 }}>{s.title}</h2>
      <p className="card-sub" style={{ marginBottom: 10 }}>{s.layout} · <span className="num">{s.routePattern}</span></p>
      <p className="small muted" style={{ margin: '0 0 14px' }}>{s.action}</p>
      <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
        <a className="btn btn-primary btn-sm" href={href(s.route)}>Open live template <ArrowRight size={14} aria-hidden /></a>
        <span className="small muted" style={{ alignSelf: 'center' }}>{s.desktopRef.replace('design/refs/', '')}</span>
      </div>
    </section>
  )
}

export function ScreenIndexPage() {
  const sections = ['Workspace', 'Work', 'Communication', 'Money', 'Account']
  return (
    <>
      <PageHeader fid="Index" eyebrow="Design reference" title="All 20 screens, linked."
        lede="Every F03–F22 family from the handoff, rebuilt as a working template in this prototype. Thumbnails are the synthetic reference captures from design/refs/ — the templates themselves run on fixture data."
        actions={<a className="btn btn-secondary" href={href('/dashboard')}>Back to Overview</a>} />
      {sections.map((sec) => (
        <section key={sec} aria-label={sec} style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 18, margin: '0 0 12px' }}>{sec}</h2>
          <div className="index-grid">
            {SCREENS.filter((s) => s.section === sec).map((s) => <ScreenCard key={s.id} s={s} />)}
          </div>
        </section>
      ))}
      <section className="card" aria-label="State coverage">
        <h2 className="card-title">States worth trying</h2>
        <p className="card-sub">The captures show populated screens. These demo states are triggered live:</p>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.9 }}>
          <li><b>Empty / no-results:</b> filter Requests, Quotes, Billing, Files or Messages until nothing matches — then clear the filter.</li>
          <li><b>Locked payment:</b> open <a href={href('/payments/pay-storefront-design/status')}>Design review installment</a> (canPay = false).</li>
          <li><b>Pending verification:</b> <a href={href('/payments/pay-ops-reporting/status')}>Reporting installment</a> — proof submitted, not paid.</li>
          <li><b>Validation:</b> submit <a href={href('/requests/new')}>New request</a> empty, or accept a <a href={href('/quotes/quote-community')}>quote</a> without terms/name/date.</li>
          <li><b>Not found:</b> visit <a href="#/requests/does-not-exist">#/requests/does-not-exist</a>.</li>
          <li><b>Partial outage (null ≠ 0):</b> <a href="#/dashboard?demo=unavailable">Overview with the “Ready to pay” slice unavailable</a> — retry restores it.</li>
        </ul>
      </section>
      <p style={{ marginTop: 14 }}>{''}<Badge tone="neutral">{labelFor('DRAFT')} quotes from the studio are never shown to clients</Badge></p>
    </>
  )
}

export function NotFoundPage({ path }: { path: string }) {
  return (
    <>
      <PageHeader fid="404" eyebrow="Not in this workspace" title="We couldn’t find that page."
        lede={`“${path}” isn’t one of the demo routes or records. Nothing was changed — head back to something real.`}
        actions={<a className="btn btn-primary" href={href('/dashboard')}>Go to Overview <ArrowRight size={16} aria-hidden /></a>} />
      <section className="card"><Empty title="Try the screen index" body="All 20 working templates (F03–F22) are listed with their routes and reference captures."
        action={<a className="btn btn-secondary" href={href('/index')}>Open screen index</a>} /></section>
    </>
  )
}
