import { qrMatrix } from './qr.js';
import { dashboards } from './dash.js';

const cfg = window.OBJECT_OS || {};
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
let lang = store.get('lang') || 'ar';
let session = null;
try { session = JSON.parse(store.get('session')); } catch {}

const T = {
ar: { statusCol:'الحالة', photo:'صورة المنتج (اختياري)', changePhoto:'تغيير الصورة', addPhoto:'إضافة صورة', badImage:'تعذر قراءة الصورة.', photoFail:'أُنشئ الجواز لكن تعذر رفع الصورة. أضفها من صفحة الجواز.', fullHistory:'السجل الكامل', back:'رجوع', business:'لوحة الشركات', overview:'نظرة عامة', verification:'طلبات التحقق', company:'سجّل منشأتك', companyName:'اسم المنشأة', companyType:'نوع المنشأة', register:'إرسال للتحقق', types:{business:'شركة',manufacturer:'مصنع',retailer:'متجر',service_center:'مركز صيانة'}, os:{pending:'بانتظار المراجعة',verified:'موثقة',rejected:'مرفوضة',suspended:'موقوفة'}, issue:'إصدار جواز منتج', issued:'الجوازات الصادرة', delivered:'سُلّمت لمالك', inStock:'لم تُسلّم', deliverHint:'افتح الجواز وانقل ملكيته لبريد المشتري.', centerSoon:'أدوات مركز الصيانة لم تُبنَ بعد.', reason:'سبب القرار (5 أحرف على الأقل)', approve:'قبول', rejectOrg:'رفض', sUsers:'المستخدمون', sObjects:'المنتجات', sActive:'جوازات نشطة', sCompanies:'الشركات', sCenters:'مراكز الصيانة', sPending:'طلبات تحقق', sReports:'بلاغات مفتوحة', sToday:'أحداث اليوم', hero:'أغراضك. متصلة دائماً.', verified:'موثق', active:'نشط', suspended:'موقوف', publicN:'عامة', seeAll:'عرض الكل', allChip:'الكل', copyId:'نسخ المعرف', idCopied:'نُسخ المعرف', qrHint:'اجعل الجواز عاماً ليظهر رمز QR.', qrLabel:'رمز QR لرابط الجواز', passport:'جواز المنتج', serialNo:'الرقم التسلسلي', forgot:'نسيت كلمة المرور؟', resetSent:'إذا كان البريد مسجلاً فسيصلك رابط لتغيير كلمة المرور.', newPass:'كلمة المرور الجديدة', savePass:'حفظ كلمة المرور', badLink:'الرابط غير صالح أو انتهت مدته.', support:'تواصل معنا', admin:'الإشراف', subject:'الموضوع', message:'رسالتك', newMsg:'رسالة جديدة', reply:'رد', close:'إغلاق', team:'فريق الدعم', you:'المستخدم', report:'إبلاغ عن هذا المنتج', reason:'سبب البلاغ', reported:'وصلنا بلاغك', reports:'البلاغات', tickets:'رسائل الدعم', users:'المستخدمون', resolve:'تمت المعالجة', dismiss:'رفض البلاغ', suspendItem:'إيقاف الجواز', suspend:'إيقاف الحساب', unsuspend:'تفعيل الحساب', nothing:'لا يوجد شيء.', loginToReport:'سجّل الدخول للإبلاغ', st:{open:'مفتوحة',answered:'تم الرد',closed:'مغلقة'}, rl:{super_admin:'المشرف العام',admin:'مدير',moderator:'مشرف',customer_support:'دعم العملاء',verification_officer:'مسؤول تحقق'}, home:'الرئيسية', objects:'ممتلكاتي', add:'إضافة', account:'حسابي', signin:'تسجيل الدخول', signup:'إنشاء حساب', email:'البريد الإلكتروني', password:'كلمة المرور (8 أحرف على الأقل)', confirm:'تحقق من بريدك لتأكيد الحساب ثم سجّل الدخول.', signout:'تسجيل الخروج', slogan:'الهوية الرقمية لكل شيء', count:'عدد ممتلكاتك', recent:'آخر الإضافات', empty:'ما عندك ممتلكات بعد.', addFirst:'أضف أول منتج', search:'ابحث بالاسم أو الموديل', all:'كل التصنيفات', none:'لا توجد نتائج.', name:'اسم المنتج', category:'التصنيف', maker:'الشركة المصنعة', model:'الموديل', serial:'الرقم التسلسلي (اختياري)', save:'إنشاء الجواز', registered:'تاريخ التسجيل', history:'سجل الأحداث', addEvent:'إضافة حدث', type:'النوع', details:'التفاصيل', date:'التاريخ', publish:'اجعل الجواز عاماً', unpublish:'اجعل الجواز خاصاً', share:'مشاركة الرابط', copied:'نُسخ الرابط', transfer:'نقل الملكية', recipient:'بريد المالك الجديد', send:'إرسال الطلب', cancel:'إلغاء الطلب', pending:'بانتظار قبول', incoming:'طلبات ملكية واردة', accept:'قبول', reject:'رفض', sure:'تأكيد العملية؟', retry:'إعادة المحاولة', failed:'تعذر إكمال العملية', notfound:'الجواز غير موجود أو غير متاح للعامة.', setup:'لم يتم ربط Supabase بعد. ضع الرابط والمفتاح العام في config.js.', del:'طلب حذف الحساب', delDone:'سُجّل طلب الحذف.', sent:'تم', unknown:'غير متوفر',
 ev:{registered:'تسجيل',purchase:'شراء',repair:'إصلاح',inspection:'فحص',maintenance:'صيانة',ownership_transfer:'نقل ملكية',warranty:'ضمان',note:'ملاحظة',correction:'تصحيح',verification:'تحقق'},
 lv:{owner_submitted:'أدخله المالك',document_submitted:'مستند مرفوع',document_verified:'مستند موثق',business_verified:'موثق من منشأة',manufacturer_verified:'موثق من المصنع',service_verified:'موثق من مركز صيانة',unverified:'غير موثق',disputed:'متنازع عليه'} },
en: { statusCol:'Status', photo:'Product photo (optional)', changePhoto:'Change photo', addPhoto:'Add photo', badImage:'Could not read this image.', photoFail:'Passport created, but the photo upload failed. Add it from the passport page.', fullHistory:'Full history', back:'Back', business:'Business', overview:'Overview', verification:'Verification', company:'Register your organization', companyName:'Organization name', companyType:'Type', register:'Send for review', types:{business:'Company',manufacturer:'Manufacturer',retailer:'Store',service_center:'Service center'}, os:{pending:'Pending review',verified:'Verified',rejected:'Rejected',suspended:'Suspended'}, issue:'Issue a product passport', issued:'Issued passports', delivered:'Delivered to owner', inStock:'Not delivered', deliverHint:'Open the passport and transfer it to the buyer email.', centerSoon:'Service center tools are not built yet.', reason:'Decision reason (5+ characters)', approve:'Approve', rejectOrg:'Reject', sUsers:'Users', sObjects:'Objects', sActive:'Active passports', sCompanies:'Companies', sCenters:'Service centers', sPending:'Pending reviews', sReports:'Open reports', sToday:'Events today', hero:'Your objects. Connected forever.', verified:'Verified', active:'Active', suspended:'Suspended', publicN:'Public', seeAll:'See all', allChip:'All', copyId:'Copy ID', idCopied:'ID copied', qrHint:'Make the passport public to get its QR code.', qrLabel:'QR code of the passport link', passport:'Product passport', serialNo:'Serial number', forgot:'Forgot password?', resetSent:'If this email is registered, a reset link is on its way.', newPass:'New password', savePass:'Save password', badLink:'This link is invalid or has expired.', support:'Contact us', admin:'Moderation', subject:'Subject', message:'Your message', newMsg:'New message', reply:'Reply', close:'Close', team:'Support team', you:'User', report:'Report this item', reason:'Reason', reported:'Report received', reports:'Reports', tickets:'Support messages', users:'Users', resolve:'Mark handled', dismiss:'Dismiss', suspendItem:'Suspend passport', suspend:'Suspend account', unsuspend:'Restore account', nothing:'Nothing here.', loginToReport:'Sign in to report', st:{open:'Open',answered:'Answered',closed:'Closed'}, rl:{super_admin:'Super admin',admin:'Admin',moderator:'Moderator',customer_support:'Support',verification_officer:'Verification officer'}, home:'Home', objects:'My Objects', add:'Add', account:'Account', signin:'Sign in', signup:'Create account', email:'Email', password:'Password (8+ characters)', confirm:'Confirm your email, then sign in.', signout:'Sign out', slogan:'The Digital Identity of Everything.', count:'Your objects', recent:'Recently added', empty:'You have no objects yet.', addFirst:'Add your first object', search:'Search by name or model', all:'All categories', none:'No results.', name:'Object name', category:'Category', maker:'Manufacturer', model:'Model', serial:'Serial number (optional)', save:'Create passport', registered:'Registered', history:'History', addEvent:'Add event', type:'Type', details:'Details', date:'Date', publish:'Make passport public', unpublish:'Make passport private', share:'Share link', copied:'Link copied', transfer:'Transfer ownership', recipient:'New owner email', send:'Send request', cancel:'Cancel request', pending:'Waiting for', incoming:'Incoming ownership requests', accept:'Accept', reject:'Reject', sure:'Confirm this action?', retry:'Try again', failed:'Something went wrong', notfound:'This passport does not exist or is not public.', setup:'Supabase is not connected. Add the URL and publishable key to config.js.', del:'Request account deletion', delDone:'Deletion request recorded.', sent:'Done', unknown:'Not available',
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
  const res = await fetch(cfg.url + path, { method, headers: { apikey: cfg.anonKey, 'Content-Type': body instanceof Blob ? body.type : 'application/json', Authorization: 'Bearer ' + (auth && session ? session.access_token : cfg.anonKey) }, body: body instanceof Blob ? body : body && JSON.stringify(body) });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(data?.message || data?.msg || data?.error_description || res.statusText), { status: res.status });
  return data;
}
let refreshing;
async function api(path, opts) {
  return authed('/rest/v1/' + path, opts);
}
async function authed(path, opts) {
  if (session && session.expires_at - 60 < Date.now() / 1000) {
    refreshing ||= http('/auth/v1/token?grant_type=refresh_token', { method: 'POST', auth: false, body: { refresh_token: session.refresh_token } })
      .then(setSession, e => { if (e.status === 400 || e.status === 401) { setSession(null); route(); } throw e; }).finally(() => refreshing = null);
    await refreshing;
  }
  return http(path, opts);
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
/* Small line icons, static markup only. */
const ICONS = {
  home:'M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10', objects:'M12 3 4 7v10l8 4 8-4V7l-8-4ZM4 7l8 4 8-4M12 11v10', add:'M12 5v14M5 12h14', support:'M4 5h16v11H9l-5 4V5Z', account:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c1-4 4-6 8-6s7 2 8 6',
  phones:'M7 3h10v18H7V3Zm4 15h2', vehicles:'M3 16v-4l2-5h14l2 5v4H3Zm2-4h14M6 16v3M18 16v3', furniture:'M5 11V6h14v5M3 11h18v6H3v-6Zm2 6v3m14-3v3', appliances:'M6 3h12v18H6V3Zm0 5h12M12 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z', valuables:'M6 4h12l3 5-9 11L3 9l3-5ZM3 9h18', tools:'M14 6a4 4 0 0 1 5-2l-3 3 1 3 3-1 1-1a4 4 0 0 1-6 4l-8 8-3-3 8-8a4 4 0 0 1 2-3Z',
  shield:'M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Zm-3 9 2 2 4-4', back:'M9 6l6 6-6 6', business:'M4 21V5l8-2v18M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M3 21h18', chart:'M4 20V4M4 20h16M7 15l4-4 3 3 5-6', users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21c1-4 3-6 7-6s6 2 7 6M16 3a4 4 0 0 1 0 8M18 15c2 1 3 3 4 6', globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18', cart:'M3 4h3l2 11h10l3-8H7M9 20h.01M17 20h.01', swap:'M4 8h14l-4-4M20 16H6l4 4', note:'M6 3h9l4 4v14H6V3Zm3 9h6M9 16h6',
};
const EVENT_ICON = { registered:'objects', purchase:'cart', repair:'tools', maintenance:'tools', inspection:'shield', verification:'shield', ownership_transfer:'swap', warranty:'shield', note:'note', correction:'note' };
function svg(d, attrs) {
  const NS = 'http://www.w3.org/2000/svg', el = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  path.setAttribute('d', d); el.append(path); return el;
}
const icon = name => svg(ICONS[name] || ICONS.objects, { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' });
function qrCode(text) {
  const m = qrMatrix(text), n = m.length;
  const d = m.map((row, y) => row.map((on, x) => on ? `M${x + 4} ${y + 4}h1v1h-1z` : '').join('')).join('');
  return svg(d, { viewBox: `0 0 ${n + 8} ${n + 8}`, class: 'qr', role: 'img', 'aria-label': t.qrLabel });
}
const isVerified = level => level !== 'unverified' && level.endsWith('verified');
const status = o => o.status === 'suspended' ? h('span', { class: 'badge bad' }, t.suspended) : (o.object_events || []).some(e => isVerified(e.verification_level)) ? h('span', { class: 'badge ok' }, icon('shield'), t.verified) : h('span', { class: 'badge info' }, t.active);
/* Photos: downscaled in the browser (which also drops EXIF/location), stored in a private bucket. */
const BUCKET = 'object-photos';
async function toJpeg(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  try { img.src = url; await img.decode(); } catch { throw new Error(t.badImage); } finally { URL.revokeObjectURL(url); }
  const k = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error(t.badImage)), 'image/jpeg', .82));
}
async function uploadPhoto(objectId, file, previous) {
  const path = `${objectId}/${crypto.randomUUID()}.jpg`;
  await authed(`/storage/v1/object/${BUCKET}/${path}`, { method: 'POST', body: await toJpeg(file) });
  await rpc('set_photo', { p_object: objectId, p_path: path });
  if (previous) await authed(`/storage/v1/object/${BUCKET}`, { method: 'DELETE', body: { prefixes: [previous] } }).catch(() => {});
}
async function signPhotos(objects) {
  const paths = objects.map(o => o.photo_path).filter(Boolean);
  if (!paths.length) return {};
  const list = await authed(`/storage/v1/object/sign/${BUCKET}`, { method: 'POST', body: { expiresIn: 3600, paths } }).catch(() => []);
  return Object.fromEntries(list.filter(x => x.signedURL).map(x => [x.path, cfg.url + '/storage/v1' + x.signedURL]));
}
const thumb = (o, cats, urls, cls = '') => h('span', { class: 'thumb ' + cls }, urls[o.photo_path] ? h('img', { src: urls[o.photo_path], alt: '', loading: 'lazy' }) : icon(cats.find(c => c.id === o.category_id)?.key));
const photoInput = attrs => h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp,image/heic', ...attrs });
const backLink = href => h('a', { class: 'back', href }, icon('back'), t.back);

const card = (o, cats, urls = {}) => h('a', { class: 'card item', href: '#/object/' + o.id }, thumb(o, cats, urls),
  h('span', { class: 'grow' }, h('strong', { dir: 'auto' }, o.name), h('span', { class: 'muted mono' }, '#' + o.public_id), status(o)));
const listObjects = () => Promise.all([api('objects?select=*,object_events(verification_level)&order=created_at.desc'), api('object_categories?select=*')]);
const info = rows => h('dl', { class: 'card info' }, rows.filter(r => r[1]).map(([k, v, mono]) => h('div', {}, h('dt', {}, k), h('dd', { class: mono ? 'mono' : '', dir: mono ? 'ltr' : 'auto' }, v))));
const idCard = publicId => h('div', { class: 'card idcard' }, h('span', { class: 'grow' }, h('span', { class: 'muted' }, 'OBJECT ID'), h('strong', { class: 'mono' }, publicId)), action(t.copyId, async () => { await navigator.clipboard.writeText(publicId); toast(t.idCopied); document.querySelectorAll('.idcard button').forEach(b => b.disabled = false); }));
const emptyState = () => h('div', { class: 'card empty' }, h('p', {}, t.empty), h('a', { class: 'btn', href: '#/add' }, t.addFirst));
const events = list => h('ul', { class: 'timeline' }, list.map(e => { const type = e.event_type || e.type; return h('li', {}, h('span', { class: 'dot' }, icon(EVENT_ICON[type])), h('div', { class: 'grow' },
  h('strong', {}, t.ev[type]), h('div', { class: 'muted' }, e.occurred_on || e.date), e.description ? h('div', { dir: 'auto' }, e.description) : null), badge(e.verification_level || e.level)); }));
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
    const [[objects, cats], incoming] = await Promise.all([listObjects(), rpc('incoming_transfers', {})]);
    const urls = await signPhotos(objects);
    const stat = (name, n, label) => h('div', { class: 'card stat' }, icon(name), h('strong', {}, String(n)), h('span', { class: 'muted' }, label));
    return [h('div', { class: 'hero' }, h('h1', {}, t.hero)),
      h('div', { class: 'stats' }, stat('objects', objects.length, t.objects), stat('shield', objects.filter(o => (o.object_events || []).some(e => isVerified(e.verification_level))).length, t.verified), stat('globe', objects.filter(o => o.is_public).length, t.publicN)),
      h('a', { class: 'btn primary wide', href: '#/add' }, icon('add'), t.add),
      incoming.length ? [h('h2', {}, t.incoming), incoming.map(x => h('div', { class: 'card' }, h('strong', {}, x.object_name), h('div', { class: 'muted mono' }, x.public_id), h('div', { class: 'row' },
        action(t.accept, async () => { await rpc('decide_transfer', { p_transfer: x.id, p_accept: true }); route(); }, { ghost: false, ask: true }),
        action(t.reject, async () => { await rpc('decide_transfer', { p_transfer: x.id, p_accept: false }); route(); }, { ask: true }))))] : null,
      objects.length ? [h('div', { class: 'section' }, h('h2', {}, t.recent), h('a', { href: '#/objects' }, t.seeAll)), objects.slice(0, 3).map(o => card(o, cats, urls))] : emptyState()];
  },
  async objects() {
    const [objects, cats] = await listObjects();
    if (!objects.length) return [h('h1', {}, t.objects), emptyState()];
    const urls = await signPhotos(objects);
    let category = '';
    const list = h('div', { class: 'grid' }), q = h('input', { type: 'search', 'aria-label': t.search, placeholder: t.search });
    const draw = () => { const s = q.value.trim().toLowerCase(); const found = objects.filter(o => (!category || o.category_id === category) && `${o.name} ${o.manufacturer_name || ''} ${o.model_name || ''}`.toLowerCase().includes(s)); list.replaceChildren(...(found.length ? found.map(o => card(o, cats, urls)) : [h('p', { class: 'empty' }, t.none)])); };
    const chips = h('div', { class: 'chips', role: 'group', 'aria-label': t.category }, [{ id: '', name_ar: t.allChip, name_en: t.allChip }, ...cats].map(x => h('button', { type: 'button', 'aria-pressed': String(x.id === ''), onclick: e => { category = x.id; for (const b of chips.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); draw(); } }, x['name_' + lang])));
    q.addEventListener('input', draw); draw();
    return [h('h1', {}, t.objects), q, chips, list];
  },
  async add() {
    const cats = await api('object_categories?select=*');
    return [h('h1', {}, t.add), form(async v => {
      if (v.photo?.size) await toJpeg(v.photo); // fail early on an unreadable image
      const id = await rpc('create_object', { p_name: v.name, p_category: v.category, p_manufacturer: v.maker || null, p_model: v.model || null, p_serial: v.serial || null }); if (v.photo?.size) await uploadPhoto(id, v.photo).catch(() => toast(t.photoFail)); location.hash = '#/object/' + id; }, t.save,
      field(t.name, { name: 'name', required: true, maxlength: 120 }), h('label', {}, t.photo, photoInput({ name: 'photo' })), h('fieldset', {}, h('legend', {}, t.category), h('div', { class: 'tiles' }, cats.map((x, i) => h('label', { class: 'tile' }, h('input', { type: 'radio', name: 'category', value: x.key, checked: i === 0 }), icon(x.key), h('span', {}, x['name_' + lang]))))),
      field(t.maker, { name: 'maker', maxlength: 120 }), field(t.model, { name: 'model', maxlength: 120 }), field(t.serial, { name: 'serial', minlength: 3, maxlength: 100, dir: 'ltr' }))];
  },
  async object(id) {
    const q = encodeURIComponent(id);
    const [cats, rows, transfers] = await Promise.all([api('object_categories?select=*'), api(`objects?id=eq.${q}&select=*,identifiers(kind,value),object_events(*)&object_events.order=occurred_on.desc,created_at.desc`), api(`ownership_transfers?object_id=eq.${q}&status=eq.pending&select=*`)]);
    const o = rows[0];
    if (!o) return [h('p', { class: 'empty' }, t.notfound)];
    const link = location.href.split('#')[0] + '#/p/' + o.public_id;
    const pending = transfers.find(x => new Date(x.expires_at) > new Date());
    const category = cats.find(c => c.id === o.category_id);
    const urls = await signPhotos([o]);
    const picker = photoInput({ hidden: true, onchange: async e => { const file = e.target.files[0]; if (!file) return; toast('…'); try { await uploadPhoto(o.id, file, o.photo_path); route(); } catch (err) { toast(t.failed + ': ' + err.message); } } });
    return [backLink('#/objects'), h('div', { class: 'head' }, thumb(o, cats, urls, 'big'), h('div', {}, h('h1', { dir: 'auto' }, o.name), h('div', { class: 'muted' }, o.manufacturer_name || ''), status(o), h('button', { type: 'button', class: 'link', onclick: () => picker.click() }, o.photo_path ? t.changePhoto : t.addPhoto), picker)),
      idCard(o.public_id),
      h('div', { class: 'card qrbox' }, o.is_public && o.status === 'active' ? qrCode(link) : h('p', { class: 'muted' }, t.qrHint)),
      info([[t.maker, o.manufacturer_name || t.unknown], [t.model, o.model_name || t.unknown], [t.category, category?.['name_' + lang]], ...o.identifiers.map(i => [t.serialNo, i.value, true]), [t.registered, o.created_at.slice(0, 10), true]]),
      h('div', { class: 'row' }, action(o.is_public ? t.unpublish : t.publish, async () => { await rpc('set_visibility', { p_object: o.id, p_public: !o.is_public }); route(); }, { ghost: false, ask: !o.is_public }),
        o.is_public ? action(t.share, async () => { if (navigator.share) await navigator.share({ url: link }).catch(() => {}); else { await navigator.clipboard.writeText(link); toast(t.copied); } document.querySelectorAll('button:disabled').forEach(b => b.disabled = false); }) : null),
      h('div', { class: 'section' }, h('h2', {}, t.history), h('a', { href: '#/history/' + o.id }, t.fullHistory)), events(o.object_events.slice(0, 3)),
      h('h2', {}, t.transfer), pending ? h('div', { class: 'card' }, `${t.pending}: ${pending.to_email} `, action(t.cancel, async () => { await rpc('cancel_transfer', { p_transfer: pending.id }); route(); }, { ask: true }))
        : form(async v => { if (!confirm(t.sure)) return; await rpc('request_transfer', { p_object: o.id, p_email: v.email }); route(); }, t.send, field(t.recipient, { name: 'email', type: 'email', required: true }))];
  },
  async history(id) {
    const q = encodeURIComponent(id);
    const [o] = await api(`objects?id=eq.${q}&select=id,name,object_events(*)&object_events.order=occurred_on.desc,created_at.desc`);
    if (!o) return [h('p', { class: 'empty' }, t.notfound)];
    const today = new Date().toLocaleDateString('en-CA');
    return [backLink('#/object/' + o.id), h('h1', {}, t.history), h('p', { class: 'muted', dir: 'auto' }, o.name), events(o.object_events),
      h('h2', {}, t.addEvent), form(async v => { await rpc('add_event', { p_object: o.id, p_type: v.type, p_description: v.details, p_date: v.date }); toast(t.sent); route(); }, t.addEvent,
        h('label', {}, t.type, h('select', { name: 'type' }, ['purchase','repair','maintenance','inspection','note'].map(k => h('option', { value: k }, t.ev[k])))),
        field(t.date, { name: 'date', type: 'date', required: true, value: today, max: today }), field(t.details, { name: 'details', maxlength: 2000, rows: 3 }, 'textarea'))];
  },
  async p(publicId) {
    const d = await http('/rest/v1/rpc/public_passport', { method: 'POST', auth: false, body: { p_public_id: publicId } });
    if (!d) return [h('p', { class: 'empty' }, t.notfound)];
    return [h('div', { class: 'passport' }, h('div', { class: 'muted' }, t.passport), h('h1', { dir: 'auto' }, d.name), idCard(d.public_id),
        info([[t.maker, d.manufacturer || t.unknown], [t.model, d.model || t.unknown], [t.serialNo, d.serial_masked, true]])),
      h('h2', {}, t.history), events(d.events), session ? reportForm(d.public_id) : h('a', { class: 'btn ghost', href: '#/' }, t.loginToReport)];
  },
  account() {
    const adminLink = h('a', { class: 'btn wide', href: '#/admin', hidden: true }, icon('shield'), t.admin);
    rpc('my_permissions', {}).then(p => { adminLink.hidden = !p.length; }).catch(() => {});
    return [h('h1', {}, t.account), h('div', { class: 'card mono' }, session.user?.email || ''), h('a', { class: 'btn ghost wide', href: '#/business' }, icon('business'), t.business), adminLink, h('div', { class: 'stack' },
      action(t.del, async () => { await rpc('request_account_deletion', {}); toast(t.delDone); }, { ask: true }),
      action(t.signout, async () => { await http('/auth/v1/logout?scope=local', { method: 'POST' }).catch(() => {}); setSession(null); location.hash = '#/'; route(); }, { ghost: false }))];
  },
};

Object.assign(views, dashboards(() => ({ t, lang, h, api, rpc, form, field, action, toast, route, icon, ticketCard, session })));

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
  document.body.dataset.view = name;
  const nav = document.getElementById('nav');
  nav.hidden = !session;
  nav.replaceChildren(...[['home','#/'],['objects','#/objects'],['add','#/add'],['support','#/support'],['account','#/account']].map(([k, href]) => h('a', { href, class: k === 'add' ? 'fab' : '', 'aria-current': k === name && 'page' }, icon(k), h('span', {}, t[k]))));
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
