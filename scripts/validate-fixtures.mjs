import { readFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const json = path => JSON.parse(readFileSync(resolve(root, path), 'utf8'))
const data = json('design/fixtures/client-demo.json')
const schema = json('design/fixtures/client-demo.schema.json')
const manifest = json('design/screen-manifest.json')
const captures = json('design/refs/captures.json')
const errors = []
const check = (ok, message) => { if (!ok) errors.push(message) }
const collections = ['requests','quotes','projects','milestones','deliverables','payments','invoices','threads','messages','notifications','files','activity']
const ids = new Map([[data.client?.id, 'client']])
for (const collection of collections) {
  check(Array.isArray(data[collection]), `${collection} is an array`)
  for (const item of data[collection] || []) {
    check(typeof item.id === 'string' && item.id.length > 4, `${collection} has a nonempty ID`)
    check(!ids.has(item.id), `duplicate fixture ID ${item.id}`)
    ids.set(item.id, collection)
    const kind = collection === 'activity' ? 'activity' : collection.slice(0,-1)
    const allowed = schema.$defs?.[kind]?.properties?.status?.enum
    if (allowed) check(allowed.includes(item.status), `${collection} ${item.id} has a known snapshot status`)
  }
}
const byId = collection => new Map((data[collection] || []).map(x => [x.id,x]))
const request = byId('requests'), quote = byId('quotes'), project = byId('projects'), milestone = byId('milestones')
const file = byId('files'), payment = byId('payments'), thread = byId('threads')
const has = (collection,id) => id == null || byId(collection).has(id)
const paise = (value, label) => check(Number.isSafeInteger(value) && value >= 0, `${label} is non-negative safe integer paise`)
check(typeof data.meta?.label === 'string' && data.meta.label.includes('SYNTHETIC'), 'prominent synthetic marker')
check(data.meta?.currency === 'INR' && data.meta?.timezone === 'Asia/Kolkata', 'fixture currency/timezone explicit')
check(typeof data.client?.email === 'string' && data.client.email.endsWith('.invalid'), 'reserved synthetic email domain')
check(data.client?.id === 'demo-client' && data.client?.role === 'CLIENT', 'sample client role/ID')
for (const item of data.requests || []) {
  check(Number.isSafeInteger(item.budgetMinRupees) && item.budgetMinRupees >= 0 && Number.isSafeInteger(item.budgetMaxRupees) && item.budgetMaxRupees >= item.budgetMinRupees, `request ${item.id}: ordered integer-rupee budget`)
  check(has('quotes',item.quoteId) && has('projects',item.projectId), `request ${item.id}: linked quote/project exist`)
  if(item.quoteId) check(quote.get(item.quoteId)?.requestId === item.id, `request ${item.id}: quote back-link`)
}
for (const item of data.quotes || []) {
  check(request.has(item.requestId) && has('projects',item.projectId), `quote ${item.id}: request/project exist`)
  if(item.projectId) check(project.get(item.projectId)?.quoteId === item.id, `quote ${item.id}: project back-link`)
  paise(item.totalPaise,`quote ${item.id} total`); paise(item.depositPaise,`quote ${item.id} deposit`)
  check(item.depositPaise <= item.totalPaise, `quote ${item.id}: deposit at most total`)
  for(const row of [...item.lineItems,...item.schedule]) paise(row.amountPaise,`quote ${item.id} component`)
  check(item.lineItems.reduce((sum,row)=>sum+row.amountPaise,0) === item.totalPaise, `quote ${item.id}: line items reconcile`)
  check(item.schedule.reduce((sum,row)=>sum+row.amountPaise,0) === item.totalPaise, `quote ${item.id}: schedule reconciles`)
}
for(const item of data.projects || []) {
  check(quote.has(item.quoteId), `project ${item.id}: quote exists`)
  check(Number.isInteger(item.progress) && item.progress >= 0 && item.progress <= 100, `project ${item.id}: progress 0–100`)
  check(typeof item.nextPath==='string' && item.nextPath.startsWith('/') && !item.nextPath.startsWith('//'), `project ${item.id}: internal next path`)
}
for(const item of data.milestones || []) check(project.has(item.projectId), `milestone ${item.id}: project exists`)
for(const item of data.deliverables || []) {
  check(project.has(item.projectId), `deliverable ${item.id}: project exists`)
  check(milestone.get(item.milestoneId)?.projectId === item.projectId, `deliverable ${item.id}: milestone belongs to project`)
  check(file.get(item.fileId)?.projectId === item.projectId, `deliverable ${item.id}: file belongs to project`)
}
for(const item of data.payments || []) {
  check(project.has(item.projectId), `payment ${item.id}: project exists`)
  check(item.milestoneId == null || milestone.get(item.milestoneId)?.projectId === item.projectId, `payment ${item.id}: milestone belongs to project`)
  paise(item.amountPaise,`payment ${item.id} amount`)
  check(!(item.status !== 'CREATED' && item.canPay), `payment ${item.id}: only CREATED can be payable`)
  check(!item.canPay || !item.lockReason, `payment ${item.id}: payable item has no lock reason`)
}
for(const item of data.invoices || []) {
  check(project.has(item.projectId) && payment.has(item.paymentId), `invoice ${item.id}: project/payment exist`)
  check(payment.get(item.paymentId)?.projectId === item.projectId, `invoice ${item.id}: payment belongs to project`)
  paise(item.amountPaise,`invoice ${item.id} amount`)
  check(payment.get(item.paymentId)?.amountPaise === item.amountPaise, `invoice ${item.id}: amount matches payment`)
}
for(const item of data.threads || []) check(item.projectId == null || project.has(item.projectId), `thread ${item.id}: project exists`)
for(const item of data.messages || []) check(thread.has(item.threadId), `message ${item.id}: thread exists`)
for(const item of data.notifications || []) check(typeof item.path === 'string' && item.path.startsWith('/') && !item.path.startsWith('//'), `notification ${item.id}: internal path`)
for(const item of data.files || []) check(item.projectId == null || project.has(item.projectId), `file ${item.id}: project exists`)
check(data.preferences?.user?.privacy && data.preferences?.delivery?.channels, 'separate user and delivery preference domains')
const expected = Array.from({length:20},(_,i)=>`F${String(i+3).padStart(2,'0')}`)
const actual = (manifest.screens || []).map(x=>x.id)
check(JSON.stringify(actual) === JSON.stringify(expected), 'manifest covers F03–F22 once, in order')
const captureFiles = new Set(captures.captures?.map(x=>x.file) || [])
check(captureFiles.size === captures.captures?.length, 'capture filenames unique')
check(captureFiles.size === 37, '37 synthetic reference captures in catalog')
for (const item of manifest.screens || []) {
  check(typeof item.route === 'string' && item.route.startsWith('/') && !item.route.startsWith('//'), `${item.id}: internal route`)
  check(Array.isArray(item.fixtures) && item.fixtures.every(id=>ids.has(id)), `${item.id}: fixture anchors exist`)
  for (const reference of [item.desktopRef, item.mobileRef, ...(item.stateRefs || [])].filter(Boolean)) {
    check(reference.startsWith('design/refs/') && existsSync(resolve(root,reference)), `${item.id}: ${reference} exists`)
    check(captureFiles.has(reference.replace('design/refs/','')), `${item.id}: ${reference} is cataloged`)
  }
}
for(const capture of captures.captures || []) check(existsSync(resolve(root,'design/refs',capture.file)), `capture exists: ${capture.file}`)
check(captureFiles.has('screen-index-desktop.png'), 'screen-index reference exists')
console.log(`Fixture audit: ${data.requests.length} requests, ${data.quotes.length} quotes, ${data.projects.length} projects, ${data.payments.length} payments, ${data.threads.length} threads, ${data.notifications.length} notifications, ${data.files.length} file records; ${actual.length} screen families; ${captureFiles.size} synthetic captures.`)
if(errors.length){ errors.forEach(x=>console.error('FAIL',x)); process.exitCode=1 }
else console.log('PASS synthetic identity, cross-links, integer-paise totals, separated preferences, manifest and references.')
