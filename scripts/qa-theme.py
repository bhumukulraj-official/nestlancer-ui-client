import os, sys, re
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH','/opt/playwright/browsers')
from playwright.sync_api import sync_playwright
BASE='http://localhost:5173'
results=[]
def check(name, ok, detail=''):
    results.append((name,bool(ok))); print(('PASS' if ok else 'FAIL'), name, detail, flush=True)

ROUTES=['/dashboard','/search','/requests','/requests/new','/requests/req-booking','/projects','/projects/proj-storefront','/projects/proj-storefront?tab=deliverables','/quotes','/quotes/quote-community','/messages','/messages/thread/thread-support','/payments','/payments/methods','/payments/pay-booking-deposit/checkout','/payments/pay-storefront-deposit/status','/invoices','/notifications','/settings','/settings/files']
# actual route ids resolved below dynamically where needed

def lum(hexc):
    hexc=hexc.lstrip('#')
    if len(hexc)==3: hexc=''.join(c*2 for c in hexc)
    r,g,b=[int(hexc[i:i+2],16)/255 for i in (0,2,4)]
    f=lambda c: c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)
def ratio(fg,bg):
    l1,l2=lum(fg),lum(bg)
    if l1<l2: l1,l2=l2,l1
    return (l1+0.05)/(l2+0.05)

with sync_playwright() as pw:
    b=pw.chromium.launch()
    # ---------- PASS 1: mechanics ----------
    ctx=b.new_context(viewport={'width':1440,'height':1000})
    pg=ctx.new_page(); errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE+'/#/dashboard'); pg.wait_for_timeout(800)
    t0=pg.evaluate("document.documentElement.dataset.theme || 'light'")
    check('P1 initial theme applied', t0 in ('light','dark'), t0)
    pg.get_by_role('button', name='Switch to dark mode').click(); pg.wait_for_timeout(500)
    t1=pg.evaluate("document.documentElement.dataset.theme")
    stored=pg.evaluate("localStorage.getItem('nestlancer-theme')")
    check('P1 topbar toggle → dark + persisted', t1=='dark' and stored=='dark', f'{t1}/{stored}')
    pg.reload(); pg.wait_for_timeout(800)
    check('P1 dark survives reload', pg.evaluate("document.documentElement.dataset.theme")=='dark')
    # search action flips back
    pg.keyboard.press('Control+k'); pg.wait_for_timeout(600)
    body=pg.inner_text('body')
    check('P1 search shows Switch to light', 'Switch to light mode' in body)
    pg.locator('.search-result', has_text='Switch to light mode').click(); pg.wait_for_timeout(500)
    check('P1 search action → light', pg.evaluate("document.documentElement.dataset.theme")=='light')
    # OS dark default, fresh storage
    ctx2=b.new_context(viewport={'width':1440,'height':900}, color_scheme='dark')
    pg2=ctx2.new_page(); pg2.goto(BASE+'/#/dashboard'); pg2.wait_for_timeout(800)
    check('P1 OS-dark default', pg2.evaluate("document.documentElement.dataset.theme")=='dark')
    ctx2.close()
    # contrast from computed vars in dark
    pg.get_by_role('button', name='Switch to dark mode').click(); pg.wait_for_timeout(400)
    vars_dark=pg.evaluate("""()=>{const s=getComputedStyle(document.documentElement);const o={};['--fg','--surface','--surface-quiet','--muted','--action','--info-t','--info-b','--ok-t','--ok-b','--warn-t','--warn-b','--bad-t','--bad-b','--neu-t','--neu-b','--canvas'].forEach(k=>o[k]=s.getPropertyValue(k).trim());return o}""")
    pairs=[('--fg','--surface',4.5),('--fg','--canvas',4.5),('--muted','--surface',4.5),('--action','--surface',3.0),('--info-t','--info-b',4.5),('--ok-t','--ok-b',4.5),('--warn-t','--warn-b',4.5),('--bad-t','--bad-b',4.5),('--neu-t','--neu-b',4.5),('--muted','--surface-quiet',4.5)]
    for fg,bg,minr in pairs:
        r=ratio(vars_dark[fg],vars_dark[bg])
        check(f'P5 contrast dark {fg} on {bg} ≥{minr}', r>=minr, f'{r:.2f}')
    check('P1 no page errors', not errs, ';'.join(errs[:2]))
    ctx.close()
    # resolve real ids for routes needing fixtures
    ctx=b.new_context(viewport={'width':1440,'height':1000})
    pg=ctx.new_page()
    pg.goto(BASE+'/#/dashboard'); pg.wait_for_timeout(600)
    pg.evaluate("localStorage.setItem('nestlancer-theme','dark')"); pg.reload(); pg.wait_for_timeout(600)
    def first_href(pattern):
        return pg.evaluate(f"()=>{{const a=document.querySelector('a[href*=\"{pattern}\"]');return a?a.getAttribute('href'):null}}")
    req=first_href('/requests/req-'); proj=first_href('/projects/proj-'); thread=first_href('/messages/thread/')
    quotes_href=first_href('/quotes/quote-'); pay=first_href('/payments/pay-')
    print('ids:', req, proj, thread, quotes_href, pay, flush=True)
    routes=['/dashboard','/requests','/requests/new','/projects','/quotes','/messages','/payments','/payments/methods','/invoices','/notifications','/settings','/settings?tab=security','/settings?tab=notifications','/settings/files','/profile','/index']
    for href_like in [req,proj,thread,quotes_href]:
        if href_like and '#' in href_like: routes.append(href_like.split('#',1)[1])
    if pay: routes.append('/payments/pay-booking-deposit/checkout')
    # ---------- PASS 2: dark @1440 ----------
    bad=0
    for r in routes:
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(BASE+'#'+r); pg.wait_for_timeout(650)
        h1=pg.locator('h1').count()
        if h1!=1 or errs: bad+=1; print('  route issue', r, 'h1=',h1, errs[:1], flush=True)
    check(f'P2 dark 1440 routes h1=1 no errors ({len(routes)} routes)', bad==0)
    ctx.close()
    # ---------- PASS 3: dark @390 overflow ----------
    ctx=b.new_context(viewport={'width':390,'height':844}, color_scheme='dark')
    pg=ctx.new_page(); pg.goto(BASE+'/#/dashboard'); pg.wait_for_timeout(700)
    ov=0
    for r in routes:
        pg.goto(BASE+'#'+r); pg.wait_for_timeout(550)
        o=pg.evaluate("()=>Math.max(0,document.documentElement.scrollWidth-window.innerWidth)")
        if o>1: ov+=1; print('  overflow', r, o, flush=True)
    check('P3 dark 390 overflow=0 all routes', ov==0)
    ctx.close()
    # ---------- PASS 4: interactions in dark ----------
    ctx=b.new_context(viewport={'width':1440,'height':1000})
    pg=ctx.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.goto(BASE+'/#/dashboard'); pg.wait_for_timeout(600)
    pg.evaluate("localStorage.setItem('nestlancer-theme','dark')"); pg.reload(); pg.wait_for_timeout(700)
    pg.keyboard.press('Control+k'); pg.wait_for_timeout(500)
    pg.keyboard.type('booking'); pg.wait_for_timeout(500)
    check('P4 ⌘K search in dark', 'booking' in pg.inner_text('body').lower())
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    pg.goto(BASE+'/#/quotes/quote-community'); pg.wait_for_timeout(700)
    pg.get_by_role('button', name='Decline', exact=True).first.click(); pg.wait_for_timeout(500)
    check('P4 quote decline in dark', 'Decline this quote' in pg.inner_text('body'))
    pg.goto(BASE+'/#/settings/files'); pg.wait_for_timeout(700)
    pg.get_by_role('button', name='Preview', exact=True).first.click(); pg.wait_for_timeout(600)
    check('P4 file preview modal in dark', 'Document preview' in pg.inner_text('body') or 'No in-app preview' in pg.inner_text('body'))
    pg.keyboard.press('Escape')
    # mobile drawer in dark
    pg.set_viewport_size({'width':390,'height':844}); pg.goto(BASE+'/#/dashboard'); pg.wait_for_timeout(700)
    pg.get_by_role('button', name='Open navigation menu').click(); pg.wait_for_timeout(500)
    check('P4 mobile drawer in dark', pg.locator('.sidebar.open').count()==1)
    check('P4 no errors', not errs, ';'.join(errs[:2]))
    ctx.close()
    b.close()
fails=[r for r in results if not r[1]]
print(f'\n{len(results)-len(fails)}/{len(results)} PASS')
sys.exit(1 if fails else 0)
