import { useCallback, useEffect, useState } from 'react'
import { StoreProvider } from './store'
import { match, useRoute } from './router'
import { SearchDialog, Shell } from './components/ui'
import { NotFoundPage, OverviewPage, ScreenIndexPage, SearchPage } from './pages/workspace'
import { NewRequestPage, RequestDetailPage, RequestsPage } from './pages/requests'
import { ProjectDetailPage, ProjectsPage } from './pages/projects'
import { QuoteDetailPage, QuotesPage } from './pages/quotes'
import { MessagesPage, NotificationsPage, ThreadPage } from './pages/comms'
import { BillingPage, CheckoutPage, InvoicesPage, PaymentMethodsPage, PaymentStatusPage } from './pages/money'
import { FilesPage, ProfilePage, SettingsPage } from './pages/account'

const TITLES: [string, string][] = [
  ['/dashboard', 'Overview'], ['/index', 'Screen index'], ['/search', 'Search'],
  ['/requests/new', 'New request'], ['/requests', 'Requests'],
  ['/projects', 'Projects'], ['/quotes', 'Quotes'],
  ['/messages', 'Messages'], ['/notifications', 'Notifications'],
  ['/payments/methods', 'Payment methods'], ['/payments', 'Billing center'],
  ['/invoices', 'Invoices'], ['/profile', 'Profile'],
  ['/settings/files', 'Files library'], ['/settings', 'Settings'],
]

function titleFor(path: string): string {
  if (match('/requests/:id', path)) return 'Request detail'
  if (match('/projects/:id', path)) return 'Project detail'
  if (match('/quotes/:id', path)) return 'Quote detail'
  if (match('/messages/thread/:id', path)) return 'Conversation'
  if (match('/payments/:id/checkout', path)) return 'Checkout'
  if (match('/payments/:id/status', path)) return 'Payment status'
  return TITLES.find(([p]) => p === path)?.[1] ?? 'Nestlancer client workspace'
}

function Routes() {
  const { path, query } = useRoute()
  const [searchOpen, setSearchOpen] = useState(false)

  const openSearch = useCallback(() => setSearchOpen(true), [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { document.title = `${titleFor(path)} · Nestlancer client workspace (demo)` }, [path])

  let page: React.ReactNode
  const reqNew = path === '/requests/new'
  const reqDetail = match('/requests/:id', path)
  const projDetail = match('/projects/:id', path)
  const quoteDetail = match('/quotes/:id', path)
  const thread = match('/messages/thread/:id', path)
  const checkout = match('/payments/:id/checkout', path)
  const payStatus = match('/payments/:id/status', path)

  if (path === '/' || path === '/dashboard') page = <OverviewPage demoUnavailable={query.get('demo') === 'unavailable'} />
  else if (path === '/index') page = <ScreenIndexPage />
  else if (path === '/search') page = <SearchPage />
  else if (path === '/requests') page = <RequestsPage />
  else if (reqNew) page = <NewRequestPage />
  else if (reqDetail) page = <RequestDetailPage id={reqDetail.id} />
  else if (path === '/projects') page = <ProjectsPage />
  else if (projDetail) page = <ProjectDetailPage id={projDetail.id} tab={query.get('tab') ?? 'overview'} />
  else if (path === '/quotes') page = <QuotesPage />
  else if (quoteDetail) page = <QuoteDetailPage id={quoteDetail.id} />
  else if (path === '/messages') page = <MessagesPage />
  else if (thread) page = <ThreadPage id={thread.id} />
  else if (path === '/notifications') page = <NotificationsPage />
  else if (path === '/payments') page = <BillingPage />
  else if (path === '/payments/methods') page = <PaymentMethodsPage />
  else if (checkout) page = <CheckoutPage id={checkout.id} />
  else if (payStatus) page = <PaymentStatusPage id={payStatus.id} />
  else if (path === '/invoices') page = <InvoicesPage />
  else if (path === '/profile') page = <ProfilePage />
  else if (path === '/settings/files') page = <FilesPage preview={query.get('preview')} />
  else if (path === '/settings') page = <SettingsPage tab={query.get('tab') ?? 'account'} />
  else page = <NotFoundPage path={path} />

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus() }}>Skip to main content</a>
      <Shell path={path} onOpenSearch={openSearch}>
        {page}
      </Shell>
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Routes />
    </StoreProvider>
  )
}
