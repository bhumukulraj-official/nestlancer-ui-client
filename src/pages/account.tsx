import { useEffect, useState } from 'react'
import { ArrowRight, Check, Download, FileText, FolderOpen, ImageIcon, KeyRound, LayoutGrid, List, MonitorSmartphone, Pencil, Search, Settings as SettingsIcon, ShieldCheck, UploadCloud } from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { Badge, Empty, FilePreviewModal, Notice, PageHeader } from '../components/ui'
import { byId, fmtDate, fmtDateTime, initials, labelFor, relTime, type Preferences } from '../data'

/* ------------------------------------------------------------------ F20 */
export function ProfilePage() {
  const { data, updateClient } = useStore()
  const c = data.client
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ displayName: c.displayName, company: c.company, email: c.email, phone: c.phone, bio: c.bio, firstName: c.firstName ?? '', lastName: c.lastName ?? '', headline: c.headline ?? '', skills: (c.skills ?? []).join(', ') })
  const [photoNote, setPhotoNote] = useState('')
  const [errors, setErrors] = useState<{ displayName?: string; email?: string }>({})
  const [saved, setSaved] = useState(false)
  useEffect(() => { if (!editing) setForm({ displayName: c.displayName, company: c.company, email: c.email, phone: c.phone, bio: c.bio, firstName: c.firstName ?? '', lastName: c.lastName ?? '', headline: c.headline ?? '', skills: (c.skills ?? []).join(', ') }) }, [editing, c]) // eslint-disable-line react-hooks/exhaustive-deps
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const er: typeof errors = {}
    if (form.displayName.trim().length < 2) er.displayName = 'A name is required (sample name only).'
    if (!/^[^\s@]+@[^\s@]+$/.test(form.email)) er.email = 'Enter a valid-looking email. The fixture uses example.invalid.'
    setErrors(er)
    if (Object.keys(er).length) { requestAnimationFrame(() => document.getElementById(er.displayName ? 'pf-name' : 'pf-email')?.focus()); return }
    updateClient({ ...form, skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean) }); setEditing(false); setSaved(true)
  }
  return (
    <>
      <PageHeader fid="F20" eyebrow="Account / Profile" title="Your sample profile."
        lede="Synthetic details only — this exact person doesn’t exist. Editing changes just this demo tab." />
      {saved && <div style={{ marginBottom: 16 }}><Notice tone="success" title="Saved locally (demo).">Profile changes stay in this browser tab; nothing was sent anywhere.</Notice></div>}
      <div className="grid-main-rail">
        <section className="card" aria-label="Profile details">
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <span className="avatar" style={{ width: 58, height: 58, fontSize: 18, borderRadius: 15 }} aria-hidden>{initials(c.displayName)}</span>
            <div style={{ flex: '1 1 220px' }}>
              <h2 className="card-title" style={{ fontSize: 19 }}>{c.displayName}</h2>
              <p className="card-sub" style={{ marginBottom: 0 }}>{c.headline ?? 'Client'} · {c.company} · {labelFor(c.role)} view</p>
              <p className="small muted" style={{ marginTop: 6 }}>{c.bio}</p>
              {(c.skills ?? []).length > 0 && (
                <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 8 }} aria-label="Skills">
                  {(c.skills ?? []).map((s) => <Badge key={s} tone="info">{s}</Badge>)}
                </div>
              )}
            </div>
            {!editing && <button type="button" className="btn btn-secondary" onClick={() => { setEditing(true); setSaved(false) }}><Pencil size={14} aria-hidden /> Edit profile</button>}
          </div>
          <div style={{ marginTop: 14, border: '1px solid var(--border)', borderRadius: 12, padding: '12px 15px', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <ImageIcon size={18} aria-hidden style={{ color: 'var(--muted)' }} />
            <span style={{ flex: '1 1 220px' }}><b style={{ fontSize: 14 }}>Profile photo</b><span className="rec-sub" style={{ display: 'block' }}>JPG or PNG. Demo only — uploads are simulated locally.</span></span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPhotoNote('upload')}>Upload photo</button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPhotoNote('remove')}>Remove</button>
          </div>
          {photoNote === 'upload' && <div style={{ marginTop: 10 }}><Notice tone="info">Demo only — no photo was uploaded. The initials avatar stays; real uploads go through scoped media storage.</Notice></div>}
          {photoNote === 'remove' && <div style={{ marginTop: 10 }}><Notice tone="info">Photo removed in this demo view (initials avatar shown). Nothing was deleted server-side.</Notice></div>}
          {!editing ? (
            <dl className="defs" style={{ marginTop: 14 }}>
              <div className="row"><dt>Email</dt><dd>{c.email}</dd></div>
              <div className="row"><dt>Phone</dt><dd>{c.phone}</dd></div>
              <div className="row"><dt>Company / workspace</dt><dd>{c.company}</dd></div>
              <div className="row"><dt>Reference</dt><dd className="num">{c.id}</dd></div>
            </dl>
          ) : (
            <form onSubmit={save} noValidate style={{ marginTop: 18 }}>
              <div className="form-grid">
                <div className="field">
                  <label className="f-label" htmlFor="pf-name">Display name *</label>
                  <input id="pf-name" type="text" value={form.displayName} onChange={(e) => { setForm({ ...form, displayName: e.target.value }); setErrors((x) => ({ ...x, displayName: undefined })) }} aria-invalid={errors.displayName ? true : undefined} aria-describedby={errors.displayName ? 'pf-name-err' : undefined} />
                  {errors.displayName && <p className="f-error" id="pf-name-err" role="alert">⚠ {errors.displayName}</p>}
                </div>
                <div className="field">
                  <label className="f-label" htmlFor="pf-first">First name</label>
                  <input id="pf-first" type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
                </div>
                <div className="field">
                  <label className="f-label" htmlFor="pf-last">Last name</label>
                  <input id="pf-last" type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
                </div>
                <div className="field">
                  <label className="f-label" htmlFor="pf-company">Company / workspace</label>
                  <input id="pf-company" type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="field">
                  <label className="f-label" htmlFor="pf-email">Email *</label>
                  <input id="pf-email" type="email" value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors((x) => ({ ...x, email: undefined })) }} aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? 'pf-email-err' : 'pf-email-help'} />
                  <p className="f-help" id="pf-email-help">Keep the .invalid domain — this is never a real inbox.</p>
                  {errors.email && <p className="f-error" id="pf-email-err" role="alert">⚠ {errors.email}</p>}
                </div>
                <div className="field">
                  <label className="f-label" htmlFor="pf-phone">Mobile phone</label>
                  <input id="pf-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} aria-describedby="pf-phone-help" placeholder="+91 …" />
                  <p className="f-help" id="pf-phone-help">Prefills Razorpay checkout. An Indian mobile number is required for INR online payments.</p>
                </div>
                <div className="field">
                  <label className="f-label" htmlFor="pf-headline">Headline</label>
                  <input id="pf-headline" type="text" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} placeholder="e.g. Founder, neighbourhood bakery chain" />
                </div>
              </div>
              <div className="field">
                <label className="f-label" htmlFor="pf-skills">Skills (comma-separated)</label>
                <input id="pf-skills" type="text" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Branding, Web design, SEO" />
              </div>
              <div className="field">
                <label className="f-label" htmlFor="pf-bio">Bio</label>
                <textarea id="pf-bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-primary"><Check size={15} aria-hidden /> Save demo profile</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          )}
          <p className="small muted" style={{ marginTop: 16 }}>For password, 2FA and notification settings, head to <a href={href('/settings?tab=security')}>Settings</a> — those live there, not on the profile.</p>
        </section>
        <aside className="rail-stack">
          <section className="card">
            <p className="eyebrow">Shortcuts</p>
            <a className="attention-row" href={href('/settings?tab=account')}><SettingsIcon size={17} aria-hidden /><span><span className="rec-title" style={{ display: 'block' }}>Privacy settings</span><span className="rec-sub">Who can see your email and phone</span></span><ArrowRight size={15} style={{ marginLeft: 'auto' }} aria-hidden /></a>
            <a className="attention-row" href={href('/settings/files')}><FolderOpen size={17} aria-hidden /><span><span className="rec-title" style={{ display: 'block' }}>Your files</span><span className="rec-sub">Metadata library for this workspace</span></span><ArrowRight size={15} style={{ marginLeft: 'auto' }} aria-hidden /></a>
            <a className="attention-row" href={href('/settings?tab=security')}><KeyRound size={17} aria-hidden /><span><span className="rec-title" style={{ display: 'block' }}>Security</span><span className="rec-sub">Why those controls are explanatory here</span></span><ArrowRight size={15} style={{ marginLeft: 'auto' }} aria-hidden /></a>
          </section>
          <Notice tone="info">Profile fields use only the bundled synthetic fixture — no real person’s details were captured.</Notice>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F21 */
function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />
}
export function SettingsPage({ tab }: { tab: string }) {
  const { data, updatePreferences } = useStore()
  const [active, setActive] = useState(['account', 'security', 'notifications', 'activity'].includes(tab) ? tab : 'account')
  useEffect(() => { if (['account', 'security', 'notifications', 'activity'].includes(tab)) setActive(tab) }, [tab])
  const goTab = (v: string) => { setActive(v); navigate(`/settings?tab=${v}`) }
  const [prefs, setPrefs] = useState<Preferences>(() => JSON.parse(JSON.stringify(data.preferences)))
  const [savedPrivacy, setSavedPrivacy] = useState(false)
  const [exportNote, setExportNote] = useState(false)
  const [deletePw, setDeletePw] = useState('')
  const [deleteArm, setDeleteArm] = useState(false)
  const [deleteNote, setDeleteNote] = useState(false)
  const [quietOn, setQuietOn] = useState(true)
  const [sessions, setSessions] = useState([
    { id: 'ses-1', device: 'This device · Demo browser', meta: 'Active now · Asia/Kolkata', current: true },
    { id: 'ses-2', device: 'Sample phone · Mobile browser', meta: 'Last active 2 days ago · Hyderabad, IN', current: false },
  ])
  const [sesNote, setSesNote] = useState('')
  const [pwMsg, setPwMsg] = useState('')
  const [twofaStep, setTwofaStep] = useState(1)
  const [twofaPw, setTwofaPw] = useState('')
  const [twofaCode, setTwofaCode] = useState('')
  const [savedDelivery, setSavedDelivery] = useState(false)
  useEffect(() => { setPrefs(JSON.parse(JSON.stringify(data.preferences))) }, [data.preferences])
  const setPrivacy = (k: 'showEmail' | 'showPhone', v: boolean) => { setPrefs((p) => ({ ...p, user: { ...p.user, privacy: { ...p.user.privacy, [k]: v } } })); setSavedPrivacy(false) }
  const setEmailPref = (k: 'projectUpdates' | 'paymentReminders' | 'marketing', v: boolean) => { setPrefs((p) => ({ ...p, user: { ...p.user, notifications: { ...p.user.notifications, email: { ...p.user.notifications.email, [k]: v } } } })); setSavedDelivery(false) }
  const setChan = (group: string, ch: 'email' | 'push' | 'inApp', v: boolean) => {
    setPrefs((p) => ({ ...p, delivery: { ...p.delivery, channels: { ...p.delivery.channels, [group]: { ...(p.delivery.channels[group] ?? { email: false, push: false, inApp: false }), [ch]: v } } } })); setSavedDelivery(false)
  }
  const savePrivacy = () => { updatePreferences(prefs); setSavedPrivacy(true); setSavedDelivery(false) }
  const saveDelivery = () => { updatePreferences(prefs); setSavedDelivery(true); setSavedPrivacy(false) }
  const tabs = [
    { v: 'account', label: 'Account & privacy' },
    { v: 'security', label: 'Security' },
    { v: 'notifications', label: 'Notifications' },
    { v: 'activity', label: 'Account activity' },
  ]
  const chanLabels: Record<string, string> = { project: 'Project updates', payments: 'Payment reminders', messages: 'Messages', quotes: 'Quotes & documents', requests: 'Requests', account: 'Account & security' }
  const chanGroups = ['project', 'payments', 'messages', 'quotes', 'requests', 'account']
  return (
    <>
      <PageHeader fid="F21" eyebrow="Account / Settings" title="Settings, kept in their lanes."
        lede="Privacy, security, notification overrides and delivery channels are separate domains in a real portal — so they save separately here too." />
      <div className="tab-row" role="group" aria-label="Settings sections" style={{ marginBottom: 19 }}>
        {tabs.map((t) => <button key={t.v} type="button" className="tab-btn" aria-pressed={active === t.v} aria-current={active === t.v ? 'true' : undefined} onClick={() => goTab(t.v)}>{t.label}</button>)}
        <a className="tab-btn" href={href('/settings/files')} style={{ textDecoration: 'none' }}><FolderOpen size={15} aria-hidden /> Files library</a>
      </div>

      {active === 'account' && (
        <section className="card" aria-labelledby="set-priv-h" style={{ maxWidth: 820 }}>
          <h2 id="set-priv-h" className="card-title">Account privacy</h2>
          <p className="card-sub">Who can see what. In production this is its own preferences domain — not the notification-delivery settings below.</p>
          <div className="matrix-row">
            <span className="matrix-label">Profile visibility<span>Private keeps your profile to the studio only.</span></span>
            <select aria-label="Profile visibility" value={prefs.user.privacy.profileVisibility} onChange={(e) => { setPrefs((p) => ({ ...p, user: { ...p.user, privacy: { ...p.user.privacy, profileVisibility: e.target.value } } })); setSavedPrivacy(false) }} style={{ width: 180 }}>
              <option value="private">Private</option><option value="studio">Studio only</option><option value="public">Public</option>
            </select>
          </div>
          <div className="matrix-row">
            <span className="matrix-label">Show email<span>Share your (sample) email address.</span></span>
            <Switch label="Show email" checked={prefs.user.privacy.showEmail} onChange={(v) => setPrivacy('showEmail', v)} />
          </div>
          <div className="matrix-row">
            <span className="matrix-label">Show phone<span>Share your (sample) phone number.</span></span>
            <Switch label="Show phone" checked={prefs.user.privacy.showPhone} onChange={(v) => setPrivacy('showPhone', v)} />
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={savePrivacy}>Save privacy (demo)</button>
            {savedPrivacy && <span className="small" style={{ color: 'var(--ok-t)', fontWeight: 600 }}>✓ Saved locally — demo only, no API call.</span>}
          </div>
          <div style={{ borderTop: '1px solid var(--danger-bd)', marginTop: 22, paddingTop: 18 }}>
            <h3 style={{ margin: '0 0 6px', fontSize: 15, color: 'var(--danger-t)' }}>Danger zone</h3>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', border: '1px solid var(--border)', borderRadius: 12, padding: '13px 15px', flexWrap: 'wrap', marginBottom: 10 }}>
              <span style={{ flex: '1 1 240px' }}><b style={{ fontSize: 14 }}>Download your data</b><span className="rec-sub" style={{ display: 'block' }}>Processing may take a few minutes. In this demo the request itself is the whole flow.</span></span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setExportNote(true)}>Request data export</button>
            </div>
            {exportNote && <div style={{ marginBottom: 12 }}><Notice tone="info">Demo only — no export was started. In production you’d get a notification when the archive is ready.</Notice></div>}
            <div style={{ border: '1px solid var(--danger-bd)', borderRadius: 12, padding: '13px 15px' }}>
              <b style={{ fontSize: 14 }}>Delete account</b>
              <span className="rec-sub" style={{ display: 'block', marginBottom: 10 }}>Requires your password and starts a pending-deletion review. This demo never deletes accounts.</span>
              <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap', alignItems: 'center' }}>
                <input type="password" placeholder="Confirm password (demo)" aria-label="Confirm password to delete account" value={deletePw} onChange={(e) => setDeletePw(e.target.value)} style={{ maxWidth: 240 }} autoComplete="off" />
                <button type="button" className="btn btn-danger btn-sm" disabled={!deletePw} aria-expanded={deleteArm} onClick={() => setDeleteArm(true)}>Delete account</button>
                {deleteArm && <><button type="button" className="btn btn-primary btn-sm" onClick={() => setDeleteNote(true)}>Confirm pending deletion (demo)</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => { setDeleteArm(false); setDeletePw('') }}>Cancel pending deletion</button></>}
              </div>
              {deleteNote && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — your account was <b>not</b> deleted or queued for deletion. Real deletion requires identity checks.</Notice></div>}
            </div>
          </div>
        </section>
      )}

      {active === 'security' && (
        <div className="stack" style={{ maxWidth: 820 }}>
          <section className="card" aria-labelledby="sec-pw-h">
            <h2 id="sec-pw-h" className="card-title">Change password</h2>
            <p className="card-sub">Demo only — this form validates locally and never changes any credential.</p>
            <form onSubmit={(e) => { e.preventDefault(); setPwMsg('demo') }}>
              <div className="form-grid">
                <div className="field"><label className="f-label" htmlFor="sec-cur">Current password</label><input id="sec-cur" type="password" autoComplete="off" required aria-label="Current password" /></div>
                <div className="field"><label className="f-label" htmlFor="sec-new">New password</label><input id="sec-new" type="password" autoComplete="off" required minLength={8} aria-label="New password" /></div>
                <div className="field"><label className="f-label" htmlFor="sec-confirm">Confirm new password</label><input id="sec-confirm" type="password" autoComplete="off" required minLength={8} aria-label="Confirm new password" /></div>
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">Update password (demo)</button>
              {pwMsg === 'demo' && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — your password was <b>not</b> changed. Real password changes require the current password and revoke other sessions.</Notice></div>}
            </form>
          </section>
          <section className="card" aria-labelledby="sec-2fa-h">
            <h2 id="sec-2fa-h" className="card-title">Two-factor authentication</h2>
            <p className="card-sub">Three steps in production: verify your password, scan the QR code, confirm the 6-digit code. Fully simulated here.</p>
            <ol className="journey">
              <li className={twofaStep > 1 ? 'done' : 'now'}><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>1</span><span><b>Verify password</b>
                {twofaStep === 1 && <span style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}><input type="password" autoComplete="off" value={twofaPw} onChange={(e) => setTwofaPw(e.target.value)} placeholder="Current password" aria-label="Password for 2FA setup" style={{ maxWidth: 220 }} /><button type="button" className="btn btn-primary btn-sm" disabled={!twofaPw} onClick={() => setTwofaStep(2)}>Continue</button></span>}
              </span></li>
              <li className={twofaStep > 2 ? 'done' : twofaStep === 2 ? 'now' : ''}><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>2</span><span><b>Scan QR code</b>
                {twofaStep === 2 && <span style={{ display: 'block', marginTop: 8 }}><span className="doc-preview" style={{ minHeight: 120, maxWidth: 220, padding: '14px' }} role="img" aria-label="Placeholder QR code"><ShieldCheck size={26} aria-hidden /><span className="small muted">QR placeholder — no secret is generated in this demo.</span></span><button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => setTwofaStep(3)}>I scanned it — continue</button></span>}
              </span></li>
              <li className={twofaStep === 3 ? 'now' : ''}><span className="jt num" style={{ fontSize: 12, fontWeight: 700 }}>3</span><span><b>Enter 6-digit code</b>
                {twofaStep === 3 && <span style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap', alignItems: 'center' }}><input inputMode="numeric" maxLength={6} value={twofaCode} onChange={(e) => setTwofaCode(e.target.value.replace(/\D/g, ''))} placeholder="123456" aria-label="6 digit verification code" style={{ maxWidth: 140 }} /><button type="button" className="btn btn-primary btn-sm" disabled={twofaCode.length !== 6} onClick={() => { setTwofaStep(4); setPwMsg('2fa') }}>Verify (demo)</button></span>}
              </span></li>
            </ol>
            {twofaStep === 4 && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — 2FA was <b>not</b> enabled and no secret exists. Production enrolment stores the secret server-side.</Notice></div>}
          </section>
          <section className="card" aria-labelledby="sec-ses-h">
            <h2 id="sec-ses-h" className="card-title">Active sessions</h2>
            <p className="card-sub">Devices signed in to this sample account. Signing out here is simulated locally.</p>
            {sessions.map((s) => (
              <div key={s.id} className="attention-row">
                <span className="tile sm" aria-hidden><MonitorSmartphone size={15} /></span>
                <span style={{ minWidth: 0 }}><b style={{ fontSize: 14 }}>{s.device}</b><span className="rec-sub" style={{ display: 'block' }}>{s.meta}{s.current ? ' · Current session' : ''}</span></span>
                {!s.current && <button type="button" className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => { setSessions((x) => x.filter((y) => y.id !== s.id)); setSesNote('one') }}>Sign out</button>}
              </div>
            ))}
            {sessions.length > 1 && <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: 12 }} onClick={() => { setSessions((x) => x.filter((y) => y.current)); setSesNote('others') }}>Sign out everywhere else</button>}
            {sesNote && <div style={{ marginTop: 12 }}><Notice tone="info">Demo only — the session list changed in this tab; no real session was terminated.</Notice></div>}
            {sessions.length === 0 && <p className="muted">No sessions listed in the demo.</p>}
          </section>
          <Notice tone="warning" title="No security writes.">Nothing on this tab changes credentials or real sessions — by design. The flows mirror production shape only.</Notice>
        </div>
      )}

      {active === 'notifications' && (
        <div className="stack" style={{ maxWidth: 820 }}>
          <section className="card" aria-labelledby="set-del-h">
            <h2 id="set-del-h" className="card-title">Notification delivery</h2>
            <p className="card-sub">Which channels carry which updates. Separate from your email/push overrides and from privacy above.</p>
            <div className="channel-cards">
              {[
                { t: 'In-App', s: 'This workspace’s notification centre', on: true, badge: 'Active' },
                { t: 'Email', s: prefs.user.notifications.email.digest === 'immediate' ? 'Sent immediately per category' : `Digest: ${prefs.user.notifications.email.digest}`, on: true, badge: 'Active' },
                { t: 'Push', s: 'Requires device setup', on: prefs.user.notifications.push.messages, badge: prefs.user.notifications.push.messages ? 'Active' : 'Setup required' },
              ].map((card) => (
                <div key={card.t} style={{ border: '1px solid var(--border)', borderRadius: 13, padding: '14px 16px' }}>
                  <b style={{ fontSize: 14 }}>{card.t}</b>
                  <span className="rec-sub" style={{ display: 'block', margin: '3px 0 8px' }}>{card.s}</span>
                  <Badge tone={card.on ? 'success' : 'neutral'}>{card.badge}</Badge>
                </div>
              ))}
            </div>
            {chanGroups.map((g) => { const chans = prefs.delivery.channels[g] ?? { email: false, push: false, inApp: false }; return (
              <div className="matrix-row" key={g}>
                <span className="matrix-label">{chanLabels[g] ?? g}</span>
                {(['email', 'push', 'inApp'] as const).map((ch) => (
                  <span className="chan" key={ch}>{ch === 'inApp' ? 'In-app' : ch === 'email' ? 'Email' : 'Push'} <Switch label={`${chanLabels[g] ?? g} via ${ch}`} checked={chans[ch]} onChange={(v) => setChan(g, ch, v)} /></span>
                ))}
              </div>
            ) })}
            <div className="matrix-row">
              <span className="matrix-label">Quiet hours<span>Pause non-critical notifications overnight.</span></span>
              <Switch label="Enable quiet hours" checked={quietOn} onChange={(v) => { setQuietOn(v); setSavedDelivery(false) }} />
            </div>
            {quietOn && (
              <div className="form-grid" style={{ marginBottom: 16 }}>
                <div className="field"><label className="f-label" htmlFor="qh-from">From</label><input id="qh-from" type="time" value={prefs.delivery.quietHours.start} onChange={(e) => { setPrefs((p) => ({ ...p, delivery: { ...p.delivery, quietHours: { ...p.delivery.quietHours, start: e.target.value } } })); setSavedDelivery(false) }} /></div>
                <div className="field"><label className="f-label" htmlFor="qh-to">To</label><input id="qh-to" type="time" value={prefs.delivery.quietHours.end} onChange={(e) => { setPrefs((p) => ({ ...p, delivery: { ...p.delivery, quietHours: { ...p.delivery.quietHours, end: e.target.value } } })); setSavedDelivery(false) }} /></div>
                <div className="field"><label className="f-label" htmlFor="qh-tz">Timezone</label><select id="qh-tz" value={prefs.delivery.quietHours.timezone} onChange={(e) => { setPrefs((p) => ({ ...p, delivery: { ...p.delivery, quietHours: { ...p.delivery.quietHours, timezone: e.target.value } } })); setSavedDelivery(false) }}><option value="Asia/Kolkata">Asia/Kolkata</option><option value="UTC">UTC</option></select><p className="f-help">Times follow this timezone.</p></div>
              </div>
            )}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 16, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={saveDelivery}>Save delivery (demo)</button>
              {savedDelivery && <span className="small" style={{ color: 'var(--ok-t)', fontWeight: 600 }}>✓ Saved locally — demo only.</span>}
            </div>
          </section>
          <section className="card" aria-labelledby="set-over-h">
            <h2 id="set-over-h" className="card-title">Email &amp; push overrides</h2>
            <p className="card-sub">Your per-channel notification preferences — a different domain from delivery routing above.</p>
            {([['projectUpdates', 'Project updates by email'], ['paymentReminders', 'Payment reminders by email'], ['marketing', 'Marketing email']] as const).map(([k, label]) => (
              <div className="matrix-row" key={k}>
                <span className="matrix-label">{label}</span>
                <Switch label={label} checked={prefs.user.notifications.email[k]} onChange={(v) => setEmailPref(k, v)} />
              </div>
            ))}
            <div className="matrix-row">
              <span className="matrix-label">Email digest<span>How often updates are bundled.</span></span>
              <select aria-label="Email digest frequency" value={prefs.user.notifications.email.digest} style={{ width: 160 }} onChange={(e) => setPrefs((p) => ({ ...p, user: { ...p.user, notifications: { ...p.user.notifications, email: { ...p.user.notifications.email, digest: e.target.value } } } }))}>
                <option value="immediate">Immediate</option><option value="daily">Daily</option><option value="weekly">Weekly</option>
              </select>
            </div>
            <button type="button" className="btn btn-secondary" style={{ marginTop: 14 }} onClick={saveDelivery}>Save overrides (demo)</button>
          </section>
        </div>
      )}

      {active === 'activity' && (
        <section className="card" aria-labelledby="set-act-h" style={{ maxWidth: 820 }}>
          <h2 id="set-act-h" className="card-title">Account activity</h2>
          <p className="card-sub">Sample sign-in and workspace events from the fixture.</p>
          <ul className="num-list">
            {data.activity.map((a) => (
              <li key={a.id}><span className="tile sm" aria-hidden><SettingsIcon size={14} /></span><span><b style={{ fontSize: 14 }}>{a.title}</b><span className="rec-sub" style={{ display: 'block' }}>{a.kind} · {relTime(a.at)} · {fmtDateTime(a.at)}</span></span></li>
            ))}
          </ul>
          <p className="small muted" style={{ marginTop: 12 }}>Demo actions in this tab (messages, reviews, saves) are not added to this fixture activity list.</p>
        </section>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ F22 */
const fileTile = (color: string) => color === 'violet' ? 'violet' : color === 'amber' ? 'amber' : color === 'mint' ? 'mint' : ''
const SOURCE_FILTERS = ['ALL', 'MY_UPLOADS', 'MESSAGE_ATTACHMENTS', 'PROJECT', 'DELIVERY', 'GENERATED'] as const
const sourceLabel = (v: string) => ({ ALL: 'All sources', MY_UPLOADS: 'My uploads', MESSAGE_ATTACHMENTS: 'Message attachments', PROJECT: 'Projects', DELIVERY: 'Deliveries', GENERATED: 'Generated documents' })[v] ?? v
function fileSource(f: { source?: string; category: string }): string {
  if (f.source) return f.source
  if (['Invoice', 'Quote', 'Contract', 'Receipt'].includes(f.category)) return 'GENERATED'
  if (f.category === 'Deliverable') return 'DELIVERY'
  if (f.category === 'Message attachment') return 'MESSAGE_ATTACHMENTS'
  if (f.category === 'Request attachment') return 'PROJECT'
  return 'MY_UPLOADS'
}
function parseSizeKB(size: string): number {
  const m = size.replace(/,/g, '').match(/([\d.]+)\s*(KB|MB|GB)/i)
  if (!m) return 0
  const n = parseFloat(m[1]); const u = m[2].toUpperCase()
  return u === 'GB' ? n * 1024 * 1024 : u === 'MB' ? n * 1024 : n
}
export function FilesPage({ preview }: { preview?: string | null }) {
  const { data, addFile } = useStore()
  const [source, setSource] = useState<string>('ALL')
  const [uploadNote, setUploadNote] = useState('')
  const [dlNote, setDlNote] = useState('')
  const usedKB = data.files.filter((f) => fileSource(f) === 'MY_UPLOADS').reduce((s, f) => s + parseSizeKB(f.size), 0)
  const usedLabel = usedKB >= 1024 * 1024 ? `${(usedKB / 1024 / 1024).toFixed(2)} GB` : usedKB >= 1024 ? `${(usedKB / 1024).toFixed(1)} MB` : `${Math.round(usedKB)} KB`
  const pct = Math.min(100, (usedKB / (5 * 1024 * 1024)) * 100)
  const generated = data.files.filter((f) => fileSource(f) === 'GENERATED')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('ALL')
  const [mode, setMode] = useState<'grid' | 'list'>('grid')
  const cats = ['ALL', ...Array.from(new Set(data.files.map((f) => f.category)))]
  const rows = data.files.filter((f) => (cat === 'ALL' || f.category === cat) && (source === 'ALL' || fileSource(f) === source) && (!q.trim() || f.name.toLowerCase().includes(q.trim().toLowerCase())))
  const previewFile = preview ? byId(data.files, preview) : undefined
  const [localPreview, setLocalPreview] = useState<string | null>(null)
  const openId = previewFile?.id ?? localPreview
  return (
    <>
      <PageHeader fid="F22" eyebrow="Account / Files library" title="Every file, honestly labelled."
        lede="One library view over scoped metadata — quote previews, deliverables, invoices and attachments each keep their own scope. No binaries are bundled here."
        actions={<div className="pills" role="group" aria-label="File view mode">
          <button type="button" className="pill" aria-pressed={mode === 'grid'} onClick={() => setMode('grid')}><LayoutGrid size={15} aria-hidden /> Grid</button>
          <button type="button" className="pill" aria-pressed={mode === 'list'} onClick={() => setMode('list')}><List size={15} aria-hidden /> List</button>
        </div>} />
      <div className="metrics" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
        {[
          { l: 'Files in library', v: data.files.length, s: 'Metadata records only' },
          { l: 'Categories', v: new Set(data.files.map((f) => f.category)).size, s: 'Each with its own access scope' },
          { l: 'Linked to projects', v: data.files.filter((f) => f.projectId).length, s: 'Rest are quote / general items' },
        ].map((m) => <div className="metric" key={m.l}><div className="ml">{m.l}</div><div className="mv num">{m.v}</div><div className="ms">{m.s}</div></div>)}
      </div>
      <section className="card" aria-label="Storage usage" style={{ marginBottom: 19 }}>
        <h2 className="card-title" style={{ fontSize: 16 }}>Storage</h2>
        <p className="card-sub"><span className="num">{usedLabel}</span> of 5 GB used · counts only files you uploaded (deliverables and generated documents live in their own scopes).</p>
        <div className="progress" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={`Storage ${usedLabel} of 5 GB`}><span style={{ width: pct + '%' }} /></div>
        <div className="dropzone" style={{ marginTop: 18 }}>
          <UploadCloud size={26} aria-hidden style={{ marginBottom: 8 }} />
          <p style={{ margin: '0 0 4px', fontWeight: 600, color: 'var(--fg)' }}>Drag &amp; drop files here, or choose a sample file</p>
          <p className="small" style={{ margin: '0 0 12px' }}>Large files upload in chunks with resumable sessions in production. In this demo, choosing adds a metadata record only.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => { addFile({ id: 'file-demo-upload-' + Date.now(), name: 'sample-upload.pdf', type: 'PDF', category: 'My upload', projectId: null, size: '412 KB', updatedAt: '2026-12-26T10:30:00+05:30', color: 'blue', mime: 'application/pdf', source: 'MY_UPLOADS', status: 'READY' }); setUploadNote('done') }}>Choose sample file (demo)</button>
        </div>
        {uploadNote === 'done' && <div style={{ marginTop: 12 }}><Notice tone="info">Sample file added to “My uploads” in this demo workspace. No bytes were uploaded.</Notice></div>}
      </section>
      <section className="card" aria-label="Files">
        <div className="source-row" role="group" aria-label="Filter by source" style={{ padding: '0 22px' }}>
          {SOURCE_FILTERS.map((s) => (
            <button key={s} type="button" className="source-btn" aria-pressed={source === s} onClick={() => setSource(s)}>{sourceLabel(s)} <span className="num">({s === 'ALL' ? data.files.length : data.files.filter((f) => fileSource(f) === s).length})</span></button>
          ))}
        </div>
        <div className="toolbar">
          <div className="search-box">
            <Search size={16} aria-hidden style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input type="search" placeholder="Search file names…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search files" style={{ paddingLeft: 36 }} />
          </div>
          <div className="pills" role="group" aria-label="Filter files by category">
            {cats.map((c) => <button key={c} type="button" className="pill" aria-pressed={cat === c} onClick={() => setCat(c)}>{c === 'ALL' ? 'All files' : c}<span className="cnt num">{c === 'ALL' ? data.files.length : data.files.filter((f) => f.category === c).length}</span></button>)}
          </div>
        </div>
        {rows.length ? mode === 'grid' ? (
          <div className="files-grid">
            {rows.map((f) => {
              const proj = byId(data.projects, f.projectId)
              return (
                <article className="file-card" key={f.id}>
                  <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                    <span className={`tile ${fileTile(f.color)}`} aria-hidden><FileText size={18} /></span>
                    <div style={{ minWidth: 0 }}>
                      <div className="file-name">{f.name}</div>
                      <div className="rec-sub">{f.type} · {f.category} · {f.status ?? 'READY'}</div>
                    </div>
                  </div>
                  <dl className="defs" style={{ marginTop: 10 }}>
                    <div className="row"><dt>Project</dt><dd style={{ maxWidth: 170 }}>{proj ? proj.title : '—'}</dd></div>
                    <div className="row"><dt>Size · Updated</dt><dd className="num">{f.size} · {fmtDate(f.updatedAt)}</dd></div>
                  </dl>
                  <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: 12 }} onClick={() => setLocalPreview(f.id)}>Preview (metadata)</button>
                </article>
              )
            })}
          </div>
        ) : (
          <div>
            {rows.map((f) => (
              <div className="attention-row" key={f.id}>
                <span className={`tile sm ${fileTile(f.color)}`} aria-hidden><FileText size={15} /></span>
                <span style={{ minWidth: 0 }}><span className="rec-title" style={{ display: 'block' }}>{f.name}</span><span className="rec-sub">{f.category} · {f.type}</span></span>
                <span className="small muted num" style={{ marginLeft: 'auto', flex: '0 0 auto' }}>{f.size} · {fmtDate(f.updatedAt)}</span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setLocalPreview(f.id)}>Preview</button>
              </div>
            ))}
          </div>
        ) : (
          <Empty title="No files match" body="Try another category or search term. Unsupported previews and missing binaries explain themselves in the preview dialog — they never fake a download."
            action={<button type="button" className="btn btn-secondary" onClick={() => { setQ(''); setCat('ALL') }}>Clear search and filter</button>} />
        )}
      </section>
      <section className="card" aria-label="Generated documents" style={{ marginTop: 19 }}>
        <h2 className="card-title">Generated documents</h2>
        <p className="card-sub">Quotes, contracts, invoices and receipts issued by Nestlancer — versioned and locked once issued. Demo records are metadata only.</p>
        {generated.length ? generated.map((f) => {
          const proj = byId(data.projects, f.projectId)
          return (
            <div className="gen-doc-row" key={f.id}>
              <span className="tile sm" aria-hidden><FileText size={15} /></span>
              <span style={{ minWidth: 0, flex: '1 1 240px' }}>
                <b style={{ fontSize: 14 }}>{f.name}</b>
                <span className="rec-sub" style={{ display: 'block' }}>{f.category}{proj ? ` · ${proj.title}` : ''} · v1 · Locked · {f.size}</span>
              </span>
              <Badge tone="success">Issued</Badge>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDlNote(f.name)}><Download size={14} aria-hidden /> Download (demo)</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setLocalPreview(f.id)}>Preview</button>
            </div>
          )
        }) : <p className="muted" style={{ margin: 0 }}>No generated documents in the demo data.</p>}
        {dlNote && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — “{dlNote}” has no bundled PDF, so nothing downloads. Production serves a scoped, expiring link.</Notice></div>}
      </section>
      <p className="small muted" style={{ marginTop: 12 }}>Scopes stay separate: quote/contract PDFs, invoice PDFs, deliverables, request attachments and demo proofs are not one unscoped download bucket.</p>
      {openId && <FilePreviewModal fileId={openId} onClose={() => { setLocalPreview(null); if (preview) navigate('/settings/files') }} />}
    </>
  )
}
