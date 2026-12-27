import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Banknote, CalendarDays, Check, Clock3, CreditCard, FileText, Landmark, Lock, Plus, Search, ShieldCheck, TriangleAlert, X } from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { Badge, Empty, Modal, Notice, PageHeader } from '../components/ui'
import { byId, fmtDate, inrPaise, labelFor, paymentIsPayable, paymentLabel, paymentTone, type Payment } from '../data'

function payBadge(p: Payment) { return <Badge tone={paymentTone(p)}>{paymentLabel(p)}</Badge> }

/* ------------------------------------------------------------------ F14 */
export function BillingPage() {
  const { data } = useStore()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [page, setPage] = useState(1)
  const completedTotal = data.payments.filter((p) => p.status === 'COMPLETED').reduce((s, p) => s + p.amountPaise, 0)
  const eligible = data.payments.filter(paymentIsPayable)
  const pendingVerif = data.payments.filter((p) => p.status === 'PENDING_VERIFICATION')
  const pills = [
    { v: 'ALL', label: 'All payments', n: data.payments.length },
    { v: 'PAYABLE', label: 'Ready to pay', n: eligible.length },
    { v: 'COMPLETED', label: 'Completed', n: data.payments.filter((p) => p.status === 'COMPLETED').length },
    { v: 'PENDING_VERIFICATION', label: 'Pending verification', n: pendingVerif.length },
    { v: 'LOCKED', label: 'Not due yet', n: data.payments.filter((p) => p.status === 'CREATED' && !p.canPay).length },
    { v: 'FAILED', label: 'Failed attempts', n: data.payments.filter((p) => p.status === 'FAILED').length },
  ]
  const matchFilter = (p: Payment) => filter === 'ALL' ? true : filter === 'PAYABLE' ? paymentIsPayable(p) : filter === 'LOCKED' ? p.status === 'CREATED' && !p.canPay : p.status === filter
  const rows = data.payments.filter((p) => {
    const proj = byId(data.projects, p.projectId)
    return matchFilter(p) && (!q.trim() || `${proj?.title ?? ''} ${p.label} ${p.id} ${paymentLabel(p)}`.toLowerCase().includes(q.trim().toLowerCase()))
  })
  const PER = 5
  const pages = Math.max(1, Math.ceil(rows.length / PER))
  const cur = Math.min(page, pages)
  const shown = rows.slice((cur - 1) * PER, cur * PER)
  const pendingAmt = data.payments.filter((p) => paymentIsPayable(p) || p.status === 'PENDING_VERIFICATION').reduce((s, p) => s + p.amountPaise, 0)
  return (
    <>
      <PageHeader fid="F14" eyebrow="Money / Billing center" title="Billing, without the fog."
        lede="What’s payable, what’s locked, and what’s still being verified — three different things, labelled differently."
        actions={<a className="btn btn-secondary" href={href('/payments/methods')}><CreditCard size={15} aria-hidden /> Payment methods</a>} />
      <div className="metrics">
        {[
          { Icon: Check, tile: 'green', l: 'Completed total', v: inrPaise(completedTotal), s: 'Across all completed sample payments', small: true },
          { Icon: Banknote, tile: 'amber', l: 'Pending amount', v: inrPaise(pendingAmt), s: 'Eligible + awaiting verification' },
          { Icon: Clock3, tile: 'violet', l: 'Pending verification', v: String(pendingVerif.length), s: 'Proof submitted — not paid yet' },
          { Icon: FileText, tile: '', l: 'Open invoices', v: String(data.invoices.filter((i) => i.status === 'OPEN').length), s: 'See the Invoices archive' },
        ].map((m) => (
          <div className="metric" key={m.l}><div className={`tile ${m.tile}`}><m.Icon size={19} aria-hidden /></div><div className="ml" style={{ marginTop: 12 }}>{m.l}</div><div className="mv num" style={{ fontSize: m.small ? 24 : 30 }}>{m.v}</div><div className="ms">{m.s}</div></div>
        ))}
      </div>
      <section className="card table-card" aria-label="Payments list">
        <h2 className="card-title">All payments</h2>
        <p className="card-sub">A row opens checkout only when the record itself is eligible.</p>
        <div className="toolbar" style={{ padding: '0 22px' }}>
          <div className="search-box" style={{ position: "relative" }}><Search size={16} aria-hidden style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }} />
            <input type="search" placeholder="Search project, label or reference…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search payments" style={{ paddingLeft: 36 }} />
          </div>
          <div className="pills" role="group" aria-label="Filter payments">
            {pills.map((p) => <button key={p.v} type="button" className="pill" aria-pressed={filter === p.v} onClick={() => { setFilter(p.v); setPage(1) }}>{p.label}<span className="cnt num">{p.n}</span></button>)}
          </div>
        </div>
        {rows.length ? (
          <>
            <div className="rec-row rec-head" style={{ gridTemplateColumns: '2fr 1fr 1fr 1.2fr auto' }} aria-hidden>
              <span>Project / installment</span><span>Amount</span><span>Due</span><span>Status</span><span>Open</span>
            </div>
            {shown.map((p) => {
              const proj = byId(data.projects, p.projectId)
              return (
                <div className="rec-row" key={p.id} style={{ gridTemplateColumns: '2fr 1fr 1fr 1.2fr auto' }}>
                  <span><span className="rec-title" style={{ display: 'block' }}>{proj?.title ?? p.projectId}</span><span className="rec-sub">{p.label} · <span className="num">{p.id}</span></span></span>
                  <span className="num" data-label="Amount"><b>{inrPaise(p.amountPaise)}</b></span>
                  <span className="muted small" data-label="Due">{fmtDate(p.dueAt)}</span>
                  <span data-label="Status">{payBadge(p)}{p.lockReason && paymentLabel(p) === 'Not due yet' && <span className="rec-sub" style={{ display: 'block', marginTop: 4, maxWidth: 260 }}>{p.lockReason}</span>}</span>
                  <span className="cell-act">
                    {paymentIsPayable(p)
                      ? <a className="btn btn-primary btn-sm" href={href(`/payments/${p.id}/checkout`)}>Go to checkout <ArrowRight size={13} aria-hidden /></a>
                      : <a className="btn btn-secondary btn-sm" href={href(`/payments/${p.id}/status`)}>View status</a>}
                  </span>
                </div>
              )
            })}
            {pages > 1 && (
              <div className="pills" style={{ justifyContent: 'center', padding: '16px 22px' }} aria-label="Payments pages">
                <button type="button" className="pill" disabled={cur <= 1} onClick={() => setPage(cur - 1)} aria-label="Previous page">← Prev</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((pn) => <button key={pn} type="button" className="pill" aria-pressed={pn === cur} onClick={() => setPage(pn)}>{pn}</button>)}
                <button type="button" className="pill" disabled={cur >= pages} onClick={() => setPage(cur + 1)} aria-label="Next page">Next →</button>
                <span className="small muted">Page {cur} of {pages}</span>
              </div>
            )}
          </>
        ) : (
          <Empty title="No payments match" body="Try another filter or search. Locked and pending-verification payments are listed under their own statuses, never as paid."
            action={<button type="button" className="btn btn-secondary" onClick={() => { setQ(''); setFilter('ALL') }}>Clear search and filter</button>} />
        )}
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ F15 */
export function PaymentMethodsPage() {
  const { data } = useStore()
  const payable = data.payments.find(paymentIsPayable)
  return (
    <>
      <PageHeader fid="F15" eyebrow="Money / Payment methods" title="No saved payment methods — yet."
        lede="This prototype doesn’t connect a payment provider, so there’s nothing to save, vault or autoplay."
        actions={<a className="btn btn-secondary" href={href('/payments')}><ArrowLeft size={15} aria-hidden /> Billing center</a>} />
      <div className="grid-main-rail">
        <section className="card" aria-label="Saved payment methods">
          <Empty title="No payment methods on file" body="In the real portal, saved methods would appear here only after a verified provider flow. Until then, each payment is chosen at checkout — online preview or bank/UPI proof in this demo."
            action={payable ? <a className="btn btn-primary" href={href(`/payments/${payable.id}/checkout`)}>Preview the demo checkout <ArrowRight size={15} aria-hidden /></a> : undefined} />
        </section>
        <aside className="rail-stack">
          <section className="card">
            <p className="eyebrow">What’s missing on purpose</p>
            <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: 13.5, lineHeight: 1.9 }}>
              <li>No card or UPI details are collected here</li>
              <li>No saved vault, autopay or “delete method” fiction</li>
              <li>Bank transfer in production needs the exact paise amount, platform account, reference and 1–5 confirmed proofs</li>
            </ul>
          </section>
          <Notice tone="warning" title="Provider not connected.">Online checkout in this prototype is a preview only — it never creates an order or claims a charge.</Notice>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F16 */
export function CheckoutPage({ id }: { id: string }) {
  const { data, submitBankProof, cancelPayment } = useStore()
  const [cancelArm, setCancelArm] = useState(false)
  const [bankNotes, setBankNotes] = useState('')
  const pay = byId(data.payments, id)
  const [route, setRoute] = useState<'online' | 'bank'>('online')
  const [onlineNote, setOnlineNote] = useState(false)
  const [proofs, setProofs] = useState<string[]>([])
  const [refCode, setRefCode] = useState('')
  const [amountEntered, setAmountEntered] = useState('')
  const [errors, setErrors] = useState<{ amount?: string; ref?: string; proofs?: string }>({})
  const [done, setDone] = useState(false)
  if (!pay) {
    return (
      <>
        <PageHeader fid="F16" eyebrow="Money / Checkout" title="Payment not found." lede="That reference isn’t in the sample workspace." actions={<a className="btn btn-primary" href={href('/payments')}>Billing center</a>} />
        <section className="card"><Empty title="Nothing to check out" body="Browse the billing center for an eligible payment." action={<a className="btn btn-secondary" href={href('/payments')}>Open billing center</a>} /></section>
      </>
    )
  }
  const proj = byId(data.projects, pay.projectId)
  const payable = paymentIsPayable(pay)
  const exactRupees = (pay.amountPaise / 100).toFixed(2)
  const addProof = () => { setProofs((p) => [...p, `Sample proof ${p.length + 1} (placeholder)`]); setErrors((e) => ({ ...e, proofs: undefined })) }
  const submitBank = (e: React.FormEvent) => {
    e.preventDefault()
    const er: typeof errors = {}
    const entered = Number(amountEntered.replace(/,/g, ''))
    if (!amountEntered.trim() || isNaN(entered)) er.amount = 'Enter the sample amount exactly as shown.'
    else if (Math.round(entered * 100) !== pay.amountPaise) er.amount = `Amount must match exactly: ₹${exactRupees}. Partial or excess amounts can’t be verified.`
    if (refCode.trim().length < 6) er.ref = 'Enter a sample reference (6+ characters, e.g. DEMO123456). Never a real UTR here.'
    if (proofs.length === 0) er.proofs = 'Add at least 1 sample proof placeholder.'
    else if (proofs.length > 5) er.proofs = 'No more than 5 proof placeholders — remove the extras.'
    setErrors(er)
    if (Object.keys(er).length) { requestAnimationFrame(() => document.getElementById(er.amount ? 'co-amount' : er.ref ? 'co-ref' : 'co-proof-add')?.focus()); return }
    submitBankProof(pay.id)
    setDone(true)
    setTimeout(() => navigate(`/payments/${pay.id}/status`), 700)
  }
  return (
    <>
      <PageHeader fid="F16" eyebrow="Money / Checkout" title={payable ? 'Review the deposit' : 'Checkout isn’t open for this payment'}
        lede="A focused, eligibility-aware checkout preview. Nothing here can move money."
        actions={<a className="btn btn-secondary" href={href('/payments')}><ArrowLeft size={15} aria-hidden /> Billing center</a>} />
      <div className="grid-main-rail">
        <div className="stack">
          <section className="dark-strip amount-strip" style={{ marginBottom: 0 }} aria-label="Amount due">
            <div>
              <div className="k">Amount due · Sample data</div>
              <div className="v num" style={{ fontSize: 34 }}>{inrPaise(pay.amountPaise, 2)}</div>
              <div className="s" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 6 }}>
                <span>{pay.label}</span><span>Due {fmtDate(pay.dueAt)}</span><span>{proj?.title}</span>
              </div>
            </div>
            {payable ? <Badge tone="warning">● Eligible in demo</Badge> : <Badge tone={paymentTone(pay)}>{paymentLabel(pay)}</Badge>}
          </section>

          <section className="card" aria-label="Order summary">
            <h2 className="card-title" style={{ fontSize: 16 }}>Order summary</h2>
            <dl className="defs">
              <div className="row"><dt>Installment</dt><dd>{pay.label}</dd></div>
              <div className="row"><dt>Payment ID</dt><dd className="num">{pay.id}</dd></div>
              <div className="row"><dt>Created</dt><dd>{fmtDate(pay.updatedAt)}</dd></div>
              <div className="row"><dt>Status</dt><dd>{payBadge(pay)}</dd></div>
            </dl>
            <p className="f-label" style={{ marginTop: 16 }}>How checkout works</p>
            <div className="order-steps" aria-label="Checkout steps">
              <span className="order-step done">1 · Review order</span><span aria-hidden>→</span>
              <span className={`order-step ${payable ? 'now' : ''}`}>2 · {route === 'online' ? 'Pay online (Razorpay test mode)' : 'Bank / UPI transfer + proof'}</span><span aria-hidden>→</span>
              <span className="order-step">3 · Confirmation &amp; receipt</span>
            </div>
            {pay.status === 'CREATED' && (
              <div style={{ marginTop: 16 }}>
                {cancelArm ? (
                  <span style={{ display: 'inline-flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="small">Cancel this pending payment in the demo?</span>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => { cancelPayment(pay.id); navigate(`/payments/${pay.id}/status`) }}>Yes, cancel payment</button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCancelArm(false)}>Keep payment</button>
                  </span>
                ) : <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCancelArm(true)}>Cancel pending payment</button>}
              </div>
            )}
          </section>

          {!payable ? (
            <section className="card" aria-labelledby="locked-h">
              <div className="tile amber" style={{ marginBottom: 12 }}><Lock size={18} aria-hidden /></div>
              <h2 id="locked-h" className="card-title">Not open yet</h2>
              <p className="muted" style={{ marginTop: 0 }}>{pay.lockReason ?? 'This payment is not currently eligible. Eligibility is decided by the server record, not the due date.'}</p>
              <Notice tone="warning">Checkout stays closed until the studio opens this installment. You can review the work it depends on in the meantime.</Notice>
              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                <a className="btn btn-primary" href={href(`/payments/${pay.id}/status`)}>View payment status <ArrowRight size={14} aria-hidden /></a>
                {proj && <a className="btn btn-secondary" href={href(`/projects/${proj.id}?tab=deliverables`)}>Open deliverables</a>}
              </div>
            </section>
          ) : done ? (
            <section className="card"><Notice tone="success" title="Sample proof submitted.">Moving this payment to “Pending verification” — it is <b>not</b> paid. Taking you to its status page…</Notice></section>
          ) : (
            <section className="card" aria-labelledby="route-h">
              <h2 id="route-h" className="card-title">Choose a payment route</h2>
              <p className="card-sub">Only one route is active at a time. These are safe local previews.</p>
              <div className="choice-grid" role="group" aria-label="Payment route">
                <button type="button" className="choice" aria-pressed={route === 'online'} onClick={() => setRoute('online')}>
                  <CreditCard size={20} aria-hidden style={{ color: 'var(--action)', flex: '0 0 auto', marginTop: 2 }} />
                  <span><b>Pay online</b><span>Provider checkout preview</span></span>
                </button>
                <button type="button" className="choice" aria-pressed={route === 'bank'} onClick={() => setRoute('bank')}>
                  <Landmark size={20} aria-hidden style={{ color: 'var(--muted)', flex: '0 0 auto', marginTop: 2 }} />
                  <span><b>Bank / UPI transfer</b><span>Submit sample proof</span></span>
                </button>
              </div>

              {route === 'online' ? (
                <div style={{ textAlign: 'center', padding: '30px 10px 6px' }}>
                  <div className="tile" style={{ margin: '0 auto 14px', width: 52, height: 52, borderRadius: 15 }}><ShieldCheck size={24} aria-hidden /></div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 17 }}>Secure checkout would open here.</h3>
                  <p className="muted" style={{ maxWidth: 480, margin: '0 auto 18px' }}>In the real product, a server-created Razorpay order (test mode in this demo’s data) and a verified provider callback decide the outcome. This prototype does not create an order or claim a payment succeeded.</p>
                  <div className="order-summary" style={{ maxWidth: 520, margin: '0 auto 18px', textAlign: 'left' }}>
                    <dl className="defs">
                      <div className="row"><dt>Order summary</dt><dd>{pay.label} · {inrPaise(pay.amountPaise, 2)}</dd></div>
                      <div className="row"><dt>Provider</dt><dd>Razorpay (test mode — preview only)</dd></div>
                      <div className="row"><dt>Amount due</dt><dd className="num">{inrPaise(pay.amountPaise, 2)} INR</dd></div>
                    </dl>
                  </div>
                  <button type="button" className="btn btn-primary" onClick={() => setOnlineNote(true)}>Pay {inrPaise(pay.amountPaise)} (preview) <ArrowUpRight size={15} aria-hidden /></button>
                  <p className="small muted" style={{ marginTop: 12 }}>🔒 No real payment provider is connected.</p>
                  {onlineNote && <div style={{ maxWidth: 520, margin: '16px auto 0', textAlign: 'left' }}><Notice tone="warning" title="Preview only.">No provider was contacted and no charge exists. Use the bank/UPI route to simulate submitting proof instead.</Notice></div>}
                </div>
              ) : (
                <form onSubmit={submitBank} noValidate style={{ marginTop: 20 }}>
                  <Notice tone="info" title="Sample bank details — do not transfer real money.">Demo account: <b>Nestlancer Sample Account ·•• 0000</b> (fictional). Use a sample reference like <span className="num">DEMO123456</span>, never a real UTR.</Notice>
                  <div className="form-grid" style={{ marginTop: 16 }}>
                    <div className="field">
                      <label className="f-label" htmlFor="co-amount">Amount transferred (₹) — must match exactly *</label>
                      <input id="co-amount" type="text" inputMode="decimal" placeholder={exactRupees} value={amountEntered} onChange={(e) => { setAmountEntered(e.target.value); setErrors((x) => ({ ...x, amount: undefined })) }} aria-invalid={errors.amount ? true : undefined} aria-describedby={errors.amount ? 'co-amount-err' : 'co-amount-help'} />
                      <p className="f-help" id="co-amount-help">Exact amount: <span className="num">₹{exactRupees}</span> ({pay.amountPaise} paise in the fixture).</p>
                      {errors.amount && <p className="f-error" id="co-amount-err" role="alert">⚠ {errors.amount}</p>}
                    </div>
                    <div className="field">
                      <label className="f-label" htmlFor="co-ref">Sample reference / UTR placeholder *</label>
                      <input id="co-ref" type="text" placeholder="DEMO123456" value={refCode} onChange={(e) => { setRefCode(e.target.value); setErrors((x) => ({ ...x, ref: undefined })) }} aria-invalid={errors.ref ? true : undefined} aria-describedby={errors.ref ? 'co-ref-err' : undefined} />
                      {errors.ref && <p className="f-error" id="co-ref-err" role="alert">⚠ {errors.ref}</p>}
                    </div>
                  </div>
                  <div className="field">
                    <span className="f-label" id="proof-label">Proof placeholders (1–5) *</span>
                    <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', alignItems: 'center' }} aria-describedby={errors.proofs ? 'co-proof-err' : 'proof-label'}>
                      {proofs.map((p, i) => (
                        <span className="proof-chip" key={i}>{p}<button type="button" aria-label={`Remove ${p}`} onClick={() => setProofs((x) => x.filter((_, j) => j !== i))}><X size={14} /></button></span>
                      ))}
                      <button type="button" id="co-proof-add" className="btn btn-secondary btn-sm" onClick={addProof}><Plus size={14} aria-hidden /> Add sample proof</button>
                    </div>
                    <p className="f-help">Placeholders stand in for 1–5 confirmed media IDs in production. Nothing is uploaded here.</p>
                    {errors.proofs && <p className="f-error" id="co-proof-err" role="alert">⚠ {errors.proofs}</p>}
                  </div>
                  <div className="field">
                    <label className="f-label" htmlFor="co-notes">Notes for the studio (optional)</label>
                    <textarea id="co-notes" value={bankNotes} onChange={(e) => setBankNotes(e.target.value)} rows={2} placeholder="Anything the verification team should know (demo only)…" aria-label="Notes for the studio" />
                  </div>
                  <button type="submit" className="btn btn-primary">Submit for verification <ArrowRight size={15} aria-hidden /></button>
                  <p className="small muted" style={{ marginTop: 10 }}>Submitting moves this payment to <b>Pending verification</b> — never to Paid — and shows no receipt.</p>
                </form>
              )}
            </section>
          )}
        </div>

        <aside className="rail-stack" aria-label="Checkout guidance">
          <section className="card">
            <p className="eyebrow">Before you continue</p>
            <div className="tile" style={{ marginBottom: 11 }}><ShieldCheck size={18} aria-hidden /></div>
            <h2 className="card-title" style={{ fontSize: 16 }}>Know what happens next</h2>
            <ol className="journey">
              <li className="done"><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>1</span><span><b>Review the exact amount and project.</b></span></li>
              <li className="now"><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>2</span><span><b>Choose online or bank / UPI.</b></span></li>
              <li><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>3</span><span><b>Wait for confirmation.</b><span>Transfer proof is not a receipt.</span></span></li>
            </ol>
          </section>
          <section className="card">
            <p className="eyebrow">Project context</p>
            <h2 className="card-title" style={{ fontSize: 16 }}>{proj?.title}</h2>
            <p className="card-sub">{proj?.summary}</p>
            {proj && <a className="link-arrow" href={href(`/projects/${proj.id}`)}>Open project <ArrowUpRight size={14} aria-hidden /></a>}
          </section>
          <p className="small muted" style={{ margin: 0 }}>Prototype only. Use no real bank, UPI or card details.</p>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F17 */
export function PaymentStatusPage({ id }: { id: string }) {
  const { data, disputePayment, cancelPayment } = useStore()
  const [disputeOpen, setDisputeOpen] = useState(false)
  const [disputeType, setDisputeType] = useState('amountMismatch')
  const [disputeReason, setDisputeReason] = useState('')
  const [disputeDone, setDisputeDone] = useState(false)
  const [dlNote, setDlNote] = useState('')
  const [cancelArm, setCancelArm] = useState(false)
  const pay = byId(data.payments, id)
  const [invoiceOpen, setInvoiceOpen] = useState(false)
  if (!pay) {
    return (
      <>
        <PageHeader fid="F17" eyebrow="Money / Payment status" title="Payment not found." lede="That reference isn’t in the sample workspace." actions={<a className="btn btn-primary" href={href('/payments')}>Billing center</a>} />
        <section className="card"><Empty title="Nothing to show" body="Each payment’s status page is state-specific — paid, pending, locked, payable and failed all read differently." action={<a className="btn btn-secondary" href={href('/payments')}>Open billing center</a>} /></section>
      </>
    )
  }
  const proj = byId(data.projects, pay.projectId)
  const invoice = data.invoices.find((i) => i.paymentId === pay.id)
  const meta = paymentIsPayable(pay)
    ? { tone: 'info' as const, Icon: Banknote, title: 'Ready when you are.', body: 'This installment is eligible. Review the exact amount, then continue to checkout — nothing has been charged.' }
    : pay.status === 'COMPLETED'
      ? { tone: 'success' as const, Icon: Check, title: 'Paid and confirmed.', body: 'This installment is complete in the fixture. Its invoice can be inspected as metadata below — no PDF binary is bundled in this demo.' }
      : pay.status === 'PENDING_VERIFICATION'
        ? { tone: 'warning' as const, Icon: Clock3, title: 'Proof received — awaiting verification.', body: 'The studio is reviewing the submitted transfer proof. This payment is not paid, and no receipt exists yet.' }
        : pay.status === 'FAILED'
          ? { tone: 'danger' as const, Icon: TriangleAlert, title: 'That attempt didn’t go through.', body: 'No charge claim is made for a failed attempt. Retry only through the still-open deposit payment.' }
          : pay.status === 'DISPUTED'
            ? { tone: 'danger' as const, Icon: TriangleAlert, title: 'Payment in dispute.', body: 'The studio is reviewing this disputed payment. Nothing further is charged while the dispute is open in this demo.' }
            : pay.status === 'CANCELLED'
              ? { tone: 'warning' as const, Icon: X, title: 'Payment cancelled.', body: 'This pending payment was cancelled before completion. No charge was confirmed for it in this demo.' }
              : { tone: 'warning' as const, Icon: Lock, title: 'Not due yet.', body: pay.lockReason ?? 'This installment opens when the studio makes it eligible.' }
  return (
    <>
      <PageHeader fid="F17" eyebrow="Money / Payment status" title={meta.title} lede={meta.body}
        actions={<a className="btn btn-secondary" href={href('/payments')}><ArrowLeft size={15} aria-hidden /> Billing center</a>} />
      <div className="grid-main-rail">
        <div className="stack">
          <section className="card" aria-label="Payment amount and state">
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <span className={`tile ${meta.tone === 'success' ? 'green' : meta.tone === 'warning' ? 'amber' : meta.tone === 'danger' ? 'rose' : ''}`} style={{ width: 52, height: 52, borderRadius: 15 }}><meta.Icon size={24} aria-hidden /></span>
              <div style={{ flex: '1 1 240px' }}>
                <div className="num" style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-.01em' }}>{inrPaise(pay.amountPaise, pay.amountPaise % 100 ? 2 : 0)}</div>
                <p className="muted" style={{ margin: '2px 0 10px' }}>{pay.label} · {proj?.title}</p>
                <Badge tone={paymentTone(pay)}>{paymentLabel(pay)}</Badge>
              </div>
            </div>
            <dl className="defs" style={{ marginTop: 16 }}>
              <div className="row"><dt>Project</dt><dd>{proj?.title ?? '—'}</dd></div>
              <div className="row"><dt>Installment</dt><dd>{pay.label}</dd></div>
              <div className="row"><dt>Due</dt><dd>{fmtDate(pay.dueAt)}</dd></div>
              <div className="row"><dt>Method</dt><dd>{pay.method ?? 'Not chosen yet'}</dd></div>
              <div className="row"><dt>Reference</dt><dd className="num">{pay.id}</dd></div>
              <div className="row"><dt>Last updated</dt><dd>{fmtDate(pay.updatedAt)}</dd></div>
            </dl>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              {paymentIsPayable(pay) && <a className="btn btn-primary" href={href(`/payments/${pay.id}/checkout`)}>Go to checkout <ArrowRight size={14} aria-hidden /></a>}
              {pay.status === 'FAILED' && (() => { const open = data.payments.find((p) => p.projectId === pay.projectId && paymentIsPayable(p)); return open ? <a className="btn btn-primary" href={href(`/payments/${open.id}/checkout`)}>Retry via open deposit <ArrowRight size={14} aria-hidden /></a> : null })()}
              {pay.status === 'CREATED' && !pay.canPay && proj && <a className="btn btn-secondary" href={href(`/projects/${proj.id}?tab=deliverables`)}>Review the linked work</a>}
              {proj && <a className="btn btn-secondary" href={href(`/projects/${proj.id}`)}>Open project</a>}
            </div>
          </section>
          {pay.status === 'COMPLETED' && invoice && (
            <section className="card" aria-label="Receipt and invoice">
              <h2 className="card-title">Receipt &amp; invoice</h2>
              <p className="card-sub">Available because this payment is completed in the fixture. The demo shows metadata only — downloads are simulated honestly below.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setInvoiceOpen(true)}><FileText size={15} aria-hidden /> Preview invoice {invoice.number}</button>
                <button type="button" className="btn btn-secondary" onClick={() => setDlNote(`Receipt for ${pay.id}`)}><FileText size={15} aria-hidden /> Download receipt (demo)</button>
                <button type="button" className="btn btn-secondary" onClick={() => setDlNote(`Invoice ${invoice.number}`)}><FileText size={15} aria-hidden /> Download invoice (demo)</button>
                <button type="button" className="btn btn-ghost" onClick={() => setDisputeOpen(true)}>File a payment dispute</button>
              </div>
              {dlNote && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — no PDF binary is bundled, so {dlNote} can’t actually download. In production this serves the generated document under scoped authorization.</Notice></div>}
            </section>
          )}
          {pay.status === 'COMPLETED' && disputeDone && (
            <div><Notice tone="danger" title="Dispute recorded (demo).">This payment now shows as <b>In dispute</b>. No refund or chargeback was initiated — the studio reviews disputes manually.</Notice></div>
          )}
          {pay.status === 'CREATED' && (
            <section className="card" aria-label="Cancel pending payment">
              <h2 className="card-title" style={{ fontSize: 16 }}>Cancel pending payment</h2>
              <p className="card-sub" style={{ marginBottom: 0 }}>Cancelling closes this unpaid installment in the demo. It does not refund anything — no payment was completed.</p>
              <div style={{ marginTop: 12 }}>
                {cancelArm ? (
                  <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => cancelPayment(pay.id)}>Yes, cancel payment</button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCancelArm(false)}>Keep payment</button>
                  </span>
                ) : <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCancelArm(true)}>Cancel pending payment</button>}
              </div>
            </section>
          )}
          {pay.status === 'PENDING_VERIFICATION' && (
            <Notice tone="warning" title="Not paid yet.">Verification can take the studio a little while. Meanwhile, <a href={href(`/projects/${proj?.id}`)}>the project</a> keeps moving on its own track — a pending transfer doesn’t block review.</Notice>
          )}
        </div>
        <aside className="rail-stack">
          <section className="card">
            <p className="eyebrow">Try the other states</p>
            <div className="stack" style={{ gap: 8 }}>
              {data.payments.map((p) => (
                <a key={p.id} className="attention-row" href={href(`/payments/${p.id}/status`)} style={{ padding: '8px 0' }}>
                  <span style={{ minWidth: 0 }}><span className="rec-title" style={{ display: 'block', fontSize: 13.5 }}>{p.label}</span><span className="rec-sub">{byId(data.projects, p.projectId)?.title}</span></span>
                  <span style={{ marginLeft: 'auto' }}>{payBadge(p)}</span>
                </a>
              ))}
            </div>
          </section>
          <p className="small muted" style={{ margin: 0 }}>Each state keeps its own honest wording — pending proof is never styled or labelled as Paid.</p>
        </aside>
      </div>
      {disputeOpen && (
        <Modal title="File a payment dispute" onClose={() => setDisputeOpen(false)}>
          <p className="muted" style={{ marginTop: 0 }}>Disputes are reviewed by the studio. Filing one here records the dispute in this demo only — no chargeback is initiated.</p>
          <form onSubmit={(e) => { e.preventDefault(); if (!disputeReason.trim()) return; disputePayment(pay.id); setDisputeDone(true); setDisputeOpen(false) }}>
            <div className="field">
              <label className="f-label" htmlFor="dis-amount">Disputed amount</label>
              <input id="dis-amount" value={inrPaise(pay.amountPaise, 2)} readOnly aria-readonly="true" />
            </div>
            <div className="field">
              <label className="f-label" htmlFor="dis-type">Dispute type</label>
              <select id="dis-type" value={disputeType} onChange={(e) => setDisputeType(e.target.value)}>
                <option value="amountMismatch">Amount mismatch</option>
                <option value="notReceived">Service not received</option>
                <option value="duplicate">Duplicate charge</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="field">
              <label className="f-label" htmlFor="dis-reason">Reason *</label>
              <textarea id="dis-reason" value={disputeReason} onChange={(e) => setDisputeReason(e.target.value)} rows={3} placeholder="What went wrong? (demo only)" required aria-label="Dispute reason" />
            </div>
            <div className="field">
              <span className="f-label">Evidence (optional)</span>
              <p className="f-help" style={{ marginTop: 0 }}>Demo only — attach screenshots or receipts in the real portal. Nothing uploads here.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button type="submit" className="btn btn-danger" disabled={!disputeReason.trim()}>Submit dispute</button>
              <button type="button" className="btn btn-ghost" onClick={() => setDisputeOpen(false)}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
      {invoiceOpen && invoice && (
        <Modal title={`Invoice ${invoice.number} — metadata preview`} onClose={() => setInvoiceOpen(false)}>
          <p className="muted" style={{ marginTop: 0 }}>No PDF binary is bundled with this fixture. In production a real invoice download would require scoped authorization.</p>
          <dl className="defs">
            <div className="row"><dt>Invoice</dt><dd>{invoice.number}</dd></div>
            <div className="row"><dt>Title</dt><dd>{invoice.title}</dd></div>
            <div className="row"><dt>Project</dt><dd>{proj?.title}</dd></div>
            <div className="row"><dt>Amount</dt><dd className="num">{inrPaise(invoice.amountPaise)}</dd></div>
            <div className="row"><dt>Status</dt><dd>{labelFor(invoice.status)}</dd></div>
            <div className="row"><dt>Issued</dt><dd>{fmtDate(invoice.issuedAt)}</dd></div>
          </dl>
          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setInvoiceOpen(false)}>Close preview</button>
            <button type="button" className="btn btn-primary" onClick={() => setDlNote(`Invoice ${invoice.number}`)}>Download PDF (demo)</button>
          </div>
          {dlNote.startsWith('Invoice') && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — no PDF binary is bundled, so this download is simulated. Production serves the generated invoice PDF under scoped authorization.</Notice></div>}
        </Modal>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ F18 */
export function InvoicesPage() {
  const { data } = useStore()
  const [q, setQ] = useState('')
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [dlNote, setDlNote] = useState('')
  const rows = data.invoices.filter((i) => !q.trim() || `${i.number} ${i.title} ${i.status}`.toLowerCase().includes(q.trim().toLowerCase()))
  const inv = useMemo(() => byId(data.invoices, previewId), [data, previewId])
  return (
    <>
      <PageHeader fid="F18" eyebrow="Money / Invoices" title="Your invoice archive."
        lede="Numbers, amounts and states — with an honest metadata preview. There are no fake PDF downloads in this demo." />
      <section className="card table-card" aria-label="Invoices list">
        <div className="toolbar" style={{ padding: '10px 22px 0' }}>
          <div className="search-box" style={{ position: "relative" }}><Search size={16} aria-hidden style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }} />
            <input type="search" placeholder="Search invoice number or title…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search invoices" style={{ paddingLeft: 36 }} />
          </div>
          <span className="small muted">{data.invoices.length} invoices · amounts match their payments to the paise</span>
        </div>
        {rows.length ? (
          <>
            <div className="rec-row rec-head" style={{ gridTemplateColumns: '1.6fr 1.6fr 1fr 1fr auto' }} aria-hidden>
              <span>Invoice</span><span>Project</span><span>Amount</span><span>Status</span><span>Preview</span>
            </div>
            {rows.map((i) => {
              const proj = byId(data.projects, i.projectId)
              const tone = i.status === 'PAID' ? 'success' : i.status === 'OPEN' ? 'info' : i.status === 'PENDING_VERIFICATION' ? 'warning' : 'neutral'
              return (
                <div className="rec-row" key={i.id} style={{ gridTemplateColumns: '1.6fr 1.6fr 1fr 1fr auto' }}>
                  <span><span className="rec-title num" style={{ display: 'block' }}>{i.number}</span><span className="rec-sub">{i.title} · issued {fmtDate(i.issuedAt)}</span></span>
                  <span data-label="Project">{proj?.title ?? '—'}</span>
                  <span className="num" data-label="Amount"><b>{inrPaise(i.amountPaise)}</b></span>
                  <span data-label="Status"><Badge tone={tone as never}>{labelFor(i.status).replace('Pending verification', 'Pending verification')}</Badge></span>
                  <span className="cell-act" style={{ display: 'flex', gap: 7 }}><button type="button" className="btn btn-secondary btn-sm" onClick={() => setPreviewId(i.id)}>Preview</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => setDlNote(i.number)} aria-label={`Download invoice ${i.number} (demo)`}>Download</button></span>
                </div>
              )
            })}
          </>
        ) : (
          <Empty title="No invoices match" body="Try the invoice number (e.g. DEMO-INV-001) or clear the search." action={<button type="button" className="btn btn-secondary" onClick={() => setQ('')}>Clear search</button>} />
        )}
      </section>
      {dlNote && <div style={{ marginTop: 14 }}><Notice tone="warning">Demo only — no PDF binary is bundled for {dlNote}, so nothing downloads. In production this serves the generated invoice under scoped authorization.</Notice></div>}
      <p className="small muted" style={{ marginTop: 12 }}>A real invoice PDF would be served only under its own authorization scope. Unavailable previews say so instead of offering a dead download icon.</p>
      {inv && (
        <Modal title={`Invoice ${inv.number} — metadata preview`} onClose={() => setPreviewId(null)}>
          <p className="muted" style={{ marginTop: 0 }}>Preview unavailable: this fixture carries metadata only, no PDF binary.</p>
          <dl className="defs">
            <div className="row"><dt>Title</dt><dd>{inv.title}</dd></div>
            <div className="row"><dt>Project</dt><dd>{byId(data.projects, inv.projectId)?.title}</dd></div>
            <div className="row"><dt>Linked payment</dt><dd className="num">{inv.paymentId}</dd></div>
            <div className="row"><dt>Amount</dt><dd className="num">{inrPaise(inv.amountPaise, 2)}</dd></div>
            <div className="row"><dt>Status</dt><dd>{labelFor(inv.status)}</dd></div>
            <div className="row"><dt>Issued / due</dt><dd>{fmtDate(inv.issuedAt)} · {fmtDate(inv.dueAt)}</dd></div>
          </dl>
          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setPreviewId(null)}>Close preview</button>
            <a className="btn btn-primary" href={href(`/payments/${inv.paymentId}/status`)}>Linked payment status <ArrowRight size={14} aria-hidden /></a>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}><CalendarDays size={13} aria-hidden /> {fmtDate(inv.dueAt)} due date is informational — payability still comes from the payment record.</p>
        </Modal>
      )}
    </>
  )
}
