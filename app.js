const cfg = window.OBJECT_OS || {};
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
let lang = store.get('lang') || 'ar';
let session = null;
try { session = JSON.parse(store.get('session')); } catch {}

const T = {
ar: { forgot:'نسيت كلمة المرور؟', resetSent:'إذا كان البريد مسجلاً فسيصلك رابط لتغيير كلمة المرور.', newPass:'كلمة المرور الجديدة', savePass:'حفظ كلمة المرور', badLink:'الرابط غير صالح أو انتهت مدته.', support:'تواصل معنا', admin:'الإشراف', subject:'الموضوع', message:'رسالتك', newMsg:'رسالة جديدة', reply:'رد', close:'إغلاق', team:'فريق الدعم', you:'المستخدم', report:'إبلاغ عن هذا المنتج', reason:'سبب البلاغ', reported:'وصلنا بلاغك', reports:'البلاغات', tickets:'رسائل الدعم', users:'المستخدمون', resolve:'تمت المعالجة', dismiss:'رفض البلاغ', suspendItem:'إيقاف الجواز', suspend:'إيقاف الحساب', unsuspend:'تفعيل الحساب', nothing:'لا يوجد شيء.', loginToReport:'سجّل الدخول للإبلاغ', st:{open:'مفتوحة',answered:'تم الرد',closed:'مغلقة'}, rl:{super_admin:'المشرف العام',admin:'مدير',moderator:'مشرف',customer_support:'دعم العملاء',verification_officer:'مسؤول تحقق'}, home:'الرئيسية', objects:'ممتلكاتي', add:'إضافة', account:'حسابي', signin:'تسجيل الدخول', signup:'إنشاء حساب', email:'البريد الإلكتروني', password:'كلمة المرور (8 أحرف على الأقل)', confirm:'تحقق من بريدك لتأكيد الحساب ثم سجّل الدخول.', signout:'تسجيل الخروج', slogan:'الهوية الرقمية لكل شيء', count:'عدد ممتلكاتك', recent:'آخر الإضافات', empty:'ما عندك ممتلكات بعد.', addFirst:'أضف أول منتج', search:'ابحث بالاسم أو الموديل', all:'كل التصنيفات', none:'لا توجد نتائج.', name:'اسم المنتج', category:'التصنيف', maker:'الشركة المصنعة', model:'الموديل', serial:'الرقم التسلسلي (اختياري)', save:'إنشاء الجواز', registered:'تاريخ التسجيل', history:'سجل الأحداث', addEvent:'إضافة حدث', type:'النوع', details:'التفاصيل', date:'التاريخ', publish:'اجعل الجواز عاماً', unpublish:'اجعل الجواز خاصاً', share:'مشاركة الرابط', copied:'نُسخ الرابط', transfer:'نقل الملكية', recipient:'بريد المالك الجديد', send:'إرسال الطلب', cancel:'إلغاء الطلب', pending:'بانتظار قبول', incoming:'طلبات ملكية واردة', accept:'قبول', reject:'رفض', sure:'تأكيد العملية؟', retry:'إعادة المحاولة', failed:'تعذر إكمال العملية', notfound:'الجواز غير موجود أو غير متاح للعامة.', setup:'لم يتم ربط Supabase بعد. ضع الرابط والمفتاح العام في config.js.', del:'طلب حذف الحساب', delDone:'سُجّل طلب الحذف.', sent:'تم', unknown:'غير متوفر',
 ev:{registered:'تسجيل',purchase:'شراء',repair:'إصلاح',inspection:'فحص',maintenance:'صيانة',ownership_transfer:'نقل ملكية',warranty:'ضمان',note:'ملاحظة',correction:'تصحيح',verification:'تحقق'},
 lv:{owner_submitted:'أدخله المالك',document_submitted:'مستند مرفوع',document_verified:'مستند موثق',business_verified:'موثق من منشأة',manufacturer_verified:'موثق من المصنع',service_verified:'موثق من مركز صيانة',unverified:'غير موثق',disputed:'متنازع عليه'} },
en: { forgot:'Forgot password?', resetSent:'If this email is registered, a reset link is on its way.', newPass:'New password', savePass:'Save password', badLink:'This link is invalid or has expired.', support:'Contact us', admin:'Moderation', subject:'Subject', message:'Your message', newMsg:'New message', reply:'Reply', close:'Close', team:'Support team', you:'User', report:'Report this item', reason:'Reason', reported:'Report received', reports:'Reports', tickets:'Support messages', users:'Users', resolve:'Mark handled', dismiss:'Dismiss', suspendItem:'Suspend passport', suspend:'Suspend account', unsuspend:'Restore account', nothing:'Nothing here.', loginToReport:'Sign in to report', st:{open:'Open',answered:'Answered',closed:'Closed'}, rl:{super_admin:'Super admin',admin:'Admin',moderator:'Moderator',customer_support:'Support',verification_officer:'Verification officer'}, home:'Home', objects:'My Objects', add:'Add', account:'Account', signin:'Sign in', signup:'Create account', email:'Email', password:'Password (8+ characters)', confirm:'Confirm your email, then sign in.', signout:'Sign out', slogan:'The Digital Identity of Everything.', count:'Your objects', recent:'Recently added', empty:'You have no objects yet.', addFirst:'Add your first object', search:'Search by name or model', all:'All categories', none:'No results.', name:'Object name', category:'Category', maker:'Manufacturer', model:'Model', serial:'Serial number (optional)', save:'Create passport', registered:'Registered', history:'History', addEvent:'Add event', type:'Type', details:'Details', date:'Date', publish:'Make passport public', unpublish:'Make passport private', share:'Share link', copied:'Link copied', transfer:'Transfer ownership', recipient:'New owner email', send:'Send request', cancel:'Cancel request', pending:'Waiting for', incoming:'Incoming ownership requests', accept:'Accept', reject:'Reject', sure:'Confirm this action?', retry:'Try again', failed:'Something went wrong', notfound:'This passport does not exist or is not public.', setup:'Supabase is not connected. Add the URL and publishable key to config.js.', del:'Request account deletion', delDone:'Deletion request recorded.', sent:'Done', unknown:'Not available',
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

const reportForm = publicId => h('details', { class: 'card' }, h('summary', {}, t.report), form(async v => { await rpc('report_passport', { p_public_id: publicId, p_reason: v.reason }); toast(t.reported); }, t.send, field(t.reason, { name: 'reason', required: true, minlength: 5, maxlength: 1000, rows: 3 }, 'textarea')));

function ticketCard(x, staff) {
  const msgs = [...x.ticket_messages].sort((a, b) => a.created_at.localeCompare(b.created_at));
  return h('div', { class: 'card' }, h('strong', { dir: 'auto' }, x.subject), ' ', h('span', { class: 'badge' }, t.st[x.status]),
    msgs.map(m => h('p', { dir: 'auto' }, h('span', { class: 'muted' }, (m.from_staff ? t.team : t.you) + ': '), m.body)),
    x.status === 'closed' ? null : [form(async v => { await rpc('reply_ticket', { p_ticket: x.id, p_body: v.body }); route(); }, t.reply, field(t.message, { name: 'body', required: true, maxlength: 2000, rows: 2 }, 'textarea')),
      staff ? action(t.close, async () => { await rpc('reply_ticket', { p_ticket: x.id, p_body: '✓', p_close: true }); route(); }, { ask: true }) : null]);
}

const views = {
  reset() {
    return [h('h1', {}, t.newPass), form(async ({ password }) => {
      await api('').catch(() => {}); // refreshes an expiring session
      await http('/auth/v1/user', { method: 'PUT', body: { password } });
      toast(t.sent); location.hash = '#/';
    }, t.savePass, field(t.newPass, { name: 'password', type: 'password', required: true, minlength: 8, autocomplete: 'new-password' }))];
  },
  async support() {
    const mine = await api(`support_tickets?user_id=eq.${encodeURIComponent(session.user.id)}&select=*,ticket_messages(*)&order=updated_at.desc`);
    return [h('h1', {}, t.support), form(async v => { await rpc('create_ticket', { p_subject: v.subject, p_body: v.body }); toast(t.sent); route(); }, t.send,
      field(t.subject, { name: 'subject', required: true, minlength: 3, maxlength: 120 }), field(t.message, { name: 'body', required: true, maxlength: 2000, rows: 4 }, 'textarea')),
      h('h2', {}, t.tickets), mine.length ? mine.map(x => ticketCard(x, false)) : h('p', { class: 'empty' }, t.nothing)];
  },
  async admin() {
    const perms = await rpc('my_permissions', {});
    const can = p => perms.includes(p);
    if (!perms.length) return [h('p', { class: 'empty' }, t.notfound)];
    const none = () => h('p', { class: 'muted' }, t.nothing);
    const out = [h('h1', {}, t.admin)];
    if (can('passport.review')) {
      const reports = await api('reports?status=eq.open&select=*,objects(name,public_id)&order=created_at.asc');
      const act = (id, dismiss, suspend) => async () => { await rpc('resolve_report', { p_report: id, p_dismiss: dismiss, p_suspend: suspend }); route(); };
      out.push(h('h2', {}, t.reports), reports.length ? reports.map(r => h('div', { class: 'card' }, h('strong', { dir: 'auto' }, r.objects?.name || t.unknown), h('div', { class: 'muted mono' }, r.objects?.public_id || ''), h('p', { dir: 'auto' }, r.reason),
        h('div', { class: 'row' }, action(t.resolve, act(r.id, false, false), { ask: true }), action(t.suspendItem, act(r.id, false, true), { ask: true }), action(t.dismiss, act(r.id, true, false), { ask: true })))) : none());
    }
    if (can('support.handle')) {
      const tickets = await api('support_tickets?status=neq.closed&select=*,ticket_messages(*)&order=updated_at.asc&limit=50');
      out.push(h('h2', {}, t.tickets), tickets.length ? tickets.map(x => ticketCard(x, true)) : none());
    }
    if (can('user.manage')) {
      const list = h('div', {});
      const load = async (q = '') => {
        const users = await rpc('admin_users', { p_search: q });
        list.replaceChildren(...users.map(u => {
          const self = u.id === session.user.id, staff = u.roles.length > 0;
          return h('div', { class: 'card' }, h('div', { class: 'mono' }, u.email), h('div', { class: 'muted' }, u.roles.map(r => t.rl[r] || r).join(' · ')), h('div', { class: 'row' },
            self || staff ? null : action(u.suspended ? t.unsuspend : t.suspend, async () => { await rpc('set_suspended', { p_user: u.id, p_suspended: !u.suspended }); await load(q); }, { ask: true }),
            self || !can('role.manage') ? null : ['moderator', 'customer_support'].map(r => { const on = u.roles.includes(r); return action((on ? '− ' : '+ ') + t.rl[r], async () => { await rpc('set_staff_role', { p_user: u.id, p_role: r, p_on: !on }); await load(q); }, { ask: true }); })));
        }));
      };
      await load();
      out.push(h('h2', {}, t.users), form(v => load(v.q), t.search, field(t.email, { name: 'q', dir: 'ltr' })), list);
    }
    return out;
  },
  auth() {
    let mode = 'in';
    const submit = async ({ email, password }) => {
      if (mode === 'up') { const r = await http('/auth/v1/signup?redirect_to=' + encodeURIComponent(location.href.split('#')[0]), { method: 'POST', auth: false, body: { email, password } }); if (!r.access_token) return toast(t.confirm); setSession(r); }
      else setSession(await http('/auth/v1/token?grant_type=password', { method: 'POST', auth: false, body: { email, password } }));
      location.hash = '#/'; route();
    };
    const f = form(submit, t.signin, field(t.email, { name: 'email', type: 'email', required: true, autocomplete: 'email' }), field(t.password, { name: 'password', type: 'password', required: true, minlength: 8, autocomplete: 'current-password' }));
    const swap = h('button', { type: 'button', class: 'ghost', onclick: () => { mode = mode === 'in' ? 'up' : 'in'; f.querySelector('[type=submit]').textContent = mode === 'in' ? t.signin : t.signup; swap.textContent = mode === 'in' ? t.signup : t.signin; } }, t.signup);
    const forgot = action(t.forgot, async () => {
      const email = f.querySelector('[name=email]');
      if (!email.reportValidity()) return void (forgot.disabled = false);
      await http('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.href.split('#')[0]), { method: 'POST', auth: false, body: { email: email.value } });
      toast(t.resetSent); forgot.disabled = false;
    });
    return [h('h1', {}, t.slogan), f, h('div', { class: 'row' }, swap, forgot)];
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
    return [h('h1', { dir: 'auto' }, d.name), h('div', { class: 'card' }, h('div', { class: 'mono' }, d.public_id), h('div', {}, `${t.maker}: ${d.manufacturer || t.unknown}`), h('div', {}, `${t.model}: ${d.model || t.unknown}`), d.serial_masked ? h('div', { class: 'mono' }, d.serial_masked) : null), h('h2', {}, t.history), events(d.events), session ? reportForm(d.public_id) : h('a', { class: 'btn ghost', href: '#/' }, t.loginToReport)];
  },
  account() {
    const adminLink = h('a', { class: 'btn', href: '#/admin', hidden: true }, t.admin);
    rpc('my_permissions', {}).then(p => { adminLink.hidden = !p.length; }).catch(() => {});
    return [h('h1', {}, t.account), h('div', { class: 'card mono' }, session.user?.email || ''), adminLink, h('div', { class: 'row' },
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
  nav.replaceChildren(...[['home','#/'],['objects','#/objects'],['add','#/add'],['support','#/support'],['account','#/account']].map(([k, href]) => h('a', { href, 'aria-current': k === name && 'page' }, t[k])));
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
/* Email links (confirm, password reset) come back with tokens in the URL fragment. */
async function consumeEmailLink() {
  const q = new URLSearchParams(location.hash.slice(1));
  const clear = hash => history.replaceState(null, '', location.pathname + location.search + hash);
  if (q.get('error')) { clear('#/'); toast(t.badLink); return; }
  if (!q.get('access_token')) return;
  clear('#/'); // drop tokens from the address bar and history
  try {
    const tokens = { access_token: q.get('access_token'), refresh_token: q.get('refresh_token'), expires_in: Number(q.get('expires_in')) };
    setSession(tokens);
    const user = await http('/auth/v1/user');
    setSession({ ...tokens, user });
    if (q.get('type') === 'recovery') clear('#/reset');
  } catch { setSession(null); toast(t.badLink); }
}
addEventListener('hashchange', async () => { await consumeEmailLink(); route(); });
consumeEmailLink().then(route);
