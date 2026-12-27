import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { cloneData, type DemoData, type Preferences, type RequestRec } from './data'

/**
 * Local demo store: the canonical fixture is cloned into memory per tab.
 * Nothing here calls a network. Every mutation is a labelled local simulation.
 */
type Store = {
  data: DemoData
  reset: () => void
  addRequest: (r: RequestRec) => void
  submitDraft: (id: string) => void
  acceptQuote: (id: string, signatureName?: string, signatureDate?: string) => void
  declineQuote: (id: string, reasonLabel: string) => void
  requestQuoteChanges: (id: string) => void
  editMessage: (id: string, text: string) => void
  deleteMessage: (id: string) => void
  togglePinMessage: (id: string) => void
  flagMessage: (id: string) => void
  clearReadNotifications: () => void
  cancelPayment: (id: string) => void
  disputePayment: (id: string) => void
  addFile: (f: DemoData['files'][number]) => void
  addProgressEntry: (projectId: string, kind: string, title: string, description: string) => void
  reviewDeliverable: (id: string, status: string) => void
  sendMessage: (threadId: string, text: string, reply?: { replyToText: string; replyToSender: string }) => void
  markThreadRead: (threadId: string) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  submitBankProof: (paymentId: string) => void
  updateClient: (patch: Partial<DemoData['client']>) => void
  updatePreferences: (p: Preferences) => void
  unreadNotifications: number
  unreadMessages: number
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData>(() => cloneData())

  const mutate = useCallback((fn: (d: DemoData) => void) => {
    setData((prev) => { const next = cloneDataFrom(prev); fn(next); return next })
  }, [])

  const store: Store = useMemo(() => ({
    data,
    reset: () => setData(cloneData()),
    addRequest: (r) => mutate((d) => { d.requests = [r, ...d.requests] }),
    submitDraft: (id) => mutate((d) => { const r = d.requests.find((x) => x.id === id); if (r) { r.status = 'SUBMITTED'; r.updatedAt = '2026-12-26' } }),
    acceptQuote: (id, signatureName, signatureDate) => mutate((d) => {
      const q = d.quotes.find((x) => x.id === id)
      if (!q) return
      q.status = 'ACCEPTED'; q.signatureName = signatureName; q.signatureDate = signatureDate
      const idx = d.quotes.findIndex((x) => x.id === id)
      q.contractNumber = q.contractNumber ?? `DEMO-CTR-2026-${String(idx + 5).padStart(6, '0')}`
    }),
    declineQuote: (id, reasonLabel) => mutate((d) => { const q = d.quotes.find((x) => x.id === id); if (q) { q.status = 'DECLINED'; q.declineReason = reasonLabel } }),
    requestQuoteChanges: (id) => mutate((d) => { const q = d.quotes.find((x) => x.id === id); if (q) q.status = 'CHANGES_REQUESTED' }),
    editMessage: (id, text) => mutate((d) => { const m = d.messages.find((x) => x.id === id); if (m) { m.text = text; m.edited = true } }),
    deleteMessage: (id) => mutate((d) => { const m = d.messages.find((x) => x.id === id); if (m) m.deleted = true }),
    togglePinMessage: (id) => mutate((d) => { const m = d.messages.find((x) => x.id === id); if (m) m.pinned = !m.pinned }),
    flagMessage: (id) => mutate((d) => { const m = d.messages.find((x) => x.id === id); if (m) m.flagged = true }),
    clearReadNotifications: () => mutate((d) => { d.notifications = d.notifications.filter((n) => !n.read) }),
    cancelPayment: (id) => mutate((d) => { const p = d.payments.find((x) => x.id === id); if (p && p.status === 'CREATED') { p.status = 'CANCELLED'; p.canPay = false; p.lockReason = 'You cancelled this pending payment in the demo.' } }),
    disputePayment: (id) => mutate((d) => { const p = d.payments.find((x) => x.id === id); if (p && p.status === 'COMPLETED') p.status = 'DISPUTED' }),
    addFile: (f) => mutate((d) => { d.files = [f, ...d.files] }),
    addProgressEntry: (projectId, kind, title, description) => mutate((d) => {
      d.progressExtras = d.progressExtras ?? []
      d.progressExtras.unshift({ id: 'pe-demo-' + Date.now().toString(36), projectId, kind, title, description, at: '2026-12-26T10:45:00+05:30' })
    }),
    reviewDeliverable: (id, status) => mutate((d) => { const x = d.deliverables.find((v) => v.id === id); if (x) x.status = status }),
    sendMessage: (threadId, text, reply) => mutate((d) => {
      d.messages.push({ id: 'msg-demo-' + Date.now(), threadId, sender: 'client', text, sentAt: '2026-12-26T10:30:00+05:30', replyToText: reply?.replyToText, replyToSender: reply?.replyToSender })
      const t = d.threads.find((x) => x.id === threadId)
      if (t) { t.unread = 0; t.preview = text; t.updatedAt = '2026-12-26T10:30:00+05:30' }
    }),
    markThreadRead: (threadId) => mutate((d) => { const t = d.threads.find((x) => x.id === threadId); if (t) t.unread = 0 }),
    markNotificationRead: (id) => mutate((d) => { const n = d.notifications.find((x) => x.id === id); if (n) n.read = true }),
    markAllNotificationsRead: () => mutate((d) => { d.notifications.forEach((n) => { n.read = true }) }),
    submitBankProof: (paymentId) => mutate((d) => {
      const p = d.payments.find((x) => x.id === paymentId)
      if (p) { p.status = 'PENDING_VERIFICATION'; p.canPay = false; p.method = 'Bank / UPI transfer'; p.lockReason = 'The studio is reviewing the sample transfer proof.' }
      const inv = d.invoices.find((x) => x.paymentId === paymentId)
      if (inv) inv.status = 'PENDING_VERIFICATION'
    }),
    updateClient: (patch) => mutate((d) => { Object.assign(d.client, patch) }),
    updatePreferences: (p) => mutate((d) => { d.preferences = JSON.parse(JSON.stringify(p)) }),
    unreadNotifications: data.notifications.filter((n) => !n.read).length,
    unreadMessages: data.threads.reduce((s, t) => s + t.unread, 0),
  }), [data, mutate])

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

function cloneDataFrom(d: DemoData): DemoData { return JSON.parse(JSON.stringify(d)) }

export function useStore(): Store {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore outside StoreProvider')
  return v
}
