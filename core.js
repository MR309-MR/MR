const SB_URL='https://damkknghjxxojdvshbmu.supabase.co',SB_KEY='sb_publishable_JW9GOUdLAwx-Ss1jHZHeZQ_rN0Lq23k';
const pingReport=row=>{try{fetch(SB_URL+'/functions/v1/notify_report',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(row)}).catch(()=>{})}catch(e){}};
const shareUrl=(k,id)=>SB_URL+'/functions/v1/share?'+k+'='+id;
// نصوص سياسة الخصوصية وشروط الاستخدام (نفس النص منشور في docs/privacy.html و docs/terms.html)
// تنبيه: هذا نموذج جيد للبداية، ويُستحسن مراجعته قانونيًا قبل النشر الرسمي.
const LEGAL = {
  privacy: ['سياسة الخصوصية', [
    'آخر تحديث: ديسمبر 2026.',
    'البيانات التي نجمعها: البريد الإلكتروني وكلمة المرور (مشفّرة لدى مزوّد المصادقة)، واسم العرض واسم الكاتب والنبذة، والروايات والفصول والصور التي ترفعها، والتعليقات والتقييمات والإعجابات والمفضلة والمتابعات، وتقدّمك في القراءة، والبلاغات التي ترسلها، وقائمة المستخدمين الذين حظرتهم.',
    'للإحصاء: نعدّ الزيارات اليومية برقم عشوائي للجهاز والمصدر (مثل تيك توك)، بدون اسمك أو عنوانك.',
    'لا نجمع موقعك ولا جهات اتصالك، ولا نستخدم أي أدوات تتبّع إعلاني، ولا نبيع بياناتك أو نشاركها مع معلنين.',
    'نستخدم البيانات فقط لتشغيل المنصة: إنشاء حسابك، وعرض أعمالك المنشورة، وحفظ تقدمك، وحساب الإحصائيات الحقيقية، وحماية المجتمع من المحتوى المخالف.',
    'ما يظهر للآخرين: اسمك ككاتب ونبذتك وأعمالك المنشورة وتعليقاتك. أما المسودات والبلاغات فلا يطّلع عليها إلا فريق الإدارة المخوّل.',
    'التخزين: تُحفظ البيانات لدى مزوّد قاعدة البيانات Supabase بقواعد وصول تمنع أي مستخدم من رؤية بيانات غيره الخاصة.',
    'حذف الحساب: من صفحة «حسابي» ← «حذف حسابي وبياناتي». يُحذف الحساب فورًا مع رواياتك وفصولك وصورك وتعليقاتك وتقييماتك وتقدّمك وإشعاراتك. تبقى البلاغات التي أرسلتها مجهولة المصدر لأغراض السلامة.',
    'الأطفال: التطبيق غير موجّه لمن هم دون 13 عامًا.',
    'للاستفسارات أو طلبات الخصوصية تواصل مع مالك المنصة عبر بريد الدعم المذكور في صفحة التطبيق على App Store.',
  ]],
  terms: ['شروط الاستخدام', [
    'آخر تحديث: نوفمبر 2026. باستخدامك التطبيق أو إنشاء حساب فأنت توافق على هذه الشروط.',
    'لا تسامح مطلقًا مع المحتوى المسيء أو المستخدمين المسيئين. يُمنع: المحتوى الجنسي الصريح، وأي محتوى جنسي يتعلق بقاصرين، والاستغلال والإساءة، والكراهية والتحريض والتهديد، وكل ما يخالف القانون، وانتهاك حقوق النشر، والسبام.',
    'أنت مسؤول عن المحتوى الذي تنشره، ويجب أن يكون من تأليفك أو تملك حقوق نشره.',
    'تُنشر الروايات مباشرة دون مراجعة مسبقة، والكاتب مسؤول عن محتواه. وللإدارة إيقاف أو حذف أي محتوى مخالف في أي وقت.',
    'تُفلتر التعليقات والأسماء تلقائيًا من الكلمات المحظورة.',
    'يمكنك الإبلاغ عن أي رواية أو فصل أو تعليق أو مستخدم، وحظر أي مستخدم لإخفاء أعماله وتعليقاته عنك فورًا.',
    'تلتزم الإدارة بمراجعة البلاغات خلال 24 ساعة، وإزالة المحتوى المخالف وحظر من نشره.',
    'يحق للإدارة إيقاف أو حذف أي محتوى مخالف وحظر الحسابات المخالفة، ويُوثَّق سبب كل قرار.',
    'يمكنك حذف حسابك في أي وقت من صفحة «حسابي».',
    'يُقدَّم التطبيق «كما هو»، وقد تُحدَّث هذه الشروط ويُعلن عن ذلك داخل التطبيق.',
  ]],
};
const PERMS={view:'عرض كل الروايات',decide:'إيقاف الروايات',notes:'إرجاع الرواية بملاحظات',delete:'حذف الروايات والتعليقات',reports:'معالجة البلاغات',ban:'حظر ومعاقبة المستخدمين',cats:'إدارة التصنيفات',curate:'تنسيق الرئيسية والبانر',stats:'الإحصائيات',audit:'سجل العمليات',filter:'كلمات الفلترة'};
const ST={draft:'مسودة',pending:'غير منشورة',approved:'منشورة',changes:'تحتاج تعديل',rejected:'مرفوضة'};
const ERR={NEED_RIGHTS:'أكّد ملكيتك لحقوق النشر',NEED_COVER:'ارفع الغلاف أولًا',SUSPENDED:'الرواية موقوفة من الإدارة، ما تقدر تنشرها',BLOCKED_CONTENT:'النص يحتوي كلمة محظورة',NEED_DESC:'اكتب نبذة للرواية أولًا',NEED_CHAPTER:'أضف فصلًا واحدًا على الأقل',NEED_REASON:'السبب مطلوب',CONTENT_CHANGED:'الكاتب عدّل النص، راجعه من جديد',NOT_PENDING:'الرواية لم تعد بانتظار المراجعة',NO_PERMISSION:'ليست لديك صلاحية',IS_OWNER:'لا يمكن تنفيذ ذلك على المالك',SELF:'لا يمكنك تنفيذ ذلك على نفسك',LAST_OWNER:'لا يمكن حذف حساب المالك الوحيد',DUPLICATE_BOOK:'عندك رواية بنفس العنوان',TOO_MANY:'أنشأت روايات كثيرة خلال ساعة، انتظر قليلًا','row-level security':'غير مسموح الآن، ربما أنت موقوف مؤقتًا','Invalid login credentials':'البريد أو كلمة المرور غير صحيحة','Email not confirmed':'فعّل بريدك من الرسالة أولًا'};
const IC={home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',lib:'<path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h10"/>',heart:'<path d="M12 20s-7-4.4-9-9.2C1.700 7.600 3.800 4.500 7 4.500c2 0 3.400 1 5 3 1.600-2 3-3 5-3 3.200 0 5.300 3.100 4 6.300-2 4.800-9 9.200-9 9.200z"/>',more:'<rect x="4" y="4" width="6" height="6" rx="1.500"/><rect x="14" y="4" width="6" height="6" rx="1.500"/><rect x="4" y="14" width="6" height="6" rx="1.500"/><rect x="14" y="14" width="6" height="6" rx="1.500"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',bell:'<path d="M6 17V11a6 6 0 0112 0v6l2 2H4z"/><path d="M10 21h4"/>',back:'<path d="M9 5l7 7-7 7"/>',share:'<path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>',mark:'<path d="M6 3h12v18l-6-4-6 4z"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.500 6.500l4 4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>',moon:'<path d="M20 14A8 8 0 019.500 3.500 8.500 8.500 0 1020 14z"/>',next:'<path d="M15 5l-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',out:'<path d="M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4M15 8l4 4-4 4M19 12H9"/>',dots:'<circle cx="12" cy="5" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="12" cy="19" r="1.500"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',ghost:'<path d="M5 21V11a7 7 0 0114 0v10l-3-2-2 2-2-2-2 2-2-2z"/><path d="M9.500 11v.1M14.500 11v.1"/>',atom:'<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',spark:'<path d="M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z"/>',fp:'<path d="M6 10a6 6 0 0112 0v3M9 21c1-2 1-4 1-6a2 2 0 014 0c0 3 0 5-1 7M6 14c0 3-1 5-2 6M18 14c0 3 0 5 1 7"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',mask:'<path d="M4 5h16v7a8 8 0 01-16 0z"/><path d="M8.500 10v.1M15.500 10v.1M9 15c1.500 1.500 4.500 1.500 6 0"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',castle:'<path d="M4 21V8h3V5h2v3h2V5h2v3h2V5h2v3h3v13z"/><path d="M10 21v-5h4v5"/>',brain:'<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V5a2 2 0 00-3-1zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1.500 2.500 6.500 2.500 8 0M9 9v.1M15 9v.1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',check:'<path d="M5 12l5 5 9-10"/>',grid:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 11h16M11 3v8M13 11v10"/>',book:'<path d="M12 6c-2-2-5-2-8-1v14c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v14"/>'};
const $=id=>document.getElementById(id);
const VB='\uE000',BADGE='<svg class="vb" viewBox="0 0 24 24" role="img" aria-label="موثّق"><path fill="#A58BFF" d="M12 1.500l2.600 1.900 3.200-.2 1 3 2.700 1.800-.9 3.100.9 3.100-2.700 1.800-1 3-3.200-.2L12 22.500l-2.600-1.900-3.200.2-1-3-2.700-1.800.9-3.100-.9-3.100 2.700-1.800 1-3 3.200.2z"/><path fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" d="M7.800 12.300l3 3 5.600-6"/></svg>';
function txt(k){if(typeof k!=='string'||!k.includes(VB))return k;const o=[];k.split(VB).forEach((p,i)=>{if(i){const b=document.createElement('span');b.innerHTML=BADGE;b.style.display='contents';o.push(b)}if(p)o.push(p)});return o}
function h(tag,props,...kids){const e=document.createElement(tag);Object.assign(e,props||{});for(const k in props||{})if(k.startsWith('aria-'))e.setAttribute?.(k,props[k]);if((tag==='input'||tag==='textarea')&&props?.placeholder&&!props['aria-label'])e.setAttribute?.('aria-label',props.placeholder);e.append(...kids.flat(2).filter(k=>k!=null&&k!==false).flatMap(txt));return e}
const ic=(n,s=22)=>{const e=document.createElement('span');e.className='ic';e.innerHTML='<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(IC[n]||IC.book)+'</svg>';return e};
const icf=(n,s=22)=>{const e=ic(n,s);e.firstChild.setAttribute('fill','currentColor');return e};
let tt;function toast(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(tt);tt=setTimeout(()=>$('toast').style.display='none',4200)}
const fail=e=>{const m=String(e?.message||e);toast(ERR[Object.keys(ERR).find(k=>m.includes(k))]||'تعذر تنفيذ العملية: '+m)};
const btn=(t,f,c='')=>{const b=h('button',{className:'btn '+c,type:'button'},t);b.onclick=async()=>{b.disabled=true;try{await f(b)}catch(e){fail(e)}b.disabled=false};return b};
const ok=async q=>{const{data,error}=await q;if(error)throw error;return data};
const rpc=(n,a)=>ok(sb.rpc(n,a));
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const ago=d=>{const m=(Date.now()-new Date(d))/6e4;return m<60?'قبل '+Math.max(1,Math.round(m))+' د':m<1440?'قبل '+Math.round(m/60)+' س':'قبل '+Math.round(m/1440)+' يوم'};
const num=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':String(n||0);
const pubUrl=p=>sb.storage.from('covers').getPublicUrl(p).data.publicUrl;
const loadImg=f=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('تعذر قراءة الصورة'));i.src=URL.createObjectURL(f)});
async function jpeg(f,W,H,crop){if(!f||!/^image\//.test(f.type)||f.size>15e6)throw new Error('اختر صورة صالحة أصغر من 15 ميغابايت');const im=await loadImg(f),c=document.createElement('canvas');let w=im.width,hh=im.height;
  if(crop){c.width=W;c.height=H;const k=Math.max(W/w,H/hh);c.getContext('2d').drawImage(im,(W-w*k)/2,(H-hh*k)/2,w*k,hh*k)}else{const k=Math.min(1,W/w);c.width=Math.round(w*k);c.height=Math.round(hh*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height)}
  return new Promise((r,j)=>c.toBlob(b=>b?r(b):j(new Error('تعذر معالجة الصورة')),'image/jpeg',.82))}
async function upload(f,name,W,H,crop){const b=await jpeg(f,W,H,crop),p=uid+'/'+name+'-'+Date.now()+'.jpg',r=await sb.storage.from('covers').upload(p,b,{contentType:'image/jpeg'});if(r.error)throw r.error;return p}

let sb,uid=null,me=null,roles=[],D=null,U=blank(),timers=[],tab='home';
function blank(){return{favs:new Set(),likes:new Set(),later:new Set(),follows:new Set(),ratings:{},prog:{},reads:{},bms:[],notes:[]}}
const can=p=>!!me&&!me.banned&&(me.is_owner||(roles.find(r=>r.id===me.role_id)?.perms||[]).includes(p));
const isStaff=()=>['view','reports','stats','ban','cats','curate','audit','filter'].some(can);
const nameOf=p=>(p?.pen_name||p?.display_name||'كاتب')+(p?.verified?VB:'');
const catsOf=b=>String(b?.category||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean);
const st=id=>D?.st[id]||{likes:0,favs:0,rn:0,avg:0,reads:0,week:0};
const au=id=>D?.au[id]||{};
const aname=id=>nameOf(au(id));
const fin=b=>{const p=U.prog[b.id];return !!p&&p.chapter_idx>=b.nch-1&&p.scroll>=.9};
const rank=(a,f)=>[...a].sort((x,y)=>f(y)-f(x));

let dataJob=null,topC=null,topJob=null;
function loadData(force){
  if(D&&!force){if(Date.now()-D.t>45000&&!dataJob)dataJob=fetchData().catch(()=>{}).finally(()=>dataJob=null);return Promise.resolve(D)}
  if(force)topC=null;return fetchData()}
function loadTop(){
  const get=()=>Promise.all([rpc('top_books_period',{p_days:7}),rpc('top_books_period',{p_days:30}),rpc('top_authors_period',{p_days:7})]).then(v=>topC={t:Date.now(),v});
  if(topC){if(Date.now()-topC.t>60000&&!topJob)topJob=get().catch(()=>{}).finally(()=>topJob=null);return Promise.resolve(topC.v)}
  return get().then(c=>c.v).catch(()=>[[],[],[]])}
async function fetchData(){
  const[books,stats,cfg,cats,lists]=await Promise.all([ok(sb.from('pub_books').select('*').eq('hidden',false).eq('deleted',false).order('published_at',{ascending:false}).limit(500)),ok(sb.from('book_stats').select('*').limit(1000)),ok(sb.from('app_config').select('*').eq('id',1).maybeSingle()),ok(sb.from('categories').select('name').order('pos')),ok(sb.from('home_lists').select('*').order('pos'))]);
  const clr=Object.fromEntries(((await sb.from('book_styles').select('book_id,title_color').limit(1000)).data||[]).map(x=>[x.book_id,x.title_color]));
  const ids=[...new Set(books.map(b=>b.author_id))],au={},fol={};
  if(ids.length){const[ps,fs]=await Promise.all([ok(sb.from('profiles').select('id,display_name,pen_name,bio,verified,avatar_path,writer_since').in('id',ids)),ok(sb.from('author_stats').select('*').in('author_id',ids))]);ps.forEach(p=>au[p.id]=p);fs.forEach(f=>fol[f.author_id]=f.followers)}
  const stt={};stats.forEach(s=>stt[s.book_id]=s);
  D={t:Date.now(),clr,books,st:stt,au,fol,cfg:cfg||{},cats:cats.map(c=>c.name),pinned:lists.filter(l=>l.list==='pinned').map(l=>l.book_id),picks:lists.filter(l=>l.list==='picks').map(l=>l.book_id)};
  return D}
async function loadU(){
  if(!uid){U=blank();return}
  const q=(t,s)=>ok(sb.from(t).select(s).eq('user_id',uid));
  const[f,l,rl,fo,ra,pr,rd,bm,nt]=await Promise.all([q('favorites','book_id'),q('likes','book_id'),q('read_later','book_id'),ok(sb.from('follows').select('author_id').eq('follower_id',uid)),q('ratings','book_id,stars'),q('progress','*'),q('reads','book_id,last_at'),ok(sb.from('bookmarks').select('*').eq('user_id',uid).order('created_at',{ascending:false})),ok(sb.from('notices').select('*').eq('user_id',uid).order('created_at',{ascending:false}).limit(60))]);
  U={favs:new Set(f.map(x=>x.book_id)),likes:new Set(l.map(x=>x.book_id)),later:new Set(rl.map(x=>x.book_id)),follows:new Set(fo.map(x=>x.author_id)),ratings:Object.fromEntries(ra.map(x=>[x.book_id,x.stars])),prog:Object.fromEntries(pr.map(x=>[x.book_id,x])),reads:Object.fromEntries(rd.map(x=>[x.book_id,x.last_at])),bms:bm,notes:nt}}
async function loadMe(){
  roles=await ok(sb.from('roles').select('*').order('created_at'));
  me=uid?await ok(sb.from('profiles').select('id,display_name,pen_name,bio,is_owner,role_id,banned,verified,avatar_path').eq('id',uid).maybeSingle()):null;
  if(me){const s=await rpc('my_status').catch(()=>null);me.muted_until=s?.muted_until||null;try{const rp=await sb.from('reader_prefs').select('prefs').eq('user_id',uid).maybeSingle();const pr=rp?.data?.prefs;if(pr&&Object.keys(pr).length)localStorage.setItem('mr_p_'+uid,JSON.stringify(pr))}catch(e){}}}
const unread=()=>U.notes.filter(n=>!n.read).length;

const LOGO=(w)=>{const d=document.createElement('span');d.className='lg';d.style.width=(w||90)+'px';d.innerHTML='<svg viewBox="0 0 208.8 129.0" fill="currentColor" aria-label="MR"><path fill-rule="evenodd" d="M114.8 73.0L108.0 81.0L101.5 89.8L101.8 128.8L114.5 128.8L115.0 128.2ZM63.8 100.0L63.8 101.5L71.8 111.5L72.2 111.5L142.0 23.8L143.0 23.2L178.8 23.2L182.8 23.8L189.0 27.2L191.8 30.2L194.5 35.5L195.2 39.2L195.0 43.0L193.8 47.0L190.8 51.8L185.0 56.0L178.8 57.5L142.5 57.5L139.8 58.5L136.5 61.5L134.8 65.5L134.5 68.5L135.5 72.0L137.2 74.8L180.5 128.5L197.5 128.8L197.2 127.5L175.2 99.8L173.0 97.5L163.8 85.2L160.5 81.8L155.0 74.2L153.5 73.0L152.8 71.5L153.5 70.8L180.8 70.8L185.0 70.2L191.0 68.2L197.5 64.0L202.5 59.0L206.2 52.5L208.2 45.8L208.2 35.0L205.2 26.2L200.8 19.8L196.2 15.8L190.5 12.2L185.0 10.5L177.8 9.8L135.5 10.0L115.8 35.2L105.8 47.2L103.5 50.8L95.5 60.0L91.5 65.8L89.2 68.0L71.2 91.2ZM115.0 0.0L113.8 0.8L94.5 25.5L91.2 29.0L58.0 71.0L56.5 70.5L55.0 68.0L43.0 53.5L23.2 28.0L15.2 18.8L1.8 1.2L0.8 0.2L0.2 0.5L0.0 128.0L0.5 128.8L13.2 128.8L13.8 127.8L13.8 40.0L14.8 39.5L15.5 40.2L16.0 41.5L57.2 93.0L58.0 93.0L114.8 21.5Z"/></svg>';return d};

const OFF='mr_off';
const offAll=()=>{try{return JSON.parse(localStorage.getItem(OFF)||'{}')}catch(e){return{}}};
const offSet=(id,b,ch)=>{try{const o=offAll();o[id]={b:{id:b.id,title:b.title,author_id:b.author_id,cover_path:b.cover_path,category:b.category,description:b.description,completed:b.completed},ch:ch.map(c=>({id:c.id,no:c.no,title:c.title,body:c.body,images:c.images||[]})),t:Date.now()};Object.keys(o).sort((x,y)=>o[y].t-o[x].t).slice(5).forEach(k=>delete o[k]);localStorage.setItem(OFF,JSON.stringify(o))}catch(e){}};
/* ---------- مكوّنات ---------- */
const PAL=['#4B2FA8','#7C3AED','#2E3A8C','#8A2F6B','#1F5F7A','#5A3A9A'];
const hue=t=>{let n=0;for(const c of t||'')n=(n*31+c.charCodeAt(0))>>>0;return PAL[n%6]};
/* لكل نوع عالمه: لون ومشهد وخط للعنوان */
const LOOKS=[
 ['رعب','#FF5D73','#3A0715','Aref Ruqaa','moon'],['غموض','#57D6D0','#06292E','Aref Ruqaa','fog'],['جريمة','#FF8A5B','#33140A','Lalezar','city'],
 ['إثارة','#FF7A45','#331006','Lalezar','city'],['رومانس','#FF7FB0','#3A0A26','Reem Kufi','sunset'],['خيال علمي','#5FB4FF','#06183A','Reem Kufi','planet'],
 ['فانتاز','#B48BFF','#1C0B45','Aref Ruqaa','castle'],['تاريخ','#E7B76A','#2E1D08','Aref Ruqaa','dunes'],['مغامر','#5FDB9A','#07291A','Lalezar','mountain'],
 ['كوميد','#FFD45A','#332404','Lalezar','sunset'],['نفس','#C58BFF','#22093A','Reem Kufi','fog'],['دراما','#8FA8FF','#0E1640','Reem Kufi','dunes']];
const TH={blue:{name:'أزرق ليلي',dot:'#2F6BE8',bg:'#070B14',light:'#F3F6FC',ac:'#7FB0FF',sky:'#0B1E4A'},violet:{name:'بنفسجي',dot:'#7C5CFF',bg:'#0B0912',light:'#F6F3FC',ac:'#A58BFF',sky:'#1B0F3F'},wine:{name:'عنابي',dot:'#B3294A',bg:'#0E070A',light:'#FBF4F5',ac:'#FF8FA3',sky:'#3A0B18'}};
const colorName=()=>{try{const c=localStorage.getItem('mr_color');return TH[c]?c:'blue'}catch(e){return 'blue'}};
/* لون يختاره الكاتب: نفتّحه إذا كان غامق على الخلفية */
const readable=hex=>{let c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));const L=a=>{const[r,g,b]=a.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
  for(let k=0;k<12&&(L(c)+.05)/(L([14,21,38])+.05)<4;k++)c=c.map(v=>Math.round(v+(255-v)*.15));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
const titleColor=b=>/^#[0-9a-f]{6}$/i.test(D?.clr?.[b.id]||'')?readable(D.clr[b.id]):null;
const tint=(el,b)=>{const c=titleColor(b);if(c){el.style.setProperty('--tc',c);el.classList.add('tc')}return el};
const lookOf=b=>{const c=catsOf(b)[0]||'';const l=LOOKS.find(x=>c.includes(x[0]))||['',TH[colorName()].ac,TH[colorName()].sky,'Reem Kufi','moon'];return{ac:l[1],sky:l[2],font:l[3],motif:l[4]}};
function scene(b){
  const{ac,sky,motif}=lookOf(b);let n=7;for(const c of String(b.title||''))n=(n*31+c.charCodeAt(0))>>>0;
  const r=()=>(n=(n*1103515245+12345)>>>0)/4294967296,id='g'+Math.floor(r()*1e9),K='#07050D';
  let s='';for(let i=0;i<46;i++)s+='<circle cx="'+(r()*400|0)+'" cy="'+(r()*300|0)+'" r="'+(r()*1.5+.3).toFixed(1)+'" fill="#fff" opacity="'+(r()*.6+.15).toFixed(2)+'"/>';
  const x=110+(r()*180|0),P=d=>'<path d="'+d+'" fill="'+K+'"/>',disc=(cx,cy,R,o=1)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="'+ac+'" opacity="'+o+'"/>';
  s+=disc(x,190,120,.1)+disc(x,190,88,.16);
  if(motif==='moon')s+=disc(x,190,64)+P('M0 420Q90 350 180 400T400 370V600H0Z')+'<path d="M60 420V300M60 340l-28-30M60 325l30-34M330 400V270M330 320l34-36M330 300l-26-28" stroke="'+K+'" stroke-width="7" fill="none" stroke-linecap="round"/>';
  else if(motif==='fog'){s+=disc(x,190,58,.9);for(let i=0;i<5;i++)s+='<ellipse cx="'+(r()*400|0)+'" cy="'+(270+i*34)+'" rx="260" ry="20" fill="'+ac+'" opacity=".13"/>';s+=P('M188 440c0-50 4-78 14-92a17 17 0 1 1 18 0c10 14 14 42 14 92Z')+P('M0 440H400V600H0Z')}
  else if(motif==='city'){s+=disc(x,190,56);let X=0;while(X<400){const w=30+(r()*34|0),t=250+(r()*150|0);s+=P('M'+X+' 600V'+t+'h'+w+'V600Z');for(let j=0;j<4;j++)s+='<rect x="'+(X+6+(r()*(w-14)|0))+'" y="'+(t+12+(r()*110|0))+'" width="4" height="7" fill="'+ac+'"/>';X+=w+2}}
  else if(motif==='sunset'){s+=disc(x,310,100)+P('M0 350Q110 325 200 352T400 340V600H0Z');for(let i=0;i<7;i++)s+='<rect x="'+(x-80+i*6)+'" y="'+(365+i*13)+'" width="'+(160-i*12)+'" height="3" rx="2" fill="'+ac+'" opacity="'+(.7-i*.08).toFixed(2)+'"/>'}
  else if(motif==='planet')s+=disc(x,210,78)+'<ellipse cx="'+x+'" cy="210" rx="140" ry="32" transform="rotate(-18 '+x+' 210)" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>'+disc(340,90,14,.8)+P('M0 430Q200 340 400 430V600H0Z');
  else if(motif==='castle')s+=disc(x,180,70)+P('M70 600V330h22v-24h14v24h20v-70l22-44 22 44v50h22v-100l12-50 12 50v100h24v-44l22-40 22 40v90h24v-20h14v20h22V600Z')+P('M0 440Q200 380 400 440V600H0Z');
  else if(motif==='mountain')s+=disc(x,200,60)+'<path d="M-20 440 110 250l90 130 70-100 170 160V600H-20Z" fill="'+ac+'" opacity=".22"/>'+P('M-20 470 80 340l90 110 90-150 170 170V600H-20Z');
  else s+=disc(x,230,74)+'<path d="M0 370Q130 290 260 370T400 350V600H0Z" fill="'+ac+'" opacity=".25"/>'+P('M0 420Q100 350 220 420T400 400V600H0Z');
  return '<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+K+'"/><stop offset=".55" stop-color="'+sky+'"/><stop offset="1" stop-color="'+K+'"/></linearGradient></defs><rect width="400" height="600" fill="url(#'+id+')"/>'+s+'</svg>'}
const artEl=b=>{const d=h('div',{className:'art'});d.innerHTML=scene(b);return d};

function cover(b,feat){const e=h('div',{className:'cv'});e.style.background='linear-gradient(150deg,'+hue(b.title)+',#120E1D)';
  const lk=lookOf(b);e.style.setProperty('--hac',lk.ac);
  if(b.cover_path){const i=document.createElement('img');i.alt='';i.loading='lazy';i.decoding='async';i.src=pubUrl(b.cover_path);e.append(i)}else{const t=tint(h('b',{},b.title),b);t.style.fontFamily="'"+lk.font+"'";e.append(artEl(b),t)}
  if(feat)e.append(h('span',{className:'ft'},'مميزة'));return e}
const feat=b=>D?.picks.includes(b.id)||b.exclusive;
const stars=(b)=>{const s=st(b.id);return h('span',{className:'mut'},h('span',{style:'color:var(--gold)'},'★ '),s.rn?s.avg.toFixed(1):'جديدة',' · '+num(s.reads)+' قراءة')};
const bcard=b=>{const c=h('button',{className:'bc'},cover(b,feat(b)),h('div',{className:'t'},b.title),h('div',{className:'mut'},aname(b.author_id)),stars(b));c.onclick=()=>go('book',b.id);return c};
const shelf=(title,list,more)=>list.length?[h('div',{className:'sec'},h('h3',{},title),more?(()=>{const a=h('button',{},'عرض الكل');a.style.color='var(--ac)';a.onclick=more;return a})():null),h('div',{className:'shelf'},list.map(bcard))]:null;
const rowCard=(b,extra)=>{const s=st(b.id),c=h('button',{className:'row2'},cover(b,feat(b)),h('div',{className:'tx'},h('strong',{},b.title),h('div',{className:'mut'},aname(b.author_id)),h('div',{},catsOf(b).slice(0,3).map(x=>h('span',{className:'pill'},x)),b.completed?h('span',{className:'pill'},'مكتملة'):null),h('div',{className:'mut'},h('span',{style:'color:var(--gold)'},'★ '),s.rn?s.avg.toFixed(1):'جديدة',' · '+num(s.reads)+' قراءة · '+b.nch+' فصل'),b.description?h('p',{},b.description):null,extra||null));c.onclick=()=>go('book',b.id);return c};
const empty=(t,i='book',act)=>h('div',{className:'empty'},ic(i,40),h('div',{},t),act?btn(act[0],act[1],'alt'):null);
const hd=(title,left,right,start)=>h('div',{className:'top'+(start?' start':'')},left||h('span',{style:'width:44px'}),h('h2',{},title),right||h('span',{style:'width:44px'}));
const AL={back:'رجوع',bell:'الإشعارات',check:'تعليم الكل كمقروء',dots:'خيارات',heart:'المفضلة',search:'بحث',share:'مشاركة',gear:'إعدادات القراءة',mark:'إشارة مرجعية',next:'الفصل التالي',moon:'تغيير المظهر',sun:'تغيير المظهر'};
const ib=(n,f,bg,badge)=>{const b=h('button',{className:'ib'+(bg?' bg':''),'aria-label':(AL[n]||n)+(badge?' ('+badge+')':'')},ic(n,22),badge?h('span',{className:'bdg'},String(badge)):null);b.onclick=f;return b};
const backBtn=()=>ib('back',()=>history.back(),1);
const field=(t,el)=>h('label',{className:'fl'},h('span',{},t),el);
const input=(ph,v='',type='text')=>h('input',{placeholder:ph,value:v,type});
function sheet(title,items){const s=$('sheet');s.replaceChildren(h('div',{className:'in'},h('h3',{style:'margin-bottom:10px'},title),h('div',{className:'list'},items.filter(Boolean).map(([t,f,ico,cls])=>{const b=h('button',{className:'li'},ic(ico||'check',20),h('span',{className:'g',style:cls?'color:var(--bad)':''},t));b.onclick=async()=>{s.style.display='none';try{await f()}catch(e){fail(e)}};return b}))));s.style.display='flex';s.onclick=e=>{if(e.target===s)s.style.display='none'}}
const report=row=>sheet('سبب البلاغ',['محتوى مسيء','محتوى غير لائق','إزعاج أو إعلان','نسخ أو انتحال','انتهاك حقوق النشر','حرق أحداث'].map(r=>[r,async()=>{const full={...row,reason:r};await ok(sb.from('reports').insert(full));pingReport(full);toast('وصل بلاغك')},'info']));
const share=async(b)=>{const u=shareUrl('b',b.id),t='«'+b.title+'» على MR';try{if(navigator.share)await navigator.share({title:t,url:u});else{await navigator.clipboard.writeText(u);toast('نُسخ رابط الرواية')}}catch(e){}};
const CI=[['غموض','eye'],['رعب','ghost'],['خيال','atom'],['فانتاز','spark'],['جريمة','fp'],['إثارة','bolt'],['رومانس','heart'],['دراما','mask'],['مغامر','compass'],['تاريخ','castle'],['نفس','brain'],['كوميد','smile']];
const catIcon=n=>(CI.find(([k])=>n.includes(k))||[0,'book'])[1];

function banner(list){
  const track=h('div',{className:'bt2'}),dots=h('div',{className:'dots'}),sl=[];let idx=0,hold=false,rs;
  list.forEach((b,i)=>{const s=h('div',{className:'sl'}),lk=lookOf(b);s.style.setProperty('--hac',lk.ac);
    const pic=h('div',{className:'pic'});if(b.cover_path){const im=document.createElement('img');im.alt='غلاف '+b.title;im.src=pubUrl(b.cover_path);pic.append(im)}else pic.append(artEl(b));pic.onclick=()=>go('book',b.id);s.append(pic);
    const ttl=h('h2',{},b.title);ttl.style.fontFamily="'"+lk.font+"'";if(b.title.length>18)ttl.className='long';tint(ttl,b);
    const later=h('button',{className:'rnd',type:'button'}),sync=()=>{const on=U.later.has(b.id);later.replaceChildren(ic(on?'check':'plus',24));later.setAttribute('aria-label',on?'إزالة من القراءة لاحقًا':'إضافة للقراءة لاحقًا')};sync();
    later.onclick=async()=>{if(!need())return;try{await toggleLater(b.id);sync();toast(U.later.has(b.id)?'أضيفت للقراءة لاحقًا':'أزيلت من القائمة')}catch(e){fail(e)}};
    const more=h('button',{className:'rnd',type:'button'},ic('dots',24));more.setAttribute('aria-label','خيارات الرواية');
    more.onclick=()=>sheet(b.title,[['تفاصيل الرواية',()=>go('book',b.id),'book'],['صفحة الكاتب',()=>go('author',b.author_id),'user'],['مشاركة',()=>share(b),'share']]);
    const meta=[b.created_at?new Date(b.created_at).getFullYear():null,b.nch?num(b.nch)+' فصل':null,...catsOf(b).slice(0,2)].filter(Boolean);
    s.append(h('div',{className:'in'},ttl,h('div',{className:'by'},aname(b.author_id)),h('div',{className:'meta'},meta.map(x=>h('span',{},String(x)))),b.description?h('p',{},b.description):null,h('div',{className:'acts'},later,btn('اقرأ الآن',()=>go('book',b.id),'ghost play'),more)));
    track.append(s);sl.push(s);const d=h('i',{});d.onclick=()=>{hold=true;s.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});resume()};dots.append(d)});
  const mark=i=>{idx=i;sl.forEach((s,j)=>s.classList.toggle('on',j===i));[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i))};
  mark(0);
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.6)mark(sl.indexOf(e.target))}),{root:track,threshold:[.6]});sl.forEach(s=>io.observe(s))}
  function resume(){clearTimeout(rs);rs=setTimeout(()=>hold=false,7000)}
  ['touchstart','pointerdown','wheel'].forEach(ev=>track.addEventListener(ev,()=>{hold=true;resume()},{passive:true}));
  if(sl.length>1&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))timers.push(setInterval(()=>{if(hold)return;const n=(idx+1)%sl.length;sl[n].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})},4800));
  return h('div',{className:'bn'},track,sl.length>1?dots:null)}

/* ---------- التنقل ---------- */
const screens={};
function go(n,...a){history.pushState({n,a},'');render(n,a)}
function setTab(t){tab=t;nav()}
const TABS=[['home','الرئيسية','home'],['lib','المكتبة','lib'],['comics','المصوّرات','grid'],['favs','المفضلة','heart'],['more','المزيد','more']];
function nav(){$('n').replaceChildren(...TABS.map(([k,t,i])=>{const b=h('button',{className:tab===k?'on':''},ic(i,24),t);b.onclick=()=>{history.pushState({n:k,a:[]},'');render(k,[])};return b}))}
let seq=0;
const skel=()=>h('div',{className:'skel',role:'status','aria-label':'جارٍ التحميل'},h('i'),h('i'),h('i'),h('i'));
async function render(n,a=[]){
  closeReader(true);$('crd')?.remove();timers.forEach(clearInterval);timers=[];$('sheet').style.display='none';
  if(['home','lib','favs','more','comics'].includes(n))tab=n;else if(n==='comic'||n==='creader')tab='comics';else if(n==='explore'||n==='cat'||n==='club')tab='home';else if(['write','edit','chapter','preview','acct','profile','notif','settings','admin','legal','contact','community','ach','studio','cwork','cch','creview','crev','mine'].includes(n)||['queue','review','reports','users','roles','cats','terms','audit','allbooks'].includes(n))tab='more';
  const s=++seq;nav();const m=$('m');
  if(!m.firstChild)m.replaceChildren(skel());document.body.classList.add('busy');
  try{const els=await screens[n](...a);if(s!==seq)return;document.body.classList.remove('busy');const l=els.flat(3).filter(Boolean);
    if(me?.muted_until&&new Date(me.muted_until)>new Date())l.unshift(h('div',{className:'card',style:'border-color:var(--bad)'},'أنت موقوف مؤقتًا عن الكتابة والتعليق حتى '+new Date(me.muted_until).toLocaleTimeString('ar')));
    m.replaceChildren(...l);m.style.animation='none';void m.offsetWidth;m.style.animation='';scrollTo(0,0)}
  catch(e){if(s===seq)document.body.classList.remove('busy');if(s===seq&&n!=='offline'&&navigator.onLine===false&&Object.keys(offAll()).length){return render('offline')}if(s===seq){m.replaceChildren(empty('تعذر التحميل','info'),h('div',{className:'c'},btn('إعادة المحاولة',()=>render(n,a))));fail(e)}}}
addEventListener('popstate',e=>{const s=e.state;if(s&&s.n)render(s.n,s.a);else{const m=location.hash.match(/([ba])=([0-9a-f-]{36})/);render(m?(m[1]==='a'?'author':'book'):'home',m?[m[2]]:[])}});

