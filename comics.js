/* ---------- المصوّرات: استوديو النشر والمراجعة ---------- */
const CT={manga:'مانجا',manhwa:'مانهوا',manhua:'مانهوا صينية'};
const CL={ar:'العربية',en:'الإنجليزية',ja:'اليابانية',ko:'الكورية',zh:'الصينية',fr:'الفرنسية',other:'أخرى'};
const CS={ongoing:'مستمرة',completed:'مكتملة',hiatus:'متوقفة مؤقتًا'};
const CR={draft:'مسودة',pending:'بانتظار المراجعة',approved:'منشورة',changes:'تحتاج تعديل',rejected:'مرفوضة'};
const EDITABLE=['draft','changes','rejected'];
const opts=(o,v)=>h('select',{},Object.entries(o).map(([k,t])=>h('option',{value:k,selected:k===v},t)));
const cStore=()=>sb.storage.from('comics');
async function cUrls(paths){if(!paths.length)return{};const d=await ok(cStore().createSignedUrls(paths,3600));return Object.fromEntries(d.map(x=>[x.path,x.signedUrl]))}
const cImg=(src,style)=>{const i=document.createElement('img');i.loading='lazy';i.decoding='async';i.alt='';if(src)i.src=src;i.style.cssText=style;return i};
/* يصغّر الصورة لعرض 1080 ويضغطها تحت 1.5 ميغا */
async function cPack(f){
  if(!f||!/^image\//.test(f.type)||f.size>15e6)throw new Error('اختر صورة صالحة أصغر من 15 ميغابايت');
  const im=await loadImg(f),k=Math.min(1,1080/im.width),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  URL.revokeObjectURL(im.src);
  if(c.height>15000)throw new Error('الصورة طويلة جدًا، قسّمها إلى أجزاء: '+f.name);
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  for(const q of[.82,.7,.55]){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(b&&b.size<=1572864)return{b,w:c.width,h:c.height}}
  throw new Error('الصورة كبيرة جدًا: '+f.name)}
async function cPut(path,b){const r=await cStore().upload(path,b,{contentType:'image/jpeg'});if(r.error)throw r.error}
const cPick=(multi,label,cls,done)=>{const f=h('input',{type:'file',accept:'image/*',multiple:multi,style:'display:none'}),b=h('button',{className:'btn '+cls,type:'button'},label);b.onclick=()=>f.click();
  f.onchange=async()=>{b.disabled=true;try{await done([...f.files],b)}catch(e){fail(e)}b.disabled=false;b.textContent=label;f.value=''};return[b,f]};

screens.studio=async()=>{
  if(!uid)return[hd('استوديو المصوّرات',backBtn()),loginCard('سجّل الدخول للنشر')];
  const can_=await rpc('comic_can_publish'),mine=await ok(sb.from('comic_works').select('*').eq('owner_id',uid).order('created_at',{ascending:false}));
  const t=input('عنوان العمل'),ty=opts(CT,'manga');
  return[hd('استوديو المصوّرات',backBtn()),
    can_?h('div',{className:'card'},t,ty,btn('+ عمل جديد',async()=>{if(t.value.trim().length<2)return toast('اكتب عنوان العمل');const w=await ok(sb.from('comic_works').insert({title:t.value.trim(),type:ty.value}).select().single());go('cwork',w.id)},'full')):empty('النشر متاح للناشرين المعتمدين. راسلنا من «تواصل معنا».','info'),
    mine.map(w=>h('div',{className:'card'},h('strong',{},w.title),h('div',{className:'mut'},[CT[w.type],CR[w.review_state],w.hidden?'موقوفة':''].filter(Boolean).join(' · ')),h('div',{className:'row'},btn('فتح',()=>go('cwork',w.id),'alt sm'))))]};

screens.cwork=async(id)=>{
  const w=await ok(sb.from('comic_works').select('*').eq('id',id).single()),open=EDITABLE.includes(w.review_state);
  const[chs,cats,url]=await Promise.all([ok(sb.from('comic_chapters').select('*').eq('work_id',id).order('no')),ok(sb.from('comic_categories').select('*').order('pos')),cUrls(w.cover_path?[w.cover_path]:[])]);
  const t=input('عنوان العمل',w.title),d=h('textarea',{placeholder:'الوصف',maxLength:3000,value:w.description}),ty=opts(CT,w.type),la=opts(CL,w.language),stt=opts(CS,w.status);
  const sel=new Set(w.categories),chips=h('div',{className:'row'});
  const drawC=()=>chips.replaceChildren(...cats.filter(c=>c.type===ty.value).map(c=>{const b=h('button',{type:'button',className:'chip'+(sel.has(c.name)?' on':'')},c.name);b.onclick=()=>{if(!open)return;if(sel.has(c.name))sel.delete(c.name);else if(sel.size<5)sel.add(c.name);else return toast('خمسة تصنيفات كحد أقصى');drawC()};return b}));
  ty.onchange=()=>{sel.clear();drawC()};drawC();
  const rights=h('input',{type:'checkbox',checked:w.rights_confirmed,style:'width:20px;height:20px;margin:0 0 0 10px;vertical-align:middle'});
  const save=async()=>{if(!open)return;await ok(sb.from('comic_works').update({title:t.value.trim(),description:d.value.trim(),type:ty.value,language:la.value,status:stt.value,categories:[...sel],rights_confirmed:rights.checked}).eq('id',id))};
  if(!open)[t,d,ty,la,stt,rights].forEach(e=>e.disabled=true);
  const cover=open?cPick(false,w.cover_path?'تغيير الغلاف':'رفع الغلاف','alt full',async fs=>{if(!fs[0])return;const p=await cPack(fs[0]),path=uid+'/'+id+'/cover-'+Date.now()+'.jpg';await save();await cPut(path,p.b);const{error}=await sb.from('comic_works').update({cover_path:path}).eq('id',id);if(error)throw error;if(w.cover_path)await cStore().remove([w.cover_path]);render('cwork',[id])}):null;
  const no=input('رقم الفصل',String(chs.length?Math.floor(Math.max(...chs.map(c=>+c.no)))+1:1),'number'),ct=input('عنوان الفصل (اختياري)');
  const pendingWork=w.review_state==='pending',hasNew=chs.some(c=>EDITABLE.includes(c.review_state));
  return[hd(w.title,backBtn()),
    h('div',{className:'card'},CR[w.review_state]+(w.hidden?' · موقوفة':''),w.review_reason?h('div',{className:'mut'},'السبب: '+w.review_reason):null),
    await rpc('comic_stats',{p_work:id}).then(x=>x?h('div',{className:'stat',style:'margin-bottom:12px'},[['قرّاء مسجّلين',x.readers],['مفضلة',x.favs],['متابعين',x.follows],['تعليقات',x.comments]].map(([t,n])=>h('div',{},h('b',{},num(n)),t))):null).catch(()=>null),
    w.cover_path?cImg(url[w.cover_path],'display:block;width:150px;aspect-ratio:2/3;object-fit:cover;border-radius:16px;margin:0 auto 12px'):null,cover,
    field('العنوان',t),field('الوصف',d),field('النوع',ty),field('اللغة',la),field('حالة العمل',stt),h('div',{className:'mut'},'التصنيف'),chips,
    h('label',{style:'display:block;margin:10px 0'},rights,'أملك حقوق نشر هذا العمل أو لدي إذن من صاحبها'),
    open?btn('حفظ',async()=>{await save();toast('تم الحفظ')},'alt full'):null,
    h('h3',{style:'margin:18px 0 10px'},'الفصول'),
    chs.map(c=>h('div',{className:'card'},h('strong',{},'الفصل '+(+c.no)+(c.title?' · '+c.title:'')),h('div',{className:'mut'},CR[c.review_state]+(c.review_reason?' · '+c.review_reason:'')),h('div',{className:'row'},btn('الصفحات',async()=>{await save();go('cch',c.id)},'alt sm')))),
    h('div',{className:'card'},no,ct,btn('+ فصل',async()=>{await save();const c=await ok(sb.from('comic_chapters').insert({work_id:id,no:+no.value,title:ct.value.trim()}).select().single());go('cch',c.id)},'full')),
    !pendingWork&&(open||hasNew)?btn('إرسال للمراجعة',async()=>{await save();const fl=await rpc('comic_submit',{p_work:id});if(fl.length)return toast('فيه كلمات محظورة: '+fl.join('، '));toast('تم الإرسال للمراجعة');render('cwork',[id])},'full'):null,
    btn('حذف العمل',async()=>{if(!confirm('حذف العمل وكل فصوله؟'))return;const ids=chs.map(c=>c.id),ps=ids.length?await ok(sb.from('comic_pages').select('path').in('chapter_id',ids)):[];const files=[...ps.map(x=>x.path),w.cover_path].filter(Boolean);await ok(sb.from('comic_works').delete().eq('id',id));if(files.length)await cStore().remove(files);toast('تم الحذف');history.back()},'bad full')]};

screens.cch=async(cid)=>{
  const c=await ok(sb.from('comic_chapters').select('*').eq('id',cid).single()),open=EDITABLE.includes(c.review_state);
  const pages=await ok(sb.from('comic_pages').select('*').eq('chapter_id',cid).order('pos')),url=await cUrls(pages.map(p=>p.path));
  const redraw=()=>render('cch',[cid]);
  const move=async(i,j)=>{const l=pages.map(p=>p.path);[l[i],l[j]]=[l[j],l[i]];await rpc('comic_reorder',{p_chapter:cid,p_paths:l});redraw()};
  const add=open?cPick(true,'+ إضافة صفحات','full',async(fs,b)=>{
    fs.sort((a,z)=>a.name.localeCompare(z.name,'en',{numeric:true}));
    let pos=pages.length?pages[pages.length-1].pos:0;if(pos+fs.length>300)return toast('الحد 300 صفحة للفصل');
    try{for(let i=0;i<fs.length;i++){b.textContent='جارٍ الرفع '+(i+1)+' من '+fs.length;const p=await cPack(fs[i]),path=uid+'/'+c.work_id+'/'+cid+'/'+crypto.randomUUID()+'.jpg';await cPut(path,p.b);await ok(sb.from('comic_pages').insert({chapter_id:cid,pos:++pos,path,width:p.w,height:p.h}))}}
    finally{redraw()}}):null;
  return[hd('الفصل '+(+c.no),backBtn()),h('div',{className:'mut'},CR[c.review_state]+' · '+pages.length+' صفحة'),add,
    pages.map((p,i)=>h('div',{className:'card'},h('div',{className:'mut'},'صفحة '+(i+1)),cImg(url[p.path],'display:block;width:100%;max-width:360px;height:auto;margin:8px auto;aspect-ratio:'+p.width+'/'+p.height),
      open?h('div',{className:'row'},i>0&&btn('↑ قبل',()=>move(i,i-1),'alt sm'),i<pages.length-1&&btn('↓ بعد',()=>move(i,i+1),'alt sm'),btn('حذف',async()=>{await ok(sb.from('comic_pages').delete().eq('path',p.path));await cStore().remove([p.path]);redraw()},'bad sm')):null)),
    open?btn('حذف الفصل',async()=>{if(!confirm('حذف الفصل؟'))return;await ok(sb.from('comic_chapters').delete().eq('id',cid));if(pages.length)await cStore().remove(pages.map(p=>p.path));history.back()},'bad full'):null]};

screens.creview=async()=>{
  const[pc,all]=await Promise.all([ok(sb.from('comic_chapters').select('work_id').eq('review_state','pending')),ok(sb.from('comic_works').select('*').order('updated_at',{ascending:false}).limit(200))]);
  const wait=new Set(pc.map(x=>x.work_id)),isW=w=>w.review_state==='pending'||wait.has(w.id);
  const card=w=>h('div',{className:'card'},h('strong',{},w.title),h('div',{className:'mut'},[CT[w.type],isW(w)?'بانتظار المراجعة':CR[w.review_state],w.hidden?'موقوفة':''].filter(Boolean).join(' · ')),h('div',{className:'row'},btn('معاينة',()=>go('crev',w.id),'alt sm')));
  return[hd('مراجعة المصوّرات',backBtn()),all.some(isW)?all.filter(isW).map(card):empty('لا يوجد ما ينتظر المراجعة'),h('h3',{style:'margin:18px 0 10px'},'كل الأعمال'),all.filter(w=>!isW(w)&&w.review_state!=='draft').map(card)]};

screens.crev=async(id)=>{
  const w=await ok(sb.from('comic_works').select('*').eq('id',id).single()),chs=await ok(sb.from('comic_chapters').select('*').eq('work_id',id).order('no'));
  const owner=await ok(sb.from('profiles').select('display_name,pen_name').eq('id',w.owner_id).maybeSingle()),url=await cUrls(w.cover_path?[w.cover_path]:[]);
  const waiting=w.review_state==='pending'||chs.some(c=>c.review_state==='pending');
  const act=(t,a,cls,ask)=>btn(t,async()=>{const r=ask?prompt('السبب؟'):'';if(r===null)return;await rpc('comic_decide',{p_work:id,p_action:a,p_reason:r});toast('تم');history.back()},cls);
  const view=c=>{const box=h('div',{}),b=btn('عرض الصفحات',async()=>{const ps=await ok(sb.from('comic_pages').select('*').eq('chapter_id',c.id).order('pos')),u=await cUrls(ps.map(p=>p.path));box.replaceChildren(...ps.map(p=>cImg(u[p.path],'display:block;width:100%;height:auto;margin-top:6px;aspect-ratio:'+p.width+'/'+p.height)))},'alt sm');
    return h('div',{className:'card'},h('strong',{},'الفصل '+(+c.no)+(c.title?' · '+c.title:'')),h('div',{className:'mut'},CR[c.review_state]),h('div',{className:'row'},b),box)};
  return[hd('معاينة',backBtn()),w.cover_path?cImg(url[w.cover_path],'display:block;width:170px;aspect-ratio:2/3;object-fit:cover;border-radius:16px;margin:0 auto 12px'):null,
    h('div',{className:'card'},h('strong',{},w.title),h('div',{className:'mut'},[CT[w.type],CL[w.language],CS[w.status],nameOf(owner||{})].join(' · ')),h('div',{className:'mut'},w.categories.join('، ')),h('p',{},w.description),h('div',{className:'mut'},w.rights_confirmed?'أقرّ الناشر بملكية الحقوق':'لم يقر بالحقوق')),
    chs.filter(c=>c.review_state!=='draft').map(view),
    waiting?h('div',{className:'row'},can('decide')&&act('قبول ونشر','approved','sm'),can('notes')&&act('يحتاج تعديل','changes','alt sm',1),can('decide')&&act('رفض','rejected','bad sm',1)):null,
    w.review_state==='approved'&&can('decide')?act(w.hidden?'إعادة النشر':'إيقاف العمل',w.hidden?'unhide':'hide','bad full',!w.hidden):null]};

/* ---------- إدارة أعمالي: إيقاف وحذف ---------- */
screens.mine=async()=>{
  if(!uid)return[hd('إدارة أعمالي',backBtn()),loginCard('سجّل الدخول لإدارة أعمالك')];
  const[drafts,pubs,comics]=await Promise.all([ok(sb.from('books').select('id,title').eq('author_id',uid)),ok(sb.from('pub_books').select('id,title,hidden,deleted,mod_reason,author_paused').eq('author_id',uid)),ok(sb.from('comic_works').select('id,title,type,cover_path,review_state,hidden,author_paused').eq('owner_id',uid))]);
  const redraw=()=>{D=null;render('mine',[])};
  const row=(title,state,...acts)=>h('div',{className:'card'},h('strong',{},title),h('div',{className:'mut'},state),h('div',{className:'row'},acts));
  const ids=[...new Set([...drafts,...pubs].map(x=>x.id))];
  const novels=ids.map(id=>{const d=drafts.find(x=>x.id===id),p=pubs.find(x=>x.id===id),mod=p&&(p.deleted||p.mod_reason!=null||(p.hidden&&!p.author_paused));
    const state=!p?'مسودة غير منشورة':mod?'موقوفة من الإدارة':p.hidden?'أوقفتها أنت (مخفية عن القرّاء)':'منشورة';
    const act=a=>async()=>{if(a==='delete'&&!confirm('حذف الرواية نهائيًا مع تعليقاتها وتقييماتها؟ ما تقدر ترجعها.'))return;await rpc('my_book_action',{p_book:id,p_action:a});toast('تم');redraw()};
    return row((p||d).title,state,
      d&&btn('تعديل',()=>go('edit',id),'alt sm'),
      p&&!mod&&btn(p.hidden?'إعادة النشر':'إيقاف العمل',act(p.hidden?'resume':'pause'),'alt sm'),
      !mod&&btn('حذف نهائي',act('delete'),'bad sm'))});
  const cms=comics.map(w=>row(w.title,[CT[w.type],CR[w.review_state],w.hidden?'موقوف من الإدارة':w.author_paused?'أوقفته أنت':''].filter(Boolean).join(' · '),
    btn('فتح',()=>go('cwork',w.id),'alt sm'),
    w.review_state==='approved'&&!w.hidden&&btn(w.author_paused?'إعادة النشر':'إيقاف العمل',async()=>{await rpc('my_comic_pause',{p_work:w.id,p_on:!w.author_paused});toast('تم');redraw()},'alt sm'),
    !w.hidden&&btn('حذف نهائي',async()=>{if(!confirm('حذف العمل وكل فصوله نهائيًا؟'))return;const ch=await ok(sb.from('comic_chapters').select('id').eq('work_id',w.id)),ps=ch.length?await ok(sb.from('comic_pages').select('path').in('chapter_id',ch.map(c=>c.id))):[];const files=[...ps.map(x=>x.path),w.cover_path].filter(Boolean);await ok(sb.from('comic_works').delete().eq('id',w.id));if(files.length)await cStore().remove(files);toast('تم الحذف');redraw()},'bad sm')));
  return[hd('إدارة أعمالي',backBtn()),novels.length||cms.length?[novels,cms]:empty('ما عندك أعمال بعد')]};

/* ---------- المصوّرات: القسم والقارئ ---------- */
let cFil={type:'',cat:'',lang:'',q:''};
const cPublic=()=>sb.from('comic_works').select('*').eq('review_state','approved').eq('hidden',false).eq('author_paused',false);
screens.comics=async()=>{
  const[works,cats]=await Promise.all([ok(cPublic().order('published_at',{ascending:false}).limit(300)),ok(sb.from('comic_categories').select('*').order('pos'))]);
  const url=await cUrls(works.map(w=>w.cover_path).filter(Boolean));
  const chips=h('div',{className:'chips'}),cc=h('div',{className:'chips'}),grid=h('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px'}),q=input('ابحث باسم العمل',cFil.q),la=opts({'':'كل اللغات',...CL},cFil.lang);q.type='search';
  const chip=(t,on,f)=>{const b=h('button',{type:'button',className:'chip'+(on?' on':'')},t);b.onclick=f;return b};
  const draw=()=>{
    chips.replaceChildren(...Object.entries({'':'الكل',...CT}).map(([k,t])=>chip(t,cFil.type===k,()=>{cFil.type=k;cFil.cat='';draw()})));
    const names=[...new Set(cats.filter(c=>!cFil.type||c.type===cFil.type).map(c=>c.name))];
    cc.replaceChildren(chip('كل التصنيفات',!cFil.cat,()=>{cFil.cat='';draw()}),...names.map(n=>chip(n,cFil.cat===n,()=>{cFil.cat=n;draw()})));
    const l=works.filter(w=>(!cFil.type||w.type===cFil.type)&&(!cFil.cat||w.categories.includes(cFil.cat))&&(!cFil.lang||w.language===cFil.lang)&&(!cFil.q||norm(w.title).includes(norm(cFil.q))));
    grid.replaceChildren(...(l.length?l.map(w=>{const b=h('button',{type:'button',style:'text-align:start'},cImg(url[w.cover_path],'display:block;width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:14px;background:var(--s2)'),h('div',{style:'font-weight:600;font-size:13px;margin-top:6px'},w.title),h('div',{className:'mut',style:'font-size:12px'},CT[w.type]));b.onclick=()=>go('comic',w.id);return b}):[h('div',{style:'grid-column:1/-1'},empty('ما فيه أعمال هنا بعد','book'))]))};
  q.oninput=()=>{cFil.q=q.value.trim();draw()};la.onchange=()=>{cFil.lang=la.value;draw()};draw();
  return[hd('المصوّرات'),chips,q,cc,la,grid]};

const cLocal=id=>{try{return JSON.parse(localStorage.getItem('mr_c_'+id))}catch(e){return null}};
async function cPos(wid){const l=cLocal(wid);if(!uid)return l;const r=await ok(sb.from('comic_progress').select('chapter_id,page,updated_at').eq('work_id',wid).maybeSingle()).catch(()=>null);
  return r&&(!l||new Date(r.updated_at)>l.at)?{chapter_id:r.chapter_id,page:r.page}:l}
function cSave(wid,cid,page){try{localStorage.setItem('mr_c_'+wid,JSON.stringify({chapter_id:cid,page,at:Date.now()}))}catch(e){}
  if(uid)sb.from('comic_progress').upsert({user_id:uid,work_id:wid,chapter_id:cid,page,updated_at:new Date().toISOString()}).then(()=>{},()=>{})}
const cChapters=async wid=>(await ok(sb.from('comic_chapters').select('id,no,title').eq('work_id',wid).eq('review_state','approved').order('no')));

screens.comic=async(id)=>{
  const w=await ok(sb.from('comic_works').select('*').eq('id',id).single());
  const[chs,url,pos,owner]=await Promise.all([cChapters(id),cUrls(w.cover_path?[w.cover_path]:[]),cPos(id),ok(sb.from('profiles').select('display_name,pen_name').eq('id',w.owner_id).maybeSingle())]);
  const last=pos&&chs.find(c=>c.id===pos.chapter_id);
  return[hd(w.title,backBtn()),w.cover_path?cImg(url[w.cover_path],'display:block;width:170px;aspect-ratio:2/3;object-fit:cover;border-radius:18px;margin:0 auto 12px'):null,
    h('div',{className:'card'},h('div',{className:'mut'},[CT[w.type],CL[w.language],CS[w.status],nameOf(owner||{})].join(' · ')),h('div',{className:'mut'},w.categories.join('، ')),h('p',{},w.description)),
    chs.length?btn(last?'كمّل الفصل '+(+last.no):'ابدأ القراءة',()=>go('creader',(last||chs[0]).id),'full'):null,
    h('div',{className:'list',style:'margin-top:12px'},chs.length?chs.map(c=>li('book','الفصل '+(+c.no)+(c.title?' · '+c.title:''),()=>go('creader',c.id))):[h('div',{className:'li mut'},'لا توجد فصول')]),
    w.review_state==='approved'?await cEngage(w):null]};

screens.creader=async(cid)=>{
  const s=seq,c=await ok(sb.from('comic_chapters').select('*').eq('id',cid).single());
  const[w,pages,chs,pos]=await Promise.all([ok(sb.from('comic_works').select('id,title,type').eq('id',c.work_id).single()),ok(sb.from('comic_pages').select('*').eq('chapter_id',cid).order('pos')),cChapters(c.work_id),cPos(c.work_id)]);
  const url=await cUrls(pages.map(p=>p.path));
  if(s!==seq)return[];
  if(!pages.length)return[hd(w.title,backBtn()),empty('لا توجد صفحات')];
  const at=chs.findIndex(x=>x.id===cid),next=at>=0?chs[at+1]:null,prev=at>0?chs[at-1]:null;
  const jump=x=>{history.replaceState({n:'creader',a:[x.id]},'');render('creader',[x.id])};
  let paged;try{paged=localStorage.getItem('mr_cmode_'+w.type)}catch(e){}paged=paged?paged==='p':w.type==='manga';
  let i=pos&&pos.chapter_id===cid?Math.min(Math.max(pos.page-1,0),pages.length-1):0,zoom=1,tm;
  const root=h('div',{id:'crd',style:'position:fixed;inset:0;z-index:9;background:#000;color:#fff;display:flex;flex-direction:column;direction:rtl'});
  const sc=h('div',{style:'flex:1;overflow:auto;-webkit-overflow-scrolling:touch;direction:ltr'}),count=h('span',{style:'min-width:74px;text-align:center;font-size:13px'});
  const tb=(t,f,label)=>{const b=h('button',{type:'button','aria-label':label||t,style:'min-width:44px;min-height:44px;color:#fff;font-size:14px;border-radius:12px;background:#1c1c22;padding:0 10px'},t);b.onclick=f;return b};
  const bar=(...k)=>h('div',{style:'display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 10px;padding-bottom:calc(8px + env(safe-area-inset-bottom));background:#0c0c10'},...k);
  const mark=()=>{count.textContent=(i+1)+' / '+pages.length;clearTimeout(tm);tm=setTimeout(()=>cSave(w.id,cid,i+1),700)};
  const img=p=>{const e=cImg(url[p.path],'display:block;margin:0 auto;height:auto;width:'+zoom*100+'%;max-width:'+zoom*720+'px;aspect-ratio:'+p.width+'/'+p.height);return e};
  const step=d=>{const n=i+d;if(n<0)return prev?jump(prev):toast('هذي أول صفحة');if(n>=pages.length)return next?jump(next):toast('خلصت آخر فصل');i=n;draw()};
  let els=[];
  const draw=()=>{
    if(paged){const e=img(pages[i]);e.loading='eager';e.onclick=ev=>step(ev.clientX<innerWidth/2?1:-1);sc.replaceChildren(e);sc.scrollTop=0;sc.scrollLeft=0;if(pages[i+1])new Image().src=url[pages[i+1].path]}
    else{els=pages.map(img);sc.replaceChildren(...els,h('div',{style:'padding:20px;text-align:center;direction:rtl'},next?tb('الفصل التالي',()=>jump(next)):'انتهت الفصول المتاحة'));requestAnimationFrame(()=>{if(els[i])sc.scrollTop=els[i].offsetTop-sc.offsetTop})}
    mark()};
  sc.onscroll=()=>{if(paged||!els.length)return;const y=sc.scrollTop+sc.offsetTop+sc.clientHeight/3;let k=0;while(k<els.length-1&&els[k+1].offsetTop<=y)k++;if(k!==i){i=k;mark()}};
  const zm=d=>{zoom=Math.min(3,Math.max(1,zoom+d));draw()};
  const mode=tb(paged?'تمرير':'صفحات',()=>{paged=!paged;mode.textContent=paged?'تمرير':'صفحات';try{localStorage.setItem('mr_cmode_'+w.type,paged?'p':'s')}catch(e){}draw()},'طريقة القراءة');
  root.append(bar(tb('رجوع',()=>history.back()),h('strong',{style:'font-size:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis'},'الفصل '+(+c.no)),h('div',{style:'display:flex;gap:6px'},uid?tb('حفظ',async()=>{const{error}=await sb.from('comic_saved').insert({chapter_id:cid});toast(error&&error.code!=='23505'?'تعذر الحفظ':'انحفظ الفصل في مكتبتك')},'حفظ الفصل في المكتبة'):null,mode)),sc,
    bar(tb('السابق',()=>step(-1)),tb('−',()=>zm(-.5),'تصغير'),count,tb('+',()=>zm(.5),'تكبير'),tb('التالي',()=>step(1))));
  document.body.append(root);draw();
  return[hd(w.title,backBtn())]};

/* ---------- المصوّرات: التفاعل ---------- */
async function cEngage(w){
  const id=w.id,mine=async(t,k='work_id',v=id)=>uid?await ok(sb.from(t).select('*').eq('user_id',uid).eq(k,v).maybeSingle()):null;
  const[fav,fol,rat,pfol,st_,cms]=await Promise.all([mine('comic_favorites'),mine('comic_follows'),mine('comic_ratings'),uid?ok(sb.from('follows').select('author_id').eq('follower_id',uid).eq('author_id',w.owner_id).maybeSingle()):null,rpc('comic_stats',{p_work:id}).catch(()=>null),ok(sb.from('comic_comments').select('*').eq('work_id',id).order('created_at',{ascending:false}).limit(100))]);
  const ids=[...new Set(cms.map(c=>c.user_id))],names={};if(ids.length)(await ok(sb.from('profiles').select('id,display_name,pen_name,verified').in('id',ids))).forEach(p=>names[p.id]=nameOf(p));
  const re=()=>render('comic',[id]),need=f=>async()=>{if(!uid)return go('acct');await f();re()};
  const tog=(on,t,row,match)=>need(async()=>{if(on){let q=sb.from(t).delete();for(const[k,v]of Object.entries(match))q=q.eq(k,v);await ok(q)}else await ok(sb.from(t).insert(row))});
  const s=st_||{};
  const body=h('textarea',{placeholder:'اكتب تعليقك',maxLength:600});
  return[h('div',{className:'mut c'},'★ '+(s.ratings?s.avg+' ('+s.ratings+')':'جديد')+' · '+num(s.readers||0)+' قارئ مسجّل · '+num(s.follows||0)+' متابع'),
    h('div',{className:'row',style:'justify-content:center'},
      btn(fav?'♥ في المفضلة':'♡ للمفضلة',tog(fav,'comic_favorites',{work_id:id},{work_id:id,user_id:uid}),'alt sm'),
      btn(fol?'إلغاء متابعة العمل':'متابعة العمل',tog(fol,'comic_follows',{work_id:id},{work_id:id,user_id:uid}),'alt sm'),
      w.owner_id!==uid&&btn(pfol?'إلغاء متابعة الناشر':'متابعة الناشر',tog(pfol,'follows',{follower_id:uid,author_id:w.owner_id},{follower_id:uid,author_id:w.owner_id}),'alt sm')),
    h('div',{className:'row',style:'justify-content:center;direction:rtl'},[1,2,3,4,5].map(n=>{const b=btn(rat&&rat.stars>=n?'★':'☆',need(async()=>{await ok(sb.from('comic_ratings').upsert({user_id:uid,work_id:id,stars:n}))}),'alt sm');b.setAttribute('aria-label','تقييم '+n);return b})),
    h('h3',{style:'margin:18px 0 10px'},'التعليقات ('+cms.length+')'),
    uid?h('div',{},body,btn('إرسال',async()=>{if(!body.value.trim())return;await ok(sb.from('comic_comments').insert({work_id:id,body:body.value.trim()}));re()},'full'),h('div',{className:'row'})):loginCard('سجّل الدخول لتعلّق'),
    cms.map(c=>h('div',{className:'card'},h('strong',{},names[c.user_id]||'قارئ'),h('div',{},c.body),h('div',{className:'row'},h('span',{className:'mut'},ago(c.created_at)),
      (c.user_id===uid||can('delete'))&&btn('حذف',async()=>{if(!confirm('حذف التعليق؟'))return;await ok(sb.from('comic_comments').delete().eq('id',c.id));re()},'bad sm'),
      uid&&c.user_id!==uid&&btn('إبلاغ',()=>report({target_type:'comic',comic_id:id,target_user:c.user_id,title:('تعليق: '+c.body).slice(0,160)}),'alt sm')))),
    uid&&w.owner_id!==uid?btn('إبلاغ عن العمل أو انتهاك حقوق',()=>report({target_type:'comic',comic_id:id,target_user:w.owner_id,title:w.title.slice(0,160)}),'bad full'):null]}
async function cSavedList(){
  const sv=await ok(sb.from('comic_saved').select('chapter_id').eq('user_id',uid).order('created_at',{ascending:false}));if(!sv.length)return null;
  const ch=await ok(sb.from('comic_chapters').select('id,no,work_id').in('id',sv.map(x=>x.chapter_id)));if(!ch.length)return null;
  const ws=await ok(sb.from('comic_works').select('id,title').in('id',ch.map(c=>c.work_id)));
  return[h('h3',{style:'margin:18px 0 10px'},'فصول مصوّرة محفوظة'),h('div',{className:'list'},sv.map(x=>ch.find(c=>c.id===x.chapter_id)).filter(Boolean).map(c=>li('book',(ws.find(w=>w.id===c.work_id)?.title||'')+' · الفصل '+(+c.no),()=>go('creader',c.id))))]}
async function cFavList(){
  const f=await ok(sb.from('comic_favorites').select('work_id').eq('user_id',uid));if(!f.length)return null;
  const ws=await ok(sb.from('comic_works').select('id,title,type').in('id',f.map(x=>x.work_id)));
  return ws.length?[h('h3',{style:'margin:18px 0 10px'},'مصوّرات مفضلة'),h('div',{className:'list'},ws.map(w=>li('heart',w.title+' · '+CT[w.type],()=>go('comic',w.id))))]:null}
{const favs0=screens.favs,lib0=screens.lib;
screens.favs=async()=>{const a=await favs0(),b=uid?await cFavList().catch(()=>null):null;return b?[...a,...b]:a};
screens.lib=async()=>{const a=await lib0(),b=uid?await cSavedList().catch(()=>null):null;return b?[...a,...b]:a}}

