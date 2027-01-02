"""فحص دخاني: يفتح كل الشاشات بمقاس جوال ببيانات وهمية. يفشل إذا طلع أي خطأ."""
import pathlib, sys, mimetypes
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent
MOCK = (ROOT / 'test_mock.js').read_text(encoding='utf8')
SCREENS = [('home',[]),('lib',[]),('favs',[]),('comics',[]),('comic',['w1']),('more',[]),('explore',[]),('community',[]),('ach',[]),('notif',[]),
 ('write',[]),('edit',['b1']),('preview',['b1']),('book',['b1']),('profile',[]),('contact',[]),('legal',['privacy']),('mine',[]),('studio',[]),
 ('cwork',['w1']),('cch',['c1']),('creview',[]),('crev',['w1']),('admin',[]),('users',[]),('roles',[]),('reports',[]),('allbooks',[]),('cats',[]),('terms',[]),('audit',[]),('creader',['c1'])]

def route(r):
    u = r.request.url
    if 'supabase.js' in u:
        return r.fulfill(body=MOCK, content_type='text/javascript')
    if u.startswith('http://app.test'):
        name = u.split('?')[0].split('#')[0].rsplit('/', 1)[1] or 'index.html'
        f = ROOT / name
        if f.is_file():
            return r.fulfill(body=f.read_bytes(), content_type=(mimetypes.guess_type(name)[0] or 'text/plain') + '; charset=utf-8')
        return r.fulfill(status=404, body='')
    r.abort()

with sync_playwright() as p:
    b = p.chromium.launch()
    g = b.new_page(viewport={'width': 360, 'height': 780}, service_workers='block')
    errs, bad = [], []
    g.on('pageerror', lambda e: errs.append(str(e)))
    g.on('dialog', lambda d: d.dismiss())
    g.route('**/*', route)
    g.goto('http://app.test/')
    g.wait_for_timeout(2500)
    if errs:
        bad.append(('boot', errs[:]))
    for n, a in SCREENS:
        before = len(errs)
        g.evaluate('([n,a])=>render(n,a)', [n, a])
        g.wait_for_timeout(400)
        text = g.inner_text('#m')
        flags = errs[before:]
        if 'تعذر التحميل' in text:
            flags.append('load failed: ' + g.inner_text('#toast'))
        if g.evaluate('document.documentElement.scrollWidth') > 360:
            flags.append('horizontal overflow')
        if flags:
            bad.append((n, flags))
    b.close()
print(len(SCREENS), 'screens checked; problems:', bad)
sys.exit(1 if bad else 0)
