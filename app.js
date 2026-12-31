const cfg = window.OBJECT_OS || {};
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
let lang = store.get('lang') || 'ar';
let session = null;
try { session = JSON.parse(store.get('session')); } catch {}

const T = {
ar: { home:'الرئيسية', objects:'ممتلكاتي', add:'إضافة', account:'حسابي', signin:'تسجيل الدخول', signup:'إنشاء حساب', email:'البريد الإلكتروني', password:'كلمة المرور (8 أحرف على الأقل)', confirm:'تحقق من بريدك لتأكيد الحساب ثم سجّل الدخول.', signout:'تسجيل الخروج', slogan:'الهوية الرقمية لكل شيء', count:'عدد ممتلكاتك', recent:'آخر الإضافات', empty:'ما عندك ممتلكات بعد.', addFirst:'أضف أول منتج', search:'ابحث بالاسم أو الموديل', all:'كل التصنيفات', none:'لا توجد نتائج.', name:'اسم المنتج', category:'التصنيف', maker:'الشركة المصنعة', model:'الموديل', serial:'الرقم التسلسلي (اختياري)', save:'إنشاء الجواز', registered:'تاريخ التسجيل', history:'سجل الأحداث', addEvent:'إضافة حدث', type:'النوع', details:'التفاصيل', date:'التاريخ', publish:'اجعل الجواز عاماً', unpublish:'اجعل الجواز خاصاً', share:'مشاركة الرابط', copied:'نُسخ الرابط', transfer:'نقل الملكية', recipient:'بريد المالك الجديد', send:'إرسال الطلب', cancel:'إلغاء الطلب', pending:'بانتظار قبول', incoming:'طلبات ملكية واردة', accept:'قبول', reject:'رفض', sure:'تأكيد العملية؟', retry:'إعادة المحاولة', failed:'تعذر إكمال العملية', notfound:'الجواز غير موجود أو غير متاح للعامة.', setup:'لم يتم ربط Supabase بعد. ضع الرابط والمفتاح العام في config.js.', del:'طلب حذف الحساب', delDone:'سُجّل طلب الحذف.', sent:'تم', unknown:'غير متوفر',
 ev:{registered:'تسجيل',purchase:'شراء',repair:'إصلاح',inspection:'فحص',maintenance:'صيانة',ownership_transfer:'نقل ملكية',warranty:'ضمان',note:'ملاحظة',correction:'تصحيح',verification:'تحقق'},
 lv:{owner_submitted:'أدخله المالك',document_submitted:'مستند مرفوع',document_verified:'مستند موثق',business_verified:'موثق من منشأة',manufacturer_verified:'موثق من المصنع',service_verified:'موثق من مركز صيانة',unverified:'غير موثق',disputed:'متنازع عليه'} },
en: { home:'Home', objects:'My Objects', add:'Add', account:'Account', signin:'Sign in', signup:'Create account', email:'Email', password:'Password (8+ characters)', confirm:'Confirm your email, then sign in.', signout:'Sign out', slogan:'The Digital Identity of Everything.', count:'Your objects', recent:'Recently added', empty:'You have no objects yet.', addFirst:'Add your first object', search:'Search by name or model', all:'All categories', none:'No results.', name:'Object name', category:'Category', maker:'Manufacturer', model:'Model', serial:'Serial number (optional)', save:'Create passport', registered:'Registered', history:'History', addEvent:'Add event', type:'Type', details:'Details', date:'Date', publish:'Make passport public', unpublish:'Make passport private', share:'Share link', copied:'Link copied', transfer:'Transfer ownership', recipient:'New owner email', send:'Send request', cancel:'Cancel request', pending:'Waiting for', incoming:'Incoming ownership requests', accept:'Accept', reject:'Reject', sure:'Confirm this action?', retry:'Try again', failed:'Something went wrong', notfound:'This passport does not exist or is not public.', setup:'Supabase is not connected. Add the URL and publishable key to config.js.', del:'Request account deletion', delDone:'Deletion request recorded.', sent:'Done', unknown:'Not available',
 ev:{registered:'Registered',purchase:'Purchase',repair:'Repair',inspection:'Inspection',maintenance:'Maintenance',ownership_transfer:'Ownership transfer',warranty:'Warranty',note:'Note',correction:'Correction',verification:'Verification'},
 lv:{owner_submitted:'Owner submitted',document_submitted:'Document submitted',document_verified:'Document verified',business_verified:'Business verified',manufacturer_verified:'Manufacturer verified',service_verified:'Service verified',unverified:'Unverified',disputed:'Disputed'} } };
let t = T[lang];

/* h() only creates text nodes, so user data is never parsed as HTML. */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k.startsWith('on') ? el.addEventListener(k.slice(2), v) : v !== false && v != null && el.setAttribute(k, v === true ? '' : v);
  el.append(...kids.flat().filter(x => x != null && x !== false));
  return el;
}
const main = document.getElementById('main');
let toastTimer;
const toast = m => { const el = document.getElementById('toast'); el.textContent = m; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.textContent = '', 5000); };

function setSession(s) { session = s && s.access_token ? { ...s, expires_at: s.expires_at || Date.now() / 1000 + s.expires_in } : null; store.set('session', session && JSON.stringify(session)); }
async function http(path, { method = 'GET', body, auth = true } = {}) {
  const res = await fetch(cfg.url + path, { method, headers: { apikey: cfg.anonKey, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (auth && session ? session.access_token : cfg.anonKey) }, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(data?.message || data?.msg || data?.error_description || res.statusText), { status: res.status });
  return data;
}
let refreshing;
async function api(path, opts) {
  if (session && session.expires_at - 60 < Date.now() / 1000) {
    refreshing ||= http('/auth/v1/token?grant_type=refresh_token', { method: 'POST', auth: false, body: { refresh_token: session.refresh_token } })
      .then(setSession, e => { if (e.status === 400 || e.status === 401) { setSession(null); route(); } throw e; }).finally(() => refreshing = null);
    await refreshing;
  }
  return http('/rest/v1/' + path, opts);
}
const rpc = (fn, body) => api('rpc/' + fn, { method: 'POST', body });

const field = (label, attrs, tag = 'input') => h('label', {}, label, h(tag, attrs));
const badge = level => h('span', { class: 'badge ' + (level === 'disputed' ? 'bad' : level.endsWith('verified') && level !== 'unverified' ? 'ok' : '') }, t.lv[level]);
/* Disables the submit button while running so a double tap cannot submit twice. */
function form(onSubmit, label, ...fields) {
  const btn = h('button', { type: 'submit' }, label);
  return h('form', { onsubmit: async e => { e.preventDefault(); btn.disabled = true; try { await onSubmit(Object.fromEntries(new FormData(e.target))); } catch (err) { toast(t.failed + ': ' + err.message); } finally { btn.disabled = false; } } }, fields, btn);
}
const action = (label, fn, { ghost = true, ask = false } = {}) => h('button', { type: 'button', class: ghost ? 'ghost' : '', onclick: async e => { if (ask && !confirm(t.sure)) return; const b = e.currentTarget; b.disabled = true; try { await fn(); } catch (err) { toast(t.failed + ': ' + err.message); b.disabled = false; } } }, label);
const card = o => h('a', { class: 'card', href: '#/object/' + o.id }, h('strong', { dir: 'auto' }, o.name), h('div', { class: 'muted' }, [o.manufacturer_name, o.model_name].filter(Boolean).join(' · ') || t.unknown), h('div', { class: 'muted mono' }, o.public_id));
const emptyState = () => h('div', { class: 'card empty' }, h('p', {}, t.empty), h('a', { class: 'btn', href: '#/add' }, t.addFirst));
const events = list => h('ul', { class: 'timeline' }, list.map(e => h('li', {}, h('strong', {}, t.ev[e.event_type || e.type]), ' ', badge(e.verification_level || e.level), h('div', { class: 'muted' }, e.occurred_on || e.date), e.description ? h('div', {}, e.description) : null)));

const views = {
  auth() {
    let mode = 'in';
    const submit = async ({ email, password }) => {
      if (mode === 'up') { const r = await http('/auth/v1/signup', { method: 'POST', auth: false, body: { email, password } }); if (!r.access_token) return toast(t.confirm); setSession(r); }
      else setSession(await http('/auth/v1/token?grant_type=password', { method: 'POST', auth: false, body: { email, password } }));
      location.hash = '#/'; route();
    };
    const f = form(submit, t.signin, field(t.email, { name: 'email', type: 'email', required: true, autocomplete: 'email' }), field(t.password, { name: 'password', type: 'password', required: true, minlength: 8, autocomplete: 'current-password' }));
    const swap = h('button', { type: 'button', class: 'ghost', onclick: () => { mode = mode === 'in' ? 'up' : 'in'; f.querySelector('[type=submit]').textContent = mode === 'in' ? t.signin : t.signup; swap.textContent = mode === 'in' ? t.signup : t.signin; } }, t.signup);
    return [h('h1', {}, t.slogan), f, h('p', {}, swap)];
  },
  async home() {
    const [objects, incoming] = await Promise.all([api('objects?select=*&order=created_at.desc'), rpc('incoming_transfers', {})]);
    return [h('h1', {}, t.slogan), h('div', { class: 'card' }, h('div', { class: 'muted' }, t.count), h('h1', {}, String(objects.length))),
      incoming.length ? [h('h2', {}, t.incoming), incoming.map(x => h('div', { class: 'card' }, h('strong', {}, x.object_name), h('div', { class: 'muted mono' }, x.public_id), h('div', { class: 'row' },
        action(t.accept, async () => { await rpc('decide_transfer', { p_transfer: x.id, p_accept: true }); route(); }, { ghost: false, ask: true }),
        action(t.reject, async () => { await rpc('decide_transfer', { p_transfer: x.id, p_accept: false }); route(); }, { ask: true }))))] : null,
      objects.length ? [h('h2', {}, t.recent), objects.slice(0, 3).map(card), h('a', { class: 'btn', href: '#/add' }, t.add)] : emptyState()];
  },
  async objects() {
    const [objects, cats] = await Promise.all([api('objects?select=*&order=created_at.desc'), api('object_categories?select=*')]);
    if (!objects.length) return [h('h1', {}, t.objects), emptyState()];
    const list = h('div', {}), q = h('input', { type: 'search', 'aria-label': t.search, placeholder: t.search }), c = h('select', { 'aria-label': t.category }, h('option', { value: '' }, t.all), cats.map(x => h('option', { value: x.id }, x['name_' + lang])));
    const draw = () => { const s = q.value.trim().toLowerCase(); const found = objects.filter(o => (!c.value || o.category_id === c.value) && `${o.name} ${o.manufacturer_name || ''} ${o.model_name || ''}`.toLowerCase().includes(s)); list.replaceChildren(...(found.length ? found.map(card) : [h('p', { class: 'empty' }, t.none)])); };
    q.addEventListener('input', draw); c.addEventListener('change', draw); draw();
    return [h('h1', {}, t.objects), q, c, h('h2', {}, ''), list];
  },
  async add() {
    const cats = await api('object_categories?select=*');
    return [h('h1', {}, t.add), form(async v => { const id = await rpc('create_object', { p_name: v.name, p_category: v.category, p_manufacturer: v.maker || null, p_model: v.model || null, p_serial: v.serial || null }); location.hash = '#/object/' + id; }, t.save,
      field(t.name, { name: 'name', required: true, maxlength: 120 }), h('label', {}, t.category, h('select', { name: 'category' }, cats.map(x => h('option', { value: x.key }, x['name_' + lang])))),
      field(t.maker, { name: 'maker', maxlength: 120 }), field(t.model, { name: 'model', maxlength: 120 }), field(t.serial, { name: 'serial', minlength: 3, maxlength: 100, dir: 'ltr' }))];
  },
  async object(id) {
    const q = encodeURIComponent(id);
    const [rows, transfers] = await Promise.all([api(`objects?id=eq.${q}&select=*,identifiers(kind,value),object_events(*)&object_events.order=occurred_on.desc,created_at.desc`), api(`ownership_transfers?object_id=eq.${q}&status=eq.pending&select=*`)]);
    const o = rows[0];
    if (!o) return [h('p', { class: 'empty' }, t.notfound)];
    const link = location.href.split('#')[0] + '#/p/' + o.public_id;
    const pending = transfers.find(x => new Date(x.expires_at) > new Date());
    return [h('h1', { dir: 'auto' }, o.name), h('div', { class: 'card' }, h('div', { class: 'mono' }, o.public_id),
        h('div', {}, `${t.maker}: ${o.manufacturer_name || t.unknown}`), h('div', {}, `${t.model}: ${o.model_name || t.unknown}`),
        o.identifiers.map(i => h('div', { class: 'mono' }, i.value)), h('div', { class: 'muted' }, `${t.registered}: ${o.created_at.slice(0, 10)}`)),
      h('div', { class: 'row' }, action(o.is_public ? t.unpublish : t.publish, async () => { await rpc('set_visibility', { p_object: o.id, p_public: !o.is_public }); route(); }, { ghost: false, ask: !o.is_public }),
        o.is_public ? action(t.share, async () => { if (navigator.share) await navigator.share({ url: link }).catch(() => {}); else { await navigator.clipboard.writeText(link); toast(t.copied); } document.querySelectorAll('button:disabled').forEach(b => b.disabled = false); }) : null),
      h('h2', {}, t.history), events(o.object_events),
      h('h2', {}, t.addEvent), form(async v => { await rpc('add_event', { p_object: o.id, p_type: v.type, p_description: v.details, p_date: v.date }); toast(t.sent); route(); }, t.addEvent,
        h('label', {}, t.type, h('select', { name: 'type' }, ['purchase','repair','maintenance','inspection','note'].map(k => h('option', { value: k }, t.ev[k])))),
        field(t.date, { name: 'date', type: 'date', required: true, value: new Date().toLocaleDateString('en-CA'), max: new Date().toLocaleDateString('en-CA') }), field(t.details, { name: 'details', maxlength: 2000, rows: 3 }, 'textarea')),
      h('h2', {}, t.transfer), pending ? h('div', { class: 'card' }, `${t.pending}: ${pending.to_email} `, action(t.cancel, async () => { await rpc('cancel_transfer', { p_transfer: pending.id }); route(); }, { ask: true }))
        : form(async v => { if (!confirm(t.sure)) return; await rpc('request_transfer', { p_object: o.id, p_email: v.email }); route(); }, t.send, field(t.recipient, { name: 'email', type: 'email', required: true }))];
  },
  async p(publicId) {
    const d = await http('/rest/v1/rpc/public_passport', { method: 'POST', auth: false, body: { p_public_id: publicId } });
    if (!d) return [h('p', { class: 'empty' }, t.notfound)];
    return [h('h1', { dir: 'auto' }, d.name), h('div', { class: 'card' }, h('div', { class: 'mono' }, d.public_id), h('div', {}, `${t.maker}: ${d.manufacturer || t.unknown}`), h('div', {}, `${t.model}: ${d.model || t.unknown}`), d.serial_masked ? h('div', { class: 'mono' }, d.serial_masked) : null), h('h2', {}, t.history), events(d.events)];
  },
  account() {
    return [h('h1', {}, t.account), h('div', { class: 'card mono' }, session.user?.email || ''), h('div', { class: 'row' },
      action(t.del, async () => { await rpc('request_account_deletion', {}); toast(t.delDone); }, { ask: true }),
      action(t.signout, async () => { await http('/auth/v1/logout?scope=local', { method: 'POST' }).catch(() => {}); setSession(null); location.hash = '#/'; route(); }, { ghost: false }))];
  },
};

let renderId = 0;
async function route() {
  const id = ++renderId;
  t = T[lang];
  Object.assign(document.documentElement, { lang, dir: lang === 'ar' ? 'rtl' : 'ltr' });
  document.getElementById('lang').textContent = lang === 'ar' ? 'English' : 'العربية';
  let [, name = '', arg] = location.hash.split('/');
  name ||= 'home';
  if (name !== 'p' && !session) name = 'auth';
  if (!Object.hasOwn(views, name)) name = 'home';
  const nav = document.getElementById('nav');
  nav.hidden = !session;
  nav.replaceChildren(...[['home','#/'],['objects','#/objects'],['add','#/add'],['account','#/account']].map(([k, href]) => h('a', { href, 'aria-current': k === name && 'page' }, t[k])));
  if (!cfg.url || !cfg.anonKey) return main.replaceChildren(h('p', { class: 'card empty' }, t.setup));
  main.replaceChildren(h('div', { class: 'skeleton' }), h('div', { class: 'skeleton' }));
  try {
    const out = await views[name](arg);
    if (id === renderId) main.replaceChildren(...out.flat(3).filter(Boolean));
  } catch (err) {
    if (id === renderId) main.replaceChildren(h('div', { class: 'error', role: 'alert' }, h('p', {}, `${t.failed}: ${err.message}`), h('button', { type: 'button', onclick: route }, t.retry)));
  }
}
document.getElementById('lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); route(); });
addEventListener('hashchange', route);
route();
