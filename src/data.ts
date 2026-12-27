import fixtureJson from '../design/fixtures/client-demo.json'
import manifestJson from '../design/screen-manifest.json'

/* ------------------------------------------------------------------ types */
export type Client = { id: string; displayName: string; email: string; company: string; avatar: string; role: string; phone: string; bio: string; firstName?: string; lastName?: string; headline?: string; skills?: string[] }
export type RequestRec = {
  id: string; title: string; category: string; status: string; description: string
  budgetMinRupees: number; budgetMaxRupees: number; createdAt: string; updatedAt: string
  preferredStart: string; deadline: string; requirements: string[]; quoteId: string | null; projectId: string | null
  budgetFlexible?: boolean; budgetCurrency?: string; timelineFlexible?: boolean
}
export type Quote = {
  id: string; requestId: string; projectId: string | null; title: string; status: string
  sentAt: string; validUntil: string; totalPaise: number; depositPaise: number; summary: string
  lineItems: { label: string; amountPaise: number; quantity?: number; unitPricePaise?: number }[]; schedule: { label: string; amountPaise: number }[]
  taxPercentage?: number; taxAmountPaise?: number; subtotalPaise?: number; quoteNumber?: string; contractNumber?: string
  revisionsIncluded?: number; signatureName?: string; signatureDate?: string; declineReason?: string
}
export type Project = {
  id: string; quoteId: string; title: string; status: string; category: string; progress: number
  startedAt: string; targetAt: string; summary: string; nextStep: string; nextPath: string; accent: string
}
export type Milestone = { id: string; projectId: string; title: string; status: string; dueAt: string; order: number; description: string }
export type Deliverable = { id: string; projectId: string; milestoneId: string; title: string; type: string; status: string; fileId: string; updatedAt: string; description: string }
export type Payment = {
  id: string; projectId: string; milestoneId: string | null; label: string; status: string
  amountPaise: number; canPay: boolean; lockReason: string | null; method: string | null; dueAt: string; updatedAt: string
}
export type Invoice = { id: string; projectId: string; paymentId: string; number: string; title: string; status: string; amountPaise: number; issuedAt: string; dueAt: string }
export type Thread = { id: string; title: string; kind: string; projectId: string | null; unread: number; updatedAt: string; preview: string; members: string[] }
export type Message = { id: string; threadId: string; sender: string; text: string; sentAt: string
  replyToId?: string; replyToText?: string; replyToSender?: string; edited?: boolean; deleted?: boolean; pinned?: boolean; flagged?: boolean }
export type NotificationRec = { id: string; type: string; title: string; body: string; path: string; createdAt: string; read: boolean }
export type FileRec = { id: string; name: string; type: string; category: string; projectId: string | null; size: string; updatedAt: string; color: string; mime?: string; source?: string; status?: string; sharedWith?: string }
export type Activity = { id: string; kind: string; title: string; at: string }
export type Preferences = {
  user: {
    privacy: { profileVisibility: string; showEmail: boolean; showPhone: boolean }
    notifications: { email: { projectUpdates: boolean; paymentReminders: boolean; marketing: boolean; digest: string }; push: { messages: boolean; projectUpdates: boolean } }
  }
  delivery: {
    channels: Record<string, { email: boolean; push: boolean; inApp: boolean }>
    quietHours: { start: string; end: string; timezone: string }
  }
}
export type DemoData = {
  meta: Record<string, string>
  client: Client
  requests: RequestRec[]; quotes: Quote[]; projects: Project[]; milestones: Milestone[]
  deliverables: Deliverable[]; payments: Payment[]; invoices: Invoice[]
  threads: Thread[]; messages: Message[]; notifications: NotificationRec[]
  files: FileRec[]; activity: Activity[]; preferences: Preferences
  /** Demo-only progress/feedback entries added during a tab session (not in the canonical fixture). */
  progressExtras?: { id: string; projectId: string; kind: string; title: string; description: string; at: string; criteria?: { label: string; met: boolean }[] }[]
}

export const BASE_DATA = fixtureJson as unknown as DemoData
const SAMPLE_PROGRESS: NonNullable<DemoData['progressExtras']> = [
  { id: 'pe-sample-3', projectId: 'proj-storefront', kind: 'UPDATE', title: 'Homepage concept shared for review', description: 'First homepage direction is ready — balance and type scale are the focus this round.', at: '2026-12-22T11:20:00+05:30' },
  { id: 'pe-sample-2', projectId: 'proj-storefront', kind: 'MILESTONE', title: 'Discovery & sitemap approved', description: 'Sitemap, content inventory and technical constraints confirmed with the studio.', at: '2026-12-15T10:05:00+05:30', criteria: [{ label: 'Sitemap reviewed', met: true }, { label: 'Content inventory complete', met: true }, { label: 'Hosting constraints confirmed', met: true }] },
  { id: 'pe-sample-1', projectId: 'proj-ops', kind: 'UPDATE', title: 'Reporting views drafted', description: 'Ops dashboard wireframes shared; filters and export options are open for feedback.', at: '2026-12-18T16:40:00+05:30' },
]
export const cloneData = (): DemoData => {
  const d = JSON.parse(JSON.stringify(BASE_DATA)) as DemoData
  if (!d.progressExtras) d.progressExtras = JSON.parse(JSON.stringify(SAMPLE_PROGRESS))
  return d
}

export type ScreenDef = { id: string; title: string; section: string; route: string; routePattern: string; layout: string; fixtures: string[]; action: string; desktopRef: string; mobileRef?: string; stateRefs?: string[] }
export const SCREENS = (manifestJson as unknown as { screens: ScreenDef[] }).screens

/* -------------------------------------------------------------- formatting */
/** Integer paise -> ₹ en-IN. Divide by 100 ONCE, here only. */
export function inrPaise(paise: number, decimals = 0): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }).format(paise / 100)
}
/** Request budgets are stored in RUPEES — never run them through the paise formatter. */
export const inrRupees = (n: number) => '₹' + new Intl.NumberFormat('en-IN').format(n)
export const budgetRange = (min: number, max: number) => `${inrRupees(min)} – ${inrRupees(max)}`

export function fmtDate(iso?: string | null): string {
  if (!iso) return '—'
  const d = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(iso + 'T12:00:00+05:30') : new Date(iso)
  if (isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(d)
}
export function fmtDateTime(iso?: string | null): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(d)
}
export function fmtTime(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(d)
}
export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('')

/* ------------------------------------------------------------------ labels */
export type Tone = 'info' | 'success' | 'warning' | 'danger' | 'neutral'
const toneMap: [string[], Tone][] = [
  [['VIEWED', 'QUOTED', 'IN_PROGRESS', 'READY_FOR_REVIEW', 'OPEN', 'SUBMITTED', 'CREATED_PAYABLE'], 'info'],
  [['ACCEPTED', 'APPROVED', 'COMPLETED', 'PAID', 'CONVERTED_TO_PROJECT'], 'success'],
  [['DRAFT', 'PENDING_PAYMENT', 'PENDING_VERIFICATION', 'NOT_DUE', 'LOCKED', 'REVIEW'], 'warning'],
  [['FAILED', 'CHANGES_REQUESTED', 'REJECTED', 'EXPIRED', 'DECLINED', 'REVISION_REQUESTED', 'DISPUTED', 'PAYMENT_OVERDUE', 'SUSPENDED'], 'danger'],
  [['UNDER_REVIEW', 'SENT', 'PENDING', 'PROCESSING'], 'info'],
  [['CANCELLED', 'ARCHIVED', 'REFUNDED', 'PENDING_CONTRACT', 'ON_HOLD', 'CREATED_PROJECT'], 'neutral'],
]
export function toneFor(status: string): Tone {
  for (const [list, tone] of toneMap) if (list.includes(status)) return tone
  return 'neutral'
}
const pretty: Record<string, string> = {
  VIEWED: 'Awaiting decision', QUOTED: 'Quoted', IN_PROGRESS: 'In progress', READY_FOR_REVIEW: 'Ready for review',
  OPEN: 'Open', SUBMITTED: 'Submitted', ACCEPTED: 'Accepted', APPROVED: 'Approved', COMPLETED: 'Completed',
  PAID: 'Paid', CONVERTED_TO_PROJECT: 'Converted to project', DRAFT: 'Draft', PENDING_PAYMENT: 'Pending payment',
  PENDING_VERIFICATION: 'Pending verification', NOT_DUE: 'Not due yet', LOCKED: 'Locked', REVIEW: 'In review',
  FAILED: 'Failed', CHANGES_REQUESTED: 'Changes requested', CREATED: 'Created',
  UNDER_REVIEW: 'Under Review', REJECTED: 'Rejected', SENT: 'Sent', DECLINED: 'Declined', EXPIRED: 'Expired',
  REVISED: 'Revised', PENDING: 'Pending', PROCESSING: 'Processing', REFUNDED: 'Refunded', DISPUTED: 'In dispute',
  CANCELLED: 'Cancelled', ARCHIVED: 'Archived', PENDING_CONTRACT: 'Pending contract', REVISION_REQUESTED: 'Revision requested',
  ON_HOLD: 'On hold', PAYMENT_OVERDUE: 'Payment overdue', SUSPENDED: 'Suspended',
}
export const labelFor = (s: string) => pretty[s] ?? s.replace(/_/g, ' ')

/** Payment status is record-specific: CREATED+canPay ≠ CREATED+locked. */
export function paymentLabel(p: Payment): string {
  if (p.status === 'CREATED') return p.canPay ? 'Ready to pay' : 'Not due yet'
  if (p.status === 'PENDING_VERIFICATION') return 'Pending verification'
  return labelFor(p.status)
}
export function paymentTone(p: Payment): Tone {
  if (p.status === 'CREATED') return p.canPay ? 'info' : 'warning'
  return toneFor(p.status)
}
export const paymentIsPayable = (p: Payment) => p.status === 'CREATED' && p.canPay === true

/** Relative label against the fixture's frozen "as of" moment (2026-12-26, Asia/Kolkata). */
export function relTime(iso?: string | null): string {
  if (!iso) return '—'
  const base = new Date('2026-12-26T12:00:00+05:30').getTime()
  const t = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso + 'T12:00:00+05:30' : iso).getTime()
  if (isNaN(t)) return iso
  const mins = Math.round((base - t) / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.round(hrs / 24)
  if (days < 30) return `${days}d ago`
  return fmtDate(iso)
}

/* --------------------------------------------------------------- selectors */
export const byId = <T extends { id: string }>(list: T[], id?: string | null) => list.find((x) => x.id === id)
export const projectOfPayment = (d: DemoData, p: Payment) => byId(d.projects, p.projectId)
export const quoteClientVisible = (q: Quote) => q.status !== 'DRAFT' && q.status !== 'PENDING'
