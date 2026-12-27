import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Bell, Check, EyeOff, FileText, Flag, MessageCircle, Paperclip, Pin, Reply, Search, Send, Trash2 } from 'lucide-react'
import { useStore } from '../store'
import { href, navigate } from '../router'
import { Badge, Empty, Notice, PageHeader } from '../components/ui'
import { byId, fmtDateTime, fmtTime, labelFor, relTime } from '../data'
import type { Message } from '../data'

/* ------------------------------------------------------------------ F12 */
export function MessagesPage() {
  const { data, markThreadRead } = useStore()
  const [sort, setSort] = useState<'unread' | 'recent'>('unread')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('ALL')
  const unread = data.threads.reduce((s, t) => s + t.unread, 0)
  const pills = [
    { v: 'ALL', label: 'All', n: data.threads.length },
    { v: 'UNREAD', label: 'Unread', n: data.threads.filter((t) => t.unread > 0).length },
    { v: 'DIRECT', label: 'Direct studio', n: data.threads.filter((t) => t.kind === 'DIRECT').length },
    { v: 'PROJECT', label: 'Project', n: data.threads.filter((t) => t.kind === 'PROJECT').length },
    { v: 'GROUP', label: 'Group (studio-run)', n: data.threads.filter((t) => t.kind === 'GROUP').length },
  ]
  const rows = data.threads
    .filter((t) =>
      (filter === 'ALL' ? true : filter === 'UNREAD' ? t.unread > 0 : t.kind === filter) &&
      (!q.trim() || `${t.title} ${t.preview} ${t.id}`.toLowerCase().includes(q.trim().toLowerCase())))
    .sort((a, b) => sort === 'unread' ? (b.unread - a.unread) || b.updatedAt.localeCompare(a.updatedAt) : b.updatedAt.localeCompare(a.updatedAt))
  const unreadThreads = data.threads.filter((t) => t.unread > 0).length
  return (
    <>
      <PageHeader fid="F12" eyebrow="Communication / Messages" title="Talk directly to the studio."
        lede="Direct support is always one tap away. Project and group threads are studio-managed — you can reply, but not create groups or DM other clients."
        actions={<a className="btn btn-primary" href={href('/messages/thread/thread-support')}><MessageCircle size={16} aria-hidden /> Message studio</a>} />
      <div className="metrics">
        {[
          { l: 'Unread messages', v: unread, s: 'Across all conversations' },
          { l: 'Open conversations', v: data.threads.length, s: 'Direct, project & group' },
          { l: 'Unread threads', v: unreadThreads, s: 'Waiting for your reply' },
          { l: 'Active threads', v: data.threads.filter((x) => x.kind !== 'DIRECT').length, s: 'Studio-managed project threads' },
        ].map((m) => <div className="metric" key={m.l}><div className="ml">{m.l}</div><div className="mv num">{m.v}</div><div className="ms">{m.s}</div></div>)}
      </div>
      <div className="grid-main-rail" style={{ gridTemplateColumns: 'minmax(0,1fr) 320px' }}>
        <section className="card table-card" aria-label="Conversations">
          <h2 className="card-title">Conversations</h2>
          <p className="card-sub">{unread} unread · {data.threads.length} threads in this sample workspace.</p>
          <div className="toolbar" style={{ padding: '0 22px' }}>
            <div className="search-box" style={{ position: "relative" }}><Search size={16} aria-hidden style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", pointerEvents: "none" }} />
              <input type="search" placeholder="Search conversations…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search conversations" style={{ paddingLeft: 36 }} />
            </div>
            <label className="sr-only" htmlFor="msg-sort">Sort conversations</label>
            <select id="msg-sort" value={sort} onChange={(e) => setSort(e.target.value as 'unread' | 'recent')} style={{ width: 'auto', minHeight: 38, padding: '6px 10px' }} aria-label="Sort conversations">
              <option value="unread">Sort: Unread first</option>
              <option value="recent">Sort: Recently active</option>
            </select>
            <button type="button" className="btn btn-ghost btn-sm" disabled={!unread} onClick={() => data.threads.filter((x) => x.unread > 0).forEach((x) => markThreadRead(x.id))}><Check size={14} aria-hidden /> Mark all read</button>
            <div className="pills" role="group" aria-label="Filter conversations">
              {pills.map((p) => <button key={p.v} type="button" className="pill" aria-pressed={filter === p.v} onClick={() => setFilter(p.v)}>{p.label}<span className="cnt num">{p.n}</span></button>)}
            </div>
          </div>
          {rows.length ? (
            <div className="thread-list">
              {rows.map((t) => {
                const proj = byId(data.projects, t.projectId)
                return (
                  <a key={t.id} className="thread-row" href={href(`/messages/thread/${t.id}`)} aria-label={`Open ${t.title}${t.unread ? `, ${t.unread} unread` : ''}`}>
                    <span className="tile" aria-hidden>{t.kind === 'DIRECT' ? <MessageCircle size={18} /> : t.title.slice(0, 2)}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'flex', gap: 9, alignItems: 'center', flexWrap: 'wrap' }}><b>{t.title}</b><Badge tone={t.kind === 'DIRECT' ? 'info' : 'neutral'}>{labelFor(t.kind)}{t.kind === 'DIRECT' ? ' support' : ''}</Badge></span>
                      <span className="rec-sub" style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.preview}</span>
                      {proj && <span className="rec-sub" style={{ display: 'block' }}>Project: {proj.title}</span>}
                    </span>
                    <span style={{ textAlign: 'right', flex: '0 0 auto' }}>
                      <span className="small muted" style={{ display: 'block' }}>{fmtDateTime(t.updatedAt)}</span>
                      {t.unread > 0 && <span className="badge badge-info" style={{ marginTop: 6 }}>{t.unread} unread</span>}
                    </span>
                    {t.unread > 0 && <span className="unread-dot" aria-hidden />}
                  </a>
                )
              })}
            </div>
          ) : (
            <Empty title="No conversations match" body="Try another filter — or start with direct studio support, the one conversation you can always open."
              action={<><button type="button" className="btn btn-secondary" onClick={() => { setQ(''); setFilter('ALL') }}>Clear search and filter</button>{' '}<a className="btn btn-primary" href={href('/messages/thread/thread-support')}>Message studio</a></>} />
          )}
        </section>
        <aside className="rail-stack" aria-label="Messaging guidance">
          <section className="card">
            <div className="tile green" style={{ marginBottom: 11 }}><MessageCircle size={18} aria-hidden /></div>
            <h2 className="card-title" style={{ fontSize: 16 }}>Direct support, on purpose</h2>
            <p className="card-sub" style={{ marginBottom: 0 }}>“Nestlancer support” is a direct studio thread you can open or resume anytime. Group threads are run by the studio — replying is welcome, managing members isn’t a client action.</p>
          </section>
          <section className="card">
            <h2 className="card-title" style={{ fontSize: 16 }}>New direct message</h2>
            <p className="card-sub" style={{ marginBottom: 12 }}>Direct messages go to <b>Nestlancer Support</b> only — the studio routes them internally.</p>
            <a className="btn btn-primary btn-block" href={href('/messages/thread/thread-support')}><MessageCircle size={15} aria-hidden /> Message Nestlancer Support</a>
          </section>
          <Notice tone="warning" title="No peer DMs.">There is deliberately no “new message” picker for other clients in this portal.</Notice>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F13 */
export function ThreadPage({ id }: { id: string }) {
  const { data, sendMessage, markThreadRead, editMessage, deleteMessage, togglePinMessage, flagMessage, addFile } = useStore()
  const [replyTo, setReplyTo] = useState<Message | null>(null)
  const [editId, setEditId] = useState<string | null>(null)
  const [editText, setEditText] = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [hideMembers, setHideMembers] = useState(false)
  const [leftGroup, setLeftGroup] = useState(false)
  const [convSearch, setConvSearch] = useState('')
  const [attachNote, setAttachNote] = useState(false)
  const thread = byId(data.threads, id)
  const [draft, setDraft] = useState('')
  const [sentNote, setSentNote] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  useEffect(() => { if (thread) markThreadRead(thread.id) }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [data.messages.length])
  if (!thread) {
    return (
      <>
        <PageHeader fid="F13" eyebrow="Communication / Conversation" title="Conversation not found." lede="That thread isn’t part of this sample workspace." actions={<a className="btn btn-primary" href={href('/messages')}>Back to inbox</a>} />
        <section className="card"><Empty title="No such conversation" body="Direct studio support is always available if you need help." action={<a className="btn btn-secondary" href={href('/messages/thread/thread-support')}>Open support</a>} /></section>
      </>
    )
  }
  const allMsgs = data.messages.filter((m) => m.threadId === id).sort((a, b) => a.sentAt.localeCompare(b.sentAt))
  const msgs = convSearch.trim() ? allMsgs.filter((m) => m.text.toLowerCase().includes(convSearch.trim().toLowerCase())) : allMsgs
  const pinnedMsg = allMsgs.find((m) => m.pinned)
  const proj = byId(data.projects, thread.projectId)
  const dayLabel = msgs.length ? fmtDateTime(msgs[0].sentAt).split(',')[0] : ''
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    sendMessage(thread.id, draft.trim(), replyTo ? { replyToText: replyTo.text, replyToSender: replyTo.sender === 'client' ? 'You' : 'Nestlancer Studio' } : undefined)
    setDraft(''); setSentNote(true); setReplyTo(null)
  }
  const insertMention = (name: string) => setDraft((d) => (d.endsWith(' ') || d === '' ? `${d}@${name} ` : `${d} @${name} `))
  return (
    <>
      <div style={{ marginBottom: 14 }}><a className="link-arrow" href={href('/messages')}><ArrowLeft size={15} aria-hidden /> Back to inbox</a></div>
      <PageHeader fid="F13" eyebrow={`Communication / ${labelFor(thread.kind)} thread`} title={thread.title}
        lede={`${thread.members.join(' · ')}${proj ? ` · Project: ${proj.title}` : ''}`}
        actions={<Badge tone={thread.kind === 'DIRECT' ? 'info' : 'neutral'}>{labelFor(thread.kind)}{thread.kind === 'DIRECT' ? ' support' : ''}</Badge>} />
      <div className="grid-main-rail" style={{ gridTemplateColumns: 'minmax(0,1fr) 296px' }}>
        <section className="card" aria-label={`Conversation with ${thread.title}`}>
          {pinnedMsg && !pinnedMsg.deleted && (
            <div className="pinned-bar"><Pin size={15} aria-hidden /><span style={{ minWidth: 0 }}><b>Pinned:</b> {pinnedMsg.text}</span><span className="small muted">· {pinnedMsg.sender === 'client' ? 'You' : 'Nestlancer Studio'}</span></div>
          )}
          <div className="bubbles">
            {msgs.map((m, idx) => {
              const divider = idx === 0 || msgs[idx - 1].sentAt.slice(0, 10) !== m.sentAt.slice(0, 10)
              const own = m.sender === 'client'
              return (
                <div key={m.id}>
                  {divider && <p className="small muted" style={{ textAlign: 'center', margin: '14px 0' }}>{fmtDateTime(m.sentAt).split(',')[0]}</p>}
                  <div className={`bubble-wrap ${own ? 'client' : 'studio'}`}>
                    {m.deleted ? (
                      <div className="bubble bubble-deleted" aria-label="Message deleted"><i>Message deleted</i></div>
                    ) : (
                      <>
                        <div className="bubble">
                          {m.replyToText && <div className="reply-quote"><b>{m.replyToSender ?? 'Earlier message'}</b><br />{m.replyToText}</div>}
                          {editId === m.id ? (
                            <span style={{ display: 'block' }}>
                              <label className="sr-only" htmlFor={`edit-${m.id}`}>Edit message</label>
                              <textarea id={`edit-${m.id}`} value={editText} onChange={(e) => setEditText(e.target.value)} rows={3} style={{ marginBottom: 8 }} />
                              <span style={{ display: 'flex', gap: 8 }}>
                                <button type="button" className="btn btn-primary btn-sm" disabled={!editText.trim()} onClick={() => { editMessage(m.id, editText.trim()); setEditId(null) }}>Save</button>
                                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditId(null)}>Cancel</button>
                              </span>
                            </span>
                          ) : m.text}
                        </div>
                        <div className="bubble-meta">{own ? 'You' : 'Nestlancer Studio'} · {fmtTime(m.sentAt)}{m.edited ? ' · edited' : ''}{m.flagged ? ' · Flagged for review' : ''}</div>
                        <div className="msg-actions">
                          <button type="button" className="btn btn-ghost" onClick={() => setReplyTo(m)} aria-label={`Reply to message: ${m.text.slice(0, 40)}`}><Reply size={13} aria-hidden /> Reply</button>
                          <button type="button" className="btn btn-ghost" aria-pressed={!!m.pinned} onClick={() => togglePinMessage(m.id)}><Pin size={13} aria-hidden /> {m.pinned ? 'Unpin' : 'Pin'}</button>
                          <button type="button" className="btn btn-ghost" aria-pressed={!!m.flagged} onClick={() => flagMessage(m.id)}><Flag size={13} aria-hidden /> {m.flagged ? 'Flagged' : 'Flag'}</button>
                          {own && editId !== m.id && <button type="button" className="btn btn-ghost" onClick={() => { setEditId(m.id); setEditText(m.text) }}>Edit</button>}
                          {own && (confirmDelete === m.id ? (
                            <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => { deleteMessage(m.id); setConfirmDelete(null) }}>Confirm delete</button>
                              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmDelete(null)}>Keep</button>
                            </span>
                          ) : <button type="button" className="btn btn-ghost" onClick={() => setConfirmDelete(m.id)} aria-label="Delete this message"><Trash2 size={13} aria-hidden /> Delete</button>)}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
            <div ref={bottomRef} />
          </div>
          {sentNote && <div style={{ marginTop: 14 }}><Notice tone="success">Added locally (demo). No message was delivered to the studio — a real portal would wait for server acknowledgement.</Notice></div>}
          {replyTo && (
            <div className="reply-banner" role="status">
              <span style={{ minWidth: 0 }}><span className="rb-label">Replying to {replyTo.sender === 'client' ? 'You' : 'Nestlancer Studio'}</span><span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{replyTo.text}</span></span>
              <button type="button" className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setReplyTo(null)} aria-label="Cancel reply">Cancel reply</button>
            </div>
          )}
          <div className="mention-chips" aria-label="Mention a member">
            {thread.members.filter((x) => !/you/i.test(x)).slice(0, 4).map((name) => (
              <button key={name} type="button" className="mention-chip" onClick={() => insertMention(name.split(' ')[0])} aria-label={`Mention ${name}`}>@{name.split(' ')[0]}</button>
            ))}
          </div>
          <form className="composer" onSubmit={send}>
            <label className="sr-only" htmlFor="composer">Reply to {thread.title}</label>
            <textarea id="composer" placeholder={thread.kind === 'DIRECT' ? 'Message the studio…' : 'Reply in this thread…'} value={draft} onChange={(e) => { setDraft(e.target.value); setSentNote(false) }} rows={2} />
            <button type="submit" className="btn btn-primary" disabled={!draft.trim()}><Send size={15} aria-hidden /> Send (demo)</button>
          </form>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 10 }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { addFile({ id: 'file-demo-attach-' + Date.now(), name: 'support-attachment-sample.pdf', type: 'PDF', category: 'Message attachment', projectId: thread.projectId, size: '184 KB', updatedAt: '2026-12-26T10:30:00+05:30', color: 'blue', mime: 'application/pdf', source: 'Message attachments', status: 'READY' }); setAttachNote(true) }}><Paperclip size={14} aria-hidden /> Attach sample file (demo)</button>
            <span className="small muted">Demo only — attaches a metadata record; nothing uploads.</span>
          </div>
          {attachNote && <div style={{ marginTop: 10 }}><Notice tone="info">Sample attachment added to this thread’s files in the demo workspace (see Settings → Files → Message attachments).</Notice></div>}
        </section>
        <aside className="rail-stack" aria-label="Conversation context">
          <section className="card" aria-label="Search in conversation">
            <p className="eyebrow">Search in conversation</p>
            <div className="search-box" style={{ position: 'relative' }}>
              <Search size={15} aria-hidden style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', pointerEvents: 'none' }} />
              <input type="search" value={convSearch} onChange={(e) => setConvSearch(e.target.value)} placeholder="Search this thread…" aria-label="Search in conversation" style={{ paddingLeft: 34 }} />
            </div>
            {convSearch.trim() && <p className="small muted" style={{ margin: '8px 0 0' }}>{msgs.length} message{msgs.length === 1 ? '' : 's'} match “{convSearch.trim()}”. <button type="button" className="link-arrow" onClick={() => setConvSearch('')}>Show all</button></p>}
          </section>
          <section className="card">
            <p className="eyebrow">Context</p>
            <h2 className="card-title" style={{ fontSize: 16 }}>{proj ? proj.title : 'General support'}</h2>
            <p className="card-sub" style={{ marginBottom: 0 }}>{proj ? proj.summary : 'Ask about quotes, payments, files or anything in your workspace.'}</p>
            <dl className="defs" style={{ marginTop: 10 }}>
              <div className="row"><dt>Type</dt><dd>{labelFor(thread.kind)}</dd></div>
              <div className="row"><dt>Members</dt><dd style={{ maxWidth: 170 }}>{thread.members.join(', ')}</dd></div>
              <div className="row"><dt>Last activity</dt><dd>{fmtDateTime(thread.updatedAt)}</dd></div>
            </dl>
            {proj && <a className="btn btn-secondary btn-block" href={href(`/projects/${proj.id}`)} style={{ marginTop: 14 }}>Open project <ArrowRight size={14} aria-hidden /></a>}
          </section>
          {thread.kind === 'GROUP' && (
            <section className="card" aria-label="Group members">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <h2 className="card-title" style={{ fontSize: 16 }}>Members</h2>
                <button type="button" className="btn btn-ghost btn-sm" aria-expanded={!hideMembers} onClick={() => setHideMembers((h) => !h)}><EyeOff size={13} aria-hidden /> {hideMembers ? 'Show members' : 'Hide members'}</button>
              </div>
              {!hideMembers && (
                <ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0 }}>
                  {thread.members.map((name, i) => (
                    <li key={name} className="attention-row" style={{ padding: '8px 0' }}>
                      <span className="tile sm" aria-hidden>{name.slice(0, 2)}</span>
                      <span style={{ minWidth: 0 }}><b style={{ fontSize: 13.5 }}>{name}</b></span>
                      <span style={{ marginLeft: 'auto' }}><Badge tone={i === 0 ? 'info' : 'neutral'}>{i === 0 ? 'Admin' : 'Client'}</Badge></span>
                    </li>
                  ))}
                </ul>
              )}
              {leftGroup ? (
                <p className="small muted" style={{ marginTop: 12 }}>You left this group in the demo. <a href={href('/messages')}>Back to inbox</a></p>
              ) : (
                <button type="button" className="btn btn-secondary btn-block" style={{ marginTop: 12 }} onClick={() => setLeftGroup(true)}>Leave group</button>
              )}
            </section>
          )}
          <Notice tone="info">{thread.kind === 'GROUP'
            ? 'This is a studio-managed group. You can reply here, but you can’t add or remove members.'
            : 'Direct studio support — the one conversation type you can always start or resume as a client.'}</Notice>
        </aside>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ F19 */
const TYPE_ICON: Record<string, typeof Bell> = { quote: FileText, project: Check, message: MessageCircle, payment: Bell, request: ArrowRight, invoice: FileText }
export function NotificationsPage() {
  const { data, markNotificationRead, markAllNotificationsRead, clearReadNotifications } = useStore()
  const [filter, setFilter] = useState('ALL')
  const unread = data.notifications.filter((n) => !n.read)
  const open = (n: (typeof data.notifications)[number]) => { markNotificationRead(n.id); navigate(n.path) }
  const rows = data.notifications.filter((n) => filter === 'ALL' ? true : filter === 'UNREAD' ? !n.read : n.type === filter)
  const groups: { label: string; items: typeof rows }[] = [
    { label: 'Recent', items: rows.filter((n) => n.createdAt >= '2026-12-24') },
    { label: 'Earlier', items: rows.filter((n) => n.createdAt < '2026-12-24') },
  ].filter((g) => g.items.length)
  return (
    <>
      <PageHeader fid="F19" eyebrow="Communication / Notifications" title="Updates that need you — and ones that don’t."
        lede={unread.length ? `${unread.length} unread. Each one links to the real record it describes.` : 'You’re all caught up. New studio updates will land here.'}
        actions={<>
          <button type="button" className="btn btn-secondary" onClick={markAllNotificationsRead} disabled={!unread.length}><Check size={15} aria-hidden /> Mark all read</button>
          <button type="button" className="btn btn-ghost" onClick={clearReadNotifications} disabled={!data.notifications.some((n) => n.read)}><Trash2 size={15} aria-hidden /> Clear read</button>
          <a className="btn btn-ghost" href={href('/settings?tab=notifications')}>Delivery settings</a>
        </>} />
      <div className="pills" role="group" aria-label="Filter notifications" style={{ marginBottom: 18 }}>
        {[{ v: 'ALL', label: 'All' }, { v: 'UNREAD', label: 'Unread' }, { v: 'quote', label: 'Quotes' }, { v: 'payment', label: 'Payments' }, { v: 'project', label: 'Projects' }, { v: 'request', label: 'Requests' }, { v: 'message', label: 'Messages' }, { v: 'account', label: 'Account' }].map((p) => (
          <button key={p.v} type="button" className="pill" aria-pressed={filter === p.v} onClick={() => setFilter(p.v)}>{p.label}{p.v === 'UNREAD' && <span className="cnt num">{unread.length}</span>}</button>
        ))}
      </div>
      <section className="card" aria-label="Notifications list" style={{ paddingTop: 8 }}>
        {rows.length ? groups.map((g) => (
          <div key={g.label}>
            <h2 className="small" style={{ letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', margin: '16px 0 4px' }}>{g.label}</h2>
            {g.items.map((n) => {
              const Icon = TYPE_ICON[n.type] ?? Bell
              return (
                <button key={n.id} type="button" onClick={() => open(n)} aria-label={`${n.read ? '' : 'Unread. '}${n.title}. ${n.body} Open linked record.`}
                  style={{ display: 'flex', gap: 13, width: '100%', textAlign: 'left', background: n.read ? 'transparent' : 'var(--surface-quiet)', border: 0, borderBottom: '1px solid var(--border)', borderRadius: 10, padding: '15px 12px', color: 'inherit', alignItems: 'flex-start' }}>
                  <span className="tile sm" aria-hidden><Icon size={16} /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}><b style={{ fontSize: 14.5 }}>{n.title}</b>{!n.read && <Badge tone="info">Unread</Badge>}</span>
                    <span className="rec-sub" style={{ display: 'block' }}>{n.body}</span>
                  </span>
                  <span className="small muted" style={{ flex: '0 0 auto' }}>{relTime(n.createdAt)}</span>
                  {!n.read && <span className="unread-dot" aria-hidden />}
                </button>
              )
            })}
          </div>
        )) : (
          <Empty title={filter === 'UNREAD' ? 'Nothing unread' : 'No notifications here'} body={filter === 'UNREAD' ? 'Everything has been read in this demo. Try “All” to revisit earlier updates.' : 'When the studio sends a quote, deliverable or payment update, it will appear here.'}
            action={filter !== 'ALL' ? <button type="button" className="btn btn-secondary" onClick={() => setFilter('ALL')}>Show all notifications</button> : undefined} />
        )}
      </section>
      <p className="small muted" style={{ marginTop: 12 }}>Demo only — marking read changes this tab’s sample state. Delivery preferences live separately in <a href={href('/settings?tab=notifications')}>Settings → Notifications</a>.</p>
    </>
  )
}
