/* ---------- التشغيل ---------- */
(async()=>{
  const hide=()=>{const s=$('splash');s.style.opacity=0;setTimeout(()=>s.remove(),500)};
  if(!window.supabase){$('splash').querySelector('span').textContent='تعذر تحميل المكتبة. تأكد من الاتصال وحدّث الصفحة.';return}
  sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});applyTheme();let started=false;/* نسخة واحدة فقط من مفتاح الجلسة (تديرها المكتبة). أي نسخة ثانية تصير قديمة، واستخدامها يلغي الجلسة */
  try{localStorage.removeItem('mr_bk');document.cookie='mr_rt=;path=/;max-age=0;SameSite=Lax;Secure'}catch(e){}document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sb.auth.getSession().catch(()=>{})});
  /* عداد زيارات بدون بيانات شخصية: رقم عشوائي للجهاز + من وين جا */
  const logVisit=()=>{try{const day=new Date().toDateString();if(localStorage.getItem('mr_vd')===day||!crypto.randomUUID)return;
    let v=localStorage.getItem('mr_vid');if(!v){v=crypto.randomUUID();localStorage.setItem('mr_vid',v)}
    const x=(navigator.userAgent+' '+document.referrer+' '+location.search).toLowerCase();
    const src=/tiktok|bytedance|musical_ly|trill|ttclid/.test(x)?'tiktok':/instagram/.test(x)?'instagram':/snapchat|sccid/.test(x)?'snapchat':/twitter|t\.co\//.test(x)?'x':/google\./.test(document.referrer)?'google':!document.referrer?'direct':'other';
    sb.rpc('log_visit',{p_vid:v,p_src:src}).then(r=>{if(!r.error)localStorage.setItem('mr_vd',day)})}catch(e){}};
  const boot=async()=>{try{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}try{if(!localStorage.getItem('mr_t'))localStorage.setItem('mr_t',new Date().toISOString().slice(5,16).replace('T',' '))}catch(e){}const m=location.hash.match(/([ba])=([0-9a-f-]{36})/),nm=m?(m[1]==='a'?'author':'book'):'home';history.replaceState(m?{n:nm,a:[m[2]]}:{n:'home',a:[]},'');await render(nm,m?[m[2]]:[]);hide();try{if(!localStorage.getItem('mr_w'))welcome()}catch(e){}};
  sb.auth.onAuthStateChange((ev,s)=>setTimeout(async()=>{
    const id=s?.user?.id||null;
    if(id)try{localStorage.setItem('mr_had','1')}catch(e){}
    setTimeout(logVisit,1500);
    if(ev==='PASSWORD_RECOVERY'){const p=prompt('كلمة المرور الجديدة (8 أحرف على الأقل)');if(p?.length>=8){const{error}=await sb.auth.updateUser({password:p});error?fail(error):toast('تم تغيير كلمة المرور')}}
    if(started&&id===uid)return;const first=!started;started=true;uid=id;
    try{await Promise.all([loadMe(),loadU()])}catch(e){fail(e)}
    if(first)await boot();else{D=null;render(uid?'more':'home',[])}
  },0));
})();
