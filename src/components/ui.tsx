import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight, ArrowUpRight, Bell, Briefcase, CreditCard, FileText, FolderOpen, HelpCircle,
  LayoutGrid, Layers, Menu, MessageCircle, Receipt, RotateCcw, Search, Settings as SettingsIcon,
  Moon, ShieldAlert, Sparkles, Sun, User, Plus, X,
} from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { byId, fmtDate, labelFor, SCREENS, toneFor, type Tone } from '../data'
import { applyTheme, currentTheme, THEME_EVENT, toggleTheme, type Theme } from '../theme'

/* ------------------------------------------------------------------ bits */
export function Badge({ tone, children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`badge badge-${tone ?? 'neutral'}`}>{children}</span>
}
export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return <Badge tone={toneFor(status)}>{label ?? labelFor(status)}</Badge>
}
export function Notice({ tone = 'info', icon, children, title }: { tone?: 'info' | 'success' | 'warning' | 'danger'; icon?: ReactNode; children: ReactNode; title?: string }) {
  return (
    <div className={`notice notice-${tone}`} role={tone === 'danger' ? 'alert' : 'note'}>
      {icon ?? <Sparkles size={17} aria-hidden />}
      <div>{title && <><b>{title}</b>{' '}</>}{children}</div>
    </div>
  )
}
export function Empty({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="empty">
      <div className="tile grey"><HelpCircle size={20} aria-hidden /></div>
      <h3>{title}</h3><p>{body}</p>{action}
    </div>
  )
}
export function PageHeader({ fid, eyebrow, title, lede, actions }: { fid: string; eyebrow: string; title: string; lede?: string; actions?: ReactNode }) {
  return (
    <div className="page-head">
      <div>
        <p className="eyebrow">{eyebrow} <span className="fid">{fid}</span></p>
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </div>
      {actions && <div className="head-actions">{actions}</div>}
    </div>
  )
}
export const ArrowBtn = ({ to, children, primary = true, className = '' }: { to: string; children: ReactNode; primary?: boolean; className?: string }) => (
  <a className={`btn ${primary ? 'btn-primary' : 'btn-secondary'} ${className}`} href={href(to)}>{children} <ArrowRight size={16} aria-hidden /></a>
)

/* ----------------------------------------------------------------- modal */
export function Modal({ title, children, onClose, wide }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const returnTo = useRef<Element | null>(null)
  useEffect(() => {
    returnTo.current = document.activeElement
    const node = ref.current
    const focusables = () => Array.from(node?.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') ?? []).filter((el) => !el.hasAttribute('disabled'))
    ;(node?.querySelector<HTMLElement>('input, textarea, select') ?? focusables()[0])?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key === 'Tab' && node) {
        const f = focusables(); if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); (returnTo.current as HTMLElement | null)?.focus?.() }
  }, [onClose])
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div ref={ref} className={`modal${wide ? ' modal-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <h2>{title}</h2>
          <button type="button" className="icon-btn" aria-label="Close dialog" onClick={onClose}><X size={19} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- logo/shell */
function LogoMark() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 19V6.5C5 5.7 5.6 5 6.4 5c.4 0 .8.2 1 .5l6.2 8.2c.3.4 1 .2 1-.3V6.9c0-1 .8-1.9 1.9-1.9H17c1 0 2 .9 2 1.9V18c0 .6-.5 1-1.1 1H17c-.5 0-.9-.2-1.2-.6L9.6 10c-.3-.4-1-.2-1 .3v7.8c0 1-.8 1.9-1.8 1.9H6.9C5.9 20 5 19.6 5 19Z" fill="#fff" />
      <path d="M4 4.5 9 14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

type NavItem = { label: string; to: string; icon: typeof LayoutGrid; match: string[]; badge?: 'messages' | 'notifications' }
const NAV: { group: string; items: NavItem[] }[] = [
  { group: 'Workspace', items: [
    { label: 'Overview', to: '/dashboard', icon: LayoutGrid, match: ['/dashboard'] },
    { label: 'Screen index', to: '/index', icon: Layers, match: ['/index'] },
  ]},
  { group: 'Your work', items: [
    { label: 'Requests', to: '/requests', icon: FileText, match: ['/requests'] },
    { label: 'Projects', to: '/projects', icon: Briefcase, match: ['/projects'] },
    { label: 'Quotes', to: '/quotes', icon: Receipt, match: ['/quotes'] },
  ]},
  { group: 'Stay in touch', items: [
    { label: 'Messages', to: '/messages', icon: MessageCircle, match: ['/messages'], badge: 'messages' as const },
    { label: 'Notifications', to: '/notifications', icon: Bell, match: ['/notifications'], badge: 'notifications' as const },
  ]},
  { group: 'Account', items: [
    { label: 'Billing', to: '/payments', icon: CreditCard, match: ['/payments'] },
    { label: 'Invoices', to: '/invoices', icon: Receipt, match: ['/invoices'] },
    { label: 'Files', to: '/settings/files', icon: FolderOpen, match: ['/settings/files'] },
    { label: 'Settings', to: '/settings', icon: SettingsIcon, match: ['/settings'] },
  ]},
]

export function crumbFor(path: string): string {
  if (path.startsWith('/requests/new')) return 'New request'
  if (path.startsWith('/requests')) return path === '/requests' ? 'Requests' : 'Request detail'
  if (path.startsWith('/projects')) return path === '/projects' ? 'Projects' : 'Project detail'
  if (path.startsWith('/quotes')) return path === '/quotes' ? 'Quotes' : 'Quote detail'
  if (path.startsWith('/messages/thread')) return 'Conversation'
  if (path.startsWith('/messages')) return 'Messages'
  if (path.includes('/checkout')) return 'Checkout'
  if (path.includes('/status')) return 'Payment status'
  if (path.startsWith('/payments/methods')) return 'Payment methods'
  if (path.startsWith('/payments')) return 'Billing center'
  if (path.startsWith('/invoices')) return 'Invoices'
  if (path.startsWith('/notifications')) return 'Notifications'
  if (path.startsWith('/settings/files')) return 'Files library'
  if (path.startsWith('/settings')) return 'Settings'
  if (path.startsWith('/profile')) return 'Profile'
  if (path.startsWith('/search')) return 'Search'
  if (path.startsWith('/index')) return 'Screen index'
  return 'Overview'
}

export function Shell({ path, children, onOpenSearch }: { path: string; children: ReactNode; onOpenSearch: () => void }) {
  const { data, unreadMessages, unreadNotifications, reset } = useStore()
  const [drawer, setDrawer] = useState(false)
  const [theme, setThemeState] = useState<Theme>(() => currentTheme())
  useEffect(() => {
    const onChange = (e: Event) => setThemeState((e as CustomEvent<Theme>).detail ?? currentTheme())
    const onStorage = (e: StorageEvent) => { if (e.key === 'nestlancer-theme') setThemeState(currentTheme()) }
    window.addEventListener(THEME_EVENT, onChange)
    window.addEventListener('storage', onStorage)
    return () => { window.removeEventListener(THEME_EVENT, onChange); window.removeEventListener('storage', onStorage) }
  }, [])
  useEffect(() => { setDrawer(false) }, [path])
  const isActive = (matches: string[]) => matches.some((m) => path === m || (m !== '/settings' && path.startsWith(m + '/')) || (m === '/settings' && path.startsWith('/settings') && !path.startsWith('/settings/files')))
  return (
    <div className="shell">
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} aria-hidden />}
      <aside className={`sidebar${drawer ? ' open' : ''}`} aria-label="Client workspace navigation">
        <div className="sidebar-inner">
          <a className="logo" href={href('/dashboard')} aria-label="Nestlancer client workspace — home">
            <span className="logo-mark"><LogoMark /></span>
            <span><span className="logo-name">nestlancer.</span><span className="logo-sub" style={{ display: 'block' }}>CLIENT WORKSPACE</span></span>
          </a>
          <button type="button" className="ws-chip" aria-label="Sample workspace, client view demo" onClick={() => navigate('/profile')}>
            <span className="avatar">{data.client.avatar}</span>
            <span style={{ minWidth: 0 }}><span className="t1" style={{ display: 'block' }}>{data.client.company}</span><span className="t2">Client view · demo</span></span>
            <span style={{ marginLeft: 'auto', color: '#8fa3c4' }} aria-hidden>⌄</span>
          </button>
          <nav aria-label="Primary">
            {NAV.map((g) => (
              <div key={g.group} style={{ marginBottom: 14 }}>
                <div className="nav-group-label">{g.group.toUpperCase()}</div>
                <div className="side-nav">
                  {g.items.map((it) => {
                    const Icon = it.icon
                    const badge = it.badge === 'messages' ? unreadMessages : it.badge === 'notifications' ? unreadNotifications : 0
                    return (
                      <a key={it.label} className={`side-link${isActive(it.match) ? ' active' : ''}`} href={href(it.to)} aria-current={isActive(it.match) ? 'page' : undefined}>
                        <Icon size={18} aria-hidden />{it.label}
                        {badge > 0 && <span className="side-badge" aria-label={`${badge} unread`}>{badge}</span>}
                      </a>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>
          <div className="side-card">
            <Layers size={17} color="#9db1cf" aria-hidden />
            <h3>Design reference</h3>
            <p>Explore all 20 linked page families (F03–F22) from the handoff.</p>
            <a className="link-arrow" href={href('/index')} style={{ color: '#bcd0ff', marginBottom: 12 }}>Open screen index <ArrowUpRight size={15} /></a>
            <button type="button" className="reset-btn" onClick={() => { reset(); navigate('/dashboard') }}><RotateCcw size={15} aria-hidden /> Reset demo data</button>
            <p style={{ margin: '9px 0 0', fontSize: 11 }}>Demo only — changes stay in this browser tab.</p>
          </div>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <button type="button" className="icon-btn menu-btn" aria-label="Open navigation menu" aria-expanded={drawer} onClick={() => setDrawer(true)}><Menu size={20} /></button>
          <nav className="crumbs" aria-label="Breadcrumb"><span>Workspace</span><span aria-hidden>/</span><b>{crumbFor(path)}</b></nav>
          <div className="topbar-right">
            <span className="demo-pill"><span className="dot" aria-hidden /><span className="dp-label">SYNTHETIC DEMO</span><span className="sr-only">Synthetic demo data</span></span>
            <button type="button" className="search-trigger" onClick={onOpenSearch} aria-label="Search anything (Control or Command K)">
              <Search size={16} aria-hidden /><span className="st-label">Search anything</span><span className="kbd">⌘K</span>
            </button>
            <button type="button" className="icon-btn" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={theme === 'dark'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setThemeState(toggleTheme())}>
              {theme === 'dark' ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
            </button>
            <a className="icon-btn" href={href('/notifications')} aria-label={`Notifications${unreadNotifications ? `, ${unreadNotifications} unread` : ''}`} style={{ textDecoration: 'none' }}>
              <Bell size={19} aria-hidden />{unreadNotifications > 0 && <span className="ping" aria-hidden />}
            </a>
            <a href={href('/profile')} aria-label="Your profile" style={{ textDecoration: 'none' }}><span className="avatar round" style={{ border: '2px solid var(--info-bd)', background: 'var(--surface)' }}>{data.client.avatar}</span></a>
          </div>
        </header>
        <main className="content" id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
        <footer className="footer">
          <span>© 2026 Nestlancer · Client experience prototype</span>
          <span>Fixture data · No live API · <a href={href('/index')}>Screen index</a></span>
        </footer>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- search */
export type SearchItem = { group: string; title: string; sub: string; to: string }
export function buildSearchItems(data: ReturnType<typeof useStore>['data']): SearchItem[] {
  const items: SearchItem[] = []
  for (const s of SCREENS) items.push({ group: 'Screens', title: `${s.id} · ${s.title}`, sub: s.routePattern, to: s.route })
  items.push({ group: 'Screens', title: 'Profile', sub: '/profile', to: '/profile' })
  for (const r of data.requests) items.push({ group: 'Requests', title: r.title, sub: `${labelFor(r.status)} · ${r.category}`, to: `/requests/${r.id}` })
  for (const q of data.quotes) if (q.status !== 'DRAFT' && q.status !== 'PENDING') items.push({ group: 'Quotes', title: q.title, sub: labelFor(q.status), to: `/quotes/${q.id}` })
  for (const p of data.projects) items.push({ group: 'Projects', title: p.title, sub: `${labelFor(p.status)} · ${p.progress}%`, to: `/projects/${p.id}` })
  for (const p of data.payments) items.push({ group: 'Payments', title: `${p.label} — ${byId(data.projects, p.projectId)?.title ?? ''}`, sub: p.id, to: `/payments/${p.id}/status` })
  for (const i of data.invoices) items.push({ group: 'Invoices', title: `${i.number} · ${i.title}`, sub: labelFor(i.status), to: '/invoices' })
  for (const t of data.threads) items.push({ group: 'Conversations', title: t.title, sub: `${labelFor(t.kind)}${t.unread ? ` · ${t.unread} unread` : ''}`, to: `/messages/thread/${t.id}` })
  for (const f of data.files) items.push({ group: 'Files (metadata only)', title: f.name, sub: `${f.category} · ${f.size}`, to: `/settings/files?preview=${f.id}` })
  return items
}

export function filterSearch(items: SearchItem[], q: string): SearchItem[] {
  const needle = q.trim().toLowerCase()
  if (!needle) return items.filter((i) => i.group === 'Screens').slice(0, 10)
  return items.filter((i) => `${i.group} ${i.title} ${i.sub}`.toLowerCase().includes(needle))
}

export function SearchResults({ query, items, onNavigate, activeIndex, setActiveIndex }: {
  query: string; items: SearchItem[]; onNavigate?: () => void; activeIndex?: number; setActiveIndex?: (n: number) => void
}) {
  const results = useMemo(() => filterSearch(items, query), [items, query])
  if (!results.length) {
    return (
      <div className="empty" style={{ padding: '26px 10px' }}>
        <h3>No results for “{query}”</h3>
        <p>Try a project, quote, invoice or file name from the sample workspace — search only covers this demo and its screens.</p>
      </div>
    )
  }
  let lastGroup = ''
  let idx = -1
  return (
    <div role="listbox" aria-label="Search results">
      {results.map((r) => {
        idx++
        const myIdx = idx
        const head = r.group !== lastGroup ? r.group : null
        lastGroup = r.group
        return (
          <div key={r.to + r.title}>
            {head && <div className="search-group">{head}</div>}
            <button
              type="button" role="option" aria-selected={activeIndex === myIdx}
              className={`search-result${activeIndex === myIdx ? ' active' : ''}`}
              onMouseEnter={() => setActiveIndex?.(myIdx)}
              onClick={() => { navigate(r.to); onNavigate?.() }}
            >
              <span className="tile sm" style={{ width: 32, height: 32 }}><Search size={15} aria-hidden /></span>
              <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</span><span className="rec-sub" style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.sub}</span></span>
              <ArrowRight size={15} style={{ marginLeft: 'auto', color: 'var(--muted)' }} aria-hidden />
            </button>
          </div>
        )
      })}
    </div>
  )
}

const SEARCH_NAV = [
  { label: 'Dashboard', to: '/dashboard', Icon: LayoutGrid },
  { label: 'Requests', to: '/requests', Icon: FileText },
  { label: 'Projects', to: '/projects', Icon: Briefcase },
  { label: 'Quotes', to: '/quotes', Icon: Receipt },
  { label: 'Messages', to: '/messages', Icon: MessageCircle },
  { label: 'Billing', to: '/payments', Icon: CreditCard },
  { label: 'Notifications', to: '/notifications', Icon: Bell },
  { label: 'Profile', to: '/profile', Icon: User },
  { label: 'Settings', to: '/settings', Icon: SettingsIcon },
]

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const { data } = useStore()
  const [theme, setThemeState] = useState<Theme>(() => currentTheme())
  const items = useMemo(() => buildSearchItems(data), [data])
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => filterSearch(items, q), [items, q])
  useEffect(() => { setActive(0) }, [q])
  const go = useCallback(() => { const r = results[active]; if (r) { navigate(r.to); onClose() } }, [results, active, onClose])
  return (
    <Modal title="Search anything" onClose={onClose} wide>
      <div className="search-modal">
        <label className="sr-only" htmlFor="global-search-input">Search screens and sample records</label>
        <div className="search-box" style={{ maxWidth: 'none' }}>
          <Search size={18} aria-hidden />
          <input id="global-search-input" type="search" placeholder="Search or jump to…" value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
              if (e.key === 'Enter') { e.preventDefault(); go() }
            }} />
        </div>
        <div style={{ maxHeight: 380, overflowY: 'auto', marginTop: 8 }}>
          {q.trim() ? (
            <SearchResults query={q} items={items} onNavigate={onClose} activeIndex={active} setActiveIndex={setActive} />
          ) : (
            <div>
              <div className="search-group">Navigation</div>
              {SEARCH_NAV.map((n) => (
                <button key={n.to} type="button" className="search-result" onClick={() => { navigate(n.to); onClose() }}>
                  <span className="tile sm" style={{ width: 32, height: 32 }}><n.Icon size={15} aria-hidden /></span><span style={{ fontWeight: 600 }}>{n.label}</span><ArrowRight size={15} style={{ marginLeft: 'auto', color: 'var(--muted)' }} aria-hidden />
                </button>
              ))}
              <div className="search-group">Actions</div>
              <button type="button" className="search-result" onClick={() => { navigate('/requests/new'); onClose() }}>
                <span className="tile sm" style={{ width: 32, height: 32 }}><Plus size={15} aria-hidden /></span><span style={{ fontWeight: 600 }}>New request</span><ArrowRight size={15} style={{ marginLeft: 'auto', color: 'var(--muted)' }} aria-hidden />
              </button>
              <button type="button" className="search-result" onClick={() => { navigate('/messages/thread/thread-support'); onClose() }}>
                <span className="tile sm" style={{ width: 32, height: 32 }}><MessageCircle size={15} aria-hidden /></span><span style={{ fontWeight: 600 }}>New direct message</span><ArrowRight size={15} style={{ marginLeft: 'auto', color: 'var(--muted)' }} aria-hidden />
              </button>
              <button type="button" className="search-result" onClick={() => { setThemeState(toggleTheme()); onClose() }} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
                <span className="tile sm" style={{ width: 32, height: 32 }}>{theme === 'dark' ? <Sun size={15} aria-hidden /> : <Moon size={15} aria-hidden />}</span><span style={{ fontWeight: 600 }}>{theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</span><ArrowRight size={15} style={{ marginLeft: 'auto', color: 'var(--muted)' }} aria-hidden />
              </button>
              <p className="small muted" style={{ margin: '10px 4px 0' }}>Start typing to search sample records too. Explore/Blog/Portfolio from the live app are outside this prototype’s scope.</p>
            </div>
          )}
        </div>
        <p className="small muted" style={{ margin: '12px 4px 0' }}><span className="kbd">↑↓</span> navigate · <span className="kbd">↵</span> select · <span className="kbd">esc</span> close. Search covers only this synthetic workspace.</p>
      </div>
    </Modal>
  )
}

/* ------------------------------------------------------- preview modals */
export function FilePreviewModal({ fileId, onClose }: { fileId: string; onClose: () => void }) {
  const { data } = useStore()
  const [openNote, setOpenNote] = useState(false)
  const f = byId(data.files, fileId)
  if (!f) return null
  const proj = byId(data.projects, f.projectId)
  const previewable = ['PDF', 'Design', 'Image'].includes(f.type)
  const mime = f.mime ?? (f.type === 'PDF' ? 'application/pdf' : f.type === 'Image' ? 'image/png' : f.type === 'Design' ? 'application/octet-stream' : 'application/zip')
  return (
    <Modal title={f.name} onClose={onClose} wide>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 12 }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOpenNote(true)}>Open</button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>Close</button>
      </div>
      {previewable ? (
        <div className="doc-preview" role="img" aria-label={`Document preview area for ${f.name}`}>
          <FileText size={34} aria-hidden style={{ color: 'var(--muted)' }} />
          <b>Document preview</b>
          <span className="small muted" style={{ maxWidth: 380 }}>In-app preview would render here under this file’s access scope. This demo bundles metadata only — no document pages exist to show.</span>
        </div>
      ) : (
        <div className="doc-preview" style={{ minHeight: 180 }}>
          <p style={{ margin: 0, fontWeight: 600 }}>No in-app preview for this file type.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOpenNote(true)}>Open in new tab</button>
        </div>
      )}
      {openNote && <div style={{ marginTop: 12 }}><Notice tone="warning">Demo only — no binary file or signed URL is bundled, so nothing opens. In production this uses a scoped, expiring download URL.</Notice></div>}
      <dl className="defs" style={{ marginTop: 16 }}>
        <div className="row"><dt>Status</dt><dd>{f.status ?? 'READY'}</dd></div>
        <div className="row"><dt>Type / MIME</dt><dd>{f.type} · {mime}</dd></div>
        <div className="row"><dt>Category</dt><dd>{f.category}</dd></div>
        <div className="row"><dt>Project</dt><dd>{proj ? proj.title : '—'}</dd></div>
        <div className="row"><dt>Size</dt><dd>{f.size}</dd></div>
        <div className="row"><dt>Updated</dt><dd>{fmtDate(f.updatedAt)}</dd></div>
        <div className="row"><dt>Reference</dt><dd>{f.id}</dd></div>
      </dl>
      <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-secondary" onClick={onClose}>Close preview</button>
        {proj && <a className="btn btn-primary" href={href(`/projects/${proj.id}?tab=files`)}>Open project files</a>}
      </div>
    </Modal>
  )
}

export function ShieldDemoNote() {
  return <p className="small muted" style={{ display: 'flex', gap: 7, margin: '14px 0 0' }}><ShieldAlert size={15} aria-hidden /> Synthetic content only. No backend, charge or signature is involved.</p>
}
