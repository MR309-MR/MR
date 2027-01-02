/* ---------- الرئيسية ---------- */
function heroEmpty(){const s=h('div',{className:'sl on'});s.style.setProperty('--hac','var(--ac)');s.append(h('div',{className:'pic'},artEl({title:'MR'})));
  const t=h('h2',{},'حكايتك تبدأ هنا');t.style.fontFamily="'Reem Kufi'";
  s.append(h('div',{className:'in'},t,h('p',{},'ما فيه روايات منشورة بعد. كن أول من ينشر.'),h('div',{className:'acts'},btn(uid?'ابدأ الكتابة':'سجّل الدخول وابدأ',()=>go(uid?'write':'acct'),'ghost play'))));
  return h('div',{className:'bn'},h('div',{className:'bt2'},s))}
const BIND={};
screens.home=async()=>{
  await loadData();const B=D.books,vis=id=>B.find(b=>b.id===id);
  let bn=D.pinned.map(vis).filter(Boolean);if(!bn.length)bn=D.picks.map(vis).filter(Boolean);if(!bn.length)bn=rank(B,b=>st(b.id).reads).slice(0,5);
  const picks=D.picks.map(vis).filter(Boolean),cont=Object.values(U.prog).filter(p=>!fin(vis(p.book_id)||{nch:0})).sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at)).map(p=>vis(p.book_id)).filter(Boolean);
  const mine=new Set([...U.favs,...U.likes,...Object.keys(U.prog)]),cc={};B.filter(b=>mine.has(b.id)).forEach(b=>catsOf(b).forEach(c=>cc[c]=(cc[c]||0)+1));
  const rec=Object.keys(cc).length?rank(B.filter(b=>!mine.has(b.id)),b=>catsOf(b).reduce((a,c)=>a+(cc[c]||0),0)*10+st(b.id).avg).filter(b=>catsOf(b).some(c=>cc[c])).slice(0,10):[];
  const fresh=B.filter(b=>{const w=au(b.author_id).writer_since;return w&&Date.now()-new Date(w)<30*864e5});
  const[wk,mo,tw]=await loadTop();
  const names=[...new Set(tw.map(t=>t.author_id).filter(x=>!D.au[x]))];if(names.length)(await ok(sb.from('profiles').select('id,display_name,pen_name,verified,avatar_path').in('id',names))).forEach(p=>D.au[p.id]=p);
  const byIds=l=>l.map(x=>vis(x.book_id)).filter(Boolean);
  const hdr=h('div',{className:'top hm'},h('div',{className:'lgw'},LOGO(54)),h('div',{className:'rt'},ib('bell',()=>go('notif'),0,unread()||0),ib('search',()=>go('explore')),(()=>{const a=h('button',{className:'av','aria-label':'حسابي'});if(uid&&me?.avatar_path){const im=document.createElement('img');im.alt='';im.src=pubUrl(me.avatar_path);a.append(im)}else a.append(ic('user',20));a.onclick=()=>go(uid?'profile':'acct');return a})()));
  return[h('div',{className:'hw'},hdr,uid?null:btn('إنشاء حساب مجاني',()=>go('acct','up'),'full join'),B.length?banner(bn):heroEmpty()),
    D.cats.length?[h('div',{className:'sec gd'},h('h3',{},'التصنيفات')),h('div',{className:'catg'},D.cats.map(c=>{const b=h('button',{className:'cat tint'},ic(catIcon(c),28),h('span',{},c));b.style.setProperty('--hac',lookOf({category:c}).ac);b.onclick=()=>go('cat',c);return b}))]:null,
    shelf('أكمل قراءتها',cont.slice(0,10)),shelf('الأكثر قراءة',rank(B,b=>st(b.id).reads).filter(b=>st(b.id).reads).slice(0,10)),shelf('الأكثر إعجابًا',rank(B,b=>st(b.id).likes).filter(b=>st(b.id).likes).slice(0,10)),shelf('الأعلى تقييمًا',rank(B.filter(b=>st(b.id).rn),b=>st(b.id).avg).slice(0,10)),
    shelf('أحدث الروايات',B.slice(0,12)),shelf('اختيارات الإدارة',picks),shelf('قد تعجبك',rec),shelf('الأفضل هذا الأسبوع',byIds(wk).slice(0,10)),shelf('الأفضل هذا الشهر',byIds(mo).slice(0,10)),shelf('جديد من كتّاب جدد',fresh.slice(0,10)),
    tw.length?[h('div',{className:'sec'},h('h3',{},'كتّاب الأسبوع')),tw.map((t,i)=>{const c=h('button',{className:'row2'},h('div',{className:'rk'+(i?'':' f')},String(i+1)),h('div',{className:'tx'},h('strong',{},nameOf(D.au[t.author_id])),h('div',{className:'mut'},t.score+' نقطة')));c.onclick=()=>go('author',t.author_id);return c})]:null]};

/* ---------- الاستكشاف والتصنيف ---------- */
function finder(base,title,pre){
  const q=h('input',{placeholder:'ابحث بالعنوان أو الكاتب أو التصنيف أو الوصف…',type:'search'}),box=h('div');let f='new',cat=pre||'';
  const FL=[['new','الأحدث'],['reads','الأكثر قراءة'],['rate','الأعلى تقييمًا'],['done','المكتملة'],['going','المستمرة']];
  const chips=h('div',{className:'chips'}),cch=h('div',{className:'chips'});
  const draw=()=>{const s=norm(q.value.trim());let l=base.filter(b=>(!s||norm(b.title+' '+aname(b.author_id)+' '+b.category+' '+b.description).includes(s))&&(!cat||catsOf(b).includes(cat)));
    if(f==='done')l=l.filter(b=>b.completed);if(f==='going')l=l.filter(b=>!b.completed);l=f==='reads'?rank(l,b=>st(b.id).reads):f==='rate'?rank(l,b=>st(b.id).avg):l;
    chips.replaceChildren(...FL.map(([k,t])=>{const c=h('button',{className:'chip'+(f===k?' on':'')},t);c.onclick=()=>{f=k;draw()};return c}));
    cch.replaceChildren(...['',...D.cats].map(c0=>{const c=h('button',{className:'chip'+(cat===c0?' on':'')},c0||'كل التصنيفات');c.onclick=()=>{cat=c0;draw()};return c}));
    box.replaceChildren(...(l.length?l.map(b=>rowCard(b)):[empty('لا توجد نتائج','search')]))};
  q.oninput=draw;draw();return[q,chips,cch,box]}
screens.explore=async()=>{await loadData();return[hd('استكشاف',backBtn()),finder(D.books)]};
screens.cat=async(c)=>{await loadData();return[hd(c,backBtn()),finder(D.books.filter(b=>catsOf(b).includes(c)),c)]};

screens.offline=async()=>{const o=Object.entries(offAll()).sort((a,b)=>b[1].t-a[1].t);return[hd('بدون إنترنت'),h('div',{className:'card c'},h('div',{className:'mut'},'أنت غير متصل. تقدر تقرأ الروايات اللي فتحتها قبل.')),o.length?o.map(([id,c])=>{const r=h('button',{className:'row2'},cover(c.b),h('div',{className:'tx'},h('strong',{},c.b.title),h('div',{className:'mut'},c.ch.length+' فصل')));r.onclick=()=>go('read',id,0);return r}):empty('ما فيه روايات محفوظة. افتح رواية وأنت متصل وتنحفظ تلقائيًا','book'),h('div',{className:'c',style:'margin-top:14px'},btn('إعادة المحاولة',()=>go('home'),'alt'))]};
addEventListener('online',()=>toast('رجع الاتصال'));
/* ---------- إجراءات ---------- */
const need=()=>{if(uid)return true;toast('سجّل الدخول أولًا');go('acct');return false};
async function toggle(set,table,key,id,extra={}){if(!need())return;const on=!set.has(id);on?set.add(id):set.delete(id);
  try{await ok(on?sb.from(table).insert({[key]:id,...extra}):sb.from(table).delete().eq(key,id).eq(extra.owner||'user_id',uid))}catch(e){on?set.delete(id):set.add(id);throw e}return on}
const toggleFav=id=>toggle(U.favs,'favorites','book_id',id);
const toggleLater=id=>toggle(U.later,'read_later','book_id',id);
async function toggleLike(id){const on=await toggle(U.likes,'likes','book_id',id);if(D.st[id]===undefined)D.st[id]={likes:0,favs:0,rn:0,avg:0,reads:0};D.st[id].likes=Math.max(0,D.st[id].likes+(on?1:-1));return on}
async function toggleFollow(a){if(!need())return;const on=!U.follows.has(a);on?U.follows.add(a):U.follows.delete(a);
  try{await ok(on?sb.from('follows').insert({author_id:a}):sb.from('follows').delete().eq('author_id',a).eq('follower_id',uid))}catch(e){on?U.follows.delete(a):U.follows.add(a);throw e}D.fol[a]=Math.max(0,(D.fol[a]||0)+(on?1:-1));return on}
async function rate(id,n){if(!need())return;await ok(sb.from('ratings').upsert({user_id:uid,book_id:id,stars:n}));U.ratings[id]=n;D.st={...D.st,...Object.fromEntries((await ok(sb.from('book_stats').select('*').eq('book_id',id))).map(s=>[s.book_id,s]))}}
const CN={};
async function names(ids){const need=[...new Set(ids)].filter(x=>x&&!CN[x]);if(need.length)(await ok(sb.from('profiles').select('id,display_name,pen_name,verified').in('id',need))).forEach(p=>CN[p.id]=nameOf(p));return CN}
const punish=async t=>{const why=prompt('سبب الإنذار؟');if(why===null)return;const a=await rpc('discipline_user',{p_user:t,p_reason:why});toast({warning:'أُرسل تحذير أول',mute:'أُوقف المستخدم ساعة',ban:'حُظر نهائيًا'}[a]||'تم')};
function comments(bid,no,onSent){
  const box=h('div'),list=h('div'),ta=h('textarea',{placeholder:'اكتب تعليقك…',maxLength:500});ta.style.cssText='background:rgba(128,128,128,.12);color:inherit;border-color:rgba(128,128,128,.3);min-height:70px';
  const load=async()=>{const cm=await ok(sb.from('comments').select('id,user_id,body,created_at').eq('book_id',bid).eq('chapter_no',no).order('created_at',{ascending:false}).limit(100));await names(cm.map(x=>x.user_id));
    list.replaceChildren(...(cm.length?cm.map(x=>h('div',{className:'cm'},h('div',{className:'mut'},CN[x.user_id]||'قارئ',' · '+ago(x.created_at)),h('div',{},x.body),h('div',{className:'row',style:'margin:4px 0 0'},
      (x.user_id===uid||can('delete'))&&btn('حذف',async()=>{await rpc('delete_comment',{p_id:x.id});load()},'bad sm'),
      uid&&x.user_id!==uid&&btn('إبلاغ',()=>report({target_type:'comment',book_id:bid,chapter_no:no,comment_id:x.id,title:x.body.slice(0,80)}),'alt sm'),
      can('ban')&&x.user_id!==uid&&btn('حذف وإنذار',async()=>{await punish(x.user_id);await rpc('delete_comment',{p_id:x.id});load()},'bad sm')))):[h('div',{className:'mut c'},'لا توجد تعليقات بعد')]))};
  load().catch(fail);
  box.append(list,...(uid?[ta,btn('إرسال التعليق',async()=>{if(!ta.value.trim())return;await ok(sb.from('comments').insert({book_id:bid,chapter_no:no,body:ta.value.trim()}));ta.value='';await load();onSent&&onSent()})]:[h('div',{className:'mut c'},'سجّل الدخول للتعليق')]));return box}

/* ---------- صفحة الرواية ---------- */
screens.book=async(id)=>{
  await loadData();let b=D.books.find(x=>x.id===id);
  if(!b){b=await ok(sb.from('pub_books').select('*').eq('id',id).maybeSingle());if(!b)return[hd('',backBtn()),empty('الرواية غير متاحة')];if(!D.au[b.author_id]){const p=await ok(sb.from('profiles').select('id,display_name,pen_name,verified,avatar_path').eq('id',b.author_id).maybeSingle());if(p)D.au[p.id]=p}}
  const ch=await ok(sb.from('pub_chapters').select('id,no,title,release_at').eq('book_id',id).order('no')),s=st(id),p=U.prog[id],box=h('div');let tabk='d';
  const heart=ib('heart',async()=>{const on=await toggleFav(id);heart.replaceChildren(on?icf('heart'):ic('heart'));heart.style.color=on?'var(--bad)':''},1);if(U.favs.has(id)){heart.replaceChildren(icf('heart'));heart.style.color='var(--bad)'}
  const drawTab=()=>{
    if(tabk==='d'){const sim=rank(D.books.filter(x=>x.id!==id&&catsOf(x).some(c=>catsOf(b).includes(c))),x=>st(x.id).reads).slice(0,10);
      box.replaceChildren(h('div',{className:'list'},[['عدد الفصول',String(ch.length)],['الحالة',b.completed?'مكتملة':'مستمرة'],['القراءات',num(s.reads)],['الإعجابات',num(s.likes)],['آخر تحديث',ago(b.updated_at)]].map(([k,v])=>h('div',{className:'li'},h('span',{className:'g mut'},k),h('b',{},v))),(()=>{const a=h('button',{className:'li'},h('span',{className:'g mut'},'المؤلف'),h('b',{},aname(b.author_id)),h('span',{className:'ch'},ic('next',18)));a.onclick=()=>go('author',b.author_id);return a})()),
        h('h3',{style:'margin:18px 0 10px'},'الفصول'),h('div',{className:'list'},ch.length?ch.map((c,i)=>{const r=h('button',{className:'li'},h('span',{className:'mut'},String(i+1)),h('span',{className:'g'},c.title),c.release_at&&new Date(c.release_at)>new Date()?h('span',{className:'pill'},'مجدول '+new Date(c.release_at).toLocaleDateString('ar',{day:'numeric',month:'short'})):null,p&&p.chapter_idx===i?h('span',{className:'pill'},'وقفت هنا'):null);r.onclick=()=>go('read',id,i);return r}):[h('div',{className:'li mut'},'لا توجد فصول بعد')]),...[shelf('روايات مشابهة',sim)].flat().filter(Boolean))}
    else box.replaceChildren(h('div',{className:'card c'},h('div',{className:'mut'},'قيّم الرواية'),h('div',{className:'row',style:'justify-content:center'},[1,2,3,4,5].map(n=>{const k=h('button',{style:'font-size:34px;color:'+(U.ratings[id]>=n?'var(--gold)':'var(--line)')},'★');k.onclick=async()=>{try{await rate(id,n);toast('شكرًا لتقييمك');drawTab()}catch(e){fail(e)}};return k})),h('div',{className:'mut'},st(id).rn?st(id).avg.toFixed(1)+' من 5 · '+st(id).rn+' تقييم':'لا توجد تقييمات بعد')),h('h3',{style:'margin:16px 0 8px'},'آراء القراء'),comments(id,0))};
  const tabs=h('div',{className:'tabs'},[['d','التفاصيل'],['r','آراء القراء']].map(([k,t])=>{const x=h('button',{className:k==='d'?'on':''},t);x.onclick=()=>{tabk=k;[...tabs.children].forEach(c=>c.classList.toggle('on',c===x));drawTab()};return x}));
  drawTab();
  const tools=[can('decide')&&(b.hidden?btn('إعادة النشر',async()=>{await rpc('decide_book',{p_book:id,p_action:'unsuspend',p_reason:''});toast('تم');loadData(1)},'alt sm'):btn('إيقاف',async()=>{const r=prompt('السبب؟');if(!r?.trim())return;await rpc('decide_book',{p_book:id,p_action:'suspend',p_reason:r});toast('تم');loadData(1)},'alt sm')),
    can('delete')&&btn(b.deleted?'استعادة':'حذف',async()=>{let r='';if(!b.deleted){r=prompt('السبب؟');if(!r?.trim())return}await rpc('decide_book',{p_book:id,p_action:b.deleted?'restore':'delete',p_reason:r});toast('تم');loadData(1)},'bad sm'),
    can('curate')&&btn(D.picks.includes(id)?'إزالة من المختارة':'إضافة للمختارة',async()=>{const c=D.picks;await rpc('set_home_list',{p_list:'picks',p_ids:c.includes(id)?c.filter(x=>x!==id):[id,...c]});await loadData(1);toast('تم')},'alt sm'),
    can('curate')&&btn(D.pinned.includes(id)?'إزالة من البانر':'تثبيت في البانر',async()=>{const c=D.pinned;await rpc('set_home_list',{p_list:'pinned',p_ids:c.includes(id)?c.filter(x=>x!==id):[id,...c]});await loadData(1);toast('تم')},'alt sm')].filter(Boolean);
  return[h('div',{className:'top'},heart,h('span'),ib('share',()=>share(b),1)),
    (()=>{const au=D.au[b.author_id];const pill=h('button',{className:'bk-au',type:'button'},nameOf(au));pill.onclick=()=>go('author',b.author_id);return h('div',{className:'bk-box'},h('span',{className:'bk-gap'}),h('div',{className:'bk-frame'},h('div',{className:'bk-img'},cover(b,feat(b)))),pill,h('div',{className:'bk-tt'},tint(h('h2',{},b.title),b),h('div',{style:'margin:10px 0 6px'},catsOf(b).map(c=>h('span',{className:'pill'},c))),h('div',{className:'mut'},h('span',{style:'color:var(--gold);font-size:16px'},'★ '),s.rn?s.avg.toFixed(1)+' ('+s.rn+' تقييم)':'لا تقييم بعد')),h('div',{className:'bk-q'},h('i'),h('b',{},'”'),h('i')),b.description?h('p',{className:'bk-d'},b.description):null)})(),
    ch.length?btn(p&&p.chapter_idx<ch.length?'متابعة القراءة · فصل '+(p.chapter_idx+1):'قراءة الرواية',()=>go('read',id,p?Math.min(p.chapter_idx,ch.length-1):0),'full'):null,
    h('div',{className:'row'},btn(U.likes.has(id)?'أعجبتني':'إعجاب',async x=>{const on=await toggleLike(id);x.textContent=on?'أعجبتني':'إعجاب'},U.likes.has(id)?'sm':'alt sm'),btn(U.later.has(id)?'في قائمة لاحقًا':'قراءة لاحقًا',async x=>{const on=await toggleLater(id);x.textContent=on?'في قائمة لاحقًا':'قراءة لاحقًا'},'alt sm'),btn(U.follows.has(b.author_id)?'تتابع الكاتب':'متابعة الكاتب',async x=>{if(b.author_id===uid)return toast('هذا حسابك');const on=await toggleFollow(b.author_id);x.textContent=on?'تتابع الكاتب':'متابعة الكاتب'},'alt sm'),uid&&uid!==b.author_id&&btn('إبلاغ',()=>report({target_type:'book',book_id:id,title:b.title}),'alt sm')),
    btn('نادي النقاش',()=>go('club',id),'alt full'),
    tools.length?h('div',{className:'row'},tools):null,tabs,box]};

screens.author=async(a)=>{
  await loadData();let p=D.au[a];if(!p){p=await ok(sb.from('profiles').select('id,display_name,pen_name,bio,verified,avatar_path').eq('id',a).maybeSingle());if(!p)return[hd('',backBtn()),empty('الكاتب غير موجود','user')];D.au[a]=p}
  const bks=D.books.filter(b=>b.author_id===a),reads=bks.reduce((x,b)=>x+st(b.id).reads,0);let fb;
  fb=btn(U.follows.has(a)?'تتابعه':'متابعة',async x=>{if(a===uid)return toast('هذا حسابك');const on=await toggleFollow(a);fb.textContent=on?'تتابعه':'متابعة'},U.follows.has(a)?'alt':'');
  return[hd('',backBtn()),h('div',{className:'c'},avatar(p,88),h('h2',{style:'margin-top:10px'},nameOf(p)),h('p',{className:'mut'},p.bio||'')),h('div',{className:'c',style:'display:flex;gap:10px;justify-content:center'},fb,btn('مشاركة',async()=>{const u=shareUrl('a',a),t=nameOf(p).replace(/[\uE000]/g,'')+' على MR';try{if(navigator.share)await navigator.share({title:t,url:u});else{await navigator.clipboard.writeText(u);toast('نُسخ رابط الكاتب')}}catch(e){}},'alt')),h('div',{className:'stat',style:'margin-top:14px'},h('div',{},h('b',{},num(D.fol[a]||0)),'متابعًا'),h('div',{},h('b',{},String(bks.length)),'رواية'),h('div',{},h('b',{},num(reads)),'قراءة')),h('div',{className:'sec'},h('h3',{},'أعمال الكاتب')),bks.length?bks.map(b=>rowCard(b)):empty('لا توجد روايات منشورة')]};
function avatar(p,s=64){const e=h('div',{className:'av',style:'width:'+s+'px;height:'+s+'px;font-size:'+s/2+'px'});if(p.avatar_path){const i=document.createElement('img');i.alt='';i.loading='lazy';i.src=pubUrl(p.avatar_path);e.append(i)}else e.append([...(p.pen_name||p.display_name||'؟')][0]);return e}

/* ---------- القارئ ---------- */
const FONTS={k:"'Noto Kufi Arabic',sans-serif",n:"'Noto Naskh Arabic',serif",a:"'Amiri',serif"},THEMES={night:['#0E0B17','#E9E4F5'],day:['#FBF9FE','#1B1530'],sepia:['#F0E5CF','#3a2c1a']};
let R=null,P={size:19,lh:2.1,font:'k',theme:'night'},saveT;
const pkey=()=>'mr_p_'+(uid||'g');
const loadP=()=>{try{P={size:19,lh:2.1,font:'k',theme:'night',...JSON.parse(localStorage.getItem(pkey()))}}catch(e){}};
let pT;const saveP=()=>{try{localStorage.setItem(pkey(),JSON.stringify(P))}catch(e){}if(uid){clearTimeout(pT);pT=setTimeout(()=>{sb.from('reader_prefs').upsert({user_id:uid,prefs:P,updated_at:new Date().toISOString()}).then(()=>{})},800)}};
function flush(){clearTimeout(saveT);if(!R||!uid)return;const pr=U.prog[R.id];if(!pr)return;sb.from('progress').upsert({user_id:uid,book_id:R.id,chapter_idx:pr.chapter_idx,scroll:Math.min(1,Math.max(0,pr.scroll))}).then(()=>{})}
function frac(){const s=$('rd').querySelector('.rs');if(!s)return 0;const m=s.scrollHeight-s.clientHeight;return m>0?s.scrollTop/m:1}
function closeReader(silent){if(!R&&!silent)return;if(R){flush();R=null}const rd=$('rd');rd.style.display='none';rd.replaceChildren();document.body.style.overflow='';$('n').style.display='';$('qb').style.display='none'}
screens.read=async(id,i)=>{
  let page;try{page=await screens.book(id)}catch(e){const c=offAll()[id];if(!c)throw e;loadP();R={id,b:c.b,ch:c.ch,i:Math.min(i||0,c.ch.length-1)};drawReader(0);toast('وضع بدون إنترنت');return screens.offline()}
  loadP();
  const b=D.books.find(x=>x.id===id)||(await ok(sb.from('pub_books').select('*').eq('id',id).maybeSingle()));
  const ch=await ok(sb.from('pub_chapters').select('*').eq('book_id',id).order('no'));if(!ch.length){toast('لا توجد فصول بعد');return page}offSet(id,b,ch);
  R={id,b,ch,i:Math.min(i||0,ch.length-1)};if(uid){sb.rpc('record_read',{p_book:id}).then(()=>{});if(!U.reads[id])U.reads[id]=new Date().toISOString()}
  drawReader(U.prog[id]&&U.prog[id].chapter_idx===R.i?U.prog[id].scroll:0);return page};
function drawReader(f0){
  const c=R.ch[R.i],th=THEMES[P.theme],rd=$('rd'),n=R.ch.length;if(!R.hist){try{R.hist=JSON.parse(localStorage.getItem('mr_h_'+R.id))||[]}catch(e){R.hist=[]}}
  const chs=c.choices||[],linear=!chs.length&&!c.ending&&R.i<n-1,interactive=R.ch.some(y=>(y.choices||[]).length||y.ending);rd.style.cssText='display:flex;background:'+th[0]+';color:'+th[1];document.body.style.overflow='hidden';$('n').style.display='none';
  const set=(pr)=>{U.prog[R.id]={...(U.prog[R.id]||{}),book_id:R.id,user_id:uid,chapter_idx:R.i,scroll:pr,updated_at:new Date().toISOString()};clearTimeout(saveT);saveT=setTimeout(flush,1500)};
  const mk=(name,f,al)=>{const b=h('button',{className:'ib','aria-label':al||AL[name]||name},ic(name,22));b.style.color='inherit';b.onclick=f;return b};
  const txt=h('div',{className:'txt'},c.body),slider=h('input',{type:'range',min:0,max:100,value:0}),lab=h('span',{className:'mut',style:'min-width:56px;text-align:center'},(R.i+1)+' / '+n);
  const style=()=>{txt.style.cssText='font-family:'+FONTS[P.font]+';font-size:'+P.size+'px;line-height:'+P.lh+';font-weight:'+(P.font==='k'?300:400)};style();R.style=style;
  const sc=h('div',{className:'rs'},h('div',{className:'in'},h('h2',{style:'font-size:30px;margin:14px 0 18px;font-family:Tajawal;font-weight:800'},c.title),txt,(c.images||[]).map(p=>{const im=document.createElement('img');im.className='pic';im.loading='lazy';im.alt='';im.src=pubUrl(p);return im}),
    chs.length?h('div',{style:'margin-top:30px'},h('h3',{style:'text-align:center;margin-bottom:10px'},'وش تختار؟'),chs.map(y=>btn(y.l,()=>choose(y),'alt full'))):null,
    h('div',{className:'row',style:'justify-content:center;margin-top:30px'},canBack()?btn('الفصل السابق',()=>back(),'alt'):null,linear?btn('الفصل التالي',()=>step(1)):null,!chs.length&&!linear?h('div',{className:'mut'},c.ending&&interactive?'وصلت لإحدى النهايات 🎉':'انتهت الرواية 🎉'):null,c.ending&&interactive?btn('ابدأ من جديد',()=>{R.hist=[];jump(0)}):null),h('h3',{style:'margin:30px 0 8px'},'تعليقات الفصل'),comments(R.id,c.no)));
  const jump=k=>{flush();R.i=k;try{localStorage.setItem('mr_h_'+R.id,JSON.stringify(R.hist.slice(-60)))}catch(e){}U.prog[R.id]={...(U.prog[R.id]||{}),book_id:R.id,user_id:uid,chapter_idx:R.i,scroll:0};flush();drawReader(0)};
  const step=d=>{if(d>0)R.hist.push(R.i);jump(R.i+d)};
  function prevIdx(){const last=R.hist[R.hist.length-1];return last!=null&&R.ch[last]?last:(interactive?-1:R.i-1)}
  function canBack(){return prevIdx()>=0}
  const back=()=>{const k=prevIdx();if(k<0)return;R.hist.pop();jump(k)};
  const choose=y=>{const k=R.ch.findIndex(z=>z.id===y.to);if(k<0)return toast('هذا المسار لم يُنشر بعد');if(uid)sb.rpc('pick_choice',{p_chapter:c.id,p_choice:y.l}).then(r=>{if(r&&r.data!=null)toast(r.data+'% من القرّاء اختاروا مثلك')});R.hist.push(R.i);jump(k)};
  sc.onscroll=()=>{const f=frac();slider.value=Math.round(f*100);set(R.i===n-1&&f>.97?1:f)};
  slider.oninput=()=>{const m=sc.scrollHeight-sc.clientHeight;sc.scrollTop=slider.value/100*m};
  const bm=mk('mark',async()=>{if(!need())return;try{const r=await ok(sb.from('bookmarks').insert({book_id:R.id,chapter_idx:R.i,scroll:frac()}).select().single());U.bms.unshift(r);toast('أُضيفت إشارة مرجعية')}catch(e){fail(e)}});
  rd.replaceChildren(h('div',{className:'rt'},mk('back',()=>history.back()),h('h3',{},R.b.title),bm),sc,h('div',{className:'rb'},mk('gear',readerSettings),mk(P.theme==='night'?'moon':'sun',()=>{P.theme=P.theme==='night'?'day':P.theme==='day'?'sepia':'night';saveP();drawReader(frac())}),h('div',{style:'flex:1;display:flex;align-items:center;gap:8px'},slider,lab),mk('back',()=>back(),'الفصل السابق'),mk('next',()=>{if(linear)step(1);else if(chs.length)toast('اختر من الخيارات في آخر الفصل')})));
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const m=sc.scrollHeight-sc.clientHeight;sc.scrollTop=f0*m;slider.value=Math.round(f0*100)}))}
function readerSettings(){
  const s=$('sheet'),row=(l,el)=>h('div',{style:'margin:10px 0'},h('div',{className:'mut'},l),el),chip=(l,on,f)=>{const c=h('button',{className:'chip'+(on?' on':'')},l);c.onclick=f;return c};
  const range=(min,max,step,v,f)=>{const r=h('input',{type:'range',min,max,step,value:v});r.oninput=()=>f(+r.value);return r};
  const draw=()=>{s.replaceChildren(h('div',{className:'in'},h('h3',{},'إعدادات القراءة'),row('المظهر',h('div',{className:'row'},[['night','ليلي'],['day','نهاري'],['sepia','ورقي']].map(([k,t])=>chip(t,P.theme===k,()=>{P.theme=k;saveP();s.style.display='none';drawReader(frac())})))),row('حجم الخط',range(15,32,1,P.size,v=>{P.size=v;saveP();R.style()})),row('تباعد الأسطر',range(1.5,3,.1,P.lh,v=>{P.lh=v;saveP();R.style()})),row('نوع الخط',h('div',{className:'row'},[['k','كوفي'],['n','نسخ'],['a','أميري']].map(([k,t])=>chip(t,P.font===k,()=>{P.font=k;saveP();R.style();draw()})))),btn('تم',()=>{s.style.display='none'},'full')))};
  draw();s.style.display='flex';s.onclick=e=>{if(e.target===s)s.style.display='none'}}
document.addEventListener('selectionchange',()=>{const q=$('qb'),sel=window.getSelection?getSelection():null;if(!R||!sel||sel.isCollapsed||String(sel).trim().length<6){q.style.display='none';return}const r=sel.getRangeAt(0).getBoundingClientRect();q.style.display='block';q.style.top=Math.max(70,r.top-52)+'px';q.style.insetInlineStart=Math.max(10,Math.min(innerWidth-170,r.left))+'px'});
$('qb').onclick=async()=>{const t=String(getSelection()).trim();if(!t||!R)return;const txt2='«'+t+'»\n— '+R.b.title+' · MR\n'+shareUrl('b',R.id);try{if(navigator.share)await navigator.share({text:txt2});else{await navigator.clipboard.writeText(txt2);toast('نُسخ الاقتباس')}}catch(e){}$('qb').style.display='none'};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
/* ---------- المكتبة والمفضلة ---------- */
const bookOf=id=>D.books.find(b=>b.id===id);
function libRow(b,sub,menu){const r=h('div',{className:'row2'},cover(b),h('div',{className:'tx'},h('strong',{},b.title),h('div',{className:'mut'},aname(b.author_id)),sub?h('div',{className:'mut',style:'color:var(--ac)'},sub):null));
  r.style.cursor='pointer';r.onclick=e=>{if(e.target.closest('.ib'))return;go('book',b.id)};
  const m=ib('dots',()=>sheet(b.title,[['فتح الرواية',()=>go('book',b.id),'book'],[U.favs.has(b.id)?'إزالة من المفضلة':'إضافة للمفضلة',async()=>{await toggleFav(b.id);render(tab,[])},'heart'],[U.later.has(b.id)?'إزالة من «لاحقًا»':'قراءة لاحقًا',async()=>{await toggleLater(b.id);render(tab,[])},'mark']]));r.append(m);return r}
const LT=[['all','كل الروايات'],['reading','قيد القراءة'],['done','المنتهية'],['later','لاحقًا'],['hist','السجل'],['bm','الإشارات']];
let libTab='all';
screens.lib=async()=>{
  if(!uid)return[hd('مكتبتي'),loginCard('سجّل الدخول لتحفظ مكتبتك وتقدّمك في القراءة')];await loadData();
  const P=U.prog,ids=new Set([...U.favs,...U.later,...Object.keys(P),...Object.keys(U.reads)]),all=[...ids].map(bookOf).filter(Boolean);
  const sub=b=>P[b.id]?(fin(b)?'أنهيتها':'آخر فصل: '+(P[b.id].chapter_idx+1)+' من '+b.nch):'';
  let l;switch(libTab){case'reading':l=all.filter(b=>P[b.id]&&!fin(b));break;case'done':l=all.filter(fin);break;case'later':l=[...U.later].map(bookOf).filter(Boolean);break;case'hist':l=Object.entries(U.reads).sort((a,b)=>new Date(b[1])-new Date(a[1])).map(([id])=>bookOf(id)).filter(Boolean);break;default:l=all}
  const chips=h('div',{className:'chips'},LT.map(([k,t])=>{const c=h('button',{className:'chip'+(libTab===k?' on':'')},t);c.onclick=()=>{libTab=k;render('lib',[])};return c}));
  let body;if(libTab==='bm')body=U.bms.length?U.bms.map(x=>{const b=bookOf(x.book_id);if(!b)return null;const r=libRow(b,'فصل '+(x.chapter_idx+1)+' · '+ago(x.created_at));r.onclick=e=>{if(e.target.closest('.ib'))return;U.prog[b.id]={...(U.prog[b.id]||{}),book_id:b.id,user_id:uid,chapter_idx:x.chapter_idx,scroll:x.scroll};go('read',b.id,x.chapter_idx)};r.lastChild.onclick=()=>sheet('إشارة مرجعية',[['حذف الإشارة',async()=>{await ok(sb.from('bookmarks').delete().eq('id',x.id));U.bms=U.bms.filter(y=>y.id!==x.id);render('lib',[])},'trash',1]]);return r}):[empty('لا توجد إشارات مرجعية','mark',['استكشف الروايات',()=>go('explore')])];
  else body=l.length?l.map(b=>libRow(b,sub(b))):[empty('هنا تظهر الروايات التي تقرأها أو تحفظها','lib')];
  return[hd('مكتبتي',null,ib('search',()=>go('explore'))),chips,body]};
screens.favs=async()=>{
  if(!uid)return[hd('المفضلة'),loginCard('سجّل الدخول لتحفظ رواياتك المفضلة')];await loadData();const l=[...U.favs].map(bookOf).filter(Boolean);
  return[hd('المفضلة'),l.length?h('div',{className:'gr'},l.map(bcard)):empty('لم تضف أي رواية للمفضلة بعد','heart',['استكشف الروايات',()=>go('explore')])]};
const loginCard=t=>h('div',{className:'card c'},h('p',{className:'mut'},t),btn('تسجيل الدخول',()=>go('acct')));

/* ---------- المزيد ---------- */
const light=()=>{try{return localStorage.getItem('mr_light')==='1'}catch(e){return false}};
const applyTheme=()=>{const c=colorName(),t=TH[c];document.body.dataset.c=c;document.body.classList.toggle('light',light());THEMES.night[0]=t.bg;document.querySelector('meta[name=theme-color]')?.setAttribute('content',light()?t.light:t.bg)};
const colorPick=()=>{const box=h('div',{className:'sws',role:'group','aria-label':'لون التطبيق'},Object.entries(TH).map(([k,t])=>{const b=h('button',{type:'button','aria-pressed':String(k===colorName())},h('i',{style:'background:'+t.dot}),t.name);b.onclick=()=>{try{localStorage.setItem('mr_color',k)}catch(e){}applyTheme();[...box.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};return b}));return h('div',{className:'card'},h('strong',{},'لون التطبيق'),box)};
const li=(icon,t,f,right)=>{const b=h('button',{className:'li'},ic(icon,22),h('span',{className:'g'},t),right||h('span',{className:'ch'},ic('next',18)));b.onclick=f;return b};
screens.more=async()=>{
  const cp=uid?await rpc('comic_can_publish').catch(()=>false):false;
  const sw=h('span',{className:'sw'+(light()?'':' on')});
  return[hd('الإعدادات'),
    uid&&me?(()=>{const c=h('button',{className:'row2'},avatar(me,64),h('div',{className:'tx'},h('strong',{},nameOf(me)),h('div',{className:'mut'},me.is_owner?'.':roles.find(r=>r.id===me.role_id)?.name||'قارئ · استمتع بالقراءة')));c.onclick=()=>go('profile');return c})():loginCard('سجّل الدخول للتفاعل مع الروايات وحفظ تقدمك'),
    colorPick(),
    h('div',{className:'list'},li('moon','الوضع الليلي',()=>{try{localStorage.setItem('mr_light',light()?'0':'1')}catch(e){}applyTheme();sw.classList.toggle('on',!light())},sw),li('bell','الإشعارات',()=>go('notif'),unread()?h('span',{className:'pill'},String(unread())):null),li('heart','المجتمع',()=>go('community')),li('shield','إنجازاتي',()=>go('ach')),li('pen','كتاباتي',()=>go('write')),uid?li('gear','إدارة أعمالي (إيقاف وحذف)',()=>go('mine')):null,cp?li('book','استوديو المصوّرات',()=>go('studio')):null,isStaff()?li('shield','لوحة الإدارة',()=>go('admin')):null),
    h('div',{className:'list'},li('info','الشروط والخصوصية',()=>go('legal','privacy')),li('mail','تواصل معنا',()=>go('contact'))),
    uid?btn('تسجيل الخروج',async()=>{window.__manual=true;await sb.auth.signOut({scope:'local'})},'bad full'):null].flat()};
screens.profile=async()=>{
  if(!uid)return screens.acct();const pen=input('الاسم المستعار (اسمك ككاتب)',me.pen_name||''),dn=input('اسم العرض',me.display_name||''),bio=h('textarea',{placeholder:'نبذة تعريفية',maxLength:300,value:me.bio||''}),file=h('input',{type:'file',accept:'image/*',style:'display:none'}),pick=h('button',{className:'btn',type:'button',style:'margin:10px auto;display:flex;gap:6px;align-items:center'},'تغيير الصورة الشخصية');pick.onclick=()=>file.click();
  file.onchange=async()=>{try{const p=await upload(file.files[0],'avatar',256,256,true);await ok(sb.from('profiles').update({avatar_path:p}).eq('id',uid));await loadMe();toast('تم تحديث الصورة');render('profile',[])}catch(e){fail(e)}};
  const mine=await ok(sb.from('books').select('id,title,review_state').eq('author_id',uid));const fol=(await ok(sb.from('author_stats').select('followers').eq('author_id',uid).maybeSingle()))?.followers||0;await loadData();const myPub=D.books.filter(b=>b.author_id===uid),reads=myPub.reduce((a,b)=>a+st(b.id).reads,0);
  return[hd('حسابي',backBtn()),h('div',{className:'c'},avatar(me,96),h('div',{},pick,file)),h('div',{className:'stat',style:'margin-bottom:16px'},h('div',{},h('b',{},num(fol)),'متابعًا'),h('div',{},h('b',{},String(myPub.length)),'منشورة'),h('div',{},h('b',{},num(reads)),'قراءة')),field('اسم العرض',dn),field('الاسم المستعار (اسمك ككاتب)',pen),field('نبذة تعريفية',bio),
    btn('حفظ',async()=>{await ok(sb.from('profiles').update({display_name:dn.value.trim(),pen_name:pen.value.trim()||null,bio:bio.value.trim()}).eq('id',uid));await loadMe();loadData(1);toast('تم الحفظ')},'full'),
    h('div',{className:'row'},btn('حذف حسابي',async()=>{if(!confirm('حذف الحساب وكل رواياتك نهائيًا؟'))return;await rpc('delete_my_account');window.__manual=true;await sb.auth.signOut({scope:'local'})},'bad sm'))]};

/* ---------- الدخول ---------- */
/* أشهر أخطاء كتابة البريد */
const MAILFIX={'icoud.com':'icloud.com','iclod.com':'icloud.com','icloud.co':'icloud.com','icloud.con':'icloud.com','iclould.com':'icloud.com','gmial.com':'gmail.com','gmai.com':'gmail.com','gamil.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','hotmial.com':'hotmail.com','hotmai.com':'hotmail.com','hotmail.co':'hotmail.com','hotmail.con':'hotmail.com','outlok.com':'outlook.com','outlook.con':'outlook.com','yaho.com':'yahoo.com','yahoo.con':'yahoo.com'};
const mailFix=v=>{const[u,d]=v.trim().split('@');const f=MAILFIX[(d||'').toLowerCase()];return u&&f?u+'@'+f:null};
screens.acct=async(mode)=>{
  if(uid)return screens.more();
  let had=false;try{had=!!localStorage.getItem('mr_had')}catch(e){}
  const up=mode?mode==='up':!had;
  const nm=input('اسمك'),em=input('البريد الإلكتروني','','email'),pw=input(up?'كلمة المرور (8 أحرف على الأقل)':'كلمة المرور','','password'),agree=h('input',{type:'checkbox',style:'width:22px;height:22px;margin:0 0 0 10px;vertical-align:middle'});
  nm.name='name';nm.autocomplete='nickname';em.name='email';em.autocomplete='username';em.inputMode='email';em.spellcheck=false;em.autocapitalize='off';pw.name='password';pw.autocomplete=up?'new-password':'current-password';
  [nm,em,pw].forEach(i=>i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();document.getElementById('lg')?.click()}});
  const cred=()=>({email:em.value.trim(),password:pw.value});
  const tabs=h('div',{className:'tabs2',role:'group','aria-label':'نوع الدخول'},[['up','إنشاء حساب'],['in','دخول']].map(([m,t])=>{const x=h('button',{type:'button','aria-pressed':String(up===(m==='up'))},t);x.onclick=()=>render('acct',[m]);return x}));
  const head=[hd(up?'إنشاء حساب':'الدخول',backBtn()),h('div',{className:'c',style:'margin-bottom:14px'},LOGO(96)),tabs];
  const main=(t,f)=>Object.assign(btn(t,f,'full'),{id:'lg'});
  if(!up)return[...head,field('البريد الإلكتروني',em),field('كلمة المرور',pw),main('دخول',async()=>{const{error}=await sb.auth.signInWithPassword(cred());if(error)throw error}),
    h('div',{className:'c'},btn('نسيت كلمة المرور',async()=>{if(!em.value.trim())return toast('اكتب بريدك أولًا');const{error}=await sb.auth.resetPasswordForEmail(em.value.trim(),{redirectTo:location.origin+location.pathname});if(error)throw error;toast('تحقق من بريدك')},'alt sm'))];
  const terms=h('a',{style:'color:var(--ac);text-decoration:underline'},'شروط الاستخدام');terms.onclick=e=>{e.preventDefault();go('legal','terms')};
  const box=h('div',{},field('اسمك',nm),field('البريد الإلكتروني',em),field('كلمة المرور (8 أحرف على الأقل)',pw),h('label',{style:'display:block;margin:4px 0 14px'},agree,'أوافق على ',terms),
    main('إنشاء حسابي',async()=>{if(!nm.value.trim())return toast('اكتب اسمك');if(!em.value.includes('@'))return toast('اكتب بريدك صح');if(pw.value.length<8)return toast('كلمة المرور 8 أحرف على الأقل');if(!agree.checked)return toast('وافق على الشروط أولًا');
      const fx=mailFix(em.value);if(fx&&confirm('يمكن فيه خطأ بالبريد. تقصد '+fx+'؟'))em.value=fx;
      const{data,error}=await sb.auth.signUp({...cred(),options:{data:{display_name:nm.value.trim().slice(0,40)},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
      if(!data.session)box.replaceChildren(h('div',{className:'card c',role:'status'},h('h3',{},'باقي خطوة وحدة'),h('p',{},'افتح بريدك '+cred().email+' واضغط رابط التفعيل، وبعدها ارجع وسجّل دخول.'),h('p',{className:'mut'},'ما لقيت الرسالة؟ شيّك على البريد المزعج (Junk).'),btn('فعّلت، ودّني للدخول',()=>render('acct',['in']),'full')))}));
  return[...head,box]};

/* ---------- الإشعارات والصفحات ---------- */
screens.notif=async()=>{
  if(!uid)return[hd('الإشعارات',backBtn()),loginCard('سجّل الدخول لتصلك الإشعارات')];await loadData();await loadU();
  const l=U.notes;
  return[hd('الإشعارات',backBtn(),l.some(n=>!n.read)?ib('check',async()=>{await ok(sb.from('notices').update({read:true}).eq('user_id',uid).eq('read',false));U.notes.forEach(n=>n.read=true);render('notif',[])},1):null),
    l.length?l.map(n=>{const c=h('button',{className:'row2',style:n.read?'opacity:.65':'border-color:var(--ac)'},h('div',{className:'tx'},h('strong',{style:'font-size:15px'},n.msg),n.reason?h('div',{className:'mut'},n.reason):null,h('div',{className:'mut'},ago(n.created_at))));c.onclick=async()=>{if(!n.read){await sb.from('notices').update({read:true}).eq('id',n.id);n.read=true}if(n.book_id&&bookOf(n.book_id))go('book',n.book_id);else render('notif',[])};return c}):empty('لا توجد إشعارات','bell')]};
screens.legal=async(k)=>{const[t,ps]=LEGAL[k]||LEGAL.privacy;return[hd(t,backBtn()),h('div',{className:'row'},['privacy','terms'].map(x=>{const c=h('button',{className:'chip'+(x===k?' on':'')},LEGAL[x][0]);c.onclick=()=>go('legal',x);return c})),ps.map(p=>h('div',{className:'card'},p))]};
screens.contact=async()=>{
  if(!uid)return[hd('تواصل معنا',backBtn()),loginCard('سجّل الدخول لإرسال رسالتك')];const s=input('موضوع الرسالة'),m=h('textarea',{placeholder:'اكتب رسالتك للإدارة…',maxLength:400});
  return[hd('تواصل معنا',backBtn()),h('p',{className:'mut'},'رسالتك تصل مباشرة لفريق الإدارة.'),field('موضوع الرسالة',s),field('الرسالة',m),btn('إرسال',async()=>{if(!s.value.trim()||!m.value.trim())return toast('اكتب الموضوع والرسالة');const full={target_type:'contact',title:s.value.trim().slice(0,160),reason:'تواصل',details:m.value.trim().slice(0,400)};await ok(sb.from('reports').insert(full));pingReport(full);s.value=m.value='';toast('وصلت رسالتك، شكرًا لك')},'full')]};
function welcome(){const steps=[['book','اقرأ روايات عربية','اكتشف عوالم جديدة، وتابع قراءتك من حيث توقفت.'],['pen','اكتب وانشر','ارفع روايتك وفصولها وغلافها، وتنتشر مباشرة.'],['heart','تفاعل وتابع','أعجب وقيّم وعلّق، وتابع كتّابك المفضلين.']];let i=0;const w=h('div',{className:'wl'});
  const draw=()=>{const[icn,t,d]=steps[i];w.replaceChildren(h('div',{style:'color:var(--ac)'},ic(icn,64)),h('h2',{style:'margin:18px 0 8px'},t),h('p',{className:'mut',style:'max-width:300px'},d),h('div',{className:'dots'},steps.map((_,j)=>h('i',{className:j===i?'on':''}))),btn(i<2?'التالي':'ابدأ',()=>{if(i<2){i++;draw()}else{try{localStorage.setItem('mr_w','1')}catch(e){}w.remove()}}))};draw();document.body.append(w)}

/* ---------- المجتمع ---------- */
const POP=new Set();
const KINDS=[['talk','نقاش'],['theory','نظرية'],['guess','توقّع'],['question','سؤال']];
let ckind='talk',cspoil=false;
const communityView=async(bid)=>{
  let bk=null;if(bid){bk=await ok(sb.from('pub_books').select('id,title,author_id').eq('id',bid).maybeSingle());if(!bk)return[hd('النادي',backBtn()),empty('الرواية غير موجودة','book')]}
  let q=sb.from('posts').select('*').order('created_at',{ascending:false}).limit(50);q=bid?q.eq('book_id',bid):q.is('book_id',null);
  const l=await ok(q);
  const pf=async u=>{const need=[...new Set(u)].filter(x=>x&&!D.au[x]);if(need.length)(await ok(sb.from('profiles').select('id,display_name,pen_name,verified,avatar_path').in('id',need))).forEach(q=>D.au[q.id]=q)};
  await pf(l.map(x=>x.user_id));
  const ids=l.map(x=>x.id);
  const[lk,rp]=ids.length?await Promise.all([ok(sb.from('post_likes').select('post_id,user_id').in('post_id',ids)),ok(sb.from('post_replies').select('*').in('post_id',ids).order('created_at').limit(400))]):[[],[]];
  await pf(rp.map(x=>x.user_id));
  const re=()=>render(bid?'club':'community',bid?[bid]:[]);
  const box=h('textarea',{className:'body',placeholder:'شارك فكرة أو سؤال أو توصية…',maxLength:600,style:'min-height:80px'});
  const kc=bid?h('div',{className:'chips'},KINDS.map(([k,t])=>{const c=h('button',{className:'chip'+(ckind===k?' on':''),type:'button'},t);c.onclick=()=>{ckind=k;[...kc.children].forEach(x=>x.classList.toggle('on',x===c))};return c})):null,sp=bid?h('label',{style:'display:block;margin:8px 0'},h('input',{type:'checkbox',checked:cspoil,style:'width:20px;height:20px;margin:0 0 0 10px;vertical-align:middle',onchange:e=>cspoil=e.target.checked}),'يحتوي على حرق للأحداث'):null;
  const compose=uid&&me?h('div',{className:'card'},kc,box,sp,h('div',{className:'row'},btn('نشر',async x=>{const t=box.value.trim();if(!t)return toast('اكتب شيئًا أولاً');try{await ok(sb.from('posts').insert({user_id:uid,body:t,book_id:bid||null,kind:bid?ckind:'talk',spoiler:bid?cspoil:false}));toast('تم النشر');re()}catch(e){fail(e)}},'sm'))):loginCard('سجّل الدخول للمشاركة والتفاعل');
  const card=p=>{
    const a=D.au[p.user_id]||{},my=lk.some(x=>x.post_id===p.id&&x.user_id===uid),n=lk.filter(x=>x.post_id===p.id).length,rs=rp.filter(x=>x.post_id===p.id),open=POP.has(p.id);
    const who=h('button',{className:'row2',style:'padding:0;background:none;border:0'},avatar(a,40),h('div',{className:'tx'},h('strong',{},nameOf(a)),h('div',{className:'mut'},ago(p.created_at))));who.onclick=()=>go('author',p.user_id);
    const like=btn((my?'♥ ':'♡ ')+n,async()=>{if(!uid)return go('acct');try{if(my)await ok(sb.from('post_likes').delete().eq('post_id',p.id).eq('user_id',uid));else await ok(sb.from('post_likes').insert({post_id:p.id,user_id:uid}));re()}catch(e){fail(e)}},my?'sm':'alt sm');
    const rb=btn('الردود '+rs.length,()=>{open?POP.delete(p.id):POP.add(p.id);re()},'alt sm');
    const acts=h('div',{className:'row'},like,rb,
      (p.user_id===uid||can('delete'))&&btn('حذف',async()=>{if(!confirm('حذف المنشور؟'))return;try{await ok(sb.from('posts').delete().eq('id',p.id));re()}catch(e){fail(e)}},'bad sm'),
      uid&&p.user_id!==uid&&btn('إبلاغ',()=>report({target_type:'post',post_id:p.id,target_user:p.user_id,title:p.body.slice(0,80)}),'alt sm'));
    let rep=null;
    if(open){const inp=input('اكتب ردًا…','');inp.maxLength=400;
      rep=h('div',{style:'margin-top:10px;border-top:1px solid var(--line);padding-top:10px'},rs.map(r=>h('div',{style:'margin-bottom:10px'},h('strong',{style:'font-size:14px'},nameOf(D.au[r.user_id]||{})),h('span',{className:'mut',style:'margin-inline-start:8px;font-size:12px'},ago(r.created_at)),h('div',{},r.body),(r.user_id===uid||can('delete'))&&btn('حذف',async()=>{try{await ok(sb.from('post_replies').delete().eq('id',r.id));re()}catch(e){fail(e)}},'bad sm'))),
        uid?h('div',{className:'row',style:'flex-wrap:nowrap'},inp,btn('رد',async()=>{const t=inp.value.trim();if(!t)return;try{await ok(sb.from('post_replies').insert({post_id:p.id,user_id:uid,body:t}));re()}catch(e){fail(e)}},'sm')):null)}
    return h('div',{className:'card'},who,p.book_id?h('span',{className:'pill',style:'margin-top:6px'},(KINDS.find(k=>k[0]===p.kind)||[0,'نقاش'])[1]):null,(()=>{const t=h('div',{className:'txt',style:'margin:10px 0;white-space:pre-wrap'},p.body);if(p.spoiler){t.style.filter='blur(7px)';t.style.cursor='pointer';t.title='حرق';t.onclick=()=>{t.style.filter='';t.onclick=null};return h('div',{},h('span',{className:'pill'},'حرق · اضغط للإظهار'),t)}return t})(),acts,rep)};
  return[hd(bid?'نادي '+bk.title:'المجتمع',backBtn()),compose,l.length?l.map(card):empty(bid?'ابدأ أول نقاش حول هالرواية':'كن أول من يشارك في المجتمع','book')]};
screens.community=()=>communityView(null);
screens.club=id=>communityView(id);

/* ---------- الإنجازات والمستويات ---------- */
const LV=[[0,'قارئ جديد'],[30,'قارئ نشط'],[100,'قارئ متمرس'],[250,'عاشق الحكايات'],[600,'راوي ذهبي'],[1500,'أسطورة MR']];
const BADGES=[['book','أول قراءة',s=>s.books>=1,'اقرأ أول رواية'],['lib','قارئ شغوف',s=>s.books>=5,'اقرأ 5 روايات'],['bell','٣ أيام متتالية',s=>s.streak>=3,'اقرأ 3 أيام متتالية'],['moon','أسبوع قراءة',s=>s.streak>=7,'اقرأ 7 أيام متتالية'],['info','معلّق نشط',s=>s.comments>=5,'اكتب 5 تعليقات'],['user','عضو اجتماعي',s=>s.posts>=3,'انشر 3 منشورات في المجتمع'],['pen','ناقد',s=>s.ratings>=5,'قيّم 5 روايات'],['heart','جامع الحكايات',s=>s.favs>=5,'أضف 5 روايات للمفضلة'],['more','متابع الكتّاب',s=>s.follows>=3,'تابع 3 كتّاب']];
screens.ach=async()=>{
  if(!uid)return[hd('إنجازاتي',backBtn()),loginCard('سجّل الدخول لتشوف مستواك وشاراتك')];
  const s=await rpc('my_stats'),tr=await rpc('top_readers',{p_days:7}).catch(()=>[]);
  const need=[...new Set(tr.map(t=>t.user_id))].filter(x=>!D.au[x]);if(need.length)(await ok(sb.from('profiles').select('id,display_name,pen_name,verified,avatar_path').in('id',need))).forEach(q=>D.au[q.id]=q);
  let i=0;LV.forEach((l,k)=>{if(s.points>=l[0])i=k});const cur=LV[i],nx=LV[i+1],pc=nx?Math.round((s.points-cur[0])/(nx[0]-cur[0])*100):100;
  return[hd('إنجازاتي',backBtn()),
    h('div',{className:'card',style:'text-align:center'},h('div',{className:'mut'},'مستواك'),h('h2',{style:'color:var(--gold);margin:6px 0'},cur[1]),h('div',{className:'mut'},s.points+' نقطة'+(nx?' · باقي '+(nx[0]-s.points)+' للمستوى التالي ('+nx[1]+')':'')),
      h('div',{style:'height:10px;border-radius:6px;background:var(--s2);margin-top:12px;overflow:hidden'},h('div',{style:'height:100%;width:'+pc+'%;background:linear-gradient(90deg,var(--gold),var(--ac2))'}))),
    h('div',{className:'stat',style:'margin:16px 0'},[['books','روايات'],['days','أيام قراءة'],['streak','تتابع'],['comments','تعليقات']].map(([k,t])=>h('div',{},h('b',{},String(s[k]||0)),t))),
    h('div',{className:'sec gd'},h('h3',{},'الشارات')),
    h('div',{className:'catg'},BADGES.map(([ico,t,f,d])=>{const on=f(s),c=h('div',{className:'cat',style:on?'border-color:var(--gold)':'opacity:.45'},ic(ico,28),h('span',{},t));c.onclick=()=>toast(on?'حصلت عليها ✓':d);if(on)c.style.color='var(--gold)';return c})),
    h('p',{className:'mut',style:'margin-top:10px;font-size:12.5px'},'النقاط: 4 لكل رواية، 5 لكل يوم قراءة، 3 للتعليق أو المنشور، 2 للتقييم، 1 للمفضلة. تُحسب من نشاطك الفعلي على الخادم.'),
    tr.length?[h('div',{className:'sec gd'},h('h3',{},'أفضل القرّاء هذا الأسبوع')),tr.map((t,k)=>{const c=h('button',{className:'row2'},h('div',{className:'rk'+(k?'':' f')},String(k+1)),h('div',{className:'tx'},h('strong',{},nameOf(D.au[t.user_id]||{})),h('div',{className:'mut'},t.score+' نقطة')));c.onclick=()=>go('author',t.user_id);return c})]:null].flat()};
/* ---------- الكتابة ---------- */
const statusPill=b=>h('span',{className:'pill'},ST[b.review_state]||'مسودة');
screens.write=async()=>{
  if(!uid)return[hd('كتاباتي',backBtn()),loginCard('سجّل الدخول لتكتب روايتك')];
  if(!me.pen_name){const n=input('اسمك ككاتب');return[hd('ابدأ الكتابة',backBtn()),n,btn('حفظ',async()=>{if(!n.value.trim())return;await ok(sb.from('profiles').update({pen_name:n.value.trim()}).eq('id',uid));await loadMe();render('write',[])},'full')]}
  await loadData();const mine=await ok(sb.from('books').select('*').eq('author_id',uid).order('created_at',{ascending:false})),sts=mine.length?await ok(sb.from('book_stats').select('*').in('book_id',mine.map(b=>b.id))):[];const sf=id=>sts.find(x=>x.book_id===id),T=k=>sts.reduce((a,x)=>a+x[k],0);
  const dl=sts.length?await rpc('author_daily',{p_days:14}).catch(()=>[]):[];const mx=Math.max(1,...(dl||[]).map(x=>+x.n));const chart=(dl||[]).some(x=>+x.n)?h('div',{className:'card',style:'margin-bottom:14px'},h('div',{className:'mut',style:'margin-bottom:10px'},'القراءات آخر 14 يوم'),h('div',{className:'bars'},dl.map(x=>h('i',{title:x.day+': '+x.n,style:'height:'+Math.max(4,Math.round(+x.n/mx*64))+'px'})))):null;
  return[hd('كتاباتي',backBtn()),sts.length?h('div',{className:'stat',style:'margin-bottom:14px'},h('div',{},h('b',{},num(T('reads'))),'قراءة'),h('div',{},h('b',{},num(T('likes'))),'إعجاب'),h('div',{},h('b',{},num(T('favs'))),'مفضلة')):null,chart,
    btn('+ رواية جديدة',async()=>{const b=await ok(sb.from('books').insert({title:'رواية بلا عنوان'}).select().single());go('edit',b.id)},'full'),h('div',{className:'row'}),
    mine.length?mine.map(b=>{const s=sf(b.id),r=h('button',{className:'row2'},cover(b),h('div',{className:'tx'},h('strong',{},b.title),h('div',{},statusPill(b),catsOf(b).map(c=>h('span',{className:'pill'},c))),b.review_reason?h('p',{style:'color:var(--gold)'},'ملاحظة الإدارة: '+b.review_reason):null,s?h('div',{className:'mut'},num(s.reads)+' قراءة · '+num(s.likes)+' إعجاب'+(s.rn?' · '+s.avg.toFixed(1)+'★ ('+num(s.rn)+')':'')):null));r.onclick=()=>go('edit',b.id);return r}):empty('لم تكتب أي رواية بعد','pen')]};
const SWATCH=[['#FFFFFF','أبيض'],['#57D6D0','تركوازي'],['#5FB4FF','أزرق'],['#B48BFF','بنفسجي'],['#FF7FB0','وردي'],['#FF5D73','أحمر'],['#FF8A5B','برتقالي'],['#FFD45A','أصفر'],['#5FDB9A','أخضر']];
function colorField(b,cur,titleOf){
  const prev=h('div',{className:'tprev'}),box=h('div',{className:'tsw',role:'group','aria-label':'لون عنوان الرواية'});let sel=cur;
  const custom=h('input',{type:'color','aria-label':'لون آخر',value:cur||'#57d6d0'});
  const draw=()=>{const lk=lookOf(b),t=h('b',{},titleOf()||'عنوان الرواية');t.style.fontFamily="'"+lk.font+"'";t.style.color=sel?readable(sel):lk.ac;prev.replaceChildren(t);
    [...box.querySelectorAll('button')].forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.c===(sel||'').toUpperCase())))};
  const pick=async c=>{const old=sel;sel=c;draw();try{await ok(c?sb.from('book_styles').upsert({book_id:b.id,title_color:c},{onConflict:'book_id'}):sb.from('book_styles').delete().eq('book_id',b.id));if(D){D.clr=D.clr||{};if(c)D.clr[b.id]=c;else delete D.clr[b.id]}toast('تم حفظ لون العنوان')}catch(e){sel=old;draw();fail(e)}};
  const sw=(c,name)=>{const x=h('button',{type:'button','aria-label':name,style:c?'background:'+c:''},c?'':'تلقائي');x.dataset.c=c;x.onclick=()=>pick(c||null);return x};
  box.append(sw('','اللون التلقائي حسب التصنيف'),...SWATCH.map(([c,n])=>sw(c,n)),h('label',{className:'more'},custom,h('span',{},'لون آخر')));
  custom.onchange=()=>pick(custom.value.toUpperCase());draw();
  return{el:h('div',{className:'card'},h('strong',{},'لون عنوان الرواية'),prev,box),draw}}
screens.edit=async(id)=>{
  await loadData();const[b,ch]=await Promise.all([ok(sb.from('books').select('*').eq('id',id).single()),ok(sb.from('chapters').select('id,no,title,body,images,release_at,choices,ending').eq('book_id',id).order('no'))]);
  let sel=catsOf(b),done=b.completed;const title=input('عنوان الرواية',b.title==='رواية بلا عنوان'?'':b.title),desc=h('textarea',{placeholder:'نبذة عن الرواية',maxLength:1200,value:b.description||''}),cc=h('div',{className:'chips',style:'flex-wrap:wrap;margin:0 0 12px;padding:0'});cc.style.flexWrap='wrap';
  const drawC=()=>cc.replaceChildren(...D.cats.map(c=>{const x=h('button',{className:'chip'+(sel.includes(c)?' on':'')},c);x.onclick=()=>{if(sel.includes(c))sel=sel.filter(y=>y!==c);else if(sel.length<3)sel=[...sel,c];else toast('حتى 3 تصنيفات');drawC()};return x}));drawC();
  const save=()=>ok(sb.from('books').update({title:title.value.trim()||'رواية بلا عنوان',description:desc.value.trim(),category:sel.join('،'),completed:done}).eq('id',id));
  const file=h('input',{type:'file',accept:'image/*','aria-label':'غلاف الرواية',style:'display:none'});file.onchange=async()=>{try{await save();const p=await upload(file.files[0],id,400,600,true);await ok(sb.from('books').update({cover_path:p}).eq('id',id));toast('تم رفع الغلاف');render('edit',[id])}catch(e){fail(e)}};
  const sw=h('span',{className:'sw'+(done?' on':'')});
  const cur=((await sb.from('book_styles').select('title_color').eq('book_id',id).maybeSingle()).data||{}).title_color||null;
  const clr=colorField(b,cur&&cur.toUpperCase(),()=>title.value.trim());title.oninput=()=>clr.draw();
  return[hd('تحرير الرواية',ib('back',async()=>{try{await save()}catch(e){}history.back()},1)),h('div',{className:'row'},h('div',{style:'width:100px'},cover({...b,title:title.value||b.title})),h('div',{className:'grow'},h('div',{className:'mut'},'غلاف الرواية'),file,btn('رفع صورة الغلاف',()=>file.click(),'alt sm'),h('div',{},statusPill(b)),b.review_reason?h('div',{style:'color:var(--gold);font-size:13px'},'ملاحظة الإدارة: '+b.review_reason):null)),field('عنوان الرواية',title),clr.el,field('نبذة عن الرواية',desc),h('div',{className:'mut',style:'margin-bottom:6px'},'التصنيفات (حتى 3)'),cc,
    (()=>{const l=h('button',{className:'li',style:'border:1px solid var(--line);border-radius:18px;margin-bottom:12px'},h('span',{className:'g'},'الرواية مكتملة'),sw);l.onclick=()=>{done=!done;sw.classList.toggle('on',done)};return l})(),
    h('div',{className:'sec'},h('h3',{},'الفصول ('+ch.length+')')),h('div',{className:'list'},ch.length?ch.map((c,i)=>{const r=h('button',{className:'li'},h('span',{className:'mut'},String(i+1)),h('span',{className:'g'},c.title||'بدون عنوان'),h('span',{className:'mut'},c.body.length+' حرف'));r.onclick=async()=>{try{await save();go('chapter',id,c)}catch(e){fail(e)}};return r}):[h('div',{className:'li mut'},'لا توجد فصول')]),
    btn('+ فصل جديد',async()=>{await save();go('chapter',id,{no:ch.length?ch[ch.length-1].no+1:1,title:'',body:'',images:[]})},'alt full'),
    h('div',{className:'row'},btn('حفظ',async()=>{await save();toast('تم الحفظ')},'alt'),btn('معاينة',async()=>{await save();go('preview',id)},'alt'),btn('نشر',async()=>{await save();const fl=await rpc('submit_book',{p_book:id});if(fl&&fl.length)return toast('ما انتشرت، فيها كلمات محظورة: '+fl.join('، '));toast('انتشرت روايتك');await loadData(1);history.back()}),btn('حذف',async()=>{if(!confirm('حذف المسودة؟ النسخة المنشورة لا تتأثر.'))return;await ok(sb.from('books').delete().eq('id',id));history.back()},'bad'))]};
screens.chapter=async(id,c)=>{
  const t=input('عنوان الفصل',c.title),x=h('textarea',{className:'body',placeholder:'اكتب هنا…',value:c.body,maxLength:50000});let imgs=[...(c.images||[])],dirty=false;const dk='mr_d_'+uid+'_'+id+'_'+(c.id||'new'+c.no),dput=()=>{try{localStorage.setItem(dk,JSON.stringify({t:t.value,b:x.value,base:c.updated_at||c.body||''}))}catch(e){}},ddel=()=>{try{localStorage.removeItem(dk)}catch(e){}};try{const d=JSON.parse(localStorage.getItem(dk));if(d&&(d.t!==(c.title||'')||d.b!==(c.body||''))){if(confirm('عندك نص ما انحفظ لهذا الفصل. تبي ترجّعه؟')){t.value=d.t;x.value=d.b;dirty=true}else ddel()}}catch(e){}t.oninput=x.oninput=()=>{dirty=true;dput()};const loc=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,16)};const rel=h('input',{'aria-label':'موعد نشر الفصل',type:'datetime-local',value:c.release_at?loc(new Date(c.release_at)):''});rel.onchange=()=>dirty=true;
  const gal=h('div',{className:'row'}),drawG=()=>gal.replaceChildren(...imgs.map(p=>{const w=h('div',{style:'position:relative;width:92px'}),i=document.createElement('img');i.src=pubUrl(p);i.alt='';i.style.cssText='width:92px;height:92px;object-fit:cover;border-radius:14px';const d=h('button',{className:'ib bg',style:'position:absolute;top:2px;inset-inline-start:2px;width:30px;height:30px;border-radius:10px'},ic('trash',16));d.onclick=()=>{imgs=imgs.filter(y=>y!==p);dirty=true;drawG()};w.append(i,d);return w}));drawG();
  const others=(await ok(sb.from('chapters').select('id,no,title').eq('book_id',id).order('no'))).filter(y=>y.id!==c.id);
  let chs=(c.choices||[]).map(y=>({...y}));const chBox=h('div'),end=h('input',{type:'checkbox',checked:!!c.ending,style:'width:20px;height:20px;margin:0 0 0 10px;vertical-align:middle'});end.onchange=()=>dirty=true;
  const stats=c.id?await rpc('choice_stats',{p_chapter:c.id}).catch(()=>[]):[],total=(stats||[]).reduce((a,y)=>a+Number(y.n),0);
  const drawC=()=>chBox.replaceChildren(...chs.map((y,k)=>{const l=input('نص الخيار، مثل: افتح الباب الأول',y.l);l.maxLength=60;l.oninput=()=>{y.l=l.value;dirty=true};
      const sel=h('select',{},h('option',{value:''},'يودّي إلى فصل…'),others.map(o=>h('option',{value:o.id,selected:o.id===y.to},o.no+'. '+o.title)));sel.onchange=()=>{y.to=sel.value;dirty=true};
      const hit=(stats||[]).find(s=>s.choice===y.l);
      return h('div',{className:'card'},l,sel,total?h('div',{className:'mut'},Math.round(100*Number(hit?.n||0)/total)+'% من القرّاء اختاروه'):null,btn('حذف الخيار',()=>{chs.splice(k,1);dirty=true;drawC()},'bad sm'))}));drawC();
  const addC=btn('+ إضافة خيار للقارئ',()=>{if(!others.length)return toast('احفظ فصلاً ثانيًا أولاً عشان تربط الخيار فيه');if(chs.length>=4)return toast('حتى 4 خيارات');chs.push({l:'',to:''});dirty=true;drawC()},'alt sm');
  const save=async()=>{if(chs.some(y=>!y.l.trim()||!y.to)){toast('أكمل نص كل خيار والفصل اللي يودّي له');return false}if(!t.value.trim()||!x.value.trim()){toast('اكتب العنوان والنص');return false}const v={title:t.value.trim(),body:x.value,images:imgs,release_at:rel.value?new Date(rel.value).toISOString():null,choices:chs.map(y=>({l:y.l.trim(),to:y.to})),ending:end.checked};if(c.id)await ok(sb.from('chapters').update(v).eq('id',c.id));else c=await ok(sb.from('chapters').insert({...v,book_id:id,no:c.no}).select().single());dirty=false;ddel();return true};
  const file=h('input',{type:'file',accept:'image/*',style:'display:none'}),addI=h('button',{className:'btn alt sm',type:'button',style:'margin:8px 0'},'+ إضافة صورة');addI.onclick=()=>file.click();file.onchange=async()=>{if(imgs.length>=3)return toast('حتى 3 صور لكل فصل');try{imgs.push(await upload(file.files[0],'ch',1100,0,false));dirty=true;drawG();file.value=''}catch(e){fail(e)}};
  return[hd('تحرير الفصل',ib('back',async()=>{if(dirty&&!confirm('الخروج بدون حفظ؟'))return;ddel();history.back()},1)),field('عنوان الفصل',t),field('نص الفصل',x),h('div',{className:'mut',style:'margin-top:10px'},'موعد نشر الفصل (اختياري). يظهر للقرّاء بعد هذا الوقت'),rel,h('div',{className:'mut',style:'margin-top:10px'},'صور الفصل (حتى 3)'),gal,addI,file,h('div',{className:'sec gd'},h('h3',{},'رواية تفاعلية (اختياري)')),h('p',{className:'mut'},'أضف خيارات في آخر الفصل، وكل خيار يودّي لفصل مختلف. علّم "نهاية" على آخر فصل في كل مسار.'),chBox,addC,h('label',{style:'display:block;margin:12px 0'},end,'هذا الفصل نهاية للقصة'),h('div',{className:'row'},btn('حفظ',async()=>{if(await save())toast('تم الحفظ')}),c.id&&btn('حذف الفصل',async()=>{if(!confirm('حذف الفصل؟'))return;await ok(sb.from('chapters').delete().eq('id',c.id));dirty=false;history.back()},'bad'))]};
screens.preview=async(id)=>{
  loadP();const[b,ch]=await Promise.all([ok(sb.from('books').select('*').eq('id',id).single()),ok(sb.from('chapters').select('*').eq('book_id',id).order('no'))]);
  return[hd('معاينة',backBtn()),h('div',{className:'row',style:'align-items:flex-start;flex-wrap:nowrap'},h('div',{className:'grow'},h('h2',{},b.title),catsOf(b).map(c=>h('span',{className:'pill'},c)),h('p',{className:'mut'},b.description)),h('div',{style:'width:120px;flex:none'},cover(b))),
    ch.map((c,i)=>{const d=h('details',{className:'card'}),tx=h('div',{className:'txt'},c.body);tx.style.cssText='font-family:'+FONTS[P.font]+';font-size:'+P.size+'px;line-height:'+P.lh+';margin-top:10px';d.append(h('summary',{style:'font-family:Tajawal;font-weight:800;font-size:18px;cursor:pointer'},(i+1)+'. '+c.title),tx,(c.images||[]).map(p=>{const im=document.createElement('img');im.src=pubUrl(p);im.alt='';im.style.cssText='width:100%;border-radius:14px;margin-top:10px';return im}));return d}),
    btn('نشر',async()=>{const fl=await rpc('submit_book',{p_book:id});if(fl&&fl.length)return toast('ما انتشرت، فيها كلمات محظورة: '+fl.join('، '));toast('انتشرت روايتك');await loadData(1);history.go(-2)},'full')]};
