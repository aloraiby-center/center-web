const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["Chemistry-CkCTjkhy.js","lessonDocs-D4ocbTBK.js","lessonDocs-DVimRFuo.css","Physics-BEkUxZn-.js","ChemG12-D9M7gwJp.js","chem-bank-types-D4GnDjU4.js","ChemBank-CnPdyQ7e.js","AdminPortal-DpIxJuPM.js","AdminDesk-BHGipSUN.js","AdminSupport-BrRnLsB3.js","AdminApp-eCbvAPOJ.js","status-DhCSaoJ6.js","AdminApp-0VhijeVS.css","HomeA-BAD0ddYR.js","HomeB-kYBUDIig.js","AdminStatus-Bz-iZ0go.js","Lab-CQl_M1Qb.js","Diagnostic-CHCeUG3m.js","ExamPage-raLuErOp.js","AdminSurvey-CSRLnSeo.js","Contest-CTNOp1AW.js","E3Lab-DZVDlee6.js","E1Lab-Jk7RSQEE.js","AdminPayments-wNeS8Lma.js","ModelAnswers-C5DXMo9C.js","PhysicsLab-Ct6zuwdQ.js","ModelQuiz-CAaHEw2Z.js","models-e3-quiz-eJuXPu_-.js"])))=>i.map(i=>d[i]);
import{r as se,R as H,g as On,j as s,l as Go,a as Wd,b as Ue,i as yc,d as vt,s as $i,f as vr,e as Xd,T as mo,G as pt,L as Ee,h as Li,k as qd,m as _a,n as Na,M as zi,o as $d,U as Mc,p as Sc,q as Ec,t as Yd,u as Kd,v as wc,A as fs,w as Zd,x as tn,y as Jd,z as $s,V as Qd,B as eh,E as th,C as nh,D as kn,F as ih,H as sh,I as ah,J as Ys,K as br,N as Tc,O as rh,P as oh,Q as lh,S as ch,W as dh,X as Ac,Y as hh,Z as uh,_ as fh,$ as ph,a0 as mh,a1 as _h,a2 as gh,a3 as xh,a4 as vh,a5 as bh,a6 as yh,a7 as Mh,a8 as Sh,a9 as Ca,aa as Eh,ab as ge,c as wh,ac as Th}from"./lessonDocs-D4ocbTBK.js";const Ah="modulepreload",Nh=function(n){return"/center-web/"+n},Vo={},Be=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));a=Promise.allSettled(t.map(c=>{if(c=Nh(c),c in Vo)return;Vo[c]=!0;const d=c.endsWith(".css"),p=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${p}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":Ah,d||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((h,_)=>{u.addEventListener("load",h),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return a.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};function yr({file:n,youtube:e,title:t,minutes:i,poster:a,lessonSlug:r,bytes:o}){const[l,c]=se.useState(!1),d=H.useRef(!1),p=On().dataSaver,u=()=>c(h=>!h);return l&&n?s.jsxs("div",{className:"c-video is-playing",children:[s.jsxs("video",{className:"c-video__frame c-video__player",controls:!0,controlsList:"nodownload noplaybackrate noremoteplayback",disablePictureInPicture:!0,onContextMenu:h=>h.preventDefault(),autoPlay:!0,playsInline:!0,preload:"metadata",poster:a,onPlay:h=>{d.current||!r||(d.current=!0,Wd({lesson:r,file:n??"",bytes:o??0}),Go({lesson:r,file:n??"",bytes:o??0,seconds:Math.round(h.currentTarget.currentTime||0)}))},onEnded:h=>{r&&Go({lesson:r,file:n??"",bytes:o??0,seconds:Math.round(h.currentTarget.duration||0),completed:!0})},children:[s.jsx("source",{src:n,type:"video/mp4"}),"متصفحك مش بيدعم تشغيل الفيديو."," ",s.jsx("a",{href:n,target:"_blank",rel:"noreferrer noopener",children:"نزّل الفيديو"})]}),s.jsx("a",{className:"c-video__link",href:n,target:"_blank",rel:"noreferrer noopener",children:"لو المشغّل مفتحش، افتح الفيديو في تاب جديد"})]}):l&&e?s.jsxs("div",{className:"c-video is-playing",children:[s.jsx("iframe",{className:"c-video__frame","data-yt":"1",src:`https://www.youtube.com/embed/${e}?rel=0&enablejsapi=1`,title:t,allow:"encrypted-media; picture-in-picture",allowFullScreen:!0,loading:"lazy"}),s.jsx("a",{className:"c-video__link",href:`https://www.youtube.com/watch?v=${e}`,target:"_blank",rel:"noreferrer noopener",children:"لو المشغّل مفتحش، افتح الفيديو على يوتيوب"})]}):s.jsxs("button",{type:"button",className:"c-video",onClick:u,"aria-label":`تشغيل: ${t}`,children:[a&&!p?s.jsx("img",{className:"c-video__poster",src:a,alt:"",loading:"lazy"}):s.jsx("span",{className:"c-video__art","aria-hidden":"true",children:"▶"}),s.jsxs("span",{className:"c-video__body",children:[s.jsx("span",{className:"c-video__title",children:t}),s.jsxs("span",{className:"c-video__meta",children:[i?`${Ue(i)} دقيقة`:"فيديو",n?" • بيتشغّل جوه المنصة":e?" • بيفتح على قناة السنتر":"",p?" • وضع توفير البيانات":""]})]})]})}const Gn={"nature-around-us":{youtube:"c1PQ-gZb9P8",title:"الطبيعة من حولنا — رابعة ابتدائي | مراجعة ليلة الامتحان | الفصل الأول"},"atom-structure":{youtube:"gAu95ArIKRc",title:"تركيب الذرة — أولى إعدادي | مراجعة ليلة الامتحان | الوحدة الأولى: المادة"},"electric-forces":{youtube:"-aV0u0ka4-w",title:"مراجعة ليلة الامتحان: القوى الكهربية والمغناطيسية | علوم تالتة إعدادي | الترم الأول"},"electric-circuits":{youtube:"yZ8u_-rhvT8",title:"مراجعة ليلة الامتحان: الدوائر الكهربية | علوم تالتة إعدادي | الترم الأول"},combustion:{youtube:"EWyEsL5S2qw",title:"مراجعة ليلة الامتحان — تفاعلات الاحتراق والتلوث البيئي | علوم تالتة إعدادي | الترم الأول"},"heat-transfer":{youtube:"JJesVpRygkk",title:"مراجعة ليلة الامتحان — طرق انتقال الحرارة | علوم تانية إعدادي | الترم الأول"},"electric-current":{youtube:"0Czt4Q7hLsU",title:"مراجعة ليلة الامتحان — التيار الكهربي | علوم تالتة إعدادي | الترم الأول"},smoking:{youtube:"-sjPs3dsiyQ",title:"مراجعة ليلة الامتحان — التدخين ومخاطره | علوم تالتة إعدادي | الترم الأول"},"internal-energy":{youtube:"V2Ws-PP2bIw",title:"الطاقة الداخلية ودرجة الحرارة — تانية إعدادي | مراجعة ليلة الامتحان | الوحدة الأولى: المادة والطاقة"},"chemical-reactions":{youtube:"UwnPFiA-vEw",title:"أنواع التفاعلات الكيميائية | مراجعة ليلة الامتحان — علوم الصف الثالث الإعدادي"},"matter-states":{youtube:"FXkXfV_xJrs",title:"مراجعه ليله الامتحان حالات المادة — علوم تانية إعدادي | الترم الأول"},"chemical-bonds":{youtube:"38Vaf9zbzzc",title:"الروابط الكيميائية — أولى إعدادي | مراجعة ليلة الامتحان | الدرس الرابع"},"energy-ecosystem":{youtube:"2G-QsjPJm54",title:"انتقال الطاقة في النظام البيئي — خامسة ابتدائي | مراجعة ليلة الامتحان | المفهوم الثاني"},"plants-growth":{youtube:"hVrIak90plQ",title:"كيف تنمو النباتات؟ — رابعة ابتدائي | مراجعة ليلة الامتحان | الفصل الثالث"},"matter-properties":{youtube:"9cau0ehB0Hc",title:"المادة وخصائصها | أولى إعدادي | مراجعة ليلة الامتحان | الدرس الثالث"},"insects-growth":{youtube:"WK2rv6ZKZpM",title:"كيف تنمو الحشرات؟ | رابعة ابتدائي | مراجعة ليلة الامتحان | الفصل الثاني"},"cell-system":{youtube:"ZDheAL0wAXs",title:"الخلية كنظام | سادسة ابتدائي | مراجعة ليلة الامتحان | المفهوم الأول"},"plant-needs":{youtube:"Rh8Hzo1xKOE",title:"احتياجات النبات | خامسة ابتدائي | مراجعة ليلة الامتحان | المفهوم الأول"},"periodic-table":{youtube:"iKj3HBuR4-8",title:"الجدول الدوري لتصنيف العناصر — أولى إعدادي | مراجعة ليلة الامتحان | الوحدة الأولى: المادة"}},Ra={p6:[{youtube:"pV-5X6ruaGc",title:"مراجعة ليلة الامتحان: شروط الاحتراق | علوم سادسة ابتدائي | الترم الأول"},{youtube:"AoDE7og1RsM",title:"التنفس والهضم والدورة الدموية والإخراج — سادسة ابتدائي | مراجعة ليلة الامتحان | الفصول ٢ و٣ و٤"}],p5:[{youtube:"4mCnWWFlTkc",title:"مراجعة ليلة الامتحان: العظام والعضلات | علوم خامسة ابتدائي | الترم الأول"},{youtube:"VTsQ3Jn85Yg",title:"مراجعة ليلة الامتحان: العظام والعضلات | علوم خامسة ابتدائي | الترم الأول"}],e3:[{youtube:"5S-CV6dG1QU",title:"حل النموذج الاسترشادي السابع كامل — علوم تالتة إعدادي | الترم الأول"},{youtube:"IR4MSk0SfKU",title:"حل النموذج الاسترشادي الثامن كامل — الجزء الثاني — علوم تالتة إعدادي | الترم الأول"},{youtube:"pmmvg_DYsJg",title:"حل النموذج الاسترشادي الثامن كامل — الجزء الأول — علوم تالتة إعدادي | الترم الأول"},{youtube:"eH31ZwXaHv0",title:"حل النموذج الاسترشادي التاسع كامل — الجزء الثاني — علوم تالتة إعدادي | الترم الأول"},{youtube:"IA_aLAjptg4",title:"حل النموذج الاسترشادي التاسع كامل — الجزء الأول — علوم تالتة إعدادي | الترم الأول"},{youtube:"u6zSeyWDqKo",title:"حل النموذج الاسترشادي الثالث كامل — الجزء الثاني — علوم تالتة إعدادي | الترم الأول"},{youtube:"cqquRfOPHpk",title:"حل النموذج الاسترشادي الثالث كامل — الجزء الأول — علوم تالتة إعدادي | الترم الأول"},{youtube:"Bv66njvfZgo",title:"حل النموذج الاسترشادي الأول كامل — علوم تالتة إعدادي | الترم الأول"},{youtube:"wM_ggP3l854",title:"حل النموذج الاسترشادي الثاني كامل — علوم تالتة إعدادي | الترم الأول"}]},ra={primary:{month:40,offerMonth:30,term:100,termMonths:3,label:"ابتدائي"},prep:{month:50,offerMonth:35,term:150,termMonths:3,label:"إعدادي"},secondary:{month:70,offerMonth:50,term:200,termMonths:3,label:"ثانوي"}},Rn="ج",xs={label:"عرض افتتاحي",endsAt:"2026-12-31T23:59:00+02:00",note:"خصم الافتتاح على اشتراك الشهر — ينتهي مع نهاية ٣١ ديسمبر."};function Mr(n){return n.startsWith("p")?"primary":n.startsWith("s")?"secondary":"prep"}function Ch(n){const e=ra[n];return Math.max(0,e.month*e.termMonths-e.term)}const Rh=.5;function cs(n){return Math.round(n*(1-Rh)*10)/10}function Di(n){return Number.isInteger(n)?String(n):n.toFixed(1)}function Wo(n){const e=new Date(n).getTime()-Date.now();if(!Number.isFinite(e)||e<=0)return{d:0,h:0,m:0,s:0,over:!0};const t=Math.floor(e/1e3);return{d:Math.floor(t/86400),h:Math.floor(t%86400/3600),m:Math.floor(t%3600/60),s:t%60,over:!1}}function Nc({gradeName:n,gradeId:e}){if(yc())return s.jsxs("div",{className:"c-code-card c-code-card--done",style:{marginTop:14},children:[s.jsx("div",{className:"c-code-card__seal","aria-hidden":"true",children:"✓"}),s.jsx("h3",{className:"c-code-card__title",children:"كل المحتوى مجاني الترم ده"}),s.jsxs("p",{className:"c-code-card__sub",children:[n,": كل الدروس والاختبارات وتجارب المعمل مفتوحة مجانًا لحد ٣١ يناير ٢٠٢٧ — من غير كود ومن غير دفع. لو حصلت أي مشكلة كلّم السنتر على 01278101481."]})]});const t=Mr(e),i=ra[t],a=Ch(t),[r,o]=H.useState(Wo(xs.endsAt)),[l,c]=H.useState(vt()),[d,p]=H.useState(!1),[u,h]=H.useState(null),[_,x]=H.useState(""),[v,f]=H.useState(""),[m,S]=H.useState(""),[b,M]=H.useState(!1);H.useEffect(()=>$i(()=>c(vt())),[]),H.useEffect(()=>{if(!l){h(null);return}vr().then(P=>{h(P),P&&P.status==="approved"&&p(!0)})},[l]);const N=!!(u&&u.status==="approved"),A=!!(u&&u.status==="pending"),C=async()=>{if(b)return;if(!l){S("سجّل حسابك الأول عشان نبعت الطلب.");return}M(!0);const P=await Xd(_.trim(),v.trim());if(M(!1),!P.ok){S(P.error==="already_pending"?"عندك طلب مستني موافقة السنتر بالفعل.":P.error==="bad_phone"?"رقم الموبايل مش مظبوط.":P.error==="bad_name"?"اكتب اسمك زي ما هو مسجل في السنتر.":"مقدرناش نبعت الطلب، جرّب تاني.");return}S("طلبك راح للسنتر. أول ما يتوافق عليه الأسعار دي هتتحسب لك تلقائي."),vr().then(h)};H.useEffect(()=>{const P=window.setInterval(()=>o(Wo(xs.endsAt)),1e3);return()=>window.clearInterval(P)},[]);const R=!r.over,k=R?i.offerMonth:i.month,g=d?cs(k):k,E=d?cs(i.term):i.term;return s.jsxs("div",{className:"pr-wrap",children:[s.jsxs("div",{className:"pr-head",children:[s.jsxs("h2",{className:"pr-head__title",children:["اشتراك ",n]}),s.jsx("p",{className:"pr-head__sub",children:"كل الدروس والامتحانات والألعاب والمعمل للصف كله."})]}),R?s.jsxs("div",{className:"pr-count",children:[s.jsx("span",{className:"pr-count__label",children:xs.label}),s.jsxs("div",{className:"pr-count__clock",dir:"ltr",children:[s.jsxs("span",{children:[s.jsx("b",{children:r.d}),"يوم"]}),s.jsxs("span",{children:[s.jsx("b",{children:String(r.h).padStart(2,"0")}),"ساعة"]}),s.jsxs("span",{children:[s.jsx("b",{children:String(r.m).padStart(2,"0")}),"دقيقة"]}),s.jsxs("span",{children:[s.jsx("b",{children:String(r.s).padStart(2,"0")}),"ثانية"]})]}),s.jsx("span",{className:"pr-count__note",children:xs.note})]}):null,s.jsxs("button",{type:"button",className:`pr-center ${d?"is-on":""}`,onClick:()=>p(!d),"aria-pressed":d,children:[s.jsx("span",{className:"pr-center__dot","aria-hidden":"true"}),s.jsxs("span",{className:"pr-center__txt",children:[s.jsx("b",{children:"أنا طالب في السنتر"}),s.jsx("em",{children:N?"الخصم مفعّل على حسابك — ٥٠٪ على الشهر والترم":"خصم ٥٠٪ لطلاب السنتر — بموافقة السنتر"})]})]}),d&&!N?s.jsxs("div",{className:"pr-req",children:[A?s.jsx("p",{className:"pr-req__wait",children:"طلبك مستني موافقة السنتر. الأسعار تحت بخصم ٥٠٪ للتوضيح، والتفعيل بيتم بعد الموافقة."}):s.jsxs(s.Fragment,{children:[s.jsx("p",{className:"pr-req__hint",children:"اكتب اسمك ورقمك زي ما هما مسجلين في السنتر عشان نوافق على الخصم."}),s.jsx("input",{className:"c-code-form__input",placeholder:"الاسم زي ما هو في السنتر",value:_,onChange:P=>x(P.target.value)}),s.jsx("input",{className:"c-code-form__input",placeholder:"رقم الموبايل المسجل في السنتر",dir:"ltr",inputMode:"numeric",value:v,onChange:P=>f(P.target.value)}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:C,disabled:b,children:b?"بنبعت…":"ابعت طلب الخصم للسنتر"}),l?null:s.jsx("p",{className:"c-finenote",children:"محتاج تسجيل الدخول الأول من صفحة الحساب."})]}),m?s.jsx("p",{className:"c-finenote",children:m}):null,u&&u.status==="rejected"?s.jsxs("p",{className:"pr-req__bad",children:["الطلب اترفض: ",u.reason||"الاسم مش مطابق لسجلات السنتر","."]}):null]}):null,s.jsxs("div",{className:"pr-cards",children:[s.jsxs("div",{className:"pr-card",children:[s.jsx("span",{className:"pr-card__name",children:"الشهر"}),s.jsxs("span",{className:"pr-card__price",children:[d&&!N?s.jsx("s",{className:"pr-card__old",children:Di(k)}):R?s.jsx("s",{className:"pr-card__old",children:i.month}):null,s.jsx("b",{children:Di(g)}),s.jsx("em",{children:Rn})]}),s.jsx("span",{className:"pr-card__note",children:d?"بعد خصم طلاب السنتر ٥٠٪":"اشتراك شهر كامل"})]}),s.jsxs("div",{className:"pr-card is-best",children:[a>0?s.jsx("span",{className:"pr-card__badge",children:"الباقة الأوفر"}):null,s.jsx("span",{className:"pr-card__name",children:"الترم"}),s.jsxs("span",{className:"pr-card__price",children:[d&&!N?s.jsx("s",{className:"pr-card__old",children:i.term}):null,s.jsx("b",{children:Di(E)}),s.jsx("em",{children:Rn})]}),s.jsx("span",{className:"pr-card__note",children:d?"خصم ٥٠٪ على باقة الترم":a>0?`الترم كامل (${i.termMonths} شهور) — توفير ${a} ${Rn}`:`الترم كامل (${i.termMonths} شهور)`})]})]}),s.jsx("p",{className:"c-finenote",children:"للاشتراك كلّم السنتر على واتساب 01278101481 واطلب كود الصف. الكود بيفتح صف الطالب بس."})]})}function Cc({items:n}){return s.jsx("nav",{className:"c-crumb","aria-label":"مسار التنقل",children:n.map((e,t)=>s.jsxs("span",{className:"c-crumb__item",children:[e.to?s.jsx(Ee,{to:e.to,children:e.label}):s.jsx("span",{children:e.label}),t<n.length-1?s.jsx("span",{className:"c-crumb__sep","aria-hidden":"true",children:"/"}):null]},e.label))})}function Ph(){return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap",children:[s.jsx(Cc,{items:[{label:"الرئيسية",to:"/"},{label:"الصفوف الستة"}]}),s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"خريطة المنهج"}),s.jsx("h1",{className:"c-pagehead__title",children:"الصفوف الستة"}),s.jsx("p",{className:"c-pagehead__sub",children:"كل صف له صفحة فيها وحداته ودروسه كما في كتاب الوزارة للفصل الدراسي الأول 2026/2027. الدرس اللي مفتوح بيدخل منه، واللي لسه «قريبًا» بيظهر باسمه من غير ما يفتح صفحة فاضية."}),s.jsx(mo,{})]}),s.jsx("div",{className:"c-gradelist",children:pt.map(n=>{const e=n.units.reduce((i,a)=>i+a.lessons.length,0),t=n.units.reduce((i,a)=>i+a.lessons.filter(r=>r.status==="live").length,0);return s.jsxs(Ee,{to:`/grade/${n.id}`,className:"c-graderow",children:[s.jsx("span",{className:"c-graderow__numeral",children:n.numeral}),s.jsxs("span",{className:"c-graderow__body",children:[s.jsx("span",{className:"c-graderow__name",children:n.name}),s.jsxs("span",{className:"c-graderow__meta",children:[Li(n.units.length,Mc)," • ",Li(e,Sc)," •"," ",t>0?Li(t,Ec):"لا يوجد درس مفتوح بعد"]})]}),s.jsx("span",{className:"c-graderow__go",children:"افتح الصف ←"})]},n.id)})})]})})}function Lh({gradeId:n}){const e=qd(n);if(!e)return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap",children:s.jsxs("p",{className:"c-empty",children:["الصف المطلوب غير موجود. ",s.jsx(Ee,{to:"/grades",children:"ارجع إلى الصفوف الستة"}),"."]})})});const t=e.units.reduce((u,h)=>u+h.lessons.length,0),i=e.units.reduce((u,h)=>u+h.lessons.filter(_=>_.status==="live").length,0);H.useEffect(()=>_a(()=>a(u=>u+1)),[]);const[,a]=H.useState(0),r=On(),o=e.units.flatMap(u=>u.lessons.map(h=>h.slug).filter(Boolean)),l=o.filter(u=>Na(u,r)==="done").length,c=o.filter(u=>Na(u,r)==="started").length,d=o.length?Math.round(l/o.length*100):0,p=r.reviews[e.id];return s.jsxs(s.Fragment,{children:[s.jsx("section",{className:"c-band",children:s.jsxs("div",{className:"c-wrap",children:[s.jsx(Cc,{items:[{label:"الرئيسية",to:"/"},{label:"الصفوف الستة",to:"/grades"},{label:e.name}]}),s.jsxs("div",{className:"c-band__in",children:[s.jsxs("div",{className:"c-band__head",children:[s.jsx("span",{className:"c-band__numeral","aria-hidden":"true",children:e.numeral}),s.jsxs("div",{className:"c-kicker c-kicker--light",children:["منصة كل المواد • ",e.stage]})]}),s.jsx("h1",{className:"c-band__title",children:e.name}),s.jsx("p",{className:"c-band__sub",children:e.intro}),s.jsxs("div",{className:"c-band__chips",children:[s.jsx("span",{className:"c-chip c-chip--light",children:Li(e.units.length,Mc)}),s.jsx("span",{className:"c-chip c-chip--light",children:Li(t,Sc)}),s.jsx("span",{className:`c-chip ${i>0?"c-chip--gold":"c-chip--light"}`,children:i>0?Li(i,Ec):"الدروس تُضاف قريبًا"})]}),s.jsx(mo,{light:!0})]})]})}),s.jsx("section",{className:"c-section",children:s.jsxs("div",{className:"c-wrap",children:[s.jsx(Nc,{gradeName:e.name,gradeId:e.id}),e.id.charAt(0)==="s"?s.jsxs(Ee,{to:"/lab/chem",className:"ct-card",style:{marginBottom:14,textDecoration:"none"},children:[s.jsxs("div",{className:"ct-card__body",children:[s.jsx("b",{children:"معمل الكيمياء — ثانوي"}),s.jsx("span",{children:"تجارب تفاعلية على منهج الكيمياء: الخلية الجلفانية، لوشاتيليه، المعايرة، الكشف عن الأيونات"})]}),s.jsx("span",{className:"c-btn c-btn--gold",children:"افتح المعمل"})]}):null,e.id==="s3"?s.jsxs(Ee,{to:"/lab/s3",className:"ct-card",style:{marginBottom:14,textDecoration:"none"},children:[s.jsxs("div",{className:"ct-card__body",children:[s.jsx("b",{children:"معمل الفيزياء — تالتة ثانوي"}),s.jsx("span",{children:"تجارب الوحدة الأولى (الكهربية التيارية والكهرومغناطيسية): قانون أوم، التوالي والتوازي، والمزيد"})]}),s.jsx("span",{className:"c-btn c-btn--gold",children:"افتح المعمل"})]}):null,e.id==="e3"?s.jsxs(Ee,{to:"/models/e3",className:"ct-card",style:{marginBottom:14,textDecoration:"none"},children:[s.jsxs("div",{className:"ct-card__body",children:[s.jsx("b",{children:"حل النماذج الاسترشادية — تالتة إعدادي"}),s.jsx("span",{children:"فيديو شرح حل كل نموذج استرشادي سؤال سؤال، وملف الإجابات PDF لكل نموذج"})]}),s.jsx("span",{className:"c-btn c-btn--gold",children:"افتح القسم"})]}):null,s.jsxs("div",{className:"c-track",children:[s.jsxs("div",{className:"c-track__head",children:[s.jsxs("span",{className:"c-track__title",children:["تقدّمك في ",e.name]}),s.jsxs("span",{className:"c-track__meta",children:[Ue(l)," مكتمل • ",Ue(c)," جاري • ",Ue(o.length-l-c)," لسه"]})]}),s.jsx("div",{className:"c-track__bar",role:"progressbar","aria-valuenow":d,"aria-valuemin":0,"aria-valuemax":100,children:s.jsx("span",{className:"c-track__fill",style:{width:`${d}%`}})}),s.jsxs("p",{className:"c-track__hint",children:["الدرس بيتحسب «مكتمل» لما تجيب ",Ue(zi),"٪ أو أكتر في اختباره — الإتقان بالإجابة مش بالمشاهدة."]})]}),e.units.map(u=>s.jsxs("div",{className:"c-unit",children:[s.jsx("h2",{className:"c-unit__title",children:u.title}),s.jsx("ul",{className:"c-lessons",children:u.lessons.map(h=>{const _=h.status==="live"&&h.slug,x=h.slug?Na(h.slug,r):"new",v=h.slug?r.lessons[h.slug]:void 0,f=s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"c-lesson__name",children:h.title}),_?s.jsxs("span",{className:"c-lesson__side",children:[v?s.jsxs("span",{className:"c-lesson__score",children:[Ue(v.best),"/",Ue(v.total)]}):null,s.jsx("span",{className:`c-status c-status--${x}`,children:x==="done"?"مكتمل ✓":x==="started"?"جاري":"لسه"}),s.jsx("span",{className:"c-lesson__go",children:"ابدأ الدرس ←"})]}):s.jsx("span",{className:"c-chip c-chip--soon",children:"قريبًا"})]});return s.jsx("li",{className:`c-lesson ${_?"is-live":"is-soon"} ${x==="done"?"is-done":""}`,children:_?s.jsx(Ee,{to:`/lesson/${h.slug}`,className:"c-lesson__in",children:f}):s.jsx("div",{className:"c-lesson__in",children:f})},h.id)})})]},u.title)),Ra[e.id]&&Ra[e.id].length>0?s.jsxs("div",{className:"c-videos",children:[s.jsxs("h2",{className:"c-videos__title",children:["فيديوهات ",e.name," من قناة السنتر"]}),s.jsx("div",{className:"c-videos__grid",children:Ra[e.id].map(u=>s.jsx(yr,{youtube:u.youtube,title:u.title,minutes:u.minutes},u.youtube))})]}):null,s.jsxs("div",{className:"c-reviews",children:[s.jsxs("h2",{className:"c-reviews__title",children:["تقييمات الطلبة على ",e.name]}),p?s.jsxs("p",{className:"c-reviews__mine",children:["تقييمك: ","★".repeat(p.stars),"☆".repeat(5-p.stars)]}):s.jsx("p",{className:"c-reviews__empty",children:"لسه مفيش تقييمات منشورة للصف ده. أول ما طلبة السنتر يقيّموا، تقييماتهم تظهر هنا."}),s.jsx("div",{className:"c-reviews__stars",role:"group","aria-label":"قيّم الصف",children:[1,2,3,4,5].map(u=>s.jsx("button",{type:"button",className:`c-star ${p&&p.stars>=u?"is-on":""}`,onClick:()=>$d(e.id,u),"aria-label":`${u} من 5`,children:"★"},u))})]}),s.jsx("p",{className:"c-finenote",children:"أسماء الدروس مأخوذة من منهج وزارة التربية والتعليم للفصل الدراسي الأول 2026/2027. الدروس المعلَّمة بـ«قريبًا» ظاهرة باسمها فقط، وتفتح صفحتها لما يُجهَّز شرحها واختبارها ولعبتها."})]})})]})}const Rc=[{id:"seed",title:"بذرة",need:1,icon:"🌱",line:"أول خطوة على الطريق"},{id:"reader",title:"قارئ",need:50,icon:"📖",line:"٥٠ نقطة"},{id:"solver",title:"حلّال",need:150,icon:"✏️",line:"١٥٠ نقطة"},{id:"star",title:"نجم الفصل",need:400,icon:"⭐",line:"٤٠٠ نقطة"},{id:"champion",title:"بطل السنتر",need:800,icon:"🏆",line:"٨٠٠ نقطة"}];function Dh(n){return Rc.map(e=>({badge:e,unlocked:n>=e.need,left:Math.max(0,e.need-n)}))}function Ks(n){const e=Rc.find(t=>n<t.need);return e?{badge:e,left:e.need-n}:null}function Pc(n,e,t){const i=Math.max(0,Math.min(50,Math.round(e)));i&&Ih(n,i,t)}function Ih(n,e,t){vt()&&Yd(n,e,t)}const jh=["أ","ب","ج","د"];function Xo(n){return String(n||"").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim()}function Uh(n){const e=String(n||"").trim();if(!e)return null;const t=e.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);return t?t[1]:/^[A-Za-z0-9_-]{11}$/.test(e)?e:null}function Oh({score:n,total:e}){const i=2*Math.PI*34,a=e===0?0:n/e;return s.jsxs("svg",{className:"c-ring",viewBox:"0 0 84 84",width:"84",height:"84","aria-hidden":"true",children:[s.jsx("circle",{cx:"42",cy:"42",r:34,fill:"none",stroke:"rgba(255,255,255,.18)",strokeWidth:"7"}),s.jsx("circle",{cx:"42",cy:"42",r:34,fill:"none",stroke:"#e6c877",strokeWidth:"7",strokeLinecap:"round",strokeDasharray:`${i*a} ${i}`,transform:"rotate(-90 42 42)"}),s.jsx("text",{x:"42",y:"48",textAnchor:"middle",fill:"#fff",fontSize:"20",fontWeight:"700",children:Ue(n)})]})}function kh({questions:n,resultsUrl:e,title:t,lessonSlug:i}){const[a,r]=se.useState(()=>n.map(()=>null)),[o,l]=se.useState(()=>n.map(()=>!1)),[c,d]=se.useState(!1),[p,u]=se.useState(null),[h,_]=se.useState(!1),[x,v]=se.useState(null),[f,m]=se.useState(null),[S,b]=se.useState({}),[M,N]=se.useState({}),[A,C]=se.useState({});H.useEffect(()=>{let he=!0;if(i)return Kd(i).then(ue=>{he&&b(ue||{})}),()=>{he=!1}},[i]);const R=se.useMemo(()=>new Date().toISOString(),[]),k=se.useMemo(()=>n.map(he=>{const ue=he.opts.map(($,te)=>te);for(let $=ue.length-1;$>0;$-=1){const te=Math.floor(Math.random()*($+1)),de=ue[$];ue[$]=ue[te],ue[te]=de}return{...he,opts:ue.map($=>he.opts[$]),a:ue.indexOf(he.a)}}),[n]),g=n.length,E=k.reduce((he,ue,$)=>he+(a[$]===ue.a?1:0),0),P=x?x.score:E,z=o.filter(Boolean).length,X=z===g,W=Math.round(P/g*100),F=k.map((he,ue)=>a[ue]!==null&&a[ue]!==he.a?ue:-1).filter(he=>he>=0),Q=p??k.map((he,ue)=>ue),B=(he,ue)=>{o[he]||c||(r($=>$.map((te,de)=>de===he?ue:te)),l($=>$.map((te,de)=>de===he?!0:te)))},oe=async()=>{if(c)return;d(!0);const he=k.map((te,de)=>a[de]===te.a?-1:de+1).filter(te=>te>0);if(i&&wc(i,E,g,he),i&&Pc("exam",Math.min(30,E*2),i),!fs||!i)return;if(!vt()){m("guest");return}_(!0);const ue=k.map((te,de)=>({ord:de+1,pick:a[de]===null?null:te.opts[a[de]]})),$=await Zd({lesson:i,answers:ue,durationMs:Date.now()-new Date(R).getTime()});_(!1),$?(v($),m("saved")):m("failed")},me=()=>{u(F),r(he=>he.map((ue,$)=>F.includes($)?null:ue)),l(he=>he.map((ue,$)=>F.includes($)?!1:ue)),d(!1),v(null),m(null)},Se=()=>{r(n.map(()=>null)),l(n.map(()=>!1)),d(!1),u(null),v(null),m(null),_(!1)};return s.jsxs("div",{className:"c-exam",children:[s.jsxs("div",{className:"c-exam__bar",children:[s.jsxs("div",{children:[s.jsx("div",{className:"c-exam__title",children:t}),s.jsxs("div",{className:"c-exam__meta",children:[Ue(g)," أسئلة • شرح فوري بعد كل سؤال • الإتقان من ",Ue(zi),"٪"]})]}),s.jsxs("div",{className:`c-exam__score ${c?"is-graded":""}`,children:[s.jsx("span",{className:"c-exam__score-num",children:Ue(c?P:E)}),s.jsxs("span",{className:"c-exam__score-of",children:["من ",Ue(g)]})]})]}),p?s.jsxs("div",{className:"c-exam__drillbar",children:[s.jsxs("span",{children:["تمرين على الضعف: ",Ue(p.length)," أسئلة اللي غلطت فيها."]}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:Se,children:"رجوع للاختبار كامل"})]}):null,c?s.jsxs("div",{className:"c-result",children:[s.jsx("div",{className:"c-result__ring",children:s.jsx(Oh,{score:P,total:g})}),s.jsxs("div",{className:"c-result__body",children:[s.jsx("div",{className:"c-result__title",children:W>=zi?"الدرس اتقن ✓":W>=50?"قريب — كمّل تمرين الضعف":"محتاج تراجع الدرس تاني"}),s.jsxs("p",{className:"c-result__line",children:["نتيجتك ",Ue(P)," من ",Ue(g)," • النسبة ",Ue(W),"٪ • الإتقان محسوب بالإجابات الصح مش بعدد المشاهدات"]}),f==="saved"?s.jsx("p",{className:"c-result__saved",children:"تم حفظ درجتك في حسابك."}):null,f==="guest"?s.jsx("p",{className:"c-result__saved",children:"الدرجة دي محفوظة على جهازك بس. سجّل دخولك عشان تتحفظ في حسابك."}):null,f==="failed"?s.jsx("p",{className:"c-result__saved",children:"الدرجة ظهرت بس مقدرناش نحفظها. جرّب تاني بعد شوية."}):null,s.jsxs("div",{className:"c-result__actions",children:[F.length>0?s.jsxs("button",{type:"button",className:"c-btn c-btn--gold",onClick:me,children:["تمرين على اللي غلطت فيه (",Ue(F.length),")"]}):null,s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:Se,children:"أعد المحاولة"}),e?s.jsx("a",{className:"c-btn c-btn--ghost-dark",href:e,target:"_blank",rel:"noreferrer noopener",children:"أرسل نتيجتك للمعلم"}):null]})]})]}):null,s.jsx("ol",{className:"c-qlist",children:Q.map(he=>{const ue=k[he],$=a[he],te=o[he],de=$===ue.a;return s.jsxs("li",{className:`c-q ${te?de?"is-right":"is-wrong":""}`,children:[s.jsxs("div",{className:"c-q__head",children:[s.jsx("span",{className:"c-q__num",children:Ue(he+1)}),ue.lvl?s.jsx("span",{className:"c-q__lvl",children:ue.lvl}):null,s.jsx("p",{className:"c-q__text",dangerouslySetInnerHTML:{__html:ue.q}})]}),s.jsx("div",{className:"c-q__opts",children:ue.opts.map((fe,Ce)=>{const Ie=te?Ce===ue.a?"is-correct":$===Ce?"is-picked is-wrong-pick":"":$===Ce?"is-picked":"";return s.jsxs("button",{type:"button",className:`c-opt ${Ie}`,onClick:()=>B(he,Ce),"aria-pressed":$===Ce,disabled:te,children:[s.jsx("span",{className:"c-opt__letter",children:jh[Ce]}),s.jsx("span",{className:"c-opt__text",dangerouslySetInnerHTML:{__html:fe}}),te&&Ce===ue.a?s.jsx("span",{className:"c-opt__mark c-opt__mark--ok",children:"✓"}):null,te&&$===Ce&&Ce!==ue.a?s.jsx("span",{className:"c-opt__mark c-opt__mark--no",children:"✕"}):null]},Ce)})}),te?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:`c-q__why ${de?"is-ok":"is-no"}`,children:[s.jsx("span",{className:"c-q__why-label",children:de?"صح":"غلط"}),s.jsx("span",{dangerouslySetInnerHTML:{__html:ue.why}})]}),(()=>{const fe=S[Xo(ue.q)],Ce=fe&&fe.explanation_text||Xo(ue.why),Ie=Uh(fe&&fe.explanation_video_url||"");return s.jsxs("div",{className:"c-q__explain",children:[s.jsxs("div",{className:"c-q__explain-btns",children:[s.jsx("button",{type:"button",className:`c-mini ${M[he]?"is-on":""}`,onClick:()=>N(He=>({...He,[he]:!He[he]})),"aria-expanded":!!M[he],children:"شرح نصي"}),s.jsx("button",{type:"button",className:`c-mini ${A[he]?"is-on":""}`,onClick:()=>C(He=>({...He,[he]:!He[he]})),"aria-expanded":!!A[he],children:"شرح بالفيديو"})]}),M[he]?s.jsx("p",{className:"c-q__explain-text",children:Ce}):null,A[he]?Ie?s.jsx("div",{className:"c-q__explain-video",children:s.jsx("iframe",{src:`https://www.youtube.com/embed/${Ie}?rel=0`,title:"شرح السؤال بالفيديو",allow:"encrypted-media; picture-in-picture",allowFullScreen:!0,loading:"lazy"})}):s.jsx("p",{className:"c-q__explain-empty",children:"مفيش فيديو شرح للسؤال ده لسه. المعلم يقدر يضيف رابطه من صفحة الأدمن."}):null]})})()]}):null]},he)})}),s.jsxs("div",{className:"c-exam__foot",children:[s.jsx("a",{className:"c-exam__boardlink",href:"#/board",children:"شوف اسمك على لوحة المتقدمين ←"}),s.jsx("p",{className:"c-exam__hint",children:c?"كل إجابة موضّح تحتها سببها. تقدر تعيد الاختبار أو تعمل تمرين على اللي غلطت فيه.":X?"جاوبت على كل الأسئلة. اضغط «خلّص الاختبار» تشوف درجتك.":`جاوبت ${Ue(z)} من ${Ue(g)} — كل سؤال بيظهر تفسيره أول ما تجاوب.`}),s.jsxs("div",{className:"c-exam__buttons",children:[c?null:s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:oe,disabled:h||!X,children:h?"بيحفظ…":"خلّص الاختبار"}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:Se,children:"إعادة الاختبار"})]})]})]})}const Lc=new Set(pt.map(n=>{const e=n.units.flatMap(t=>t.lessons).find(t=>t.slug&&t.status==="live");return e&&e.slug?e.slug:""}).filter(Boolean)),Fh="https://wa.me/201278101481",zh=encodeURIComponent("السلام عليكم، عايز كود دخول لمنصة سنتر العريبي التعليمي."),Dc={};function Pa(n){const e=Dc[n];return!e||!e.file,null}function Bh(n){const e=[...n];for(let t=e.length-1;t>0;t-=1){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function Hh({title:n,line:e,promptLabel:t,options:i,items:a,winScore:r=8,seconds:o=60}){const[l,c]=se.useState("idle"),[d,p]=se.useState(0),[u,h]=se.useState(o),[_,x]=se.useState([]),[v,f]=se.useState(0),[m,S]=se.useState(null),[b,M]=se.useState(null),N=se.useRef(null),A=se.useRef(null),C=()=>{N.current&&window.clearTimeout(N.current),A.current&&window.clearTimeout(A.current),N.current=null,A.current=null};se.useEffect(()=>C,[]);const R=se.useCallback(W=>{c("over"),S(null),M(F=>F===null?W:Math.max(F,W))},[]);se.useEffect(()=>{if(l!=="playing")return;const W=window.setInterval(()=>{h(F=>F<=1?(window.clearInterval(W),0):F-1)},1e3);return()=>window.clearInterval(W)},[l]),se.useEffect(()=>{l==="playing"&&u===0&&R(d)},[u,l,d,R]);const k=()=>{C();const W=Bh(a);x(W),f(0),p(0),h(o),S(null),c("playing")},g=W=>{if(l!=="playing"||m)return;const F=_[v];if(!F)return;const Q=W===F.correct;S({chosen:W,ok:Q});const B=Q?d+1:d;if(Q&&p(B),Q&&B>=r){A.current=window.setTimeout(()=>R(B),900);return}N.current=window.setTimeout(()=>{S(null),f(oe=>{const me=oe+1;return me>=_.length?0:me})},1400)},E=_[v],P=Math.max(0,u/o),z=l==="over"&&d>=r,X=se.useMemo(()=>l==="idle"?"هل أنت جاهز؟":l==="playing"?`${Ue(u)} ثانية`:z?"فوز":"انتهى الوقت",[l,u,z]);return s.jsxs("div",{className:"c-game",children:[s.jsxs("div",{className:"c-game__head",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"c-game__title",children:n}),s.jsx("p",{className:"c-game__line",children:e})]}),s.jsxs("div",{className:"c-game__hud",children:[s.jsxs("div",{className:"c-hud",children:[s.jsx("span",{className:"c-hud__label",children:"النقاط"}),s.jsx("span",{className:"c-hud__value",children:Ue(d)})]}),s.jsxs("div",{className:"c-hud",children:[s.jsx("span",{className:"c-hud__label",children:"الهدف"}),s.jsx("span",{className:"c-hud__value",children:Ue(r)})]}),s.jsxs("div",{className:"c-hud",children:[s.jsx("span",{className:"c-hud__label",children:"الوقت"}),s.jsx("span",{className:"c-hud__value",children:Ue(u)})]}),s.jsxs("div",{className:"c-hud",children:[s.jsx("span",{className:"c-hud__label",children:"أفضل نتيجة"}),s.jsx("span",{className:"c-hud__value",children:b===null?"—":Ue(b)})]})]})]}),s.jsx("div",{className:"c-timebar","aria-hidden":"true",children:s.jsx("span",{style:{width:`${P*100}%`}})}),l==="idle"?s.jsxs("div",{className:"c-game__start",children:[s.jsx("div",{className:"c-game__start-kicker",children:X}),s.jsxs("p",{children:[Ue(o)," ثانية • الهدف ",Ue(r)," نقاط • كل إجابة صحيحة نقطة، والخطأ لا ينقص النقاط لكنه يضيّع الوقت."]}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:k,children:"ابدأ اللعب"})]}):null,l==="playing"&&E?s.jsxs("div",{className:"c-game__body",children:[s.jsx("div",{className:"c-game__prompt-label",children:t}),s.jsx("div",{className:"c-game__prompt",dangerouslySetInnerHTML:{__html:E.prompt}}),s.jsx("div",{className:"c-game__opts",children:i.map((W,F)=>{const Q=m?F===E.correct?"is-correct":F===m.chosen?"is-wrong":"":"";return s.jsx("button",{type:"button",className:`c-game__opt ${Q}`,onClick:()=>g(F),disabled:!!m,children:W},W)})}),s.jsx("div",{className:`c-game__feedback ${m?m.ok?"is-ok":"is-no":""}`,children:m?s.jsxs(s.Fragment,{children:[s.jsx("b",{children:m.ok?"إجابة صحيحة.":"إجابة غير صحيحة."})," ",E.why]}):"اختر إجابة واحدة قبل انتهاء الوقت."})]}):null,l==="over"?s.jsxs("div",{className:"c-game__over",children:[s.jsx("div",{className:"c-game__over-score",children:Ue(d)}),s.jsxs("div",{className:"c-game__over-of",children:["من ",Ue(r)," نقطة للفوز"]}),s.jsx("p",{children:z?`أتممت اللعبة بنجاح قبل انتهاء الوقت، ونقاطك ${Ue(d)}.`:`انتهى الوقت ونقاطك ${Ue(d)}. جرّب مرة أخرى للوصول إلى ${Ue(r)}.`}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:k,children:"العب تاني"})]}):null]})}const qo=["#0a2342","#123a63","#0a2342","#123a63","#0a2342","#123a63","#0a2342","#123a63"];function Gh(n,e,t){const i=d=>{const p=(d-90)*Math.PI/180;return[50+t*Math.cos(p),50+t*Math.sin(p)]},[a,r]=i(n),[o,l]=i(e),c=e-n>180?1:0;return`M50 50 L${a.toFixed(3)} ${r.toFixed(3)} A${t} ${t} 0 ${c} 1 ${o.toFixed(3)} ${l.toFixed(3)} Z`}function Vh({items:n,slug:e}){const t=se.useMemo(()=>n.slice(0,8),[n]),i=t.length?360/t.length:360,[a,r]=se.useState(0),[o,l]=se.useState(!1),[c,d]=se.useState(null),[p,u]=se.useState([]),[h,_]=se.useState(null),[x,v]=se.useState(0),[f,m]=se.useState(!1),S=se.useRef(null);se.useEffect(()=>()=>{S.current&&window.clearTimeout(S.current)},[]);const b=t.map((R,k)=>k).filter(R=>!p.includes(R)),M=()=>{if(o||b.length===0)return;const R=b[Math.floor(Math.random()*b.length)],k=(360-(R*i+i/2)-a%360+720)%360;l(!0),d(null),_(null),r(g=>g+360*4+k),S.current=window.setTimeout(()=>{l(!1),d(R)},4600)},N=R=>{if(c===null||h!==null)return;_(R);const k=t[c],g=R===k.a;g&&v(P=>P+1);const E=[...p,c];u(E),E.length===t.length&&!f&&(m(!0),wc(`${e}-wheel`,x+(g?1:0),t.length,[]),g&&Pc("game",2,`${e}-wheel`))};if(t.length===0)return null;const A=c!==null?t[c]:null,C=p.length===t.length;return s.jsxs("div",{className:"c-wheel",children:[s.jsxs("div",{className:"c-wheel__head",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"c-wheel__title",children:"عجلة الأسئلة"}),s.jsx("p",{className:"c-wheel__sub",children:"لف العجلة ووقفها على رقم، وجاوب سؤال الدرس اللي هيطلع لك. كل إجابة صح بنقطة."})]}),s.jsxs("div",{className:"c-wheel__score",children:[s.jsx("span",{className:"c-wheel__scorenum",children:Ue(x)}),s.jsx("span",{className:"c-wheel__scorecap",children:"نقطة"})]})]}),s.jsxs("div",{className:"c-wheel__stage",children:[s.jsx("div",{className:"c-wheel__pointer","aria-hidden":"true"}),s.jsx("div",{className:`c-wheel__disc${o?" is-spinning":""}`,style:{transform:`rotate(${a}deg)`},children:s.jsxs("svg",{viewBox:"0 0 100 100",role:"img","aria-label":"عجلة أسئلة الدرس",children:[s.jsx("defs",{children:s.jsxs("radialGradient",{id:"wheel-hub",cx:"50%",cy:"42%",r:"60%",children:[s.jsx("stop",{offset:"0",stopColor:"#f7e6b0"}),s.jsx("stop",{offset:"0.6",stopColor:"#d9b45c"}),s.jsx("stop",{offset:"1",stopColor:"#a8801f"})]})}),s.jsx("circle",{cx:"50",cy:"50",r:"49",fill:"#071a33"}),t.map((R,k)=>{const g=k*i,E=g+i,z=(g+i/2-90)*Math.PI/180,X=50+33*Math.cos(z),W=50+33*Math.sin(z),F=p.includes(k);return s.jsxs("g",{children:[s.jsx("path",{d:Gh(g,E,47),fill:F?"#1c7a58":qo[k%qo.length],stroke:"rgba(230,200,119,.55)",strokeWidth:"0.7"}),s.jsx("text",{x:X,y:W+2.6,textAnchor:"middle",fontSize:"7",fontWeight:"800",fill:"#f0d79b",children:Ue(k+1)})]},k)}),s.jsx("circle",{cx:"50",cy:"50",r:"11",fill:"url(#wheel-hub)"}),s.jsx("circle",{cx:"50",cy:"50",r:"11",fill:"none",stroke:"#7a5b12",strokeWidth:"0.8"}),s.jsx("text",{x:"50",y:"53",textAnchor:"middle",fontSize:"7",fontWeight:"800",fill:"#3a2a06",children:"العجلة"})]})})]}),s.jsx("button",{type:"button",className:"c-wheel__spin",onClick:M,disabled:o||C,children:o?"بتلف…":C?"خلصت أسئلة العجلة":c===null?"لف العجلة":"لف تاني"}),A?s.jsxs("div",{className:"c-wheel__q",children:[s.jsxs("div",{className:"c-wheel__qhead",children:[s.jsxs("span",{className:"c-wheel__qnum",children:["سؤال ",Ue(c+1)]}),s.jsx("span",{className:"c-wheel__qprompt",children:s.jsx(tn,{html:A.q})})]}),s.jsx("ul",{className:"c-wheel__opts",children:A.opts.map((R,k)=>{const g=h===k,E=k===A.a,P=h===null?"":E?" is-right":g?" is-wrong":"";return s.jsx("li",{children:s.jsx("button",{type:"button",className:`c-wheel__opt${P}`,onClick:()=>N(k),disabled:h!==null,children:s.jsx(tn,{html:R})})},k)})}),h!==null?s.jsxs("p",{className:`c-wheel__why${h===A.a?" is-ok":""}`,children:[h===A.a?"صح. ":"الغلط. ",A.why]}):null]}):null,C?s.jsxs("p",{className:"c-wheel__done",children:["خلصت كل أسئلة العجلة: ",Ue(x)," من ",Ue(t.length)," — والنتيجة اتسجلت مع درجة الدرس."]}):null]})}function La({to:n,label:e}){return s.jsx(Ee,{to:n,className:"c-chip c-chip--light c-chip--jump",children:e})}function Wh({meta:n,nav:e,children:t}){var a,r;const i=((r=(a=e.find(o=>{var l;return(l=o.to)==null?void 0:l.startsWith("/lesson/")}))==null?void 0:a.to)==null?void 0:r.split("/")[2])??"";return s.jsxs(s.Fragment,{children:[s.jsx("section",{className:"c-band c-band--lesson",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("nav",{className:"c-crumb c-crumb--light","aria-label":"مسار التنقل",children:[s.jsxs("span",{className:"c-crumb__item",children:[s.jsx(Ee,{to:"/",children:"الرئيسية"}),s.jsx("span",{className:"c-crumb__sep","aria-hidden":"true",children:"/"})]}),s.jsxs("span",{className:"c-crumb__item",children:[s.jsx(Ee,{to:`/grade/${n.gradeId}`,children:n.gradeLabel}),s.jsx("span",{className:"c-crumb__sep","aria-hidden":"true",children:"/"})]}),s.jsx("span",{className:"c-crumb__item",children:s.jsx("span",{children:n.title})})]}),s.jsx("div",{className:"c-band__in",children:s.jsxs("div",{children:[s.jsxs("div",{className:"c-kicker c-kicker--light",children:[n.unitLabel," • ",n.kicker]}),s.jsx("h1",{className:"c-band__title c-band__title--lesson",children:n.title}),s.jsx("p",{className:"c-band__sub",children:n.lede}),s.jsxs("div",{className:"c-band__chips",children:[s.jsx("span",{className:"c-chip c-chip--gold",children:n.duration}),s.jsx(La,{to:`/lesson/${i}/video`,label:"فيديو الشرح"}),s.jsx(La,{to:`/lesson/${i}/exam`,label:`${Ue(n.examCount)} أسئلة بتصحيح وشرح`}),s.jsx(La,{to:`/lesson/${i}/game`,label:n.gameTitle})]}),s.jsx(mo,{light:!0})]})})]})}),s.jsxs("div",{className:"c-wrap c-lessonwrap",children:[s.jsxs("aside",{className:"c-rail","aria-label":"محتوى الدرس",children:[s.jsx("div",{className:"c-rail__title",children:"محتوى الدرس"}),s.jsx("ol",{className:"c-rail__list",children:e.map((o,l)=>s.jsx("li",{children:s.jsxs(Ee,{to:o.to??"#",className:o.to&&typeof window<"u"&&window.location.hash.startsWith(o.to)?"is-on":void 0,children:[s.jsx("span",{className:"c-rail__num",children:Ue(l+1)}),o.label]})},o.id))})]}),s.jsx("div",{className:"c-lessonbody",children:t})]})]})}function Xh({id:n,index:e,title:t,sub:i,children:a,tone:r}){return s.jsxs("section",{id:n,className:`c-block ${r==="soft"?"c-block--soft":""}`,children:[s.jsxs("header",{className:"c-block__head",children:[s.jsx("span",{className:"c-block__num",children:Ue(e)}),s.jsxs("div",{children:[s.jsx("h2",{className:"c-block__title",children:t}),i?s.jsx("p",{className:"c-block__sub",children:i}):null]})]}),s.jsx("div",{className:"c-block__body",children:a})]})}function qh(){const[n,e]=H.useState(()=>!!vt());return H.useEffect(()=>{e(!!vt())},[]),s.jsx("div",{className:"c-trialnote",role:"status",children:n?s.jsxs(s.Fragment,{children:[s.jsx("b",{children:"درجتك بتتحفظ:"})," انت داخل بحسابك، فدرجة الامتحان بتترصد على حسابك وبتظهر لك في صفحة «حسابي» في أي وقت."]}):s.jsxs(s.Fragment,{children:[s.jsx("b",{children:"انت مش داخل بحساب:"})," الدرجة بتظهر على الشاشة بعد التصحيح بس ومش بتتحفظ. ادخل بحسابك وكود صفك، ودرجتك هتتحفظ."]})})}function $h({doc:n}){const e=kn.filter(r=>r.gradeId===n.gradeId),t=e.findIndex(r=>r.slug===n.slug);if(t<0||e.length<2)return null;const i=t>0?e[t-1]:null,a=t<e.length-1?e[t+1]:null;return!i&&!a?null:s.jsxs("nav",{className:"c-pager","aria-label":"التنقل بين دروس الصف",children:[i?s.jsxs(Ee,{className:"c-pager__item",to:`/lesson/${i.slug}`,children:[s.jsx("span",{className:"c-pager__kicker",children:"→ الدرس السابق"}),s.jsx("span",{className:"c-pager__title",children:i.title}),s.jsx("span",{className:"c-pager__meta",children:i.unitLabel})]}):s.jsx("span",{className:"c-pager__item c-pager__item--empty","aria-hidden":"true"}),a?s.jsxs(Ee,{className:"c-pager__item c-pager__item--next",to:`/lesson/${a.slug}`,children:[s.jsx("span",{className:"c-pager__kicker",children:"الدرس التالي ←"}),s.jsx("span",{className:"c-pager__title",children:a.title}),s.jsx("span",{className:"c-pager__meta",children:a.unitLabel})]}):s.jsx("span",{className:"c-pager__item c-pager__item--empty","aria-hidden":"true"})]})}function Yh({block:n}){return n.k==="p"?s.jsx("p",{className:"c-para",children:s.jsx(tn,{html:n.html})}):n.k==="ul"?s.jsx("ul",{className:"c-list",children:n.items.map((e,t)=>s.jsx("li",{children:s.jsx(tn,{html:e})},t))}):n.k==="eq"?s.jsxs("div",{className:"c-eqrow",children:[s.jsx(th,{html:n.html}),n.cap?s.jsx("span",{className:"c-eqrow__cap",children:n.cap}):null]}):n.k==="callout"?s.jsx(nh,{tone:n.tone??"note",title:n.title,children:s.jsx(tn,{html:n.html})}):n.k==="table"?s.jsx("div",{className:"c-tablewrap",children:s.jsxs("table",{className:"c-table",children:[s.jsx("thead",{children:s.jsx("tr",{children:n.head.map(e=>s.jsx("th",{children:e},e))})}),s.jsx("tbody",{children:n.rows.map((e,t)=>s.jsx("tr",{children:e.map((i,a)=>s.jsx("td",{"data-label":n.head[a]??"",children:s.jsx(tn,{html:i})},a))},t))})]})}):n.k==="html"?s.jsx("div",{className:"c-html",dangerouslySetInnerHTML:{__html:n.html}}):n.k==="bloom"?s.jsx("ol",{className:"c-bloom",children:n.steps.map((e,t)=>s.jsxs("li",{className:"c-bloom__step",children:[s.jsx("span",{className:"c-bloom__num",children:Ue(t+1)}),s.jsx("span",{className:"c-bloom__level",children:e.level}),s.jsx("span",{className:"c-bloom__title",children:e.title}),s.jsx("span",{className:"c-bloom__task",children:s.jsx(tn,{html:e.task})}),e.hint?s.jsxs("span",{className:"c-bloom__hint",children:["للمعلم: ",s.jsx(tn,{html:e.hint})]}):null]},t))}):s.jsx("ol",{className:"c-chain",children:n.steps.map((e,t)=>s.jsxs("li",{className:"c-chain__step",children:[s.jsx("span",{className:"c-chain__num",children:Ue(t+1)}),s.jsx("span",{className:"c-chain__label",children:e.label}),s.jsx("span",{className:"c-chain__body",children:s.jsx(tn,{html:e.html})})]},t))})}function $o({doc:n,section:e}){var d,p,u;H.useEffect(()=>{Jd(n.slug)},[n.slug]);const t=Lc.has(n.slug)&&!$s(n.gradeId),i=[...n.sections.map(h=>({id:h.id,label:h.title,to:`/lesson/${n.slug}/${h.id}`})),{id:"video",label:"فيديو الشرح",to:`/lesson/${n.slug}/video`},{id:"exam",label:"الاختبار الإلكتروني",to:`/lesson/${n.slug}/exam`},{id:"game",label:n.gameTitle,to:`/lesson/${n.slug}/game`},{id:"apps",label:"تطبيقات الدرس",to:`/lesson/${n.slug}/apps`}],a={title:n.title,kicker:n.kicker,gradeId:n.gradeId,gradeLabel:n.gradeLabel,unitLabel:n.unitLabel,lede:n.lede,duration:n.duration,examCount:n.exam.length,gameTitle:n.gameTitle},r=[...n.sections.map(h=>({id:h.id,title:h.title,sub:h.sub,tone:h.tone,body:s.jsx(s.Fragment,{children:h.blocks.map((_,x)=>s.jsx(Yh,{block:_},x))})})),{id:"video",title:"فيديو شرح الدرس",sub:Pa(n.slug)?"فيديو الشرح بيتشغّل جوه المنصة، ومن غير ما تنزّله الأول.":Gn[n.slug]?"مراجعة الدرس من قناة السنتر.":"مكان مخصص لفيديو الشرح، يُضاف من صفحة المعلم.",tone:void 0,body:Pa(n.slug)?s.jsx(yr,{file:Pa(n.slug),title:((d=Gn[n.slug])==null?void 0:d.title)??n.title,minutes:(p=Gn[n.slug])==null?void 0:p.minutes,lessonSlug:n.slug,bytes:(((u=Dc[n.slug])==null?void 0:u.sizeMb)??0)*1024*1024}):Gn[n.slug]?s.jsx(yr,{youtube:Gn[n.slug].youtube,title:Gn[n.slug].title,minutes:Gn[n.slug].minutes}):s.jsx(Qd,{})},{id:"exam",title:"الاختبار الإلكتروني",sub:"عشرة أسئلة على الدرس. التصحيح تلقائي: تظهر الدرجة، وتُعلَّم الإجابات الصحيحة والخاطئة، ومع كل سؤال تفسير قصير.",tone:void 0,body:s.jsxs(s.Fragment,{children:[s.jsx(qh,{}),s.jsx(kh,{questions:n.exam,resultsUrl:n.resultsUrl,title:n.examTitle,lessonSlug:n.slug})]})},{id:"game",title:n.gameTitle,sub:n.gameLine,tone:void 0,body:s.jsxs(s.Fragment,{children:[s.jsx(Vh,{items:n.exam,slug:n.slug}),s.jsx(Hh,{title:n.gameTitle,line:`${Ue(n.game.length)} موقفًا في مجموعة اللعب • الهدف ${Ue(8)} نقاط`,promptLabel:n.gamePromptLabel,options:n.gameOptions,items:n.game})]})},{id:"apps",title:"تطبيقات تعليمية لهذا الدرس",sub:"لعبة الدرس واختباره وفيديو شرحه من هنا على طول، ومحاكاة خارجية مجانية بتفتح من غير حساب.",tone:void 0,body:s.jsx(eh,{apps:n.apps})}],o=e?r.filter(h=>h.id===e):[],l=o.length?o:r,c=o.length>0;return s.jsxs(Wh,{meta:a,nav:i,children:[t?s.jsxs("div",{className:"c-preview-tag",children:[s.jsx("span",{className:"c-preview-tag__pill",children:"معاينة مجانية"}),s.jsx("span",{className:"c-preview-tag__txt",children:"الدرس ده مفتوح بالكامل — الفيديو والاختبار واللعبة والتطبيقات."})]}):null,l.map(h=>{const _=r.findIndex(x=>x.id===h.id)+1;return s.jsxs(Xh,{id:h.id,index:_,title:h.title,sub:h.sub,tone:h.tone,children:[h.body,c?s.jsxs("div",{className:"c-sectionnav",children:[s.jsx(Ee,{className:"c-btn c-btn--ghost",to:`/lesson/${n.slug}`,children:"كل أقسام الدرس"}),s.jsx(Ee,{className:"c-btn c-btn--gold",to:`/lesson/${n.slug}/${r[(r.findIndex(x=>x.id===h.id)+1)%r.length].id}`,children:"القسم التالي ←"})]}):null]},h.id)}),t&&!c?s.jsxs("div",{className:"c-preview-cta",children:[s.jsx("b",{children:"الباقي بيفتح بكود من السنتر"}),s.jsx("span",{children:"دروس الصف كلها والاختبارات بتفتح بكود بيجيلك من السنتر."}),s.jsx("a",{className:"c-btn c-btn--gold",href:`${Fh}?text=${zh}`,target:"_blank",rel:"noreferrer",children:"اطلب الكود"})]}):null,c?null:s.jsx($h,{doc:n})]})}const oa=Object.fromEntries(pt.map(n=>[n.id,n.name]));function Kh({onUnlocked:n}){const[e,t]=se.useState(""),[i,a]=se.useState(""),[r,o]=se.useState(!1),[l,c]=se.useState(null),d=async p=>{if(!r){if(o(!0),a(""),fs){if(!vt()){o(!1),a("سجّل دخولك الأول من صفحة الحساب، وبعدها اكتب الكود.");return}if(!(await sh(e.trim())).ok){const x=await ah(e.trim());if(o(!1),x.ok&&x.scope==="all"){Ys({code:e.toUpperCase().replace(/[^A-Z0-9]/g,""),gradeId:"all",kind:"A",at:new Date().toISOString()}),c({gradeId:"all",kind:"A"});return}if(x.ok){const f=await br(),m=f&&f.student&&(f.student.grade_id||f.student.grade)||vt()&&vt().student.gradeId||"";if(!m){a("الكود اتفعّل، بس مش عارفين صفك. راجع بيانات حسابك أو كلّم السنتر.");return}Ys({code:e.toUpperCase().replace(/[^A-Z0-9]/g,""),gradeId:m,kind:"V",at:new Date().toISOString()}),c({gradeId:m,kind:"V"});return}const v=x.error;a(v==="used"?"الكود ده اتستخدم قبل كده، وكل كود بيفتح لشخص واحد بس.":v==="expired"?"الكود ده انتهت صلاحيته.":v==="revoked"?"الكود ده اتلغى من السنتر.":"الكود مش صحيح. راجع الحروف والأرقام وجرّب تاني.");return}o(!1);const h=await br(),_=h&&h.student&&(h.student.grade_id||h.student.grade)||"e3";Ys({code:e.toUpperCase().replace(/[^A-Z0-9]/g,""),gradeId:_,kind:"P",at:new Date().toISOString()}),c({gradeId:_,kind:"P"});return}o(!1),a("محتاج اتصال بالإنترنت عشان الكود يتفحص على السيرفر. جرّب تاني لما الشبكة ترجع.")}};return l?s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card c-code-card--done",children:[s.jsx("div",{className:"c-code-card__seal","aria-hidden":"true",children:"✓"}),s.jsx("h1",{className:"c-code-card__title",children:"الكود اتفعّل"}),s.jsx("p",{className:"c-code-card__sub",children:l.gradeId==="all"?"الكود اتفعّل — المنصة كلها مفتوحة لك كمعاينة: كل الصفوف وكل الدروس.":`فتحنا لك ${oa[l.gradeId]||"صفك"} — كل الدروس والاختبارات واللعب جاهزة.`}),s.jsxs("div",{className:"c-code-card__meta",children:[s.jsx("span",{className:"c-chip",children:l.kind==="P"?"كود مدفوع":l.kind==="V"?"كود معاينة":l.kind==="A"?"كود مجاني — كل المحتوى":"كود مجاني"}),s.jsx("span",{className:"c-chip",children:l.gradeId==="all"?"كل المواد":oa[l.gradeId]})]}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:l.gradeId==="all"?"/":`/grade/${l.gradeId}`,className:"c-btn c-btn--gold",children:l.gradeId==="all"?"ابدأ من الرئيسية":"ادخل على صفك"}),s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--ghost-dark",children:"الصفوف الستة"})]})]})})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("div",{className:"c-kicker",children:"الدخول للمنصة"}),s.jsx("h1",{className:"c-code-card__title",children:"اكتب كودك"}),s.jsx("p",{className:"c-code-card__sub",children:"الكود بيوصلك من سنتر العريبي، وكل كود بيفتح صف واحد بدروسه واختباراته. لو الكود مش معاك، كلّم السنتر."}),s.jsxs("div",{className:"c-code-form",children:[s.jsx("label",{className:"c-code-form__label",htmlFor:"access-code",children:"كود الدخول"}),s.jsx("input",{id:"access-code",className:"c-code-form__input",value:e,onChange:p=>t(p.target.value),onKeyDown:p=>{p.key==="Enter"&&d()},placeholder:"ORG-XXXX-XXXX-XXX",dir:"ltr",autoComplete:"off",spellCheck:!1}),i?s.jsx("p",{className:"c-code-form__error",children:i}):null,s.jsx("button",{type:"button",onClick:()=>d(),className:"c-btn c-btn--gold c-code-form__btn",disabled:r||e.trim().length<6,children:r?"بنتحقق…":"افتح صفي"})]}),s.jsx("p",{className:"c-code-card__hint",children:"الكود بيتحفظ على جهازك، فمش هتحتاج تكتبه كل مرة. لو غيّرت الموبايل هتحتاج تكتبه تاني."})]})})})}function vs({gradeId:n}){H.useEffect(()=>{const i=typeof window<"u"?window.location.hash:"";ih(i||`#/grade/${n}`,"locked-grade")},[n]);const e=pt.find(i=>i.id===n),t=e?e.units.flatMap(i=>i.lessons).find(i=>i.slug&&i.status==="live"):void 0;return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-code-card c-code-card--locked",children:[s.jsx("div",{className:"c-code-card__seal c-code-card__seal--lock","aria-hidden":"true",children:"🔒"}),s.jsxs("h1",{className:"c-code-card__title",children:[oa[n]||"الصف"," مقفول"]}),s.jsx("p",{className:"c-code-card__sub",children:"محتوى الصف بيفتح بكود من السنتر. اكتب الكود وهتلاقي كل الدروس والاختبارات واللعب مفتوحة."}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:"/access",className:"c-btn c-btn--gold",children:"اكتب كودي"}),t&&t.slug?s.jsxs(Ee,{to:`/lesson/${t.slug}`,className:"c-btn c-btn--ghost",children:["معاينة مجانية: ",t.title]}):null,s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--ghost-dark",children:"الصفوف الستة"})]})]}),n.charAt(0)==="s"?s.jsxs(Ee,{to:"/lab/chem",className:"ct-card",style:{marginTop:14,textDecoration:"none"},children:[s.jsxs("div",{className:"ct-card__body",children:[s.jsx("b",{children:"معمل الكيمياء — ثانوي"}),s.jsx("span",{children:"معمل مجاني مش محتاج كود: ١٢ تجربة تفاعلية على منهج الكيمياء"})]}),s.jsx("span",{className:"c-btn c-btn--gold",children:"افتح المعمل"})]}):null,s.jsx(Nc,{gradeName:oa[n]||"صفك",gradeId:n})]})})}function Yo({gate:n=!1,onGuest:e}={}){const[t,i]=se.useState("login"),[a,r]=se.useState(""),[o,l]=se.useState(""),[c,d]=se.useState(""),[p,u]=se.useState("e3"),[h,_]=se.useState(""),[x,v]=se.useState(""),[f,m]=se.useState(""),[S,b]=se.useState(""),[M,N]=se.useState(""),[A,C]=se.useState(!1),[R,k]=se.useState(()=>{try{return window.localStorage.getItem("oraiby-welcome")||""}catch{return""}}),[,g]=se.useState(0),E=vt(),[P,z]=se.useState(null),[X,W]=se.useState(null);H.useEffect(()=>{let Q=!0;if(!E){z(null);return}return br().then(B=>{Q&&B&&z(B)}),Tc().then(B=>{Q&&W(B)}),()=>{Q=!1}},[E]);const F=async()=>{if(A)return;if(N(""),t==="register"){const B=o.replace(/[^0-9]/g,"");if(!/^01[0125][0-9]{8}$/.test(B)){N("رقم تليفون الطالب لازم يكون رقم مصري صحيح: 11 رقم يبدأ بـ010 أو 011 أو 012 أو 015.");return}const oe=x.replace(/[^0-9]/g,""),me=oe.startsWith("0020")?oe.slice(2):oe.startsWith("20")?"0"+oe.slice(2):oe;if(oe&&!/^01[0125][0-9]{8}$/.test(me)){N("رقم واتساب ولي الأمر مش مظبوط. اكتبه 11 رقم يبدأ بـ010 أو 011 أو 012 أو 015، أو سيبه فاضي.");return}if(S.trim()&&!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(S.trim())){N("البريد الإلكتروني مش مظبوط. صحّحه أو سيب الخانة فاضية.");return}}if(C(!0),t==="login"){const B=await lh(o);if(!B.allowed){C(!1);const oe=Math.max(1,Math.ceil(B.retry_after/60));N(`محاولات دخول غلط كتير على الرقم ده. جرّب تاني بعد ${oe} دقيقة.`);return}}const Q=t==="register"?await ch({fullName:a,phone:o,password:c,gradeId:p}):await dh({phone:o,password:c});if(C(!1),!Q.ok){if(t==="register"){const B=Q.error;N(B==="phone_taken"?"الرقم ده معمول له حساب قبل كده. دوس «عندك حساب؟ ادخل من هنا» واكتب نفس كلمة السر.":B==="weak_password"||B==="bad_password"?"كلمة السر قصيرة — لازم 6 حروف أو أرقام على الأقل.":B==="bad_phone"?"رقم الموبايل مش مظبوط — اكتب 11 رقم يبدأوا بـ 010 أو 011 أو 012 أو 015.":B==="bad_grade"?"الصف اللي اخترته مش متاح دلوقتي. اختار صف تاني أو كلّم السنتر.":B==="bad_name"?"اكتب اسم الطالب كامل (3 حروف على الأقل).":"مقدرناش نعمل الحساب دلوقتي. جرّب تاني، ولو المشكلة فضلت كلّم السنتر.");return}N("الموبايل أو كلمة السر غلط.");return}if(t==="register"&&h.trim()&&x.trim()&&await Ac(h.trim(),x.trim(),S.trim()),t==="register"){const B=a.trim().split(" ")[0]||a.trim();try{window.localStorage.setItem("oraiby-welcome",B)}catch{}k(B)}g(B=>B+1)};return fs?E&&R?s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card c-code-card--done",children:[s.jsx("div",{className:"c-code-card__seal","aria-hidden":"true",children:"🎉"}),s.jsxs("h1",{className:"c-code-card__title",children:["أهلًا يا ",R]}),s.jsxs("p",{className:"c-code-card__sub",children:["حسابك جاهز. وكل المحتوى على المنصة ",s.jsx("b",{children:"مجاني الترم ده كله"})," — كل الصفوف والدروس وتجارب المعمل، لحد ",rh.toLocaleDateString("ar-EG",{day:"numeric",month:"long",year:"numeric"}),". من غير كود ومن غير دفع."]}),s.jsxs("p",{className:"c-code-card__sub",children:["لو حصلت أي مشكلة أو حاجة مش شغالة، كلّم السنتر على ",s.jsx("bdi",{dir:"ltr",children:"01278101481"})," في أي وقت."]}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:"/",className:"c-btn c-btn--gold",onClick:()=>{try{window.localStorage.removeItem("oraiby-welcome")}catch{}},children:"ابدأ من الرئيسية"}),s.jsx("a",{className:"c-btn c-btn--ghost-dark",href:"https://wa.me/201278101481",target:"_blank",rel:"noreferrer",children:"كلّم السنتر على واتساب"})]})]})})}):E?s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card c-code-card--done",children:[s.jsx("div",{className:"c-code-card__seal",children:"✓"}),s.jsx("h1",{className:"c-code-card__title",children:"انت داخل"}),s.jsx("p",{className:"c-code-card__sub",children:"درجاتك محفوظة على حسابك وبتظهر لك هنا في أي وقت."}),s.jsxs("div",{className:"c-hero__actions",style:{marginTop:14,flexWrap:"wrap"},children:[s.jsx(Ee,{to:"/pay",className:"c-btn c-btn--gold",children:"فعّل حسابك"}),s.jsx(Ee,{to:"/report",className:"c-btn c-btn--ghost-dark",children:"تقرير ولي الأمر"}),s.jsx(Ee,{to:"/leaderboard",className:"c-btn c-btn--ghost-dark",children:"لوحة الصدارة"})]}),X?s.jsxs("div",{className:"lb-me",style:{marginTop:14},children:[s.jsxs("div",{className:"lb-me__score",children:[s.jsx("span",{className:"lb-me__num",children:X.total.toLocaleString("ar-EG")}),s.jsx("span",{className:"lb-me__label",children:"مجموع نقاطك"})]}),s.jsxs("div",{className:"lb-me__score lb-me__score--week",children:[s.jsx("span",{className:"lb-me__num",children:X.week.toLocaleString("ar-EG")}),s.jsx("span",{className:"lb-me__label",children:"نقاط الأسبوع"})]}),s.jsx("div",{className:"lb-me__grade",children:Ks(X.total)?`فاضل ${Ks(X.total).left.toLocaleString("ar-EG")} نقطة وتاخد شارة «${Ks(X.total).badge.title}»`:"وصلت لأعلى شارة في المنصة"})]}):null,P?s.jsxs("div",{className:"c-account-stats",children:[s.jsxs("div",{className:"c-account-stat",children:[s.jsx("span",{className:"c-account-stat__num",children:P.attempts||0}),s.jsx("span",{className:"c-account-stat__label",children:"امتحان محفوظ"})]}),s.jsxs("div",{className:"c-account-stat",children:[s.jsx("span",{className:"c-account-stat__num",children:P.best_score||0}),s.jsx("span",{className:"c-account-stat__label",children:"أعلى درجة"})]})]}):null,s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--gold",children:"الصفوف الستة"}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost",onClick:()=>{oh(null),g(Q=>Q+1)},children:"خروج"})]})]})})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("div",{className:"c-kicker",children:t==="register"?"حساب جديد":"دخول"}),s.jsx("h1",{className:"c-code-card__title",children:t==="register"?"اعمل حسابك":"ادخل على حسابك"}),s.jsxs("div",{className:"c-code-form",children:[t==="register"?s.jsx("input",{className:"c-code-form__input",placeholder:"اسم الطالب",value:a,onChange:Q=>r(Q.target.value)}):null,t==="register"?s.jsx("select",{className:"c-code-form__input",value:p,onChange:Q=>u(Q.target.value),children:pt.map(Q=>s.jsx("option",{value:Q.id,children:Q.name},Q.id))}):null,s.jsx("input",{className:"c-code-form__input",placeholder:"رقم تليفون الطالب (01xxxxxxxxx)",dir:"ltr",inputMode:"numeric",value:o,onChange:Q=>l(Q.target.value)}),t==="register"?s.jsxs(s.Fragment,{children:[s.jsx("input",{className:"c-code-form__input",placeholder:"اسم ولي الأمر",value:h,onChange:Q=>_(Q.target.value)}),s.jsx("input",{className:"c-code-form__input",placeholder:"رقم واتساب ولي الأمر (اختياري) — 01xxxxxxxxx",dir:"ltr",inputMode:"numeric",value:x,onChange:Q=>v(Q.target.value)}),s.jsx("input",{className:"c-code-form__input",placeholder:"البريد الإلكتروني (اختياري)",dir:"ltr",value:S,onChange:Q=>b(Q.target.value)})]}):null,s.jsx("input",{className:"c-code-form__input",type:"password",placeholder:"كلمة السر",value:c,onChange:Q=>d(Q.target.value)}),M?s.jsx("p",{className:"c-code-form__error",children:M}):null,s.jsx("button",{type:"button",className:"c-btn c-btn--gold c-code-form__btn",onClick:F,disabled:A,children:A?"لحظة…":t==="register"?"اعمل الحساب":"دخول"}),n&&e?s.jsx("button",{type:"button",className:"c-linkbtn c-gate-guest",onClick:e,children:"تصفح المنصة كزائر من غير حساب ←"}):null,s.jsxs("p",{className:"c-code-card__hint",children:[t==="register"?"عندك حساب؟ ":"لسه معندكش حساب؟ ",s.jsx("button",{type:"button",className:"c-linkbtn",onClick:()=>{i(t==="register"?"login":"register"),N("")},children:t==="register"?"ادخل من هنا":"اعمل حساب"})]})]})]})})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("h1",{className:"c-code-card__title",children:"الحسابات لسه مش مفعّلة"}),s.jsx("p",{className:"c-code-card__sub",children:"الدخول بالحساب بيفتح لما الباك إند يشتغل. دلوقتي استخدم الكود من صفحة «اكتب كودك»، والتقدّم محفوظ على جهازك في الجلسة الواحدة."}),s.jsx(Ee,{to:"/access",className:"c-btn c-btn--gold",children:"اكتب كودك"})]})})})}function Sr(n){const e=String(n||"");let t="";const i=[];let a=!1;for(let r=0;r<e.length;r+=1){let o=e[r];if(o==="<"){a=!0;continue}if(a){o===">"&&(a=!1);continue}/[\u064B-\u0652\u0670\u0640]/.test(o)||(o==="أ"||o==="إ"||o==="آ"||o==="ٱ"?o="ا":o==="ى"?o="ي":o==="ة"?o="ه":o==="&"&&(o=" "),t+=o.toLowerCase(),i.push(r))}return{norm:t,map:i}}function Ci(n){return Sr(n).norm}function Zh(n,e,t=130){const{norm:i,map:a}=Sr(n);let r=-1,o=0;if(e.forEach(b=>{const M=i.indexOf(b);M>=0&&(r<0||M<r)&&(r=M,o=b.length)}),r<0)return null;const l=a[r],c=a[Math.min(r+o-1,a.length-1)]+1;let d=Math.max(0,l-45),p=Math.min(n.length,Math.max(c+75,d+t));if(d>0){const b=n.indexOf(" ",d);b>0&&b<l&&(d=b+1)}let u=n.slice(d,p);if(p<n.length){const b=u.lastIndexOf(" ");b>40&&(u=u.slice(0,b)),u=`${u.replace(/[\s،.:]+$/,"")}…`}d>0&&(u=`…${u}`);const{norm:h,map:_}=Sr(u),x=[];e.forEach(b=>{let M=h.indexOf(b);for(;M>=0;){const N=_[M],A=_[Math.min(M+b.length-1,_.length-1)]+1;x.push({start:N,end:A}),M=h.indexOf(b,M+b.length)}}),x.sort((b,M)=>b.start-M.start);const v=[];x.forEach(b=>{const M=v[v.length-1];M&&b.start<=M.end?M.end=Math.max(M.end,b.end):v.push({...b})});const f=[];let m=0;v.forEach(b=>{b.start>m&&f.push({text:u.slice(m,b.start),hit:!1}),f.push({text:u.slice(b.start,b.end),hit:!0}),m=b.end}),m<u.length&&f.push({text:u.slice(m),hit:!1});const S=f.map(b=>({text:b.text.replace(/\s+/g," "),hit:b.hit}));return S.some(b=>b.text.trim())?S:null}const Jh=Object.fromEntries(pt.map(n=>[n.id,n.name])),Qh=kn.map(n=>{const e=[n.kicker,n.unitLabel,n.lede];return n.sections.forEach(t=>{e.push(t.title||""),typeof t.body=="string"&&e.push(t.body),typeof t.html=="string"&&e.push(t.html),Array.isArray(t.items)&&e.push(t.items.join(" "))}),n.exam.forEach(t=>{e.push(t.q,t.why,(t.opts||[]).join(" "))}),{key:`lesson-${n.slug}`,title:n.title,meta:`${Jh[n.gradeId]||n.gradeLabel||""} · ${n.unitLabel}`,href:`#/lesson/${n.slug}`,body:e.join(" "),kind:"lesson"}}),eu=[{key:"p-models",title:"حل النماذج الاسترشادية — تالتة إعدادي",meta:"تالتة إعدادي · نماذج واختبارات",href:"#/models/e3",body:"نماذج استرشادية علوم حل نموذج اختبار تفاعلي إجابات",kind:"page"},{key:"p-bank",title:"بنك أسئلة الكيمياء — تالتة ثانوي",meta:"تالتة ثانوي · كيمياء",href:"#/chem-g12/bank",body:"بنك أسئلة كيمياء اختيار من متعدد مراجعة",kind:"page"},{key:"p-lab",title:"المعمل الافتراضي",meta:"تجارب تفاعلية",href:"#/lab",body:"معمل تجارب افتراضية كيمياء فيزياء أحياء",kind:"page"},{key:"p-mistakes",title:"أخطائي",meta:"متابعة شخصية",href:"#/mistakes",body:"الأخطاء أسئلة غلطت فيها مراجعة",kind:"page"},{key:"p-leaderboard",title:"الصدارة",meta:"النقاط والترتيب",href:"#/leaderboard",body:"نقاط ترتيب طلبة صدارة",kind:"page"}],Ko={4:()=>Be(()=>import("./models-e3-quiz-eJuXPu_-.js"),[]),5:()=>Be(()=>import("./models-e3-quiz-5-DnaQTrUu.js"),[]),6:()=>Be(()=>import("./models-e3-quiz-6-Dbiz-Gtw.js"),[]),7:()=>Be(()=>import("./models-e3-quiz-7-DrX1sHZB.js"),[]),8:()=>Be(()=>import("./models-e3-quiz-8-ZskKaUKF.js"),[]),9:()=>Be(()=>import("./models-e3-quiz-9-DfW39-QO.js"),[]),10:()=>Be(()=>import("./models-e3-quiz-10-D2O6ODpD.js"),[]),11:()=>Be(()=>import("./models-e3-quiz-11-7GHf0d7Z.js"),[])};function tu(n){const e=[],t=String(n.modelNumber),i=String(n.title||`النموذج ${t}`);return(n.mcq||[]).forEach(a=>{e.push({key:`q-${t}-${a.number}`,title:String(a.text||"").slice(0,90),meta:`${i} · سؤال ${a.number} · اختيار من متعدد`,href:`#/models/e3/quiz/${t}`,body:[a.text,(a.options||[]).map(r=>r.text).join(" "),a.why,a.mistake].filter(Boolean).join(" "),kind:"question"})}),(n.essay||[]).forEach(a=>{e.push({key:`q-${t}-${a.number}`,title:String(a.prompt||"").slice(0,90),meta:`${i} · سؤال ${a.number} · مقالي`,href:`#/models/e3/quiz/${t}`,body:[a.prompt,a.modelAnswer,(a.steps||[]).join(" ")].filter(Boolean).join(" "),kind:"question"})}),e}const Ic=[...Qh,...eu],nu=Ic.map(n=>({title:Ci(n.title),body:Ci(n.body)}));function iu(){try{const n=window.location.hash||"",e=n.indexOf("?");return e<0?"":new URLSearchParams(n.slice(e+1)).get("q")||""}catch{return""}}function su(){const[n,e]=se.useState(iu),[t,i]=se.useState([]);se.useEffect(()=>{let c=!0;const d=async()=>{const h=[];for(const _ of Object.keys(Ko))try{const x=await Ko[_](),v=Object.values(x).find(f=>f&&typeof f=="object"&&"mcq"in f);v&&h.push(...tu(v))}catch{}c&&i(h)},u=(window.requestIdleCallback||(h=>window.setTimeout(h,400)))(d);return()=>{c=!1,window.cancelIdleCallback&&window.cancelIdleCallback(u)}},[]);const a=se.useMemo(()=>[...Ic,...t],[t]),r=se.useMemo(()=>a.map((c,d)=>nu[d]||{title:Ci(c.title),body:Ci(c.body)}),[a]),o=se.useMemo(()=>{const c=Ci(n).split(/\s+/).filter(u=>u.length>1);if(!c.length)return[];const d=c.join(" "),p=[];return a.forEach((u,h)=>{const _=r[h].title,x=r[h].body;let v=0,f=0;c.forEach(m=>{const S=_.includes(m),b=x.split(m).length-1;S&&(v+=10),b&&(v+=Math.min(b,4),f+=1)}),v>0&&(_.includes(d)?v+=24:x.includes(d)&&(v+=12),u.kind==="question"&&(v+=1),p.push({entry:u,score:v,all:f===c.length}))}),p.sort((u,h)=>Number(h.all)-Number(u.all)||h.score-u.score).slice(0,40)},[a,r,n]),l=se.useMemo(()=>Ci(n).split(/\s+/).filter(c=>c.length>1),[n]);return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"بحث"}),s.jsx("h1",{className:"c-pagehead__title",children:"دوّر في المنصة كلها"}),s.jsx("p",{className:"c-pagehead__sub",children:"اكتب كلمة أو أكتر، وهنلاقيلك الدرس أو السؤال اللي فيه الكلام ده."})]}),s.jsx("input",{className:"c-search__input",placeholder:"مثال: الاحتراق غير التام، قانون أوم، مربع بانيت…",value:n,onChange:c=>e(c.target.value),autoFocus:!0}),n.trim().length>1&&o.length===0?s.jsx("p",{className:"lb-empty",children:"مفيش نتايج بالكلام ده. جرّب كلمة أقصر."}):null,o.length?s.jsx("div",{className:"c-search__count",children:`${o.length===40?"أول ٤٠":o.length} نتيجة`}):null,s.jsx("div",{className:"c-search__list",children:o.map(({entry:c})=>{const d=Zh(c.body,l);return s.jsxs(Ee,{to:c.href.replace("#",""),className:"c-search__item",children:[s.jsx("div",{className:"c-search__title",children:c.title}),s.jsx("div",{className:"c-search__meta",children:c.meta}),d?s.jsx("div",{className:"c-search__snippet",children:d.map((p,u)=>p.hit?s.jsx("mark",{children:p.text},u):s.jsx("span",{children:p.text},u))}):null]},c.key)})})]})})}const au=Object.fromEntries(pt.map(n=>[n.id,n.name]));function ru(){const[n,e]=H.useState(On());H.useEffect(()=>_a(()=>e(On())),[]);const t=H.useMemo(()=>{const l=[];return kn.forEach(c=>{const d=n.lessons[c.slug],p=!!n.opened[c.slug];if(!d&&!p)return;const u=d&&d.total>0?Math.min(100,Math.round(d.best/d.total*100)):0;l.push({slug:c.slug,title:c.title,grade:au[c.gradeId]||c.gradeLabel||"",unit:c.unitLabel,ratio:u,tries:d?d.tries:0,lastAt:d?d.lastAt:n.opened[c.slug]||"",done:u>=zi})}),l.sort((c,d)=>String(d.lastAt).localeCompare(String(c.lastAt))),l},[n]),i=t.filter(l=>l.done).length,a=t.length,r=t.filter(l=>l.tries>0&&!l.done).slice(0,6),o=hh(n);return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"تقدّمي"}),s.jsx("h1",{className:"c-pagehead__title",children:"شوف أنت وصلت لفين"}),s.jsx("p",{className:"c-pagehead__sub",children:"كل حاجة هنا محفوظة على جهازك، ومش محتاجة حساب."})]}),s.jsxs("div",{className:"pg-stats",children:[s.jsxs("div",{className:"pg-stat",children:[s.jsx("span",{className:"pg-stat__num",children:n.points}),s.jsx("span",{className:"pg-stat__label",children:"نقطة"})]}),s.jsxs("div",{className:"pg-stat",children:[s.jsx("span",{className:"pg-stat__num",children:o}),s.jsx("span",{className:"pg-stat__label",children:"يوم متتابع"})]}),s.jsxs("div",{className:"pg-stat",children:[s.jsx("span",{className:"pg-stat__num",children:i}),s.jsx("span",{className:"pg-stat__label",children:"درس متقن"})]}),s.jsxs("div",{className:"pg-stat",children:[s.jsx("span",{className:"pg-stat__num",children:a}),s.jsx("span",{className:"pg-stat__label",children:"درس بدأته"})]})]}),t.length===0?s.jsxs("p",{className:"lb-empty",children:["لسه ما فتحتش أي درس. ",s.jsx(Ee,{to:"/grades",children:"اختار صفك وابدأ أول درس"}),"."]}):null,r.length?s.jsxs("div",{className:"pg-block",children:[s.jsx("h2",{className:"pg-block__title",children:"محتاج مراجعة"}),s.jsx("div",{className:"pg-list",children:r.map(l=>s.jsxs(Ee,{to:`/lesson/${l.slug}`,className:"pg-item",children:[s.jsx("span",{className:"pg-item__title",children:l.title}),s.jsxs("span",{className:"pg-item__meta",children:[l.grade," · أفضل نتيجة ",l.ratio,"%"]}),s.jsx("span",{className:"pg-item__badge pg-item__badge--warn",children:"راجع"})]},`r-${l.slug}`))})]}):null,t.length?s.jsxs("div",{className:"pg-block",children:[s.jsx("h2",{className:"pg-block__title",children:"كل الدروس اللي فتحتها"}),s.jsx("div",{className:"pg-list",children:t.map(l=>s.jsxs(Ee,{to:`/lesson/${l.slug}`,className:"pg-item",children:[s.jsx("span",{className:"pg-item__title",children:l.title}),s.jsxs("span",{className:"pg-item__meta",children:[l.grade," · ",l.unit,l.tries?` · ${l.tries} محاولة`:" · لسه ما جربتش أسئلته"]}),s.jsx("span",{className:`pg-item__badge ${l.done?"pg-item__badge--ok":""}`,children:l.done?"متقن":`${l.ratio}%`})]},l.slug))})]}):null]})})}function Zo(){var u;const n=se.useRef(null),e=se.useRef(null),t=se.useRef(null);se.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let _=0;const x=()=>{_||(_=window.requestAnimationFrame(()=>{_=0;const v=e.current,f=n.current;if(!v||!f)return;const m=Math.min(window.scrollY,f.offsetHeight);v.style.transform=`translate3d(0, ${m*.12}px, 0)`}))};return window.addEventListener("scroll",x,{passive:!0}),()=>{window.removeEventListener("scroll",x),_&&cancelAnimationFrame(_)}},[]);const i=h=>{const _=t.current;if(!_)return;const x=_.getBoundingClientRect(),v=(h.clientX-x.left)/x.width-.5,f=(h.clientY-x.top)/x.height-.5;_.style.transform=`perspective(700px) rotateY(${v*7}deg) rotateX(${-f*7}deg)`},a=()=>{const h=t.current;h&&(h.style.transform="perspective(700px) rotateY(0deg) rotateX(0deg)")},[r,o]=H.useState(()=>On());H.useEffect(()=>_a(()=>o(On())),[]);const l=H.useMemo(()=>{const h=Object.entries(r.opened||{});if(!h.length)return null;const _=h.sort((x,v)=>String(v[1]).localeCompare(String(x[1])));for(const[x]of _){const v=kn.find(f=>f.slug===x);if(v){const f=r.lessons[x],m=f&&f.total>0?Math.min(100,Math.round(f.best/f.total*100)):0;return{doc:v,ratio:m,tried:!!(f&&f.total>0)}}}return null},[r]),c=H.useMemo(()=>{const h=[];return Object.entries(r.lessons||{}).forEach(([_,x])=>{var m;if(!x||!x.total)return;const v=Math.min(100,Math.round(x.best/x.total*100));if(v>=zi)return;const f=kn.find(S=>S.slug===_);f&&h.push({slug:_,title:f.title,grade:((m=pt.find(S=>S.id===f.gradeId))==null?void 0:m.name)||f.gradeLabel||"",ratio:v})}),h.sort((_,x)=>_.ratio-x.ratio),h.slice(0,3)},[r]),d=l?l.ratio:0,p=2*Math.PI*30;return s.jsxs("div",{className:"hp-m",children:[s.jsxs("section",{className:"hp-m__hero",ref:n,children:[s.jsx("div",{className:"hp-m__bg","aria-hidden":"true"}),s.jsxs("div",{className:"hp-m__wrap",children:[s.jsx("div",{className:"hp-m__seal",children:s.jsx(uh,{size:48})}),s.jsx("div",{className:"hp-m__kicker",children:"سنتر العريبي التعليمي • كل المواد"}),s.jsxs("h1",{className:"hp-m__title",children:["كل المواد من الفكرة",s.jsx("span",{className:"hp-m__gold",children:"إلى الدرجة"})]}),s.jsx("p",{className:"hp-m__lede",children:"عربي، رياضيات، علوم، دراسات، لغات، وكمبيوتر — شرح مبسّط، فيديو، واختبار يصحّح نفسه ويشرح كل إجابة. من رابعة ابتدائي لتالتة ثانوي."}),s.jsxs("div",{className:"hp-m__actions",children:[s.jsx(Ee,{to:"/grades",className:"hp-m__btn",children:"ابدأ من صفك"}),s.jsx(Ee,{to:"/lesson/atom-structure",className:"hp-m__ghost",children:"شاهد درسًا جاهزًا"}),s.jsx(fh,{})]}),s.jsxs("form",{className:"hp-m__search",onSubmit:h=>{var v;h.preventDefault();const x=(((v=h.currentTarget.elements.namedItem("q"))==null?void 0:v.value)||"").trim();window.location.hash=x?`#/search?q=${encodeURIComponent(x)}`:"#/search"},role:"search",children:[s.jsx("input",{name:"q",className:"hp-m__search-input",placeholder:"دوّر على درس أو سؤال… مثال: قانون أوم","aria-label":"ابحث في المنصة"}),s.jsx("button",{type:"submit",className:"hp-m__search-btn",children:"دوّر"})]}),s.jsx("div",{className:"hp-m__obj",ref:e,"aria-hidden":"true"})]})]}),s.jsx("section",{className:"hp-m__wrap hp-m__continue",children:s.jsxs("div",{className:"hp-m__card",ref:t,onPointerMove:i,onPointerLeave:a,onPointerCancel:a,children:[s.jsxs("div",{className:"hp-m__ring",children:[s.jsxs("svg",{viewBox:"0 0 72 72",width:"72",height:"72","aria-hidden":"true",children:[s.jsx("circle",{cx:"36",cy:"36",r:"30",fill:"none",stroke:"#e9eef5",strokeWidth:"6"}),s.jsx("circle",{cx:"36",cy:"36",r:"30",fill:"none",stroke:"#c8a24a",strokeWidth:"6",strokeLinecap:"round",strokeDasharray:p,strokeDashoffset:p*(1-d/100),transform:"rotate(-90 36 36)"})]}),s.jsxs("span",{className:"hp-m__ring-num",children:[d,"%"]})]}),s.jsxs("div",{className:"hp-m__card-body",children:[s.jsx("span",{className:"hp-m__card-kicker",children:l?"تابع من حيث وقفت":"ابدأ من هنا"}),s.jsx("h2",{className:"hp-m__card-title",children:l?l.doc.title:"تركيب الذرة"}),s.jsx("p",{className:"hp-m__card-sub",children:l?`${((u=pt.find(h=>h.id===l.doc.gradeId))==null?void 0:u.name)||l.doc.gradeLabel||""} • ${l.doc.unitLabel} • ${l.tried?l.ratio>=zi?"متقن":`أفضل نتيجة ${l.ratio}%`:"لسه ما جربتش أسئلته"}`:"أولى إعدادي • الدرس الأول • 10 أسئلة بتصحيح وشرح"}),s.jsx(Ee,{to:l?`/lesson/${l.doc.slug}`:"/lesson/atom-structure",className:"hp-m__card-btn",children:l?"كمّل الدرس":"ابدأ الدرس"})]})]})}),c.length?s.jsxs("section",{className:"hp-m__wrap hp-m__review",children:[s.jsxs("div",{className:"hp-m__sechead",children:[s.jsx("span",{className:"hp-m__secnum",children:"★"}),s.jsx("h2",{children:"مراجعة سريعة"})]}),s.jsx("div",{className:"hp-m__reviewlist",children:c.map(h=>s.jsxs(Ee,{to:`/lesson/${h.slug}`,className:"hp-m__reviewitem",children:[s.jsx("span",{className:"hp-m__reviewtitle",children:h.title}),s.jsxs("span",{className:"hp-m__reviewmeta",children:[h.grade," · أفضل نتيجة ",h.ratio,"%"]}),s.jsx("span",{className:"hp-m__reviewbtn",children:"راجع"})]},`rev-${h.slug}`))})]}):null,s.jsx("section",{className:"hp-m__grades",children:s.jsxs("div",{className:"hp-m__wrap",children:[s.jsxs("div",{className:"hp-m__sechead",children:[s.jsx("span",{className:"hp-m__secnum",children:"٠١"}),s.jsx("h2",{children:"الصفوف"}),s.jsxs("span",{className:"hp-m__seccount",children:[pt.length," صفوف"]})]}),s.jsx("ul",{className:"hp-m__list",children:pt.map(h=>s.jsx("li",{children:s.jsxs(Ee,{to:`/grade/${h.id}`,className:"hp-m__row",children:[s.jsx("span",{className:"hp-m__num",children:h.numeral}),s.jsxs("span",{className:"hp-m__rowbody",children:[s.jsx("span",{className:"hp-m__name",children:h.name}),s.jsx("span",{className:"hp-m__meta",children:h.stage})]}),s.jsx("span",{className:"hp-m__arrow","aria-hidden":"true",children:"←"})]})},h.id))}),s.jsxs(Ee,{to:"/board",className:"hp-m__boardcard",children:[s.jsx("span",{className:"hp-m__boardcard__icon","aria-hidden":"true",children:"🏅"}),s.jsxs("span",{className:"hp-m__boardcard__body",children:[s.jsx("b",{children:"لوحة المتقدمين"}),s.jsx("span",{children:"شوف مين حلّ امتحانات على المنصة — اسمك بيظهر هنا أول ما تخلّص امتحان."})]}),s.jsx("span",{className:"hp-m__arrow","aria-hidden":"true",children:"←"})]}),s.jsxs(Ee,{to:"/lab/chem",className:"hp-m__labcard",children:[s.jsx("span",{className:"hp-m__labcard__icon",children:"⚗️"}),s.jsxs("span",{className:"hp-m__labcard__body",children:[s.jsx("b",{children:"معمل الكيمياء — ثانوي"}),s.jsx("span",{children:"تجارب تفاعلية تعملها بإيدك: الخلية الجلفانية، لوشاتيليه، المعايرة، الكشف عن الأيونات"})]}),s.jsx("span",{className:"hp-m__arrow","aria-hidden":"true",children:"←"})]})]})}),s.jsx("section",{className:"hp-m__stats",children:s.jsxs("div",{className:"hp-m__wrap hp-m__stats-in",children:[s.jsxs("div",{children:[s.jsx("b",{children:"6"}),s.jsx("span",{children:"مواد أساسية"})]}),s.jsxs("div",{children:[s.jsx("b",{children:"52"}),s.jsx("span",{children:"درسًا في المنهج"})]}),s.jsxs("div",{children:[s.jsx("b",{children:"10"}),s.jsx("span",{children:"أسئلة لكل اختبار"})]})]})}),s.jsx("section",{className:"hp-m__quote",children:s.jsxs("div",{className:"hp-m__wrap",children:[s.jsx("p",{children:"«علمٌ يُبنى... وأثرٌ يبقى»"}),s.jsx("span",{children:"سنتر العريبي التعليمي — ديروط، قرية مسارة"})]})})]})}const _o=[{id:"arabic",name:"اللغة العربية",short:"عربي",note:"نحو وقراءة وتعبير",intro:"صفحة العربي بتجمع دروس المادة للصفوف الستة في مكان واحد: لكل درس مذكرة PDF وفيديو شرح، وبينزل في مكانه أول ما يتراجع ويتصحّح. مفيش درس بيتكتب من غير مصدره."},{id:"math",name:"الرياضيات",short:"رياضيات",note:"حساب وجبر وهندسة",intro:"صفحة الرياضيات فيها مكان كل درس من دروس الصفوف الستة: مذكرة الحل والخطوات، وفيديو الشرح، واختبار بعد كل درس. الدروس بتنزل بالترتيب أول ما تجهز."},{id:"social",name:"الدراسات الاجتماعية",short:"دراسات",note:"تاريخ وجغرافيا",intro:"صفحة الدراسات بتفتح على الصفوف الستة، ولكل درس مكانه: المذكرة، وفيديو الشرح، وأسئلة المراجعة. المحتوى بينزل هنا بعد المراجعة والتصحيح."},{id:"languages",name:"اللغات",short:"لغات",note:"إنجليزي وفرنساوي",intro:"صفحة اللغات بتجمع دروس الإنجليزي والفرنساوي للصفوف الستة. كل درس له مذكرة وفيديو شرح، ومكانه محجوز هنا من دلوقتي."},{id:"computer",name:"الكمبيوتر وتكنولوجيا المعلومات",short:"كمبيوتر",note:"مهارات الكمبيوتر والبرمجة",intro:"صفحة الكمبيوتر بتفتح على الصفوف الستة، وكل درس له مكان: مذكرة الخطوات، وفيديو الشرح العملي، وتدريب بعد الدرس."}];function ou(n){return _o.find(e=>e.id===n)}const lu=3,cu={arabic:{},math:{},social:{},languages:{},computer:{}};function Jo(n,e){const t=cu[n];if(!t)return[];const i=t[e];return Array.isArray(i)?i:[]}const du=[{id:"science",name:"علوم",note:"المنهج كامل بالدروس والاختبارات",to:"/grades"},{id:"chemistry",name:"كيمياء",note:"دروس الكيمياء من أولى إعدادي لتالتة ثانوي",to:"/chemistry"},{id:"physics",name:"فيزياء",note:"الضوء والصوت والقوى والكهرباء",to:"/physics"}],hu=_o.map(n=>({id:n.id,name:n.short,note:n.note,to:`/subject/${n.id}`})),Qo=["arabic","math","science","social","languages","computer","chemistry","physics"];function uu(){const n=[...hu,...du].sort((e,t)=>Qo.indexOf(e.id)-Qo.indexOf(t.id));return s.jsxs("div",{className:"c-subjects",children:[s.jsx("section",{className:"c-band c-band--lesson",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("nav",{className:"c-crumb c-crumb--light","aria-label":"مسار التنقل",children:[s.jsxs("span",{className:"c-crumb__item",children:[s.jsx(Ee,{to:"/",children:"الرئيسية"}),s.jsx("span",{className:"c-crumb__sep","aria-hidden":"true",children:"/"})]}),s.jsx("span",{className:"c-crumb__item",children:s.jsx("span",{children:"المواد"})})]}),s.jsx("div",{className:"c-band__in",children:s.jsxs("div",{children:[s.jsx("div",{className:"c-kicker c-kicker--light",children:"منصة تعليمية • ابتدائي وإعدادي وثانوي"}),s.jsx("h1",{className:"c-band__title c-band__title--lesson",children:"المواد"}),s.jsx("p",{className:"c-band__sub",children:"كل مادة ليها صفحتها: الصفوف الستة، ولكل درس مكانه محجوز فيه مذكرة الـ PDF وفيديو الشرح. الدروس بتنزل بالترتيب أول ما تتراجع وتتصحّح."})]})})]})}),s.jsx("section",{className:"c-band",children:s.jsxs("div",{className:"c-wrap",children:[s.jsx("div",{className:"c-subjgrid",children:n.map(e=>s.jsxs(Ee,{to:e.to,className:"c-subjcard",children:[s.jsx("span",{className:"c-subjcard__name",children:e.name}),s.jsx("span",{className:"c-subjcard__note",children:e.note}),s.jsx("span",{className:"c-subjcard__go",children:"ادخل ←"})]},e.id))}),s.jsx("p",{className:"c-finenote",children:"كل صفحة مادة بتفتح على صفوفها الستة من الرابع الابتدائي لتالتة الإعدادي. الدرس بيظهر بمذكرته وفيديو شرح أول ما يجهز."})]})})]})}const el={arabic:"M4 5.5h7.5a3 3 0 0 1 3 3V20a2.4 2.4 0 0 0-2.4-2.4H4V5.5Zm16 0h-2.5a3 3 0 0 0-3 3V20a2.4 2.4 0 0 1 2.4-2.4H20V5.5Z",math:"M4 6h7M7.5 2.5v7M14 16h6M14 20h6M14.6 3.2l5.6 5.6M20.2 3.2l-5.6 5.6M4 17.5h6",social:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c-3 3.2-3 13.6 0 18m0-18c3 3.2 3 13.6 0 18M3.6 9h16.8M3.6 15h16.8",languages:"M4 5.5h9M8.5 3.5v2c0 5-2.4 8.6-5 10.5m2.5-4.6c.9 2.6 3 4.6 5.5 5.6M14.5 20.5 18.4 9l3.9 11.5M16 17h4.8",computer:"M3.5 5.5h17v10h-17v-10Zm5 14h7m-3.5-4v4"},fu={p4:"رابعة ابتدائي",p5:"خامسة ابتدائي",p6:"سادسة ابتدائي",e1:"أولى إعدادي",e2:"تانية إعدادي",e3:"تالتة إعدادي"},tl=["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن"];function pu({id:n}){return s.jsx("svg",{className:"c-subjpage__icon",viewBox:"0 0 24 24",width:"30",height:"30","aria-hidden":"true",children:s.jsx("path",{d:el[n]||el.arabic,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})}function mu({subjectId:n}){const e=ou(n),[t,i]=H.useState(pt[0]?pt[0].id:"p4");if(!e)return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap",children:s.jsxs("p",{className:"c-empty",children:["المادة المطلوبة غير موجودة. ",s.jsx(Ee,{to:"/subjects",children:"ارجع إلى المواد"}),"."]})})});const a=pt.find(c=>c.id===t)||pt[0],r=Jo(e.id,a.id),o=pt.reduce((c,d)=>c+Jo(e.id,d.id).length,0),l=Math.max(lu-r.length,0);return s.jsxs("div",{className:"c-subjpage",children:[s.jsx("section",{className:"c-band c-band--lesson",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("nav",{className:"c-crumb c-crumb--light","aria-label":"مسار التنقل",children:[s.jsxs("span",{className:"c-crumb__item",children:[s.jsx(Ee,{to:"/",children:"الرئيسية"}),s.jsx("span",{className:"c-crumb__sep","aria-hidden":"true",children:"/"})]}),s.jsxs("span",{className:"c-crumb__item",children:[s.jsx(Ee,{to:"/subjects",children:"المواد"}),s.jsx("span",{className:"c-crumb__sep","aria-hidden":"true",children:"/"})]}),s.jsx("span",{className:"c-crumb__item",children:s.jsx("span",{children:e.short})})]}),s.jsx("div",{className:"c-band__in",children:s.jsxs("div",{children:[s.jsx("div",{className:"c-subjpage__badge",children:s.jsx(pu,{id:e.id})}),s.jsx("div",{className:"c-kicker c-kicker--light",children:"مادة أساسية • الصفوف الستة"}),s.jsx("h1",{className:"c-band__title c-band__title--lesson",children:e.name}),s.jsx("p",{className:"c-band__sub",children:e.intro}),s.jsxs("div",{className:"c-band__chips",children:[s.jsx("span",{className:"c-chip c-chip--gold",children:o>0?`${Ue(o)} درس منزّل`:"الدروس بتنزل بالترتيب"}),s.jsx("span",{className:"c-chip c-chip--light",children:"6 صفوف"}),s.jsx(Ee,{to:"/subjects",className:"c-chip c-chip--light c-chip--jump",children:"كل المواد"})]})]})})]})}),s.jsx("section",{className:"c-band",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("div",{className:"c-subjpage__grades",children:[s.jsxs("div",{className:"c-subjpage__gradeshead",children:[s.jsx("h2",{className:"c-h2",children:"اختار الصف"}),s.jsx("span",{className:"c-subjpage__gradenote",children:"دروس كل صف لوحدها"})]}),s.jsx("div",{className:"c-gradechips",role:"tablist","aria-label":"الصفوف",children:pt.map(c=>s.jsxs("button",{type:"button",role:"tab","aria-selected":c.id===a.id,className:`c-gradechip${c.id===a.id?" is-active":""}`,onClick:()=>i(c.id),children:[s.jsx("span",{className:"c-gradechip__num",children:Ue(c.numeral)}),s.jsx("span",{className:"c-gradechip__name",children:fu[c.id]||c.name})]},c.id))})]}),s.jsxs("div",{className:"c-subjpage__panel",children:[s.jsxs("div",{className:"c-subjpage__panelhead",children:[s.jsxs("h3",{className:"c-subjpage__paneltitle",children:[e.short," — ",a.name]}),s.jsx("span",{className:"c-subjpage__panelmeta",children:r.length>0?`${Ue(r.length)} درس`:"مفيش دروس منزّلة لحد دلوقتي"})]}),s.jsxs("ul",{className:"c-slots",children:[r.map((c,d)=>s.jsxs("li",{className:"c-slot c-slot--filled",children:[s.jsxs("div",{className:"c-slot__head",children:[s.jsxs("span",{className:"c-slot__num",children:["الدرس ",tl[d]||Ue(d+1)]}),s.jsx("span",{className:"c-slot__title",children:c.title})]}),c.note?s.jsx("p",{className:"c-slot__note",children:c.note}):null,s.jsxs("div",{className:"c-slot__files",children:[c.pdfUrl?s.jsxs("a",{className:"c-slot__file c-slot__file--on",href:c.pdfUrl,target:"_blank",rel:"noreferrer noopener",children:[s.jsx("span",{className:"c-slot__fileicon","aria-hidden":"true",children:"PDF"}),s.jsx("span",{children:"مذكرة الدرس"})]}):null,c.videoUrl?s.jsxs("a",{className:"c-slot__file c-slot__file--on",href:c.videoUrl,target:"_blank",rel:"noreferrer noopener",children:[s.jsx("span",{className:"c-slot__fileicon","aria-hidden":"true",children:"▶"}),s.jsx("span",{children:"فيديو الشرح"})]}):null]})]},`${c.title}-${d}`)),Array.from({length:l}).map((c,d)=>{const p=r.length+d;return s.jsxs("li",{className:"c-slot c-slot--empty",children:[s.jsxs("div",{className:"c-slot__head",children:[s.jsxs("span",{className:"c-slot__num",children:["الدرس ",tl[p]||Ue(p+1)]}),s.jsx("span",{className:"c-slot__title c-slot__title--empty",children:"مكان الدرس فاضي"})]}),s.jsxs("div",{className:"c-slot__files",children:[s.jsxs("span",{className:"c-slot__file",children:[s.jsx("span",{className:"c-slot__fileicon","aria-hidden":"true",children:"PDF"}),s.jsx("span",{children:"مكان المذكرة"})]}),s.jsxs("span",{className:"c-slot__file",children:[s.jsx("span",{className:"c-slot__fileicon","aria-hidden":"true",children:"▶"}),s.jsx("span",{children:"مكان الفيديو"})]})]}),s.jsx("p",{className:"c-slot__hint",children:"بيتحط هنا أول ما المادة توصل وتتراجع."})]},`empty-${p}`)})]})]}),s.jsxs("div",{className:"c-intake",children:[s.jsxs("div",{className:"c-intake__head",children:[s.jsx("h3",{className:"c-intake__title",children:"إزاي مذكرة أو فيديو الدرس بيوصل لمكانه؟"}),s.jsx("p",{className:"c-intake__sub",children:"المكان فوق محجوز لكل درس. الخطوات بسيطة، ومفيش حاجة بتظهر على المنصة قبل ما تتراجع."})]}),s.jsxs("ol",{className:"c-intake__steps",children:[s.jsxs("li",{className:"c-intake__step",children:[s.jsx("span",{className:"c-intake__num",children:Ue(1)}),s.jsxs("span",{className:"c-intake__body",children:[s.jsx("b",{children:"ابعت المادة"}),s.jsxs("span",{children:["المذكرة (PDF) أو فيديو الشرح على رقم السنتر ",s.jsx("bdi",{dir:"ltr",children:"01278101481"}),"، ومكتوب عليه اسم المادة والصف."]})]})]}),s.jsxs("li",{className:"c-intake__step",children:[s.jsx("span",{className:"c-intake__num",children:Ue(2)}),s.jsxs("span",{className:"c-intake__body",children:[s.jsx("b",{children:"مراجعة وتصحيح"}),s.jsx("span",{children:"المادة بتتراجع وتتصحّح قبل النشر: كل معلومة وكل رمز بيتأكدوا الأول."})]})]}),s.jsxs("li",{className:"c-intake__step",children:[s.jsx("span",{className:"c-intake__num",children:Ue(3)}),s.jsxs("span",{className:"c-intake__body",children:[s.jsx("b",{children:"تنزل في مكانها"}),s.jsx("span",{children:"الدرس بيظهر في مكانه فوق، جوّه صفه، وبيفتح لطلاب الصف على طول."})]})]})]})]})]})})]})}function _u(n){const e=String(n||"").trim().split(/\s+/).filter(Boolean);return e.length===0?"طالب":e.length===1?e[0]:`${e[0]} ${e[1]}`}const nl={p4:"رابعة ابتدائي",p5:"خامسة ابتدائي",p6:"سادسة ابتدائي",e1:"أولى إعدادي",e2:"تانية إعدادي",e3:"تالتة إعدادي"};function gu(){const[n,e]=H.useState(vt()),[t,i]=H.useState("class"),[a,r]=H.useState("week"),[o,l]=H.useState(null),[c,d]=H.useState(null),[p,u]=H.useState(!0);H.useEffect(()=>$i(()=>e(vt())),[]),H.useEffect(()=>{let f=!0;if(!n){l(null),u(!1);return}u(!0);const m=t==="class"?n.student.gradeId:void 0;return Promise.all([ph(m),Tc()]).then(([S,b])=>{f&&(l(S?S.items:[]),d(b),u(!1))}),()=>{f=!1}},[n,t]);const h=c?c.total:0,_=Dh(h),x=Ks(h),v=H.useMemo(()=>{const f=(o||[]).slice();return f.sort((m,S)=>a==="week"?S.week-m.week:S.total-m.total),f},[o,a]);return fs?n?s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"النقاط والمنافسة"}),s.jsx("h1",{className:"c-pagehead__title",children:"لوحة الصدارة"}),s.jsx("p",{className:"c-pagehead__sub",children:"كل إجابة صح في اختبار أو لعبة بتزيد نقاطك. المنافسة أسبوعية، والأسماء مختصرة عشان الخصوصية."})]}),s.jsxs("div",{className:"lb-me",children:[s.jsxs("div",{className:"lb-me__score",children:[s.jsx("span",{className:"lb-me__num",children:h.toLocaleString("ar-EG")}),s.jsx("span",{className:"lb-me__label",children:"مجموع نقاطك"})]}),s.jsxs("div",{className:"lb-me__score lb-me__score--week",children:[s.jsx("span",{className:"lb-me__num",children:(c?c.week:0).toLocaleString("ar-EG")}),s.jsx("span",{className:"lb-me__label",children:"نقاط الأسبوع"})]}),s.jsx("div",{className:"lb-me__grade",children:nl[n.student.gradeId]||""})]}),s.jsx("div",{className:"lb-badges",children:_.map(({badge:f,unlocked:m,left:S})=>s.jsxs("div",{className:`lb-badge ${m?"is-on":""}`,children:[s.jsx("span",{className:"lb-badge__icon",children:f.icon}),s.jsx("span",{className:"lb-badge__title",children:f.title}),s.jsx("span",{className:"lb-badge__line",children:m?"اتفتحت":`فاضل ${S.toLocaleString("ar-EG")}`})]},f.id))}),x?s.jsxs("p",{className:"lb-next",children:["فاضل ",s.jsx("strong",{children:x.left.toLocaleString("ar-EG")})," نقطة وتاخد شارة «",x.badge.title,"»."]}):s.jsx("p",{className:"lb-next",children:"وصلت لأعلى شارة في المنصة. كمّل عشان تفضل الأول."}),s.jsxs("div",{className:"lb-tabs",children:[s.jsx("button",{type:"button",className:`lb-tab ${a==="week"?"is-on":""}`,onClick:()=>r("week"),children:"الأسبوع"}),s.jsx("button",{type:"button",className:`lb-tab ${a==="total"?"is-on":""}`,onClick:()=>r("total"),children:"الإجمالي"}),s.jsx("span",{className:"lb-tabs__gap"}),s.jsx("button",{type:"button",className:`lb-tab ${t==="class"?"is-on":""}`,onClick:()=>i("class"),children:"صفي"}),s.jsx("button",{type:"button",className:`lb-tab ${t==="all"?"is-on":""}`,onClick:()=>i("all"),children:"كل الصفوف"})]}),p?s.jsx("p",{className:"lb-empty",children:"بنجهّز الترتيب…"}):v.length===0?s.jsxs("p",{className:"lb-empty",children:["مفيش نقاط مسجّلة في ",t==="class"?"صفك":"المنصة"," لسه. كن أول واحد."]}):s.jsx("ol",{className:"lb-list",children:v.map((f,m)=>{const S=a==="week"?f.week:f.total;return S?s.jsxs("li",{className:`lb-row ${m<3?`is-top is-top-${m+1}`:""}`,children:[s.jsx("span",{className:"lb-row__rank",children:m+1}),s.jsxs("span",{className:"lb-row__name",children:[_u(f.name),t==="all"&&f.grade_id?s.jsx("em",{className:"lb-row__grade",children:nl[f.grade_id]||""}):null]}),s.jsx("span",{className:"lb-row__pts",children:S.toLocaleString("ar-EG")})]},`${f.name}-${m}`):null})})]})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("div",{className:"c-code-card__seal",children:"🏆"}),s.jsx("h1",{className:"c-code-card__title",children:"عشان تنافس، لازم يكون لك حساب"}),s.jsx("p",{className:"c-code-card__sub",children:"سجّل بالاسم والموبايل، وكل اختبار أو لعبة بتكسب منها نقاط بتظهر في لوحة صدارة صفك. أسماء اللوحة مختصرة: اسمك الأول وأول حرف من اسم العيلة بس."}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:"/account",className:"c-btn c-btn--gold",children:"سجّل أو ادخل"}),s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--ghost-dark",children:"الصفوف الستة"})]})]})})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("h1",{className:"c-code-card__title",children:"لوحة الصدارة بتفتح مع الحسابات"}),s.jsx("p",{className:"c-code-card__sub",children:"لما تعمل حساب، نقاطك بتتحفظ وبتنافس بيها باقي طلبة صفك."})]})})})}function xu(){const[n,e]=se.useState("all"),[t,i]=se.useState([]),[a,r]=se.useState(!0);return se.useEffect(()=>{let o=!0;return r(!0),(async()=>{const l=await mh(n==="all"?null:n);o&&(i(l),r(!1))})(),()=>{o=!1}},[n]),s.jsx("section",{className:"sb",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("header",{className:"sb__head",children:[s.jsx("span",{className:"c-kicker",children:"لوحة المتقدمين"}),s.jsx("h1",{className:"sb__title",children:"اللي بدأوا، اسمهم هنا"}),s.jsx("p",{className:"sb__sub",children:"كل طالب حلّ امتحان على المنصة اسمه بيظهر هنا. الاسم الأول واسم الأب بس."})]}),s.jsxs("div",{className:"sb__tabs",role:"tablist","aria-label":"اختر الصف",children:[s.jsx("button",{type:"button",role:"tab","aria-selected":n==="all",className:`sb__tab${n==="all"?" is-on":""}`,onClick:()=>e("all"),children:"كل الصفوف"}),pt.map(o=>s.jsx("button",{type:"button",role:"tab","aria-selected":n===o.id,className:`sb__tab${n===o.id?" is-on":""}`,onClick:()=>e(o.id),children:o.name},o.id))]}),a?s.jsx("p",{className:"sb__empty",children:"بنحمّل الأسماء…"}):null,!a&&t.length===0?s.jsxs("div",{className:"sb__emptybox",children:[s.jsx("b",{children:"لسه مفيش أسماء هنا"}),s.jsx("span",{children:"أول ما أول طالب يخلّص امتحان، اسمه هيظهر في اللوحة دي."})]}):null,!a&&t.length>0?s.jsx("ol",{className:"sb__list",children:t.map((o,l)=>{var c;return s.jsxs("li",{className:"sb__row",children:[s.jsx("span",{className:`sb__rank${l<3?" is-top":""}`,children:l+1}),s.jsxs("span",{className:"sb__body",children:[s.jsx("span",{className:"sb__name",children:o.name}),s.jsxs("span",{className:"sb__meta",children:[((c=pt.find(d=>d.id===o.grade_id))==null?void 0:c.name)||"—"," • ",o.attempts," محاولة"]})]}),s.jsx("span",{className:"sb__score",children:o.best_score})]},`${o.name}-${l}`)})}):null]})})}const il=Object.fromEntries(pt.map(n=>[n.id,n.name]));function vu(){const[n,e]=H.useState(vt()),[t,i]=H.useState(null),[a,r]=H.useState(!0),[o,l]=H.useState(""),[c,d]=H.useState(""),[p,u]=H.useState(""),[h,_]=H.useState(""),[x,v]=H.useState(!1);H.useEffect(()=>$i(()=>e(vt())),[]);const f=H.useCallback(()=>{r(!0),_h().then(P=>{i(P),P&&P.student&&(l(P.student.parent_name||""),d(P.student.parent_whatsapp||""),u(P.student.email||"")),r(!1)})},[]);H.useEffect(()=>{n?f():r(!1)},[n,f]);const m=async()=>{if(_(""),p.trim()&&!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(p.trim())){_("البريد الإلكتروني مش مظبوط. صحّحه أو سيب الخانة فاضية.");return}const P=await Ac(o.trim(),c.trim(),p.trim());if(!P.ok){_(P.error==="bad_phone"?"رقم الواتساب مش مظبوط. اكتبه بالكود الدولي مثال 2010xxxxxxxx.":P.error==="bad_name"?"اكتب اسم ولي الأمر بالكامل.":"مقدرناش نحفظ البيانات، جرّب تاني.");return}v(!0),_("تم الحفظ. رقم واتساب ولي الأمر: "+(P.phone||"")),f()};if(!fs)return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsx("div",{className:"c-code-card",children:s.jsx("h1",{className:"c-code-card__title",children:"تقارير ولي الأمر بتفتح مع الحسابات"})})})});if(!n)return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("div",{className:"c-code-card__seal",children:"👨‍👦"}),s.jsx("h1",{className:"c-code-card__title",children:"تقرير ولي الأمر"}),s.jsx("p",{className:"c-code-card__sub",children:"ادخل بحسابك عشان تشوف تقريرك وتقدر تبعته لولي أمرك."}),s.jsx("div",{className:"c-hero__actions",children:s.jsx(Ee,{to:"/account",className:"c-btn c-btn--gold",children:"ادخل أو سجّل"})})]})})});const S=t?t.student:{},b=t?t.summary:{},M=b.attempts||0,N=b.best_score||0,A=b.subjects||[],C=A.length?Math.round(A.reduce((P,z)=>P+(z.avg_score||0),0)/A.length):0,R=[`تقرير الطالب: ${S.name||n.student.fullName}`,`الصف: ${il[S.grade||n.student.gradeId]||"—"}`,`عدد الاختبارات: ${M}`,`أعلى درجة: ${N}%`,`متوسط الدرجات: ${C}%`,A.length?`تفاصيل المواد:
`+A.map(P=>`• ${P.lesson||"درس"}: ${P.attempts||0} محاولة، متوسط ${Math.round(P.avg_score||0)}%`).join(`
`):"لسه مفيش اختبارات متسجّلة.","","سنتر العريبي التعليمي — علمٌ يُبنى وأثرٌ يبقى"].join(`
`),k=(S.parent_whatsapp||"").replace(/[^0-9]/g,""),g=k?`https://wa.me/${k}?text=${encodeURIComponent(R)}`:"",E=k?`https://t.me/+${k}`:"";return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"أولياء الأمور"}),s.jsx("h1",{className:"c-pagehead__title",children:"تقرير الطالب"}),s.jsx("p",{className:"c-pagehead__sub",children:"التقرير بيتولّد من نتايج الطالب الحقيقية على المنصة، وبيروح لولي أمره هو بس."})]}),s.jsxs("div",{className:"lb-me",children:[s.jsxs("div",{className:"lb-me__score",children:[s.jsx("span",{className:"lb-me__num",children:M}),s.jsx("span",{className:"lb-me__label",children:"اختبارات محلولة"})]}),s.jsxs("div",{className:"lb-me__score lb-me__score--week",children:[s.jsxs("span",{className:"lb-me__num",children:[N,"%"]}),s.jsx("span",{className:"lb-me__label",children:"أعلى درجة"})]}),s.jsxs("div",{className:"lb-me__grade",children:[S.name||n.student.fullName," — ",il[S.grade||n.student.gradeId]||""]})]}),s.jsxs("div",{className:"lab-note",style:{marginBottom:14},children:[s.jsx("h2",{className:"lab-note__title",children:"بيانات ولي الأمر"}),o&&c?s.jsxs("p",{children:[s.jsx("strong",{children:o})," — واتساب: ",s.jsx("span",{dir:"ltr",children:c})]}):s.jsx("p",{children:"لسه مفيش بيانات ولي أمر محفوظة. اكتبها مرة واحدة وهتفضل مع الحساب."}),s.jsxs("div",{className:"c-form",style:{display:"grid",gap:8,marginTop:8},children:[s.jsx("input",{className:"c-code-form__input",placeholder:"اسم ولي الأمر",value:o,onChange:P=>l(P.target.value)}),s.jsx("input",{className:"c-code-form__input",placeholder:"رقم واتساب ولي الأمر (01xxxxxxxxx)",value:c,onChange:P=>d(P.target.value),dir:"ltr"}),s.jsx("input",{className:"c-code-form__input",placeholder:"البريد الإلكتروني (اختياري)",value:p,onChange:P=>u(P.target.value),dir:"ltr"}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:m,children:"احفظ بيانات ولي الأمر"}),h?s.jsx("p",{className:"c-finenote",children:h}):null]})]}),a?s.jsx("p",{className:"lb-empty",children:"بنجهّز التقرير…"}):s.jsxs("div",{className:"lab-note",style:{marginBottom:14},children:[s.jsx("h2",{className:"lab-note__title",children:"ملخص التقرير"}),s.jsxs("ul",{className:"lab-facts",children:[s.jsxs("li",{children:["عدد الاختبارات: ",M]}),s.jsxs("li",{children:["أعلى درجة: ",N,"%"]}),s.jsxs("li",{children:["متوسط الدرجات: ",C,"%"]}),A.slice(0,6).map((P,z)=>s.jsxs("li",{children:[P.lesson||"درس",": ",P.attempts||0," محاولة — متوسط ",Math.round(P.avg_score||0),"%"]},z))]})]}),s.jsxs("div",{className:"c-hero__actions",style:{flexWrap:"wrap"},children:[g?s.jsx("a",{className:"c-btn c-btn--gold",href:g,target:"_blank",rel:"noreferrer",children:"ابعت التقرير على واتساب"}):s.jsx("span",{className:"c-finenote",children:"احفظ رقم واتساب ولي الأمر الأول عشان يفتح زرار الإرسال."}),E?s.jsx("a",{className:"c-btn c-btn--ghost-dark",href:E,target:"_blank",rel:"noreferrer",children:"افتح تيليجرام"}):null]}),s.jsxs("p",{className:"c-finenote",style:{marginTop:14},children:["التقرير بيتبعت من واتساب المعلم برسالة جاهزة — تقرير كل طالب بيروح لولي أمره هو بس.",x?" (بيانات ولي الأمر اتحفظت.)":""," الإرسال التلقائي من السيرفر هيتفعّل لما يتوفر مفتاح WhatsApp Business API."]})]})})}const Zs=[{id:"cash",name:"كاش في السنتر",icon:"🏫",steps:["روح السنتر وادفع في الاستقبال.","خد إيصال بالدفع.","صوّر الإيصال وارفعه هنا."]},{id:"vodafone",name:"فودافون كاش",icon:"📱",numbers:[{label:"فودافون كاش",value:"01050991886"}],steps:["افتح تطبيق فودافون كاش واختار «تحويل».","اكتب الرقم اللي فوق والمبلغ.","صوّر رسالة التحويل وارفعها هنا."]},{id:"orange",name:"أورنج كاش",icon:"🧡",numbers:[{label:"أورنج كاش",value:"01278101481"}],steps:["افتح تطبيق أورنج كاش واختار «تحويل».","اكتب الرقم اللي فوق والمبلغ.","صوّر رسالة التحويل وارفعها هنا."]}],sl=Object.fromEntries(pt.map(n=>[n.id,n.name]));async function bu(n){const e=await new Promise((l,c)=>{const d=new FileReader;d.onload=()=>l(String(d.result||"")),d.onerror=()=>c(new Error("read")),d.readAsDataURL(n)}),t=await new Promise((l,c)=>{const d=new Image;d.onload=()=>l(d),d.onerror=()=>c(new Error("image")),d.src=e}),a=Math.min(1,1e3/Math.max(t.width,t.height)),r=document.createElement("canvas");r.width=Math.round(t.width*a),r.height=Math.round(t.height*a);const o=r.getContext("2d");return o?(o.drawImage(t,0,0,r.width,r.height),r.toDataURL("image/jpeg",.7)):e}function yu(){const[n,e]=H.useState(vt()),[t,i]=H.useState(null),[a,r]=H.useState("cash"),[o,l]=H.useState(""),[c,d]=H.useState(!1),[p,u]=H.useState(""),[h,_]=H.useState(!0),[x,v]=H.useState(null),[f,m]=H.useState("month");H.useEffect(()=>$i(()=>e(vt())),[]);const S=H.useCallback(()=>{_(!0),gh().then(W=>{i(W),W&&W.status==="approved"&&W.grade&&Ys({code:`PAY-${W.grade}`,gradeId:W.grade,kind:"P",at:new Date().toISOString()}),_(!1)})},[]);H.useEffect(()=>{n?S():_(!1)},[n,S]),H.useEffect(()=>{n&&vr().then(v)},[n]);const b=async W=>{if(W){u("بنجهّز الصورة…");try{const F=await bu(W);l(F),u("الصورة جاهزة للرفع.")}catch{u("مقدرناش نقرا الصورة. جرّب صورة تانية.")}}},M=async()=>{if(c)return;if(!o){u("ارفع صورة الإيصال الأول.");return}d(!0);const W=n?n.student.gradeId:"",F=ra[Mr(W)],Q=f==="term"?F.term:F.offerMonth,B=x&&x.status==="approved"?cs(Q):Q,oe=await xh(a,B,o);if(d(!1),!oe.ok){u(oe.error==="already_pending"?"عندك إيصال مستني التحقق بالفعل. استنى رد السنتر.":oe.error==="receipt_too_big"?"الصورة كبيرة. جرّب صورة أوضح وأصغر.":"مقدرناش نبعت الإيصال. جرّب تاني.");return}l(""),S()};if(!n)return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("div",{className:"c-code-card__seal",children:"💳"}),s.jsx("h1",{className:"c-code-card__title",children:"الدفع بعد ما تعمل حساب"}),s.jsx("p",{className:"c-code-card__sub",children:"سجّل حسابك الأول، وبعدها تختار طريقة الدفع وترفع الإيصال."}),s.jsx("div",{className:"c-hero__actions",children:s.jsx(Ee,{to:"/account",className:"c-btn c-btn--gold",children:"اعمل حسابك"})})]})})});const N=n.student.gradeId,A=ra[Mr(N)],C=Zs.find(W=>W.id===a)||Zs[0],R=t?t.status:"none",k=!!(x&&x.status==="approved"),g=A.offerMonth,E=k?cs(g):g,P=k?cs(A.term):A.term,z=f==="term"?P:E,X=A.termMonths*g-A.term;return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الاشتراك"}),s.jsx("h1",{className:"c-pagehead__title",children:"فعّل حسابك"}),s.jsx("p",{className:"c-pagehead__sub",children:"اختار طريقة الدفع، حوّل المبلغ، وارفع صورة الإيصال. بنراجع ونفعّل خلال ساعات."})]}),h?s.jsx("p",{className:"lb-empty",children:"بنجهّز حالتك…"}):null,R==="approved"?s.jsxs("div",{className:"pay-state is-ok",children:[s.jsx("b",{children:"حسابك اتفعّل ✓"}),s.jsxs("span",{children:["صفك مفتوح بالكامل: ",sl[t&&t.grade?t.grade:N]||"","."]}),s.jsx(Ee,{to:`/grade/${t&&t.grade?t.grade:N}`,className:"c-btn c-btn--gold",children:"ادخل على صفك"})]}):R==="pending"?s.jsxs("div",{className:"pay-state is-wait",children:[s.jsx("b",{children:"استلمنا إيصالك ✓"}),s.jsx("span",{children:"هنراجع الدفع ونفعّل حسابك خلال ساعات. مش محتاج تعمل حاجة تانية."}),t&&t.method?s.jsxs("span",{className:"pay-state__meta",children:["طريقة الدفع: ",t.method," · المبلغ: ",t.amount," ",Rn]}):null]}):s.jsxs(s.Fragment,{children:[R==="rejected"?s.jsxs("div",{className:"pay-state is-bad",children:[s.jsx("b",{children:"الإيصال اترفض"}),s.jsxs("span",{children:["السبب: ",t&&t.reason?t.reason:"الإيصال مش واضح","."]}),s.jsx("span",{children:"ارفع إيصال تاني من تحت."})]}):null,s.jsxs("div",{className:"pay-plans",children:[s.jsx("span",{className:"pay-plans__label",children:"هتدفع شهر ولا الترم؟"}),s.jsxs("div",{className:"pay-plans__row",children:[s.jsxs("button",{type:"button",className:`pay-plan ${f==="month"?"is-on":""}`,onClick:()=>m("month"),children:[s.jsx("b",{children:"شهر"}),s.jsxs("span",{children:[Di(E)," ",Rn]}),s.jsx("em",{children:k?"بعد خصم طلاب السنتر":"سعر العرض الافتتاحي"})]}),s.jsxs("button",{type:"button",className:`pay-plan ${f==="term"?"is-on":""}`,onClick:()=>m("term"),children:[s.jsx("b",{children:"الترم كامل"}),s.jsxs("span",{children:[Di(P)," ",Rn]}),s.jsx("em",{children:X>0?`أوفر من الشهر بـ ${X} ${Rn}`:`${A.termMonths} شهور`})]})]})]}),s.jsxs("div",{className:"pay-sum",children:[s.jsxs("span",{className:"pay-sum__label",children:["الاشتراك المطلوب (",f==="term"?"الترم كامل":"شهر",")"]}),s.jsxs("span",{className:"pay-sum__value",children:[Di(z)," ",Rn,s.jsx("em",{children:k?" (خصم طلاب السنتر ٥٠٪)":f==="month"?` (عرض افتتاحي — الشهر بعد كده ${A.month})`:` (${A.termMonths} شهور)`})]}),s.jsx("span",{className:"pay-sum__grade",children:sl[N]||""})]}),s.jsx("div",{className:"pay-methods",children:Zs.map(W=>s.jsxs("button",{type:"button",className:`pay-method ${a===W.id?"is-on":""}`,onClick:()=>r(W.id),children:[s.jsx("span",{className:"pay-method__icon",children:W.icon}),s.jsx("span",{className:"pay-method__name",children:W.name})]},W.id))}),s.jsxs("div",{className:"pay-steps",children:[s.jsx("b",{children:C.name}),s.jsx("ol",{children:C.steps.map(W=>s.jsx("li",{children:W},W))}),C.numbers&&C.numbers.length?s.jsx("div",{className:"pay-numbers",children:C.numbers.map(W=>s.jsxs("div",{className:"pay-number",children:[s.jsx("span",{className:"pay-number__label",children:W.label}),s.jsx("b",{className:"pay-number__value",dir:"ltr",children:W.value}),s.jsx("button",{type:"button",className:"pay-number__copy",onClick:()=>{navigator.clipboard.writeText(W.value),u("الرقم اتنسخ ✓")},children:"نسخ"})]},W.value))}):s.jsx("p",{className:"pay-account",children:"الدفع كاش في السنتر — اطلب الإيصال من الاستقبال."})]}),s.jsxs("div",{className:"pay-upload",children:[s.jsxs("label",{className:"pay-upload__box",children:[s.jsx("input",{type:"file",accept:"image/*",capture:"environment",onChange:W=>void b(W.target.files&&W.target.files[0])}),s.jsx("span",{children:"📷 صوّر الإيصال أو اختار صورة من المعرض"})]}),o?s.jsx("img",{className:"pay-upload__preview",src:o,alt:"الإيصال"}):null,s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:M,disabled:c||!o,children:c?"بنرفع…":"ارفع الإيصال وابعت للتحقق"}),p?s.jsx("p",{className:"c-finenote",children:p}):null]})]})]})})}const Mu=[{id:"written",label:"شرح مكتوب لكل درس"},{id:"video",label:"فيديو شرح لكل درس"},{id:"exam",label:"امتحان إلكتروني بتصحيح فوري وشرح كل سؤال"},{id:"lab",label:"المعمل الافتراضي (تجارب تفاعلية)"},{id:"games",label:"ألعاب تعليمية بعد الدرس"},{id:"points",label:"النقاط والشارات ولوحة الصدارة"},{id:"mistakes",label:"صفحة «أخطائي» لمراجعة اللي غلطت فيه"},{id:"report",label:"تقرير لولي الأمر على واتساب"},{id:"diagnostic",label:"اختبار تشخيصي قبل الامتحان"},{id:"progress",label:"متابعة التقدم ونسبة الإتقان"}],Su=[{id:"bigger-bank",label:"بنك أسئلة أكبر لكل درس"},{id:"live-classes",label:"حصص مباشرة أونلاين"},{id:"teacher-chat",label:"شات مع المعلم"},{id:"audio-summaries",label:"ملخصات صوتية للدروس"},{id:"iphone-app",label:"تطبيق آيفون"}],Eu=["ممتازة","حلوة","محتاجة تحسين","مش عاجباني"];function wu(){const n=vt(),[e,t]=H.useState(""),[i,a]=H.useState({}),[r,o]=H.useState(""),[l,c]=H.useState(""),[d,p]=H.useState(""),[u,h]=H.useState(n?n.student.gradeId:""),[_,x]=H.useState(!1),[v,f]=H.useState(!1),[m,S]=H.useState(""),b=(N,A)=>{a(C=>{const R={...C};return R[N]===A?delete R[N]:R[N]=A,R})},M=async()=>{if(_)return;if(!e){S("اختار رأيك في المنصة الأول.");return}x(!0),S("");const N=await vh({name:l,phone:d,grade:u,rating:e,wants:i,open:r});if(x(!1),!N.ok){S(N.error==="too_long"?"الكلام طويل شوية، اختصره شويه.":"مقدرناش نبعت الرد. جرّب تاني بعد لحظة.");return}f(!0)};return v?s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card c-code-card--done",children:[s.jsx("div",{className:"c-code-card__seal",children:"✓"}),s.jsx("h1",{className:"c-code-card__title",children:"شكرًا، وصلنا رأيك"}),s.jsx("p",{className:"c-code-card__sub",children:"كل رد بيوصل للسنتر على طول، وبنبني على اللي بتقولوه."}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:"/",className:"c-btn c-btn--gold",children:"ارجع للمنصة"}),s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--ghost-dark",children:"الصفوف"})]})]})})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"رأيك يهمنا"}),s.jsx("h1",{className:"c-pagehead__title",children:"استبيان قصير — ٤ أسئلة"}),s.jsx("p",{className:"c-pagehead__sub",children:"دقيقتين من وقتك، وبتساعدنا نضيف اللي إنت محتاجه فعلًا."})]}),s.jsxs("div",{className:"sv-block",children:[s.jsx("h2",{className:"sv-q",children:"١) رأيك في المنصة إيه؟"}),s.jsx("div",{className:"sv-choices",children:Eu.map(N=>s.jsx("button",{type:"button",className:`sv-choice ${e===N?"is-on":""}`,onClick:()=>t(N),children:N},N))})]}),s.jsxs("div",{className:"sv-block",children:[s.jsx("h2",{className:"sv-q",children:"٢) إيه اللي يعجبك في المنصة، وإيه اللي تحب نضيفه؟"}),s.jsx("p",{className:"sv-group",children:"موجود في المنصة — دوس «عاجبني» على اللي بتحبه"}),s.jsx("ul",{className:"sv-features",children:Mu.map(N=>s.jsxs("li",{className:"sv-feature",children:[s.jsx("span",{className:"sv-feature__label",children:N.label}),s.jsx("button",{type:"button",className:`sv-mini sv-mini--wide ${i[N.id]==="like"?"is-on":""}`,onClick:()=>b(N.id,"like"),children:i[N.id]==="like"?"عاجبني ✓":"عاجبني"})]},N.id))}),s.jsx("p",{className:"sv-group",children:"لسه مش موجود — دوس «عايز نضيفه» على اللي محتاجه"}),s.jsx("ul",{className:"sv-features",children:Su.map(N=>s.jsxs("li",{className:"sv-feature",children:[s.jsx("span",{className:"sv-feature__label",children:N.label}),s.jsx("button",{type:"button",className:`sv-mini sv-mini--wide ${i[N.id]==="want"?"is-on":""}`,onClick:()=>b(N.id,"want"),children:i[N.id]==="want"?"عايز نضيفه ✓":"عايز نضيفه"})]},N.id))})]}),s.jsxs("div",{className:"sv-block",children:[s.jsx("h2",{className:"sv-q",children:"٣) إيه اللي تحب نضيفه للمنصة؟"}),s.jsx("textarea",{className:"sv-text",rows:3,value:r,maxLength:1e3,onChange:N=>o(N.target.value),placeholder:"اكتب براحتك — فكرة، حاجة ناقصة، أو حاجة مضايقاك."})]}),s.jsxs("div",{className:"sv-block",children:[s.jsx("h2",{className:"sv-q",children:"٤) تحب نتواصل معاك؟ (اختياري)"}),s.jsx("input",{className:"c-code-form__input",value:l,onChange:N=>c(N.target.value),placeholder:"اسمك"}),s.jsx("input",{className:"c-code-form__input",value:d,onChange:N=>p(N.target.value),placeholder:"رقم الموبايل",dir:"ltr",inputMode:"numeric"}),s.jsxs("select",{className:"c-code-form__input",value:u,onChange:N=>h(N.target.value),children:[s.jsx("option",{value:"",children:"صفك (اختياري)"}),pt.map(N=>s.jsx("option",{value:N.id,children:N.name},N.id))]})]}),m?s.jsx("p",{className:"c-finenote",children:m}):null,s.jsx("button",{type:"button",className:"c-btn c-btn--gold sv-send",onClick:M,disabled:_,children:_?"بنبعت…":"ابعت رأيك"}),s.jsx("p",{className:"c-finenote",children:"مش لازم تكتب اسمك — الرد بيوصل من غير بيانات لو سيبتها فاضية."})]})})}const jc=[{id:"gas-oxygen",title:"تحضير الأكسجين والكشف عنه",unit:"الباب الثاني — التحليل الكيميائي",goal:"تحضّر أكسجين من فوق أكسيد الهيدروجين بالعامل المساعد، وتتأكد منه بعود متوهج.",items:[{id:"flask",kind:"flask",x:-1.15,z:.15,liquid:"#e6f4f8",level:.55,label:"دورق فيه H2O2"},{id:"spoon",kind:"spoon",x:-.35,z:.75,label:"ملعقة فيها MnO2"},{id:"jar",kind:"jar",x:.95,z:.1,scale:.8,label:"أنبوبة تجميع الغاز"},{id:"burner",kind:"burner",x:-1.15,z:-.95,label:"موقد"}],start:{rows:[["الوضع","دورق فيه فوق أكسيد هيدروجين لوحده — مفيش تصاعد"]],note:"فوق أكسيد الهيدروجين بيتحلل ببطء شديد من غير عامل مساعد."},steps:[{key:"add",label:"أضف MnO2",fx:{bubbles:["flask"]},rows:[["الملاحظة","فقاعات غزيرة"],["العامل المساعد","ثاني أكسيد المنجنيز"]],note:"العامل المساعد بيسرّع التحلل من غير ما يستهلك نفسه.",eq:"2H2O2 --MnO2--> 2H2O + O2"},{key:"collect",label:"اجمع الغاز",fx:{bubbles:["flask"],gas:[{id:"jar",color:"#dff4f8"}]},rows:[["الملاحظة","فقاعات غزيرة"],["الغاز المتجمع","غاز عديم اللون"]],note:"بنجمع الغاز في أنبوبة مقلوبة لأن الأكسجين أثقل قليلًا من الهواء.",eq:"2H2O2 --MnO2--> 2H2O + O2"},{key:"test",label:"قرّب عود متوهج",fx:{gas:[{id:"jar",color:"#dff4f8"}]},rows:[["الاختبار","العود المتوهج اشتعل من جديد"],["الاستنتاج","الغاز أكسجين"]],note:"الأكسجين بيدعم الاحتراق، فالعود المتوهج بيولع تاني — وده أوضح اختبار ليه."}]},{id:"gas-hydrogen",title:"تحضير الهيدروجين والكشف عنه",unit:"الباب الثاني — التحليل الكيميائي",goal:"تحضّر هيدروجين من زنك وحمض هيدروكلوريك مخفف، وتكشفه بفرقعة العود المشتعل.",items:[{id:"flask",kind:"flask",x:-1.1,z:.15,liquid:"#eaf6ea",level:.5,label:"دورق فيه HCl مخفف"},{id:"spoon",kind:"spoon",x:-.3,z:.8,label:"حبيبات زنك"},{id:"jar",kind:"jar",x:.95,z:.1,scale:.8,label:"أنبوبة غاز"}],start:{rows:[["الوضع","حمض لوحده — مفيش تفاعل"]],note:"الزنك لوحده في الحمض المخفف بيبدأ يتفاعل بس ببطء، ولازم نضيفه بنفسنا."},steps:[{key:"add",label:"أضف حبيبات الزنك",fx:{bubbles:["flask"]},rows:[["الملاحظة","فقاعات على سطح الزنك"],["الغاز","هيدروجين"]],note:"الزنك بيحل محل الهيدروجين في الحمض، والغاز بيتصاعد.",eq:"Zn + 2HCl --> ZnCl2 + H2"},{key:"collect",label:"اجمع الغاز",fx:{bubbles:["flask"],gas:[{id:"jar",color:"#eef2ff"}]},rows:[["الملاحظة","فقاعات مستمرة"],["طريقة التجميع","إزاحة الهواء لأعلى"]],note:"الهيدروجين أخف من الهواء بكتير، فبنجمعه في أنبوبة مقلوبة.",eq:"Zn + 2HCl --> ZnCl2 + H2"},{key:"test",label:"قرّب عود مشتعل",fx:{gas:[{id:"jar",color:"#eef2ff"}],spark:["jar"]},rows:[["الاختبار","فرقعة مع لهب صغير"],["الاستنتاج","الغاز هيدروجين"]],note:"الفرقعة صوتها مميز: الهيدروجين بيحترق بسرعة في أكسجين الهواء.",eq:"2H2 + O2 --> 2H2O"}]},{id:"gas-co2",title:"تحضير ثاني أكسيد الكربون والكشف عنه",unit:"الباب الثاني — التحليل الكيميائي",goal:"تحضّر CO2 من رخام وحمض، وتتأكد منه بتعكير ماء الجير.",items:[{id:"flask",kind:"flask",x:-1.15,z:.15,liquid:"#f0f0e8",level:.45,label:"دورق فيه رخام وHCl"},{id:"tube",kind:"tube",x:.95,z:.15,liquid:"#f7fbfc",level:.55,label:"أنبوبة ماء جير"},{id:"burner",kind:"burner",x:-1.15,z:-.95,label:"موقد"}],start:{rows:[["الوضع","قطع رخام في الدورق — مفيش تفاعل"]],note:"لازم نضيف الحمض على الرخام عشان يبدأ التفاعل."},steps:[{key:"acid",label:"أضف حمض الهيدروكلوريك",fx:{bubbles:["flask"]},rows:[["الملاحظة","فقاعات غزيرة"],["الغاز","ثاني أكسيد الكربون"]],note:"الرخام كربونات كالسيوم، والحمض بيطرد منه CO2.",eq:"CaCO3 + 2HCl --> CaCl2 + H2O + CO2"},{key:"lime",label:"مرّر الغاز في ماء الجير",fx:{bubbles:["flask"],precipitate:[{id:"tube",color:"#f2f5f7"}],tint:[{id:"tube",color:"#dfe7ec"}]},rows:[["ماء الجير","اتعكّر"],["السبب","راسب كربونات كالسيوم"]],note:"التعكير ده هو الكشف الرسمي عن CO2 في المنهج.",eq:"CO2 + Ca(OH)2 --> CaCO3 + H2O"},{key:"excess",label:"مرّر غاز زيادة",fx:{bubbles:["flask"],tint:[{id:"tube",color:"#eef6f9"}]},rows:[["ماء الجير","الراسب اتحل ورجع صافي"],["السبب","تكوّن بيكربونات كالسيوم ذائبة"]],note:"الغاز الزيادة بيحلل الراسب — ملاحظة بتيجي في أسئلة العملي.",eq:"CaCO3 + H2O + CO2 --> Ca(HCO3)2"}]},{id:"gas-ammonia",title:"تحضير الأمونيا والكشف عنها",unit:"الباب الثاني — التحليل الكيميائي",goal:"تسخّن كلوريد أمونيوم مع جير حي، وتكشف الأمونيا بورق عباد شمس أحمر مبلل.",items:[{id:"tube",kind:"tube",x:-.62,z:.15,y:.98,liquid:"#f4f2ea",level:.5,label:"أنبوبة فيها NH4Cl + Ca(OH)2"},{id:"burner",kind:"burner",x:-.62,z:.15,y:-.02,label:"موقد"},{id:"jar",kind:"jar",x:.9,z:.15,scale:.8,label:"أنبوبة غاز مقلوبة"}],start:{rows:[["الوضع","الخليط بارد — مفيش غاز"]],note:"الخليط محتاج تسخين عشان يطلع الأمونيا."},steps:[{key:"heat",label:"سخّن الأنبوبة",focus:"tube",fx:{flame:["burner"],bubbles:["tube"],steam:["tube"]},rows:[["الملاحظة","تصاعد غاز نفّاذ"],["الغاز","أمونيا"]],note:"الأمونيا غاز أخف من الهواء وله رائحة نفّاذة مميزة.",eq:"2NH4Cl + Ca(OH)2 --> CaCl2 + 2H2O + 2NH3"},{key:"litmus",label:"قرّب ورق عباد شمس أحمر مبلل",fx:{flame:["burner"],tint:[{id:"jar",color:"#cfe0ff"}]},rows:[["ورق عباد الشمس","الأحمر بقى أزرق"],["الاستنتاج","الغاز أمونيا (قاعدي)"]],note:"الأمونيا بتذوب في الماء وتكوّن محلول قاعدي بيغيّر الأحمر لأزرق.",eq:"NH3 + H2O <--> NH4+ + OH-"},{key:"glass",label:"قرّب قضيب زجاجي مبلل بحمض",fx:{flame:["burner"]},rows:[["الملاحظة","دخان أبيض"],["السبب","كلوريد أمونيوم صلب"]],note:"الدخان الأبيض دليل إضافي: الأمونيا بتتفاعل مع HCl.",eq:"NH3 + HCl --> NH4Cl"}]},{id:"gas-chlorine",title:"تحضير الكلور واختباره",unit:"الباب الثاني — التحليل الكيميائي",goal:"تحضّر كلور من برمنجنات البوتاسيوم وحمض هيدروكلوريك مركز، وتشوف تبييضه للكاشف.",items:[{id:"flask",kind:"flask",x:-1.1,z:.15,liquid:"#efe6f8",level:.45,label:"دورق فيه KMnO4 وHCl"},{id:"jar",kind:"jar",x:1,z:.15,label:"أنبوبة غاز"},{id:"watch",kind:"watch",x:.1,z:.95,liquid:"#f0d0d8",level:.6,label:"ورق عباد شمس مبلل"}],start:{rows:[["الوضع","المحلول بنفسجي — لسه مفيش غاز"]],note:"البرمنجنات بقتل الحمض المركز وبيدّي كلور."},steps:[{key:"go",label:"ابدأ التفاعل",focus:"jar",fx:{bubbles:["flask"],gas:[{id:"jar",color:"#d7e8a8"}],steam:["flask"]},rows:[["الملاحظة","تصاعد غاز أصفر مخضر"],["الغاز","كلور"]],note:"الكلور غاز أصفر مخضر، وأثقل من الهواء.",eq:"2KMnO4 + 16HCl --> 2KCl + 2MnCl2 + 8H2O + 5Cl2"},{key:"bleach",label:"عرّض ورق عباد الشمس",fx:{bubbles:["flask"],gas:[{id:"jar",color:"#d7e8a8"}],tint:[{id:"watch",color:"#f6f6f6"}]},rows:[["ورق عباد الشمس","اللون زال (تبييض)"],["الاستنتاج","كلور"]],note:"الكلور بيكسّر صبغة الورق، فبيبيّضه — مش بيحمّره ولا بيزرّقه."}]},{id:"gas-methane",title:"الميثان: الاحتراق والكشف",unit:"الباب الخامس — الكيمياء العضوية",goal:"تحرق ميثان وتشوف اللهب الأزرق، وتتأكد إن الناتج CO2 وبخار ماء.",items:[{id:"jar",kind:"jar",x:-.55,z:.15,scale:.72,label:"أنبوبة ميثان"},{id:"burner",kind:"burner",x:-.9,z:.15,y:-.02,label:"الفتحة"},{id:"tube",kind:"tube",x:1,z:.15,liquid:"#f7fbfc",level:.55,label:"ماء جير"}],start:{rows:[["الوضع","ميثان من غير لهب"]],note:"الميثان غاز عديم اللون والرائحة، لازم نولّعه عشان نشوفه."},steps:[{key:"burn",label:"ولّع الغاز",fx:{flame:["burner"],gas:[{id:"jar",color:"#f2f6ff"}]},rows:[["اللهب","أزرق باهت"],["الاحتراق","تام"]],note:"اللهب الأزرق معناه احتراق تام، ولو أصفر معناه نقص أكسجين.",eq:"CH4 + 2O2 --> CO2 + 2H2O"},{key:"lime",label:"مرّر النواتج في ماء الجير",fx:{flame:["burner"],precipitate:[{id:"tube",color:"#f0f4f6"}]},rows:[["ماء الجير","اتعكّر"],["الاستنتاج","فيه CO2 من الاحتراق"]],note:"ده بيثبت إن الميثان فيه كربون.",eq:"CO2 + Ca(OH)2 --> CaCO3 + H2O"}]}],Ji=(n,e="أنبوبة فيها المحلول المجهول")=>[{id:"tube",kind:"tube",x:-.35,z:.1,liquid:n,level:.6,label:e},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة الكاشف"},{id:"rack",kind:"tray",x:.7,z:-.7,scale:.7,label:"حامل الأنابيب"}],Uc=[{id:"ion-flame",title:"اختبار اللهب للكاتيونات",unit:"الباب الثاني — التحليل الكيميائي",goal:"تعرّف على الكاتيون من لون اللهب، وهو أسرع اختبار في العملي.",items:[{id:"wire",kind:"wire",x:-.2,z:.15,y:.1,label:"سلك بلاتيني"},{id:"burner",kind:"burner",x:-.2,z:.15,label:"موقد بنزن"}],start:{rows:[["الوضع","الموقد مشتعل والسلك لسه من غير ملح"]],note:"بنغمس السلك في المحلول وبعدين في اللهب، وبنشوف اللون."},steps:[{key:"na",label:"اغمس في ملح صوديوم",fx:{flame:["burner"]},rows:[["لون اللهب","أصفر ذهبي"],["الكاتيون","Na+"]],note:"الصوديوم بيدّي لهب أصفر قوي — أشهر لون في الامتحان."},{key:"k",label:"اغمس في ملح بوتاسيوم",fx:{flame:["burner"]},rows:[["لون اللهب","بنفسجي"],["الكاتيون","K+"]],note:"البوتاسيوم بنفسجي، وبيبان أحسن لو شفناه من خلال زجاج كوبالت."},{key:"ca",label:"اغمس في ملح كالسيوم",fx:{flame:["burner"]},rows:[["لون اللهب","أحمر طوبي"],["الكاتيون","Ca2+"]],note:"الأحمر الطوبي للكالسيوم، وبيفرق عن الليثيوم اللي بيدّي أحمر قرمزي."},{key:"cu",label:"اغمس في ملح نحاس",fx:{flame:["burner"]},rows:[["لون اللهب","أخضر"],["الكاتيون","Cu2+"]],note:"النحاس بيدّي لهب أخضر مميز."}]},{id:"ion-naoh",title:"الكشف عن الكاتيونات بهيدروكسيد الصوديوم",unit:"الباب الثاني — التحليل الكيميائي",goal:"تضيف NaOH على محاليل مختلفة وتقرأ لون الراسب وسلوكه مع الزيادة.",items:Ji("#e8f3fa"),start:{rows:[["الوضع","محلول مجهول من غير كاشف"]],note:"هيدروكسيد الصوديوم بيرسّب معظم الكاتيونات بألوان مختلفة."},steps:[{key:"cu",label:"أضف على محلول نحاس",fx:{precipitate:[{id:"tube",color:"#3f8fd0"}]},rows:[["الراسب","أزرق"],["الكاتيون","Cu2+"]],note:"الراسب الأزرق هو هيدروكسيد نحاس، ومش بيذوب في زيادة الكاشف.",eq:"Cu2+ + 2OH- --> Cu(OH)2"},{key:"fe2",label:"أضف على محلول حديد II",fx:{precipitate:[{id:"tube",color:"#5f7f4a"}]},rows:[["الراسب","أخضر وسخ"],["الكاتيون","Fe2+"]],note:"أخضر الحديد الثنائي بيتأكسد في الهوا وبيميل للبني.",eq:"Fe2+ + 2OH- --> Fe(OH)2"},{key:"fe3",label:"أضف على محلول حديد III",fx:{precipitate:[{id:"tube",color:"#8a4b2a"}]},rows:[["الراسب","بني محمر"],["الكاتيون","Fe3+"]],note:"البني المحمر علامة الحديد الثلاثي.",eq:"Fe3+ + 3OH- --> Fe(OH)3"},{key:"zn",label:"أضف على محلول زنك ثم زيادة",fx:{precipitate:[{id:"tube",color:"#f2f5f7"}]},rows:[["الراسب","أبيض"],["مع الزيادة","بيذوب"],["الكاتيون","Zn2+"]],note:"الراسب الأبيض اللي بيذوب في الزيادة = زنك أو ألومنيوم.",eq:"Zn2+ + 2OH- --> Zn(OH)2"}]},{id:"ion-nh4oh",title:"الكشف عن الكاتيونات بهيدروكسيد الأمونيوم",unit:"الباب الثاني — التحليل الكيميائي",goal:"نفس الكاتيونات بكاشف مختلف، وتشوف الفرق في الذوبان.",items:Ji("#eaf5f8"),start:{rows:[["الوضع","محلول مجهول من غير كاشف"]],note:"هيدروكسيد الأمونيوم كاشف أضعف، والفرق بيبان في ذوبان الراسب."},steps:[{key:"cu",label:"أضف على محلول نحاس",fx:{precipitate:[{id:"tube",color:"#3f8fd0"}]},rows:[["الراسب","أزرق"],["مع الزيادة","بيذوب ويبقى أزرق غامق"],["الكاتيون","Cu2+"]],note:"ده الفرق المهم: راسب النحاس بيذوب في زيادة الأمونيا.",eq:"Cu(OH)2 + 4NH3 --> [Cu(NH3)4]2+"},{key:"fe3",label:"أضف على محلول حديد III",fx:{precipitate:[{id:"tube",color:"#8a4b2a"}]},rows:[["الراسب","بني محمر"],["مع الزيادة","مش بيذوب"],["الكاتيون","Fe3+"]],note:"راسب الحديد الثلاثي ثابت في زيادة الأمونيا.",eq:"Fe3+ + 3OH- --> Fe(OH)3"},{key:"zn",label:"أضف على محلول زنك",fx:{precipitate:[{id:"tube",color:"#f2f5f7"}]},rows:[["الراسب","أبيض"],["مع الزيادة","بيذوب"],["الكاتيون","Zn2+"]],note:"الزنك بيذوب في زيادة الأمونيا كمان، عشان كده بنفرقه بالاختبارات التانية."}]},{id:"ion-chloride",title:"الكشف عن أيون الكلوريد",unit:"الباب الثاني — التحليل الكيميائي",goal:"تستخدم نترات الفضة وتشوف الراسب الأبيض اللي بيذوب في الأمونيا.",items:Ji("#eef7fb"),start:{rows:[["الوضع","المحلول صافي"]],note:"نترات الفضة هي كاشف الهاليدات."},steps:[{key:"add",label:"أضف نترات الفضة",fx:{precipitate:[{id:"tube",color:"#fbfcfd"}]},rows:[["الراسب","أبيض جبني"],["الأنيون","Cl-"]],note:"الراسب الأبيض ده كلوريد الفضة.",eq:"Ag+ + Cl- --> AgCl"},{key:"nh3",label:"أضف أمونيا زيادة",fx:{tint:[{id:"tube",color:"#eef7fb"}]},rows:[["الراسب","ذاب"],["الاستنتاج","كلوريد"]],note:"الذوبان في الأمونيا بيفرّق الكلوريد عن البروميد واليوديد.",eq:"AgCl + 2NH3 --> [Ag(NH3)2]+ + Cl-"}]},{id:"ion-sulphate",title:"الكشف عن أيون الكبريتات",unit:"الباب الثاني — التحليل الكيميائي",goal:"تستخدم كلوريد الباريوم وتتأكد إن الراسب مش بيذوب في الأحماض.",items:Ji("#eef7fb"),start:{rows:[["الوضع","المحلول صافي"]],note:"كلوريد الباريوم بيرسّب الكبريتات راسب أبيض."},steps:[{key:"add",label:"أضف كلوريد الباريوم",fx:{precipitate:[{id:"tube",color:"#fbfcfd"}]},rows:[["الراسب","أبيض"],["الأنيون","SO4 2-"]],note:"كبريتات الباريوم راسب أبيض.",eq:"Ba2+ + SO4 2- --> BaSO4"},{key:"acid",label:"أضف حمض مخفف",fx:{precipitate:[{id:"tube",color:"#fbfcfd"}]},rows:[["الراسب","فضل زي ما هو"],["الاستنتاج","كبريتات"]],note:"ثبات الراسب في الحمض بيثبت إنه كبريتات مش كربونات.",eq:"BaSO4 + HCl --> لا يتفاعل"}]},{id:"ion-carbonate",title:"الكشف عن أيون الكربونات",unit:"الباب الثاني — التحليل الكيميائي",goal:"تضيف حمض مخفف وتشوف الفوران، وتتأكد إن الغاز بيعكّر ماء الجير.",items:[{id:"tube",kind:"tube",x:-.5,z:.1,liquid:"#eef7fb",level:.55,label:"أنبوبة فيها المحلول"},{id:"drop",kind:"dropper",x:.35,z:.2,y:.45,label:"قطارة الحمض"},{id:"jar",kind:"jar",x:.95,z:-.3,scale:.7,liquid:"#f7fbfc",level:.5,label:"ماء الجير"}],start:{rows:[["الوضع","مفيش تفاعل"]],note:"الكربونات بتتفاعل مع الحمض وتطلّع CO2."},steps:[{key:"acid",label:"أضف حمض مخفف",fx:{bubbles:["tube"]},rows:[["الملاحظة","فوران وتصاعد غاز"],["الغاز","CO2"]],note:"الفوران علامة الكربونات أو البيكربونات.",eq:"CO3 2- + 2H+ --> H2O + CO2"},{key:"lime",label:"مرّر الغاز في ماء الجير",fx:{bubbles:["tube"],precipitate:[{id:"jar",color:"#f0f4f6"}]},rows:[["ماء الجير","اتعكّر"],["الاستنتاج","كربونات"]],note:"التعكير بيثبت إن الغاز CO2.",eq:"CO2 + Ca(OH)2 --> CaCO3 + H2O"}]},{id:"ion-iodide",title:"الكشف عن أيون اليوديد",unit:"الباب الثاني — التحليل الكيميائي",goal:"تشوف راسب أصفر مع نترات الفضة، وفرقه عن الكلوريد والبروميد.",items:Ji("#f6f8f2"),start:{rows:[["الوضع","المحلول صافي"]],note:"كل هاليد بيدّي لون راسب مختلف مع نترات الفضة."},steps:[{key:"add",label:"أضف نترات الفضة",fx:{precipitate:[{id:"tube",color:"#f2df7a"}]},rows:[["الراسب","أصفر"],["الأنيون","I-"]],note:"الأصفر = يوديد، والأبيض = كلوريد، والكريمي = بروميد.",eq:"Ag+ + I- --> AgI"},{key:"nh3",label:"أضف أمونيا",fx:{precipitate:[{id:"tube",color:"#f2df7a"}]},rows:[["الراسب","فضل زي ما هو"],["الاستنتاج","يوديد"]],note:"يوديد الفضة مش بيذوب في الأمونيا، عكس الكلوريد."}]}],Oc=[{id:"prep-cuso4",title:"تحضير كبريتات النحاس(II)",unit:"الباب الثاني — التحضيرات المعملية",goal:"تحضّر ملح من أكسيد وحمض، وتفصل الزيادة بالترشيح، وتطلّع بلورات بالتبخير والتبريد.",items:[{id:"beaker",kind:"beaker",x:-.9,z:.15,liquid:"#f4f6f8",level:.5,label:"كأس فيه H2SO4 مخفف"},{id:"spoon",kind:"spoon",x:0,z:.8,label:"ملعقة فيها CuO أسود"},{id:"funnel",kind:"jar",x:1,z:-.1,scale:.7,label:"قمع وورق ترشيح"},{id:"burner",kind:"burner",x:-.9,z:-.95,label:"موقد"},{id:"watch",kind:"watch",x:1,z:.85,scale:.8,label:"طبق تبخير"}],start:{rows:[["الوضع","حمض كبريتيك مخفف عديم اللون"]],note:"الحمض لوحده مفيهوش نحاس، فلازم نضيف أكسيد النحاس بنفسنا."},steps:[{key:"add",label:"أضف CuO إلى الحمض",fx:{tint:[{id:"beaker",color:"#1f7bd6"}]},rows:[["الملاحظة","المسحوق الأسود اختفى والمحلول بقى أزرق"],["الناتج","كبريتات نحاس(II)"]],note:"أكسيد نحاس(II) قاعدي، فبيتفاعل مع الحمض ويكوّن ملح + ماء.",eq:"CuO + H2SO4 --> CuSO4 + H2O"},{key:"excess",label:"أضف زيادة من CuO",fx:{tint:[{id:"beaker",color:"#1f7bd6"}]},rows:[["الملاحظة","مسحوق أسود فضل في القاع"],["السبب","الحمض استهلك بالكامل"]],note:"بنزوّد الأكسيد شوية عشان نتأكد إن الحمض خلص، وبعد كده نفصل الزيادة بالترشيح."},{key:"filter",label:"رشّح المحلول",fx:{tint:[{id:"funnel",color:"#2f8ee0"}]},rows:[["الملاحظة","سائل أزرق صافي في الأسفل"],["الراشح","محلول كبريتات نحاس"]],note:"الترشيح شال الأكسيد الزايد، والمحلول الأزرق الصافي هو اللي هنبلّره.",eq:"CuO + H2SO4 --> CuSO4 + H2O"},{key:"evap",label:"بخّر جزء من الماء",fx:{steam:["funnel"],tint:[{id:"funnel",color:"#1560ad"}]},rows:[["الملاحظة","بخار والمحلول بقى أغمق وأكثف"],["الخطوة","تركيز المحلول"]],note:"التبخير بيقلل الماء، فالمحلول يقرب من نقطة التشبع."},{key:"cool",label:"اتركه يبرد ببطء",fx:{precipitate:[{id:"funnel",color:"#1b6fc4"}]},rows:[["الملاحظة","بلورات زرقاء على الجدران والقاع"],["الناتج","CuSO4·5H2O"]],note:"التبريد البطيء بيكبّر البلورات؛ لو بردنا بسرعة بنطلع بلورات صغيرة كتير.",eq:"CuSO4 + 5H2O --> CuSO4·5H2O"}]},{id:"prep-feoh3",title:"تحضير هيدروكسيد الحديد(III) بالترسيب",unit:"الباب الثاني — التحضيرات المعملية",goal:"تحضّر هيدروكسيد غير قابل للذوبان بتفاعل ترسيب مزدوج، وتشوف لون الراسب.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,liquid:"#e8b64a",level:.6,label:"أنبوبة فيها FeCl3"},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة NaOH"},{id:"rack",kind:"tray",x:.75,z:-.7,scale:.7,label:"حامل الأنابيب"}],start:{rows:[["الوضع","محلول كلوريد حديد(III) أصفر بني"]],note:"المحلول لوحده مفيش فيه راسب، والراسب بيظهر لما نضيف القاعدة."},steps:[{key:"add",label:"أضف NaOH قطرة قطرة",fx:{precipitate:[{id:"tube",color:"#8a4b1f"}]},rows:[["الملاحظة","راسب بني محمر"],["الراسب","هيدروكسيد حديد(III)"]],note:"أيونات الحديد الثلاثي بتحل محل الصوديوم وتكوّن هيدروكسيد غير ذائب.",eq:"FeCl3 + 3NaOH --> Fe(OH)3 + 3NaCl"},{key:"excess",label:"أضف زيادة من NaOH",fx:{precipitate:[{id:"tube",color:"#8a4b1f"}]},rows:[["الملاحظة","الراسب ثابت ما اختفاش"],["الاستنتاج","هيدروكسيد غير مذبذب"]],note:"الحديد(III) هيدروكسيده مش مذبذب، فمش بيذوب في زيادة القاعدة — وده بيفرقه عن الزنك والألومنيوم."},{key:"filter",label:"رشّح واغسل الراسب",fx:{precipitate:[{id:"rack",color:"#8a4b1f"}]},rows:[["الناتج","مسحوق بني محمر جاف"],["الاستخدام","صبغة واختبار الحديد"]],note:"الغسيل بماء مقطر بيشيل أملاح الصوديوم العالقة، فنجفف الراسب ونحفظه."}]},{id:"prep-agcl",title:"تحضير كلوريد الفضة بالترسيب",unit:"الباب الثاني — التحضيرات المعملية",goal:"تحضّر راسب أبيض من نترات الفضة وكلوريد صوديوم، وتشوف حساسيته للضوء وذوبانه في الأمونيا.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,liquid:"#f4f7fb",level:.6,label:"أنبوبة فيها AgNO3"},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة NaCl"},{id:"rack",kind:"tray",x:.75,z:-.7,scale:.7,label:"حامل الأنابيب"}],start:{rows:[["الوضع","نترات فضة عديمة اللون"]],note:"نترات الفضة شفافة، والراسب الأبيض هو أول علامة على وجود الكلوريد."},steps:[{key:"add",label:"أضف محلول NaCl",fx:{precipitate:[{id:"tube",color:"#f2f4f6"}]},rows:[["الملاحظة","راسب أبيض جبني"],["الراسب","كلوريد الفضة"]],note:"تفاعل ترسيب مزدوج: الفضة بتسحب الكلوريد وتكوّن ملح غير ذائب.",eq:"AgNO3 + NaCl --> AgCl + NaNO3"},{key:"light",label:"عرّضه للضوء",fx:{precipitate:[{id:"tube",color:"#6f6f6f"}]},rows:[["الملاحظة","الراسب اسودّ تدريجيًا"],["السبب","تحلل ضوئي"]],note:"كلوريد الفضة بيتحلل بالضوء وينزل فضة فلزية سوداء، وعلشان كده بيتحفظ في زجاجات داكنة.",eq:"2AgCl --light--> 2Ag + Cl2"},{key:"nh3",label:"أضف أمونيا",fx:{tint:[{id:"tube",color:"#eef4fa"}],precipitate:[]},rows:[["الملاحظة","الراسب ذاب والمحلول صفا"],["الاستنتاج","كلوريد فضة يذوب في الأمونيا"]],note:"الذوبان في الأمونيا بيفرّق كلوريد الفضة عن كلوريد الرصاص والزئبقوز، وده أساس الكشف في التحليل.",eq:"AgCl + 2NH3 --> [Ag(NH3)2]Cl"}]},{id:"prep-cuo",title:"تحضير أكسيد النحاس(II) بالتفكك الحراري",unit:"الباب الثاني — التحضيرات المعملية",goal:"تسخّن كربونات النحاس فتشوف تغيّر اللون وتصاعد CO2 اللي بيعكّر ماء الجير.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,y:.98,liquid:"#4f9d5d",level:.35,label:"أنبوبة فيها CuCO3 أخضر"},{id:"burner",kind:"burner",x:-.35,z:.1,label:"موقد بنزن"},{id:"jar",kind:"jar",x:.85,z:.15,liquid:"#f7fbfc",level:.55,scale:.8,label:"أنبوبة ماء جير"}],start:{rows:[["الوضع","مسحوق أخضر بارد — مفيش تغيّر"]],note:"الكربونات مستقرة في درجة حرارة الغرفة، ومحتاجة تسخين قوي عشان تتفكك."},steps:[{key:"heat",label:"سخّن الأنبوبة",fx:{flame:["burner"],precipitate:[{id:"tube",color:"#221f1d"}]},rows:[["الملاحظة","المسحوق الأخضر بقى أسود"],["الناتج","أكسيد نحاس(II)"]],note:"التفكك الحراري بيطيّر CO2 ويسيب الأكسيد الأسود.",eq:"CuCO3 --heat--> CuO + CO2"},{key:"lime",label:"مرّر الغاز على ماء الجير",fx:{flame:["burner"],bubbles:["jar"],gas:[{id:"jar",color:"#e9eef2"}]},rows:[["الملاحظة","ماء الجير تعكّر"],["الاستنتاج","الغاز CO2"]],note:"تعكير ماء الجير أرخص وأسرع كشف لثاني أكسيد الكربون.",eq:"CO2 + Ca(OH)2 --> CaCO3 + H2O"},{key:"cool",label:"برّد واتركه",fx:{precipitate:[{id:"tube",color:"#221f1d"}]},rows:[["الناتج","أكسيد نحاس(II) أسود"],["الاستخدام","تحضير كبريتات النحاس"]],note:"الأكسيد الناتج قاعدي، فبيستخدم بعدها في تحضير الأملاح مع الأحماض المخففة."}]},{id:"prep-crystals",title:"تنقية الملح بالتبلور",unit:"الباب الثاني — التحضيرات المعملية",goal:"تنقّي ملح ملوث بشوائب: إذابة في ماء ساخن، ترشيح ساخن، ثم تبلور تدريجي.",items:[{id:"beaker",kind:"beaker",x:-.9,z:.15,liquid:"#d9e2ea",level:.55,label:"كأس فيه ملح ملوث وماء"},{id:"burner",kind:"burner",x:-.9,z:-.95,label:"موقد"},{id:"funnel",kind:"jar",x:.9,z:-.1,scale:.7,label:"قمع وورق ترشيح"},{id:"watch",kind:"watch",x:.9,z:.85,scale:.8,label:"طبق بلورة"}],start:{rows:[["الوضع","خليط ملح وشوائب غير ذائبة"]],note:"الشوائب مش بتذوب، وده اللي بيسمح نفصلها بالترشيح الساخن."},steps:[{key:"heat",label:"سخّن مع التقليب",fx:{flame:["burner"],steam:["beaker"]},rows:[["الملاحظة","الملح ذاب والشوائب فضلت"],["المحلول","مشبع ساخن"]],note:"ذوبان الملح بيزيد مع الحرارة، فبنسخّن عشان نذيب أكبر كمية."},{key:"filter",label:"رشّح وهو سخن",fx:{tint:[{id:"funnel",color:"#e4ecf3"}]},rows:[["الراشح","محلول صافي"],["على الورق","الشوائب"]],note:"الترشيح الساخن بيمنع الملح إنه يتبلّر على الورق ويضيع مننا.",eq:""},{key:"cool",label:"اتركه يبرد ببطء",fx:{precipitate:[{id:"funnel",color:"#f0f4f8"}]},rows:[["الملاحظة","بلورات نقية كبرت"],["النقاوة","أعلى من الملح الأصلي"]],note:"الشوائب فضلت في المحلول الأم، والبلورات النقية اتكوّنت لوحدها."},{key:"dry",label:"رشّح وجفّف البلورات",fx:{precipitate:[{id:"watch",color:"#f0f4f8"}]},rows:[["الناتج","بلورات جافة نقية"],["الفاقد","جزء صغير من الملح في المحلول الأم"]],note:"أي عملية تنقية فيها فاقد؛ التبريد البطيء بيقلله لأقل حد."}]},{id:"prep-so2",title:"تحضير ثاني أكسيد الكبريت وكشفه",unit:"الباب الثاني — التحضيرات المعملية",goal:"تحضّر SO2 من كبريتيت صوديوم وحمض، وتكشفه بتغيّر لون ثاني كرومات البوتاسيوم.",items:[{id:"flask",kind:"flask",x:-1,z:.15,liquid:"#f2f4f6",level:.45,label:"دورق فيه Na2SO3"},{id:"drop",kind:"dropper",x:-.1,z:.6,y:.45,label:"قطارة H2SO4"},{id:"tube",kind:"tube",x:.95,z:.15,liquid:"#e8892b",level:.55,label:"أنبوبة فيها K2Cr2O7"}],start:{rows:[["الوضع","كبريتيت صوديوم جاف — مفيش غاز"]],note:"الحمض هو اللي بيطرد الغاز من الكبريتيت."},steps:[{key:"acid",label:"أضف حمض كبريتيك مخفف",fx:{bubbles:["flask"]},rows:[["الملاحظة","فقاعات وغاز خانق"],["الغاز","ثاني أكسيد الكبريت"]],note:"الحمض الأقوى بيطرد الحمض الأضعف من ملحه.",eq:"Na2SO3 + H2SO4 --> Na2SO4 + H2O + SO2"},{key:"test",label:"مرّره على ثاني كرومات",fx:{bubbles:["flask"],tint:[{id:"tube",color:"#3f8f4a"}],gas:[{id:"tube",color:"#e9e4d8"}]},rows:[["الملاحظة","البرتقالي بقى أخضر"],["الاستنتاج","الغاز SO2 عامل مختزل"]],note:"الكبريت الرباعي في SO2 بيتأكسد لسادسي، فالكرومات البرتقالي بيتختزل لأخضر.",eq:"Cr2O7(2-) + 3SO2 + 2H(+) --> 2Cr(3+) + 3SO4(2-) + H2O"},{key:"warn",label:"لاحظ الخطر",fx:{bubbles:["flask"]},rows:[["الخطر","غاز سام ويهيّج الجهاز التنفسي"],["الاحتياط","تجربة في دولاب شفط"]],note:"ممنوع تستنشقه مباشرة؛ التجربة بتتعمل في دولاب شفط أو مكان متهوي كويس."}]}],kc=[{id:"org-iodoform",title:"اختبار اليودوفورم للكيتونات",unit:"الباب الخامس — الكيمياء العضوية",goal:"تفرّق بين كيتون وميثيل كحول والكحولات العادية براسب اليودوفورم الأصفر.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,liquid:"#f4f6f8",level:.55,label:"أنبوبة فيها الأسيتون"},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة يود في KI"},{id:"drop2",kind:"dropper",x:.75,z:-.35,y:.45,label:"قطارة NaOH"}],start:{rows:[["الوضع","أسيتون ومحلول يود — لون بني"]],note:"اليود لوحده لونه بني، ولازم القاعدة عشان التفاعل يكمل."},steps:[{key:"naoh",label:"أضف NaOH",fx:{tint:[{id:"tube",color:"#c9a86a"}],bubbles:["tube"]},rows:[["الملاحظة","اللون البني بيخف"],["التفاعل","هالوجنة متكررة"]],note:"الوسط القاعدي بيحوّل الأسيتون لميثيل كيتون ثم لأسيتات ويودوفورم."},{key:"warm",label:"سخّن بهدوء",fx:{precipitate:[{id:"tube",color:"#e6c53a"}],bubbles:["tube"]},rows:[["الملاحظة","راسب أصفر باهت"],["الراسب","يودوفورم CHI3"]],note:"الراسب الأصفر المميز هو دليل وجود مجموعة CH3-CO أو كحول ثانوي متجاور.",eq:"CH3COCH3 + 3I2 + 4NaOH --> CHI3 + CH3COONa + 3NaI + 3H2O"},{key:"control",label:"كرّرها مع كحول عادي",fx:{tint:[{id:"tube",color:"#f0e6d2"}]},rows:[["الملاحظة","مفيش راسب أصفر"],["الاستنتاج","الكحول العادي سلبي"]],note:"الإيثانول بيدّي يودوفورم كذلك، لكن الميثانول والكحولات العادية لأ — وده اللي بيفرّق بينهم في العملي."}]},{id:"org-starch",title:"اختبار النشا باليود",unit:"الباب الخامس — الكيمياء العضوية",goal:"تكشف النشا بلون أزرق مميز، وتشوف إن اللون بيروح بالتسخين وبيرجع بالتبريد.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,liquid:"#f7f8f4",level:.6,label:"أنبوبة فيها محلول نشا"},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة محلول يود"},{id:"burner",kind:"burner",x:-.35,z:-.9,label:"موقد"}],start:{rows:[["الوضع","محلول نشا أبيض عكر"]],note:"النشا لوحده لونه أبيض؛ اللون الأزرق بيظهر بس مع اليود."},steps:[{key:"iodine",label:"أضف اليود",fx:{tint:[{id:"tube",color:"#20357a"}]},rows:[["الملاحظة","لون أزرق غامق"],["الاستنتاج","النشا موجود"]],note:"اليود بيدخل جوه حلزون الأميلوز ويكوّن مركّب أزرق.",eq:"(C6H10O5)n + I2 --> complex (blue)"},{key:"heat",label:"سخّن الأنبوبة",fx:{tint:[{id:"tube",color:"#eef0ea"}],steam:["tube"],flame:["burner"]},rows:[["الملاحظة","اللون الأزرق اختفى"],["السبب","المركّب بيتفكك بالحرارة"]],note:"الحرارة بتفكك معقّد اليود والنشا، فالمحلول يرجع شبه عديم اللون."},{key:"cool",label:"برّده",fx:{tint:[{id:"tube",color:"#20357a"}]},rows:[["الملاحظة","الأزرق رجع تاني"],["الاستنتاج","التفاعل انعكاسي"]],note:"تبريد المحلول بيرجّع المعقّد، واللون بيرجع — وده دليل إن التكوين مش دائم."}]},{id:"org-biuret",title:"اختبار البيوريت للبروتين",unit:"الباب الخامس — الكيمياء العضوية",goal:"تكشف الروابط الببتيدية في البروتين بلون بنفسجي بعد إضافة القاعدة وكبريتات النحاس.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,liquid:"#f6f7f2",level:.55,label:"أنبوبة فيها محلول بياض بيض"},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة NaOH"},{id:"drop2",kind:"dropper",x:.75,z:-.35,y:.45,label:"قطارة CuSO4 مخفف"}],start:{rows:[["الوضع","محلول بروتين شفاف"]],note:"لازم القاعدة الأول بعدين كبريتات النحاس بكمية صغيرة جدًا."},steps:[{key:"naoh",label:"أضف NaOH",fx:{},rows:[["الملاحظة","المحلول بقى قاعدي"],["الوسط","قلوي"]],note:"الوسط القلوي شرط لحدوث تفاعل البيوريت."},{key:"cuso4",label:"أضف قطرات CuSO4",fx:{tint:[{id:"tube",color:"#7d3fa8"}]},rows:[["الملاحظة","لون بنفسجي"],["الاستنتاج","روابط ببتيدية موجودة"]],note:"أيونات النحاس بتتناسق مع ذرات النيتروجين في الروابط الببتيدية وتدي اللون البنفسجي.",eq:"protein + Cu(2+) --OH(-)--> violet complex"},{key:"excess",label:"زوّد CuSO4 زيادة",fx:{tint:[{id:"tube",color:"#3f6ea8"}]},rows:[["الملاحظة","اللون بقى أزرق"],["السبب","زيادة النحاس غطّت اللون"]],note:"الزيادة بتخلي لون النحاس الأزرق يغلب، وده أشهر خطأ في العملي: القطرات تكون قليلة."}]},{id:"org-alcohol-na",title:"كشف الكحول بالصوديوم",unit:"الباب الخامس — الكيمياء العضوية",goal:"تشوف تفاعل الإيثانول مع الصوديوم وتصاعد الهيدروجين، وتقارنه بالماء.",items:[{id:"beaker",kind:"beaker",x:-.7,z:.15,liquid:"#f2f6f8",level:.45,label:"كأس فيه إيثانول"},{id:"spoon",kind:"spoon",x:.2,z:.8,label:"ملعقة فيها صوديوم"},{id:"jar",kind:"jar",x:.95,z:-.2,scale:.75,label:"أنبوبة تجميع"}],start:{rows:[["الوضع","إيثانول لوحده — مفيش تفاعل"]],note:"الصوديوم بيتحفظ في كيروسين، وبيتفاعل بعنف مع الماء وأهدى مع الكحول."},steps:[{key:"add",label:"أضف قطعة صوديوم",fx:{bubbles:["beaker"]},rows:[["الملاحظة","فقاعات هادئة حول الصوديوم"],["الغاز","هيدروجين"]],note:"الصوديوم بيحل محل الهيدروجين في مجموعة الهيدروكسيل ويكوّن إيثوكسيد صوديوم.",eq:"2C2H5OH + 2Na --> 2C2H5ONa + H2"},{key:"collect",label:"اجمع الغاز واختبره",fx:{bubbles:["beaker"],gas:[{id:"jar",color:"#eef2ff"}],spark:["jar"]},rows:[["الاختبار","فرقعة مع عود مشتعل"],["الاستنتاج","الغاز هيدروجين"]],note:"نفس اختبار الهيدروجين المعروف: فرقعة خفيفة مع لهب.",eq:"2H2 + O2 --> 2H2O"},{key:"compare",label:"قارن بالماء",fx:{bubbles:["beaker"],flame:["beaker"]},rows:[["مع الماء","تفاعل عنيف جدًا وممكن يشتعل"],["مع الكحول","تفاعل أهدى بكتير"]],note:"الكحول حمض أضعف من الماء، فالتفاعل مع الصوديوم أهدى — وده اللي بيخلي التجربة آمنة نسبيًا في المعمل."}]},{id:"org-ester",title:"تحضير إستر (الأسترة)",unit:"الباب الخامس — الكيمياء العضوية",goal:"تحضّر إستر من كحول وحمض عضوي بوجود حمض كبريتيك مركز، وتشمّ رائحة الفاكهة.",items:[{id:"tube",kind:"tube",x:-.35,z:.1,y:.98,liquid:"#f6f4ea",level:.4,label:"أنبوبة فيها إيثانول وحمض إيثانويك"},{id:"drop",kind:"dropper",x:.45,z:.2,y:.45,label:"قطارة H2SO4 مركز"},{id:"burner",kind:"burner",x:-.35,z:.1,label:"موقد بنزن"},{id:"beaker",kind:"beaker",x:.95,z:.2,liquid:"#eef6fa",level:.5,label:"كأس ماء بارد"}],start:{rows:[["الوضع","كحول وحمض عضوي — ريحة نفّاذة"]],note:"الحمض العضوي ريحته نفّاذة، والإستر الناتج ريحته حلوة زي الفاكهة."},steps:[{key:"acid",label:"أضف H2SO4 مركز",fx:{},rows:[["الدور","عامل مساعد ومزيل للماء"],["الخطر","حمض مركز — يحرق"]],note:"الحمض الكبريتي مش بيدخل في الناتج، بس بيسرّع التفاعل ويسحب الماء."},{key:"heat",label:"سخّن في حمام مائي",fx:{flame:["burner"],steam:["tube"]},rows:[["الملاحظة","تسخين هادي وثابت"],["السبب","منع التطاير"]],note:"الحمام المائي بيسخّن بانتظام من غير ما يحرق المواد العضوية المتطايرة.",eq:"CH3COOH + C2H5OH <--H2SO4--> CH3COOC2H5 + H2O"},{key:"smell",label:"برّد وشمّ",fx:{tint:[{id:"beaker",color:"#f7e7c8"}]},rows:[["الرائحة","فاكهة (أسيتات الإيثيل)"],["الناتج","إستر"]],note:"الأسترة تفاعل انعكاسي؛ عشان ندفعه للناتج بنسحب الماء أو نزوّد الكحول."}]}],Tu="الباب الثاني — التحليل الكيميائي",Au="الباب الثالث — الاتزان الكيميائي",al="الباب الرابع — الكيمياء الكهربية",Nu="الباب الخامس — العناصر الانتقالية",Fc=[{id:"titration",title:"معايرة حمض وقاعدة",unit:Tu,goal:"تعاير حمض هيدروكلوريك بهيدروكسيد صوديوم وتحدد نقطة التعادل من تغيّر لون الكاشف.",items:[{id:"beaker",kind:"beaker",x:-.75,z:.15,liquid:"#f6f8fa",level:.5,label:"كأس فيه HCl + فينولفثالين"},{id:"drop",kind:"dropper",x:.4,z:.2,y:.45,label:"قطارة NaOH ٠٫١ M"},{id:"meter",kind:"meter",x:.95,z:-.55,y:.02,scale:.8,label:"جهاز pH"}],start:{rows:[["لون المحلول","عديم اللون"],["pH","٢٫٥"],["الحجم المضاف","٠ مل"]],note:"الفينولفثالين عديم اللون في الوسط الحمضي، وبيبقى وردي في القاعدي."},steps:[{key:"add",label:"أضف القاعدة تدريجيًا",fx:{tint:[{id:"beaker",color:"#f3dfe6"}]},rows:[["الملاحظة","وردي لحظي بيختفي بالتقليب"],["pH","٤٫٨"],["السبب","زيادة موضعية بتتعادل بسرعة"]],note:"ظهور الوردي لحظيًا معناه إن القاعدة اللي نزلت حيّدت الحمض اللي حوالينها بس.",eq:"HCl + NaOH --> NaCl + H2O"},{key:"end",label:"كمّل لحد نقطة التعادل",fx:{tint:[{id:"beaker",color:"#e9a8c2"}]},rows:[["اللون","وردي باهت ثابت"],["الحجم المستهلك","٢٥٫٠ مل"],["pH","٧"],["الاستنتاج","نقطة التعادل"]],note:"من قانون التكافؤ: تركيز الحمض × حجمه = تركيز القاعدة × حجمها، فالحجمين متساويين لأن التركيزين ٠٫١ M.",eq:"c1V1 = c2V2 --> 0.1 x 25 = 0.1 x 25"},{key:"excess",label:"زوّد نقطة زيادة",fx:{tint:[{id:"beaker",color:"#d97fa6"}]},rows:[["اللون","وردي غامق"],["pH","١٠٫٢"],["الوسط","قاعدي"]],note:"أي زيادة بعد نقطة التعادل بتخلي الوسط قاعدي واللون يغمق، وده اللي بيحدد إن المعايرة عدّت."}]},{id:"electrolysis",title:"التحليل الكهربي لمحلول كبريتات النحاس",unit:al,goal:"تمرر تيار في محلول كبريتات نحاس وتشوف نحاس بيترسب على المهبط وأكسجين بيتصاعد عند المصعد.",items:[{id:"beaker",kind:"beaker",x:-.7,z:.15,liquid:"#1256c8",level:.6,label:"كأس فيه CuSO4"},{id:"anode",kind:"electrode",x:-.95,z:.15,metal:"#b87333",label:"مصعد (نحاس)"},{id:"cathode",kind:"electrode",x:-.45,z:.15,metal:"#b87333",label:"مهبط (نحاس)"},{id:"battery",kind:"battery",x:.85,z:-.5,scale:.9,label:"مصدر تيار مستمر"},{id:"lamp",kind:"lamp",x:.75,z:.35,scale:.9,label:"لمبة الدائرة"}],start:{rows:[["التيار","مقطوع"],["المحلول","أزرق غامق"],["الأقطاب","نحاس نضيف"]],note:"من غير تيار مفيش هجرة أيونات، فمفيش ترسيب ولا تصاعد."},steps:[{key:"on",label:"وصّل التيار",fx:{tint:[{id:"lamp",color:"#ffe9b0"}],bubbles:["beaker"]},rows:[["المهبط","طبقة نحاس بني محمر"],["المصعد","فقاعات أكسجين"],["المحلول","الأزرق بدأ يخف"]],note:"عند المهبط أيونات النحاس بتكتسب إلكترونات وتترسب نحاس فلز، وعند المصعد الماء بيتأكسد ويطلع أكسجين.",eq:"cathode: Cu2+ + 2e --> Cu | anode: 2H2O --> O2 + 4H+ + 4e"},{key:"fade",label:"سيب التيار شغال",fx:{tint:[{id:"lamp",color:"#ffe9b0"},{id:"beaker",color:"#7fb4d8"}],bubbles:["beaker"]},rows:[["لون المحلول","أزرق فاتح"],["السبب","نقص تركيز أيونات Cu2+"],["الكتلة","المهبط زاد وزنه"]],note:"كل ما النحاس يترسب، أيونات النحاس في المحلول تقل، فاللون يبهت — وده مقياس بصري لاستمرار التحليل."},{key:"weigh",label:"قارن كتلتي القطبين",fx:{tint:[{id:"lamp",color:"#ffe9b0"},{id:"beaker",color:"#9fc6de"}]},rows:[["المهبط","زاد ٠٫٣٢ جم"],["المصعد","قل أو زاد حسب نوعه"],["القانون","كثافة التيار × الزمن"]],note:"كتلة المادة المترسبة بتتناسب مع شدة التيار والزمن (قانون فاراداي).",eq:"m = (I x t x M) / (n x F)"}]},{id:"corrosion",title:"صدأ الحديد والتآكل",unit:al,goal:"تختبر شروط صدأ الحديد: أكسجين وماء، وتأثير الملح، ودور الطلاء في الحماية.",items:[{id:"plate",kind:"plate",x:-.8,z:.2,label:"طبق فيه ماء"},{id:"nail",kind:"nail",x:-.8,z:.2,y:.02,label:"مسمار حديد"},{id:"dry",kind:"nail",x:.2,z:.2,y:.02,label:"مسمار في أنبوبة جافة"},{id:"paint",kind:"block",x:.85,z:.15,color:"#3f7a3a",label:"قطعة حديد مطليّة"}],start:{rows:[["المسامير","تلاتة في ظروف مختلفة"],["الصدأ","لسه مفيش"]],note:"الصدأ تفاعل أكسدة للحديد، وليه شروط لازم تتوفر مع بعض."},steps:[{key:"dry",label:"مسمار في هواء جاف",fx:{},rows:[["النتيجة","مفيش صدأ"],["السبب","مفيش ماء"],["الشرط الناقص","الرطوبة"]],note:"الأكسجين لوحده مش كفاية؛ الصدأ محتاج ماء كمان.",eq:"4Fe + 3O2 + xH2O --> 2Fe2O3·xH2O"},{key:"water",label:"مسمار في ماء وهوا",fx:{precipitate:[{id:"plate",color:"#8a4b1f"}]},rows:[["النتيجة","صدأ بني محمر"],["المتفاعلات","حديد + أكسجين + ماء"],["النوع","أكسدة"]],note:"الصدأ طبقة مسامية مش بتحمي الحديد، فبتسمح للأكسجين يكمل لحد ما الحديد كله يتآكل."},{key:"salt",label:"أضف ملح للماء",fx:{precipitate:[{id:"plate",color:"#6f3a15"}]},rows:[["النتيجة","صدأ أسرع"],["السبب","الملح بيزود توصيل المحلول فيسرّع الخلية الجلفانية"],["مثال","الحديد على شاطئ البحر"]],note:"أملاح البحر بتسرّع الصدأ بشكل واضح، وعلشان كده معدات البحر بتتآكل أسرع."},{key:"protect",label:"قارن بالمسمار المطلي",fx:{},rows:[["النتيجة","مفيش صدأ"],["الطريقة","عزل الحديد عن الهوا والماء"],["طرق تانية","جلفنة، دهان، شحم"]],note:"الحماية معناها منع وصول الأكسجين والماء للسطح، وأي خدش في الطلاء بيرجّع خطر الصدأ."}]},{id:"le-chatelier",title:"قاعدة لوشاتيليه",unit:Au,goal:"تشوف إزاي التفاعل المتزن بيرد على إضافة مادة أو قاعدة، وفي أي اتجاه بيتحرك اللون.",items:[{id:"tube",kind:"tube",x:-.4,z:.15,liquid:"#a8322a",level:.6,label:"أنبوبة فيها Fe(SCN)3 أحمر"},{id:"drop",kind:"dropper",x:.3,z:.25,y:.45,label:"قطارة FeCl3"},{id:"drop2",kind:"dropper",x:.85,z:-.3,y:.45,label:"قطارة NaOH"}],start:{rows:[["اللون","أحمر"],["الوضع","اتزان"],["التفاعل","Fe3+ + SCN- ⇌ FeSCN2+"]],note:"اللون الأحمر هو دليل على المركب الناتج في حالة الاتزان."},steps:[{key:"add-fe",label:"أضف FeCl3",fx:{tint:[{id:"tube",color:"#7d1f1a"}]},rows:[["اللون","أحمر أغمق"],["الاتجاه","ناحية النواتج"],["السبب","زيادة أحد المتفاعلات"]],note:"زيادة أحد المتفاعلات بتدفع الاتزان ناحية النواتج (اليمين) فيزيد المركب الأحمر.",eq:"Fe3+ + SCN- ⇌ FeSCN2+"},{key:"add-naoh",label:"أضف NaOH",fx:{tint:[{id:"tube",color:"#d9c27a"}]},rows:[["اللون","أصفر باهت"],["الاتجاه","ناحية المتفاعلات"],["السبب","القاعدة سحبت Fe3+ في راسب"]],note:"هيدروكسيد الصوديوم بيرسّب الحديد الثلاثي، فتركيزه يقل والاتزان يرجع للشمال فيختفي اللون الأحمر.",eq:"Fe3+ + 3OH- --> Fe(OH)3"},{key:"heat",label:"سخّن الأنبوبة",fx:{tint:[{id:"tube",color:"#c25a4e"}],steam:["tube"]},rows:[["اللون","أفتح"],["الاتجاه","ناحية المتفاعلات"],["الاستنتاج","التفاعل طارد للحرارة"]],note:"التسخين بيدفع الاتزان في الاتجاه الماص للحرارة؛ هنا الرجوع للخلف لأن التكوين طارد."}]},{id:"transition-colors",title:"ألوان أيونات العناصر الانتقالية",unit:Nu,goal:"تتعرف على أيونات العناصر الانتقالية من ألوانها، وتشوف أثر إضافة القاعدة.",items:[{id:"t1",kind:"tube",x:-1.05,z:.2,liquid:"#1256c8",level:.6,label:"Cu2+ أزرق"},{id:"t2",kind:"tube",x:-.55,z:.2,liquid:"#4f9f63",level:.6,label:"Fe2+ أخضر باهت"},{id:"t3",kind:"tube",x:-.05,z:.2,liquid:"#c99a3a",level:.6,label:"Fe3+ أصفر بني"},{id:"t4",kind:"tube",x:.45,z:.2,liquid:"#e0b8c8",level:.6,label:"Mn2+ وردي باهت"},{id:"t5",kind:"tube",x:.95,z:.2,liquid:"#7a5aa8",level:.6,label:"Cr3+ بنفسجي"},{id:"drop",kind:"dropper",x:.2,z:.8,y:.45,label:"قطارة NaOH"}],start:{rows:[["الأنابيب","٥ محاليل بألوان مختلفة"],["السبب","انتقال إلكترونات في المدار d"]],note:"ألوان أيونات العناصر الانتقالية سببها انتقال الإلكترونات بين مستويات d المنشطرة."},steps:[{key:"identify",label:"اقرأ اللون",fx:{},rows:[["أزرق","Cu2+"],["أخضر باهت","Fe2+"],["أصفر بني","Fe3+"],["وردي باهت","Mn2+"],["بنفسجي","Cr3+"]],note:"اللون في حد ذاته دليل تعريفي سريع، لكن لازم يتأكد بالكشف الكيميائي."},{key:"naoh",label:"أضف NaOH للأنابيب",fx:{precipitate:[{id:"t1",color:"#2f7fc4"},{id:"t2",color:"#3f7a3a"},{id:"t3",color:"#8a4b1f"}]},rows:[["Cu2+","راسب أزرق"],["Fe2+","راسب أخضر"],["Fe3+","راسب بني محمر"],["Mn2+","راسب أبيض بيتأكسد"]],note:"كل أيون بيدّي هيدروكسيد غير ذائب بلون مختلف، وده أهم فرق بينهم في التحليل."},{key:"nh3",label:"أضف أمونيا زيادة",fx:{tint:[{id:"t1",color:"#1f4f8f"}]},rows:[["نحاس","الراسب بيذوب ويعطي أزرق غامق"],["حديد","الراسب ثابت"],["الفايدة","تفريق النحاس عن الحديد"]],note:"ذوبان هيدروكسيد النحاس في زيادة الأمونيا بيكوّن معقّد أزرق غامق، وده اختبار مميز للنحاس.",eq:"Cu(OH)2 + 4NH3 --> [Cu(NH3)4](2+) + 2OH-"}]},{id:"yield",title:"حساب المردود الفعلي والنظري",unit:"حسابات كيميائية",goal:"تحسب المردود النظري من المعادلة، وتقيس الفعلي، وتطلع النسبة المئوية.",items:[{id:"balance",kind:"balance",x:-.85,z:.15,label:"ميزان"},{id:"beaker",kind:"beaker",x:.1,z:.2,liquid:"#e8f0f4",level:.4,label:"كأس التفاعل"},{id:"plate",kind:"plate",x:.85,z:.15,label:"طبق الناتج بعد التجفيف"}],start:{rows:[["المتفاعلات","١٠٠ جم كربونات كالسيوم"],["المردود","لسه محسبناش"]],note:"المردود النظري بيتحسب من المعادلة، والفعلي من الوزن بعد التجربة."},steps:[{key:"theory",label:"احسب المردود النظري",fx:{},rows:[["المردود النظري","٥٦ جم CaO"],["الحساب","١٠٠ جم CaCO3 = ١ مول"],["الكتلة المولية","CaCO3 = ١٠٠، CaO = ٥٦"]],note:"من المعادلة: مول كربونات كالسيوم بيدّي مول أكسيد كالسيوم، فنستخدم الكتل المولية.",eq:"CaCO3 --heat--> CaO + CO2"},{key:"actual",label:"قيس المردود الفعلي",fx:{precipitate:[{id:"plate",color:"#e6e2d8"}]},rows:[["المردود الفعلي","٤٨ جم"],["الفرق","٨ جم أقل"],["الأسباب","فقد أثناء النقل + مادة لم تتفاعل"]],note:"الفقد في النقل والترشيح وعدم اكتمال التفاعل هي أشهر أسباب إن الفعلي أقل من النظري."},{key:"percent",label:"احسب النسبة المئوية",fx:{precipitate:[{id:"plate",color:"#e6e2d8"}]},rows:[["النسبة","٨٥٫٧٪"],["الحساب","(٤٨ ÷ ٥٦) × ١٠٠"],["التقييم","مقبول معمليًا"]],note:"النسبة المئوية للمردود = (الفعلي ÷ النظري) × ١٠٠، ومفيش تجربة بتوصل ١٠٠٪ عمليًا.",eq:"%yield = (48 / 56) x 100 = 85.7%"}]}],Da="الباب الخامس — الكيمياء العضوية",zc=[{id:"unsaturation",title:"الكشف عن عدم التشبع",unit:Da,goal:"تفرّق بين مركّب مشبع وغير مشبع بماء البروم ومحلول البرمنجنات.",items:[{id:"tube",kind:"tube",x:-.75,z:.2,liquid:"#c0392b",level:.6,label:"أنبوبة فيها ماء بروم"},{id:"tube2",kind:"tube",x:.15,z:.2,liquid:"#7d3fa8",level:.6,label:"أنبوبة فيها KMnO4"},{id:"drop",kind:"dropper",x:.85,z:.55,y:.45,label:"قطارة العيّنة"}],start:{rows:[["ماء البروم","أحمر بني"],["البرمنجنات","بنفسجي"],["العيّنة","لسه متضافتش"]],note:"اللونين دول هما الكاشفين؛ اختفاؤهم معناه إن المركّب غير مشبع."},steps:[{key:"add-alkene",label:"أضف عيّنة غير مشبعة (إيثين)",fx:{tint:[{id:"tube",color:"#f2f2f2"},{id:"tube2",color:"#e8e2ee"}]},rows:[["ماء البروم","اختفى لونه"],["البرمنجنات","اختفى لونه"],["الاستنتاج","مركّب غير مشبع"]],note:"الرابطة المزدوجة بتتفاعل بالانضمام فبتسحب البروم والبرمنجنات، فاللون يختفي.",eq:"C2H4 + Br2 --> C2H4Br2"},{key:"add-alkane",label:"أضف عيّنة مشبعة (إيثان)",fx:{},rows:[["ماء البروم","فضل أحمر"],["البرمنجنات","فضل بنفسجي"],["الاستنتاج","مركّب مشبع"]],note:"المركّبات المشبعة مفيش فيها روابط مزدوجة، فمفيش انضمام ومفيش تغيّر في اللون."},{key:"compare",label:"قارن",fx:{tint:[{id:"tube",color:"#f2f2f2"}]},rows:[["الكاشف الأسرع","ماء البروم"],["الدليل","اختفاء اللون الأحمر البني"],["التطبيق","الكشف عن الزيوت غير المشبعة"]],note:"نفس المبدأ بيستخدم في الكشف عن عدم تشبع الزيوت والدهون."}]},{id:"aldehydes",title:"الكشف عن الألدهيدات",unit:Da,goal:"تكشف الألدهيد بمحلول فهلنج وتولنز، وتفرّقه عن الكيتون.",items:[{id:"tube",kind:"tube",x:-.75,z:.2,liquid:"#2f6fd0",level:.6,label:"أنبوبة فيها فهلنج"},{id:"tube2",kind:"tube",x:.2,z:.2,liquid:"#eef4f8",level:.55,label:"أنبوبة فيها تولنز"},{id:"drop",kind:"dropper",x:.9,z:.55,y:.45,label:"قطارة العيّنة"},{id:"burner",kind:"burner",x:-.75,z:-.7,label:"حمام مائي"}],start:{rows:[["فهلنج","أزرق"],["تولنز","عديم اللون"],["العيّنة","لسه متضافتش"]],note:"الكواشف دي بتتأكسد هي نفسها، فبتتغير لأن الألدهيد عامل مختزل."},steps:[{key:"fehling",label:"أضف العيّنة لفهلنج وسخّن",fx:{flame:["burner"],precipitate:[{id:"tube",color:"#a8402a"}]},rows:[["الملاحظة","راسب أحمر طوبي"],["الراسب","أكسيد نحاس(I)"],["الاستنتاج","العيّنة ألدهيد"]],note:"الألدهيد بيختزل أيونات النحاس الثنائي لأكسيد نحاس أحمر غير ذائب.",eq:"RCHO + 2Cu(2+) + 4OH- --> RCOOH + Cu2O + 2H2O"},{key:"tollens",label:"جرّب تولنز",fx:{tint:[{id:"tube2",color:"#c9d2d8"}]},rows:[["الملاحظة","مرآة فضية على جدار الأنبوبة"],["السبب","ترسيب الفضة الفلزية"],["الاستنتاج","ألدهيد"]],note:"تولنز (نترات الفضة الأمونياكية) بيرسّب فضة لامعة على الجدار — اختبار مميز للألدهيد.",eq:"RCHO + 2Ag(NH3)2(+) + 3OH- --> RCOO- + 2Ag + 4NH3 + 2H2O"},{key:"ketone",label:"كرّرها مع أسيتون",fx:{},rows:[["فهلنج","فضل أزرق"],["تولنز","فضل صافي"],["الاستنتاج","الكيتون مش بيتأكسد بسهولة"]],note:"الكيتون مابيديش التفاعلين دول، وده اللي بيفرّق بينه وبين الألدهيد في العملي."}]},{id:"acids-alcohols",title:"الكشف عن الأحماض والكحولات",unit:Da,goal:"تكشف الحمض الكربوكسيلي بالكربونات، والكحول بالصوديوم وبالبرمنجنات.",items:[{id:"tube",kind:"tube",x:-.8,z:.2,liquid:"#f4f6f8",level:.55,label:"أنبوبة فيها حمض إيثانويك"},{id:"tube2",kind:"tube",x:.1,z:.2,liquid:"#f7f8fa",level:.55,label:"أنبوبة فيها إيثانول"},{id:"spoon",kind:"spoon",x:.75,z:.6,label:"ملعقة بيكربونات صوديوم"},{id:"drop",kind:"dropper",x:.45,z:.75,y:.45,label:"قطارة برمنجنات"}],start:{rows:[["الأنبوبة ١","حمض إيثانويك"],["الأنبوبة ٢","إيثانول"]],note:"الحمض والكحول الاتنين فيهم هيدروجين، لكن تفاعلهم مع الكواشف مختلف."},steps:[{key:"carbonate",label:"أضف بيكربونات للحمض",fx:{bubbles:["tube"]},rows:[["الملاحظة","فقاعات غزيرة"],["الغاز","ثاني أكسيد كربون"],["الاستنتاج","حمض كربوكسيلي"]],note:"الحمض بيطرد CO2 من الكربونات، وده أسرع فرق بينه وبين الكحول.",eq:"CH3COOH + NaHCO3 --> CH3COONa + H2O + CO2"},{key:"sodium",label:"أضف صوديوم للكحول",fx:{bubbles:["tube2"]},rows:[["الملاحظة","فقاعات هادئة"],["الغاز","هيدروجين"],["الاستنتاج","كحول"]],note:"الكحول بيتفاعل مع الصوديوم ويكوّن إيثوكسيد وهيدروجين، والتفاعل أهدى من الماء.",eq:"2C2H5OH + 2Na --> 2C2H5ONa + H2"},{key:"oxidize",label:"أضف برمنجنات للكحول",fx:{tint:[{id:"tube2",color:"#e6d8ee"}]},rows:[["الملاحظة","البنفسجي اختفى"],["الناتج","حمض إيثانويك"],["نوع التفاعل","أكسدة"]],note:"الكحول الأولي بيتأكسد لحمض كربوكسيلي، والبرمنجنات البنفسجي بيتختزل فيختفي لونه.",eq:"C2H5OH --[O]--> CH3COOH"}]}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const go="169",Ii={ROTATE:0,DOLLY:1,PAN:2},Ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cu=0,rl=1,Ru=2,Bc=1,Hc=2,xn=3,Fn=0,It=1,sn=2,In=0,ji=1,ol=2,ll=3,cl=4,Pu=5,Zn=100,Lu=101,Du=102,Iu=103,ju=104,Uu=200,Ou=201,ku=202,Fu=203,Er=204,wr=205,zu=206,Bu=207,Hu=208,Gu=209,Vu=210,Wu=211,Xu=212,qu=213,$u=214,Tr=0,Ar=1,Nr=2,Bi=3,Cr=4,Rr=5,Pr=6,Lr=7,Gc=0,Yu=1,Ku=2,jn=0,Zu=1,Ju=2,Qu=3,Vc=4,ef=5,tf=6,nf=7,Wc=300,Hi=301,Gi=302,Dr=303,Ir=304,ga=306,jr=1e3,Qn=1001,Ur=1002,Kt=1003,sf=1004,bs=1005,an=1006,Ia=1007,ei=1008,yn=1009,Xc=1010,qc=1011,hs=1012,xo=1013,ni=1014,vn=1015,ps=1016,vo=1017,bo=1018,Vi=1020,$c=35902,Yc=1021,Kc=1022,rn=1023,Zc=1024,Jc=1025,Ui=1026,Wi=1027,Qc=1028,yo=1029,ed=1030,Mo=1031,So=1033,Js=33776,Qs=33777,ea=33778,ta=33779,Or=35840,kr=35841,Fr=35842,zr=35843,Br=36196,Hr=37492,Gr=37496,Vr=37808,Wr=37809,Xr=37810,qr=37811,$r=37812,Yr=37813,Kr=37814,Zr=37815,Jr=37816,Qr=37817,eo=37818,to=37819,no=37820,io=37821,na=36492,so=36494,ao=36495,td=36283,ro=36284,oo=36285,lo=36286,af=3200,rf=3201,nd=0,of=1,Pn="",nn="srgb",Bn="srgb-linear",Eo="display-p3",xa="display-p3-linear",la="linear",ht="srgb",ca="rec709",da="p3",oi=7680,dl=519,lf=512,cf=513,df=514,id=515,hf=516,uf=517,ff=518,pf=519,co=35044,hl="300 es",bn=2e3,ha=2001;class ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let r=0,o=a.length;r<o;r++)a[r].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ia=Math.PI/180,ho=180/Math.PI;function Un(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function mf(n,e){return(n%e+e)%e}function ja(n,e,t){return(1-t)*n+t*e}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const _f={DEG2RAD:ia};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*a+e.x,this.y=r*a+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,i,a,r,o,l,c,d){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,l,c,d)}set(e,t,i,a,r,o,l,c,d){const p=this.elements;return p[0]=e,p[1]=a,p[2]=l,p[3]=t,p[4]=r,p[5]=c,p[6]=i,p[7]=o,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,r=this.elements,o=i[0],l=i[3],c=i[6],d=i[1],p=i[4],u=i[7],h=i[2],_=i[5],x=i[8],v=a[0],f=a[3],m=a[6],S=a[1],b=a[4],M=a[7],N=a[2],A=a[5],C=a[8];return r[0]=o*v+l*S+c*N,r[3]=o*f+l*b+c*A,r[6]=o*m+l*M+c*C,r[1]=d*v+p*S+u*N,r[4]=d*f+p*b+u*A,r[7]=d*m+p*M+u*C,r[2]=h*v+_*S+x*N,r[5]=h*f+_*b+x*A,r[8]=h*m+_*M+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],l=e[5],c=e[6],d=e[7],p=e[8];return t*o*p-t*l*d-i*r*p+i*l*c+a*r*d-a*o*c}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],l=e[5],c=e[6],d=e[7],p=e[8],u=p*o-l*d,h=l*c-p*r,_=d*r-o*c,x=t*u+i*h+a*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=u*v,e[1]=(a*d-p*i)*v,e[2]=(l*i-a*o)*v,e[3]=h*v,e[4]=(p*t-a*c)*v,e[5]=(a*r-l*t)*v,e[6]=_*v,e[7]=(i*c-d*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,o,l){const c=Math.cos(r),d=Math.sin(r);return this.set(i*c,i*d,-i*(c*o+d*l)+o+e,-a*d,a*c,-a*(-d*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new We;function sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gf(){const n=ua("canvas");return n.style.display="block",n}const ul={};function sa(n){n in ul||(ul[n]=!0,console.warn(n))}function xf(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const fl=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),pl=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qi={[Bn]:{transfer:la,primaries:ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[nn]:{transfer:ht,primaries:ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[xa]:{transfer:la,primaries:da,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(pl),fromReference:n=>n.applyMatrix3(fl)},[Eo]:{transfer:ht,primaries:da,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(pl),fromReference:n=>n.applyMatrix3(fl).convertLinearToSRGB()}},yf=new Set([Bn,xa]),st={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!yf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Qi[e].toReference,a=Qi[t].fromReference;return a(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Qi[n].primaries},getTransfer:function(n){return n===Pn?la:Qi[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Qi[e].luminanceCoefficients)}};function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let li;class Mf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{li===void 0&&(li=ua("canvas")),li.width=e.width,li.height=e.height;const i=li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ua("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sf=0;class ad{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let o=0,l=a.length;o<l;o++)a[o].isDataTexture?r.push(ka(a[o].image)):r.push(ka(a[o]))}else r=ka(a);i.url=r}return t||(e.images[this.uuid]=i),i}}function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ef=0;class jt extends ai{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=Qn,a=Qn,r=an,o=ei,l=rn,c=yn,d=jt.DEFAULT_ANISOTROPY,p=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Un(),this.name="",this.source=new ad(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jr:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jr:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Wc;jt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,a=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*a+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*a+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*a+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r;const c=e.elements,d=c[0],p=c[4],u=c[8],h=c[1],_=c[5],x=c[9],v=c[2],f=c[6],m=c[10];if(Math.abs(p-h)<.01&&Math.abs(u-v)<.01&&Math.abs(x-f)<.01){if(Math.abs(p+h)<.1&&Math.abs(u+v)<.1&&Math.abs(x+f)<.1&&Math.abs(d+_+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(d+1)/2,M=(_+1)/2,N=(m+1)/2,A=(p+h)/4,C=(u+v)/4,R=(x+f)/4;return b>M&&b>N?b<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(b),a=A/i,r=C/i):M>N?M<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(M),i=A/a,r=R/a):N<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(N),i=C/r,a=R/r),this.set(i,a,r,t),this}let S=Math.sqrt((f-x)*(f-x)+(u-v)*(u-v)+(h-p)*(h-p));return Math.abs(S)<.001&&(S=1),this.x=(f-x)/S,this.y=(u-v)/S,this.z=(h-p)/S,this.w=Math.acos((d+_+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wf extends ai{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new jt(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ad(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends wf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rd extends jt{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tf extends jt{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,o,l){let c=i[a+0],d=i[a+1],p=i[a+2],u=i[a+3];const h=r[o+0],_=r[o+1],x=r[o+2],v=r[o+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=p,e[t+3]=u;return}if(l===1){e[t+0]=h,e[t+1]=_,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==h||d!==_||p!==x){let f=1-l;const m=c*h+d*_+p*x+u*v,S=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const N=Math.sqrt(b),A=Math.atan2(N,m*S);f=Math.sin(f*A)/N,l=Math.sin(l*A)/N}const M=l*S;if(c=c*f+h*M,d=d*f+_*M,p=p*f+x*M,u=u*f+v*M,f===1-l){const N=1/Math.sqrt(c*c+d*d+p*p+u*u);c*=N,d*=N,p*=N,u*=N}}e[t]=c,e[t+1]=d,e[t+2]=p,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,a,r,o){const l=i[a],c=i[a+1],d=i[a+2],p=i[a+3],u=r[o],h=r[o+1],_=r[o+2],x=r[o+3];return e[t]=l*x+p*u+c*_-d*h,e[t+1]=c*x+p*h+d*u-l*_,e[t+2]=d*x+p*_+l*h-c*u,e[t+3]=p*x-l*u-c*h-d*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,d=l(i/2),p=l(a/2),u=l(r/2),h=c(i/2),_=c(a/2),x=c(r/2);switch(o){case"XYZ":this._x=h*p*u+d*_*x,this._y=d*_*u-h*p*x,this._z=d*p*x+h*_*u,this._w=d*p*u-h*_*x;break;case"YXZ":this._x=h*p*u+d*_*x,this._y=d*_*u-h*p*x,this._z=d*p*x-h*_*u,this._w=d*p*u+h*_*x;break;case"ZXY":this._x=h*p*u-d*_*x,this._y=d*_*u+h*p*x,this._z=d*p*x+h*_*u,this._w=d*p*u-h*_*x;break;case"ZYX":this._x=h*p*u-d*_*x,this._y=d*_*u+h*p*x,this._z=d*p*x-h*_*u,this._w=d*p*u+h*_*x;break;case"YZX":this._x=h*p*u+d*_*x,this._y=d*_*u+h*p*x,this._z=d*p*x-h*_*u,this._w=d*p*u-h*_*x;break;case"XZY":this._x=h*p*u-d*_*x,this._y=d*_*u-h*p*x,this._z=d*p*x+h*_*u,this._w=d*p*u+h*_*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],r=t[8],o=t[1],l=t[5],c=t[9],d=t[2],p=t[6],u=t[10],h=i+l+u;if(h>0){const _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(p-c)*_,this._y=(r-d)*_,this._z=(o-a)*_}else if(i>l&&i>u){const _=2*Math.sqrt(1+i-l-u);this._w=(p-c)/_,this._x=.25*_,this._y=(a+o)/_,this._z=(r+d)/_}else if(l>u){const _=2*Math.sqrt(1+l-i-u);this._w=(r-d)/_,this._x=(a+o)/_,this._y=.25*_,this._z=(c+p)/_}else{const _=2*Math.sqrt(1+u-i-l);this._w=(o-a)/_,this._x=(r+d)/_,this._y=(c+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,r=e._z,o=e._w,l=t._x,c=t._y,d=t._z,p=t._w;return this._x=i*p+o*l+a*d-r*c,this._y=a*p+o*c+r*l-i*d,this._z=r*p+o*d+i*c-a*l,this._w=o*p-i*l-a*c-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,a=this._y,r=this._z,o=this._w;let l=o*e._w+i*e._x+a*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=a,this._z=r,this;const c=1-l*l;if(c<=Number.EPSILON){const _=1-t;return this._w=_*o+t*this._w,this._x=_*i+t*this._x,this._y=_*a+t*this._y,this._z=_*r+t*this._z,this.normalize(),this}const d=Math.sqrt(c),p=Math.atan2(d,l),u=Math.sin((1-t)*p)/d,h=Math.sin(t*p)/d;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=a*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,r=e.x,o=e.y,l=e.z,c=e.w,d=2*(o*a-l*i),p=2*(l*t-r*a),u=2*(r*i-o*t);return this.x=t+c*d+o*u-l*p,this.y=i+c*p+l*d-r*u,this.z=a+c*u+r*p-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,r=e.z,o=t.x,l=t.y,c=t.z;return this.x=a*c-r*l,this.y=r*o-i*c,this.z=i*l-a*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new I,ml=new si;class ms{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Jt):Jt.fromBufferAttribute(r,o),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const a=e.children;for(let r=0,o=a.length;r<o;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Ms.subVectors(this.max,es),ci.subVectors(e.a,es),di.subVectors(e.b,es),hi.subVectors(e.c,es),Sn.subVectors(di,ci),En.subVectors(hi,di),Vn.subVectors(ci,hi);let t=[0,-Sn.z,Sn.y,0,-En.z,En.y,0,-Vn.z,Vn.y,Sn.z,0,-Sn.x,En.z,0,-En.x,Vn.z,0,-Vn.x,-Sn.y,Sn.x,0,-En.y,En.x,0,-Vn.y,Vn.x,0];return!za(t,ci,di,hi,Ms)||(t=[1,0,0,0,1,0,0,0,1],!za(t,ci,di,hi,Ms))?!1:(Ss.crossVectors(Sn,En),t=[Ss.x,Ss.y,Ss.z],za(t,ci,di,hi,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fn=[new I,new I,new I,new I,new I,new I,new I,new I],Jt=new I,ys=new ms,ci=new I,di=new I,hi=new I,Sn=new I,En=new I,Vn=new I,es=new I,Ms=new I,Ss=new I,Wn=new I;function za(n,e,t,i,a){for(let r=0,o=n.length-3;r<=o;r+=3){Wn.fromArray(n,r);const l=a.x*Math.abs(Wn.x)+a.y*Math.abs(Wn.y)+a.z*Math.abs(Wn.z),c=e.dot(Wn),d=t.dot(Wn),p=i.dot(Wn);if(Math.max(-Math.max(c,d,p),Math.min(c,d,p))>l)return!1}return!0}const Af=new ms,ts=new I,Ba=new I;class wo{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Af.setFromPoints(e).getCenter(i);let a=0;for(let r=0,o=e.length;r<o;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(ts,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(Ba)),this.expandByPoint(ts.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new I,Ha=new I,Es=new I,wn=new I,Ga=new I,ws=new I,Va=new I;class To{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){Ha.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Es),l=wn.dot(this.direction),c=-wn.dot(Es),d=wn.lengthSq(),p=Math.abs(1-o*o);let u,h,_,x;if(p>0)if(u=o*c-l,h=o*l-c,x=r*p,u>=0)if(h>=-x)if(h<=x){const v=1/p;u*=v,h*=v,_=u*(u+o*h+2*l)+h*(o*u+h+2*c)+d}else h=r,u=Math.max(0,-(o*h+l)),_=-u*u+h*(h+2*c)+d;else h=-r,u=Math.max(0,-(o*h+l)),_=-u*u+h*(h+2*c)+d;else h<=-x?(u=Math.max(0,-(-o*r+l)),h=u>0?-r:Math.min(Math.max(-r,-c),r),_=-u*u+h*(h+2*c)+d):h<=x?(u=0,h=Math.min(Math.max(-r,-c),r),_=h*(h+2*c)+d):(u=Math.max(0,-(o*r+l)),h=u>0?r:Math.min(Math.max(-r,-c),r),_=-u*u+h*(h+2*c)+d);else h=o>0?-r:r,u=Math.max(0,-(o*h+l)),_=-u*u+h*(h+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(Ha).addScaledVector(Es,h),_}intersectSphere(e,t){pn.subVectors(e.center,this.origin);const i=pn.dot(this.direction),a=pn.dot(pn)-i*i,r=e.radius*e.radius;if(a>r)return null;const o=Math.sqrt(r-a),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,o,l,c;const d=1/this.direction.x,p=1/this.direction.y,u=1/this.direction.z,h=this.origin;return d>=0?(i=(e.min.x-h.x)*d,a=(e.max.x-h.x)*d):(i=(e.max.x-h.x)*d,a=(e.min.x-h.x)*d),p>=0?(r=(e.min.y-h.y)*p,o=(e.max.y-h.y)*p):(r=(e.max.y-h.y)*p,o=(e.min.y-h.y)*p),i>o||r>a||((r>i||isNaN(i))&&(i=r),(o<a||isNaN(a))&&(a=o),u>=0?(l=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(l=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||l>a)||((l>i||i!==i)&&(i=l),(c<a||a!==a)&&(a=c),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,i,a,r){Ga.subVectors(t,e),ws.subVectors(i,e),Va.crossVectors(Ga,ws);let o=this.direction.dot(Va),l;if(o>0){if(a)return null;l=1}else if(o<0)l=-1,o=-o;else return null;wn.subVectors(this.origin,e);const c=l*this.direction.dot(ws.crossVectors(wn,ws));if(c<0)return null;const d=l*this.direction.dot(Ga.cross(wn));if(d<0||c+d>o)return null;const p=-l*wn.dot(Va);return p<0?null:this.at(p/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,i,a,r,o,l,c,d,p,u,h,_,x,v,f){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,l,c,d,p,u,h,_,x,v,f)}set(e,t,i,a,r,o,l,c,d,p,u,h,_,x,v,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=r,m[5]=o,m[9]=l,m[13]=c,m[2]=d,m[6]=p,m[10]=u,m[14]=h,m[3]=_,m[7]=x,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,a=1/ui.setFromMatrixColumn(e,0).length(),r=1/ui.setFromMatrixColumn(e,1).length(),o=1/ui.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(a),d=Math.sin(a),p=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=o*p,_=o*u,x=l*p,v=l*u;t[0]=c*p,t[4]=-c*u,t[8]=d,t[1]=_+x*d,t[5]=h-v*d,t[9]=-l*c,t[2]=v-h*d,t[6]=x+_*d,t[10]=o*c}else if(e.order==="YXZ"){const h=c*p,_=c*u,x=d*p,v=d*u;t[0]=h+v*l,t[4]=x*l-_,t[8]=o*d,t[1]=o*u,t[5]=o*p,t[9]=-l,t[2]=_*l-x,t[6]=v+h*l,t[10]=o*c}else if(e.order==="ZXY"){const h=c*p,_=c*u,x=d*p,v=d*u;t[0]=h-v*l,t[4]=-o*u,t[8]=x+_*l,t[1]=_+x*l,t[5]=o*p,t[9]=v-h*l,t[2]=-o*d,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const h=o*p,_=o*u,x=l*p,v=l*u;t[0]=c*p,t[4]=x*d-_,t[8]=h*d+v,t[1]=c*u,t[5]=v*d+h,t[9]=_*d-x,t[2]=-d,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,_=o*d,x=l*c,v=l*d;t[0]=c*p,t[4]=v-h*u,t[8]=x*u+_,t[1]=u,t[5]=o*p,t[9]=-l*p,t[2]=-d*p,t[6]=_*u+x,t[10]=h-v*u}else if(e.order==="XZY"){const h=o*c,_=o*d,x=l*c,v=l*d;t[0]=c*p,t[4]=-u,t[8]=d*p,t[1]=h*u+v,t[5]=o*p,t[9]=_*u-x,t[2]=x*u-_,t[6]=l*p,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nf,e,Cf)}lookAt(e,t,i){const a=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Tn.crossVectors(i,Bt),Tn.lengthSq()===0&&(Math.abs(i.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Tn.crossVectors(i,Bt)),Tn.normalize(),Ts.crossVectors(Bt,Tn),a[0]=Tn.x,a[4]=Ts.x,a[8]=Bt.x,a[1]=Tn.y,a[5]=Ts.y,a[9]=Bt.y,a[2]=Tn.z,a[6]=Ts.z,a[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,r=this.elements,o=i[0],l=i[4],c=i[8],d=i[12],p=i[1],u=i[5],h=i[9],_=i[13],x=i[2],v=i[6],f=i[10],m=i[14],S=i[3],b=i[7],M=i[11],N=i[15],A=a[0],C=a[4],R=a[8],k=a[12],g=a[1],E=a[5],P=a[9],z=a[13],X=a[2],W=a[6],F=a[10],Q=a[14],B=a[3],oe=a[7],me=a[11],Se=a[15];return r[0]=o*A+l*g+c*X+d*B,r[4]=o*C+l*E+c*W+d*oe,r[8]=o*R+l*P+c*F+d*me,r[12]=o*k+l*z+c*Q+d*Se,r[1]=p*A+u*g+h*X+_*B,r[5]=p*C+u*E+h*W+_*oe,r[9]=p*R+u*P+h*F+_*me,r[13]=p*k+u*z+h*Q+_*Se,r[2]=x*A+v*g+f*X+m*B,r[6]=x*C+v*E+f*W+m*oe,r[10]=x*R+v*P+f*F+m*me,r[14]=x*k+v*z+f*Q+m*Se,r[3]=S*A+b*g+M*X+N*B,r[7]=S*C+b*E+M*W+N*oe,r[11]=S*R+b*P+M*F+N*me,r[15]=S*k+b*z+M*Q+N*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],o=e[1],l=e[5],c=e[9],d=e[13],p=e[2],u=e[6],h=e[10],_=e[14],x=e[3],v=e[7],f=e[11],m=e[15];return x*(+r*c*u-a*d*u-r*l*h+i*d*h+a*l*_-i*c*_)+v*(+t*c*_-t*d*h+r*o*h-a*o*_+a*d*p-r*c*p)+f*(+t*d*u-t*l*_-r*o*u+i*o*_+r*l*p-i*d*p)+m*(-a*l*p-t*c*u+t*l*h+a*o*u-i*o*h+i*c*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],l=e[5],c=e[6],d=e[7],p=e[8],u=e[9],h=e[10],_=e[11],x=e[12],v=e[13],f=e[14],m=e[15],S=u*f*d-v*h*d+v*c*_-l*f*_-u*c*m+l*h*m,b=x*h*d-p*f*d-x*c*_+o*f*_+p*c*m-o*h*m,M=p*v*d-x*u*d+x*l*_-o*v*_-p*l*m+o*u*m,N=x*u*c-p*v*c-x*l*h+o*v*h+p*l*f-o*u*f,A=t*S+i*b+a*M+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=S*C,e[1]=(v*h*r-u*f*r-v*a*_+i*f*_+u*a*m-i*h*m)*C,e[2]=(l*f*r-v*c*r+v*a*d-i*f*d-l*a*m+i*c*m)*C,e[3]=(u*c*r-l*h*r-u*a*d+i*h*d+l*a*_-i*c*_)*C,e[4]=b*C,e[5]=(p*f*r-x*h*r+x*a*_-t*f*_-p*a*m+t*h*m)*C,e[6]=(x*c*r-o*f*r-x*a*d+t*f*d+o*a*m-t*c*m)*C,e[7]=(o*h*r-p*c*r+p*a*d-t*h*d-o*a*_+t*c*_)*C,e[8]=M*C,e[9]=(x*u*r-p*v*r-x*i*_+t*v*_+p*i*m-t*u*m)*C,e[10]=(o*v*r-x*l*r+x*i*d-t*v*d-o*i*m+t*l*m)*C,e[11]=(p*l*r-o*u*r-p*i*d+t*u*d+o*i*_-t*l*_)*C,e[12]=N*C,e[13]=(p*v*a-x*u*a+x*i*h-t*v*h-p*i*f+t*u*f)*C,e[14]=(x*l*a-o*v*a-x*i*c+t*v*c+o*i*f-t*l*f)*C,e[15]=(o*u*a-p*l*a+p*i*c-t*u*c-o*i*h+t*l*h)*C,this}scale(e){const t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),r=1-i,o=e.x,l=e.y,c=e.z,d=r*o,p=r*l;return this.set(d*o+i,d*l-a*c,d*c+a*l,0,d*l+a*c,p*l+i,p*c-a*o,0,d*c-a*l,p*c+a*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,o){return this.set(1,i,r,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,r=t._x,o=t._y,l=t._z,c=t._w,d=r+r,p=o+o,u=l+l,h=r*d,_=r*p,x=r*u,v=o*p,f=o*u,m=l*u,S=c*d,b=c*p,M=c*u,N=i.x,A=i.y,C=i.z;return a[0]=(1-(v+m))*N,a[1]=(_+M)*N,a[2]=(x-b)*N,a[3]=0,a[4]=(_-M)*A,a[5]=(1-(h+m))*A,a[6]=(f+S)*A,a[7]=0,a[8]=(x+b)*C,a[9]=(f-S)*C,a[10]=(1-(h+v))*C,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;let r=ui.set(a[0],a[1],a[2]).length();const o=ui.set(a[4],a[5],a[6]).length(),l=ui.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Qt.copy(this);const d=1/r,p=1/o,u=1/l;return Qt.elements[0]*=d,Qt.elements[1]*=d,Qt.elements[2]*=d,Qt.elements[4]*=p,Qt.elements[5]*=p,Qt.elements[6]*=p,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,a,r,o,l=bn){const c=this.elements,d=2*r/(t-e),p=2*r/(i-a),u=(t+e)/(t-e),h=(i+a)/(i-a);let _,x;if(l===bn)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===ha)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,r,o,l=bn){const c=this.elements,d=1/(t-e),p=1/(i-a),u=1/(o-r),h=(t+e)*d,_=(i+a)*p;let x,v;if(l===bn)x=(o+r)*u,v=-2*u;else if(l===ha)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*p,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ui=new I,Qt=new ut,Nf=new I(0,0,0),Cf=new I(1,1,1),Tn=new I,Ts=new I,Bt=new I,_l=new ut,gl=new si;class hn{constructor(e=0,t=0,i=0,a=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,r=a[0],o=a[4],l=a[8],c=a[1],d=a[5],p=a[9],u=a[2],h=a[6],_=a[10];switch(t){case"XYZ":this._y=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,_),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _l.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_l,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class Ao{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rf=0;const xl=new I,fi=new si,mn=new ut,As=new I,ns=new I,Pf=new I,Lf=new si,vl=new I(1,0,0),bl=new I(0,1,0),yl=new I(0,0,1),Ml={type:"added"},Df={type:"removed"},pi={type:"childadded",child:null},Wa={type:"childremoved",child:null};class Et extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new I,t=new hn,i=new si,a=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ut},normalMatrix:{value:new We}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(yl,e)}translateOnAxis(e,t){return xl.copy(e).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?As.copy(e):As.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(ns,As,this.up):mn.lookAt(As,ns,this.up),this.quaternion.setFromRotationMatrix(mn),a&&(mn.extractRotation(a.matrixWorld),fi.setFromRotationMatrix(mn),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ml),pi.child=e,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ml),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,p=c.length;d<p;d++){const u=c[d];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(r(e.materials,this.material[c]));a.material=l}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];a.animations.push(r(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),d=o(e.textures),p=o(e.images),u=o(e.shapes),h=o(e.skeletons),_=o(e.animations),x=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),p.length>0&&(i.images=p),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),_.length>0&&(i.animations=_),x.length>0&&(i.nodes=x)}return i.object=a,i;function o(l){const c=[];for(const d in l){const p=l[d];delete p.metadata,c.push(p)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}}Et.DEFAULT_UP=new I(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new I,_n=new I,Xa=new I,gn=new I,mi=new I,_i=new I,Sl=new I,qa=new I,$a=new I,Ya=new I,Ka=new lt,Za=new lt,Ja=new lt;class Yt{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),en.subVectors(e,t),a.cross(en);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){en.subVectors(a,t),_n.subVectors(i,t),Xa.subVectors(e,t);const o=en.dot(en),l=en.dot(_n),c=en.dot(Xa),d=_n.dot(_n),p=_n.dot(Xa),u=o*d-l*l;if(u===0)return r.set(0,0,0),null;const h=1/u,_=(d*c-l*p)*h,x=(o*p-l*c)*h;return r.set(1-_-x,x,_)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(e,t,i,a,r,o,l,c){return this.getBarycoord(e,t,i,a,gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gn.x),c.addScaledVector(o,gn.y),c.addScaledVector(l,gn.z),c)}static getInterpolatedAttribute(e,t,i,a,r,o){return Ka.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,i),Ja.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Za,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(e,t,i,a){return en.subVectors(i,t),_n.subVectors(e,t),en.cross(_n).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),en.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return Yt.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return Yt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,r=this.c;let o,l;mi.subVectors(a,i),_i.subVectors(r,i),qa.subVectors(e,i);const c=mi.dot(qa),d=_i.dot(qa);if(c<=0&&d<=0)return t.copy(i);$a.subVectors(e,a);const p=mi.dot($a),u=_i.dot($a);if(p>=0&&u<=p)return t.copy(a);const h=c*u-p*d;if(h<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(mi,o);Ya.subVectors(e,r);const _=mi.dot(Ya),x=_i.dot(Ya);if(x>=0&&_<=x)return t.copy(r);const v=_*d-c*x;if(v<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(i).addScaledVector(_i,l);const f=p*x-_*u;if(f<=0&&u-p>=0&&_-x>=0)return Sl.subVectors(r,a),l=(u-p)/(u-p+(_-x)),t.copy(a).addScaledVector(Sl,l);const m=1/(f+v+h);return o=v*m,l=h*m,t.copy(i).addScaledVector(mi,o).addScaledVector(_i,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Qa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=st.workingColorSpace){if(e=mf(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Qa(o,r,e+1/3),this.g=Qa(o,r,e),this.b=Qa(o,r,e-1/3)}return st.toWorkingColorSpace(this,a),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=a[1],l=a[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const i=od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.fromWorkingColorSpace(Rt.copy(this),e),Math.round(Pt(Rt.r*255,0,255))*65536+Math.round(Pt(Rt.g*255,0,255))*256+Math.round(Pt(Rt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Rt.copy(this),t);const i=Rt.r,a=Rt.g,r=Rt.b,o=Math.max(i,a,r),l=Math.min(i,a,r);let c,d;const p=(l+o)/2;if(l===o)c=0,d=0;else{const u=o-l;switch(d=p<=.5?u/(o+l):u/(2-o-l),o){case i:c=(a-r)/u+(a<r?6:0);break;case a:c=(r-i)/u+2;break;case r:c=(i-a)/u+4;break}c/=6}return e.h=c,e.s=d,e.l=p,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=nn){st.fromWorkingColorSpace(Rt.copy(this),e);const t=Rt.r,i=Rt.g,a=Rt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Ns);const i=ja(An.h,Ns.h,t),a=ja(An.s,Ns.s,t),r=ja(An.l,Ns.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new Pe;Pe.NAMES=od;let If=0;class Yi extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=ji,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Er,this.blendDst=wr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Er&&(i.blendSrc=this.blendSrc),this.blendDst!==wr&&(i.blendDst=this.blendDst),this.blendEquation!==Zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(t){const r=a(e.textures),o=a(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ti extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new I,Cs=new Le;class on{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=co,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),a=rt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),a=rt(a,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==co&&(e.usage=this.usage),e}}class ld extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cd extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}}let jf=0;const qt=new ut,er=new Et,gi=new I,Ht=new ms,is=new ms,St=new I;class Wt extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sd(e)?cd:ld)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return er.lookAt(e),er.updateMatrix(),this.applyMatrix4(er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){const t=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const r=t[i];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];is.setFromBufferAttribute(l),this.morphTargetsRelative?(St.addVectors(Ht.min,is.min),Ht.expandByPoint(St),St.addVectors(Ht.max,is.max),Ht.expandByPoint(St)):(Ht.expandByPoint(is.min),Ht.expandByPoint(is.max))}Ht.getCenter(i);let a=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){const l=t[r],c=this.morphTargetsRelative;for(let d=0,p=l.count;d<p;d++)St.fromBufferAttribute(l,d),c&&(gi.fromBufferAttribute(e,d),St.add(gi)),a=Math.max(a,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let R=0;R<i.count;R++)l[R]=new I,c[R]=new I;const d=new I,p=new I,u=new I,h=new Le,_=new Le,x=new Le,v=new I,f=new I;function m(R,k,g){d.fromBufferAttribute(i,R),p.fromBufferAttribute(i,k),u.fromBufferAttribute(i,g),h.fromBufferAttribute(r,R),_.fromBufferAttribute(r,k),x.fromBufferAttribute(r,g),p.sub(d),u.sub(d),_.sub(h),x.sub(h);const E=1/(_.x*x.y-x.x*_.y);isFinite(E)&&(v.copy(p).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(E),f.copy(u).multiplyScalar(_.x).addScaledVector(p,-x.x).multiplyScalar(E),l[R].add(v),l[k].add(v),l[g].add(v),c[R].add(f),c[k].add(f),c[g].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,k=S.length;R<k;++R){const g=S[R],E=g.start,P=g.count;for(let z=E,X=E+P;z<X;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const b=new I,M=new I,N=new I,A=new I;function C(R){N.fromBufferAttribute(a,R),A.copy(N);const k=l[R];b.copy(k),b.sub(N.multiplyScalar(N.dot(k))).normalize(),M.crossVectors(A,k);const E=M.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,E)}for(let R=0,k=S.length;R<k;++R){const g=S[R],E=g.start,P=g.count;for(let z=E,X=E+P;z<X;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,_=i.count;h<_;h++)i.setXYZ(h,0,0,0);const a=new I,r=new I,o=new I,l=new I,c=new I,d=new I,p=new I,u=new I;if(e)for(let h=0,_=e.count;h<_;h+=3){const x=e.getX(h+0),v=e.getX(h+1),f=e.getX(h+2);a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),p.subVectors(o,r),u.subVectors(a,r),p.cross(u),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),d.fromBufferAttribute(i,f),l.add(p),c.add(p),d.add(p),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,d.x,d.y,d.z)}else for(let h=0,_=t.count;h<_;h+=3)a.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),p.subVectors(o,r),u.subVectors(a,r),p.cross(u),i.setXYZ(h+0,p.x,p.y,p.z),i.setXYZ(h+1,p.x,p.y,p.z),i.setXYZ(h+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(l,c){const d=l.array,p=l.itemSize,u=l.normalized,h=new d.constructor(c.length*p);let _=0,x=0;for(let v=0,f=c.length;v<f;v++){l.isInterleavedBufferAttribute?_=c[v]*l.data.stride+l.offset:_=c[v]*p;for(let m=0;m<p;m++)h[x++]=d[_++]}return new on(h,p,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,a=this.attributes;for(const l in a){const c=a[l],d=e(c,i);t.setAttribute(l,d)}const r=this.morphAttributes;for(const l in r){const c=[],d=r[l];for(let p=0,u=d.length;p<u;p++){const h=d[p],_=e(h,i);c.push(_)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const d=i[c];e.data.attributes[c]=d.toJSON(e.data)}const a={};let r=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],p=[];for(let u=0,h=d.length;u<h;u++){const _=d[u];p.push(_.toJSON(e.data))}p.length>0&&(a[c]=p,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const a=e.attributes;for(const d in a){const p=a[d];this.setAttribute(d,p.clone(t))}const r=e.morphAttributes;for(const d in r){const p=[],u=r[d];for(let h=0,_=u.length;h<_;h++)p.push(u[h].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,p=o.length;d<p;d++){const u=o[d];this.addGroup(u.start,u.count,u.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new ut,Xn=new To,Rs=new wo,wl=new I,Ps=new I,Ls=new I,Ds=new I,tr=new I,Is=new I,Tl=new I,js=new I;class ne extends Et{constructor(e=new Wt,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){const l=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){Is.set(0,0,0);for(let c=0,d=r.length;c<d;c++){const p=l[c],u=r[c];p!==0&&(tr.fromBufferAttribute(u,e),o?Is.addScaledVector(tr,p):Is.addScaledVector(tr.sub(t),p))}t.add(Is)}return t}raycast(e,t){const i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(r),Xn.copy(e.ray).recast(e.near),!(Rs.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Rs,wl)===null||Xn.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(El.copy(r).invert(),Xn.copy(e.ray).applyMatrix4(El),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,i){let a;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,d=r.attributes.uv,p=r.attributes.uv1,u=r.attributes.normal,h=r.groups,_=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,v=h.length;x<v;x++){const f=h[x],m=o[f.materialIndex],S=Math.max(f.start,_.start),b=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let M=S,N=b;M<N;M+=3){const A=l.getX(M),C=l.getX(M+1),R=l.getX(M+2);a=Us(this,m,e,i,d,p,u,A,C,R),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=f.materialIndex,t.push(a))}}else{const x=Math.max(0,_.start),v=Math.min(l.count,_.start+_.count);for(let f=x,m=v;f<m;f+=3){const S=l.getX(f),b=l.getX(f+1),M=l.getX(f+2);a=Us(this,o,e,i,d,p,u,S,b,M),a&&(a.faceIndex=Math.floor(f/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=h.length;x<v;x++){const f=h[x],m=o[f.materialIndex],S=Math.max(f.start,_.start),b=Math.min(c.count,Math.min(f.start+f.count,_.start+_.count));for(let M=S,N=b;M<N;M+=3){const A=M,C=M+1,R=M+2;a=Us(this,m,e,i,d,p,u,A,C,R),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=f.materialIndex,t.push(a))}}else{const x=Math.max(0,_.start),v=Math.min(c.count,_.start+_.count);for(let f=x,m=v;f<m;f+=3){const S=f,b=f+1,M=f+2;a=Us(this,o,e,i,d,p,u,S,b,M),a&&(a.faceIndex=Math.floor(f/3),t.push(a))}}}}function Uf(n,e,t,i,a,r,o,l){let c;if(e.side===It?c=i.intersectTriangle(o,r,a,!0,l):c=i.intersectTriangle(a,r,o,e.side===Fn,l),c===null)return null;js.copy(l),js.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(js);return d<t.near||d>t.far?null:{distance:d,point:js.clone(),object:n}}function Us(n,e,t,i,a,r,o,l,c,d){n.getVertexPosition(l,Ps),n.getVertexPosition(c,Ls),n.getVertexPosition(d,Ds);const p=Uf(n,e,t,i,Ps,Ls,Ds,Tl);if(p){const u=new I;Yt.getBarycoord(Tl,Ps,Ls,Ds,u),a&&(p.uv=Yt.getInterpolatedAttribute(a,l,c,d,u,new Le)),r&&(p.uv1=Yt.getInterpolatedAttribute(r,l,c,d,u,new Le)),o&&(p.normal=Yt.getInterpolatedAttribute(o,l,c,d,u,new I),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const h={a:l,b:c,c:d,normal:new I,materialIndex:0};Yt.getNormal(Ps,Ls,Ds,h.normal),p.face=h,p.barycoord=u}return p}class it extends Wt{constructor(e=1,t=1,i=1,a=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:o};const l=this;a=Math.floor(a),r=Math.floor(r),o=Math.floor(o);const c=[],d=[],p=[],u=[];let h=0,_=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,a,o,2),x("x","z","y",1,-1,e,i,-t,a,o,3),x("x","y","z",1,-1,e,t,i,a,r,4),x("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(c),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(p,3)),this.setAttribute("uv",new mt(u,2));function x(v,f,m,S,b,M,N,A,C,R,k){const g=M/C,E=N/R,P=M/2,z=N/2,X=A/2,W=C+1,F=R+1;let Q=0,B=0;const oe=new I;for(let me=0;me<F;me++){const Se=me*E-z;for(let he=0;he<W;he++){const ue=he*g-P;oe[v]=ue*S,oe[f]=Se*b,oe[m]=X,d.push(oe.x,oe.y,oe.z),oe[v]=0,oe[f]=0,oe[m]=A>0?1:-1,p.push(oe.x,oe.y,oe.z),u.push(he/C),u.push(1-me/R),Q+=1}}for(let me=0;me<R;me++)for(let Se=0;Se<C;Se++){const he=h+Se+W*me,ue=h+Se+W*(me+1),$=h+(Se+1)+W*(me+1),te=h+(Se+1)+W*me;c.push(he,ue,te),c.push(ue,$,te),B+=6}l.addGroup(_,B,k),_+=B,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function Dt(n){const e={};for(let t=0;t<n.length;t++){const i=Xi(n[t]);for(const a in i)e[a]=i[a]}return e}function Of(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const kf={clone:Xi,merge:Dt};var Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hd extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nn=new I,Al=new Le,Nl=new Le;class Vt extends hd{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Al,Nl),t.subVectors(Nl,Al)}setViewOffset(e,t,i,a,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ia*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*a/c,t-=o.offsetY*i/d,a*=o.width/c,i*=o.height/d}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const xi=-90,vi=1;class Bf extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Vt(xi,vi,e,t);a.layers=this.layers,this.add(a);const r=new Vt(xi,vi,e,t);r.layers=this.layers,this.add(r);const o=new Vt(xi,vi,e,t);o.layers=this.layers,this.add(o);const l=new Vt(xi,vi,e,t);l.layers=this.layers,this.add(l);const c=new Vt(xi,vi,e,t);c.layers=this.layers,this.add(c);const d=new Vt(xi,vi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,r,o,l,c]=t;for(const d of t)this.remove(d);if(e===bn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,d,p]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,o),e.setRenderTarget(i,2,a),e.render(t,l),e.setRenderTarget(i,3,a),e.render(t,c),e.setRenderTarget(i,4,a),e.render(t,d),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,a),e.render(t,p),e.setRenderTarget(u,h,_),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class ud extends jt{constructor(e,t,i,a,r,o,l,c,d,p){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,i,a,r,o,l,c,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hf extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new ud(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new it(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Xi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:In});r.uniforms.tEquirect.value=t;const o=new ne(a,r),l=t.minFilter;return t.minFilter===ei&&(t.minFilter=an),new Bf(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,a){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,a);e.setRenderTarget(r)}}const nr=new I,Gf=new I,Vf=new We;class Cn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=nr.subVectors(i,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(nr),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Vf.getNormalMatrix(e),a=this.coplanarPoint(nr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new wo,Os=new I;class No{constructor(e=new Cn,t=new Cn,i=new Cn,a=new Cn,r=new Cn,o=new Cn){this.planes=[e,t,i,a,r,o]}set(e,t,i,a,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(a),l[4].copy(r),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bn){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],p=a[5],u=a[6],h=a[7],_=a[8],x=a[9],v=a[10],f=a[11],m=a[12],S=a[13],b=a[14],M=a[15];if(i[0].setComponents(c-r,h-d,f-_,M-m).normalize(),i[1].setComponents(c+r,h+d,f+_,M+m).normalize(),i[2].setComponents(c+o,h+p,f+x,M+S).normalize(),i[3].setComponents(c-o,h-p,f-x,M-S).normalize(),i[4].setComponents(c-l,h-u,f-v,M-b).normalize(),t===bn)i[5].setComponents(c+l,h+u,f+v,M+b).normalize();else if(t===ha)i[5].setComponents(l,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Os.x=a.normal.x>0?e.max.x:e.min.x,Os.y=a.normal.y>0?e.max.y:e.min.y,Os.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fd(){let n=null,e=!1,t=null,i=null;function a(r,o){t(r,o),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wf(n){const e=new WeakMap;function t(l,c){const d=l.array,p=l.usage,u=d.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,d,p),l.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){const p=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,p);else{u.sort((_,x)=>_.start-x.start);let h=0;for(let _=1;_<u.length;_++){const x=u[h],v=u[_];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++h,u[h]=v)}u.length=h+1;for(let _=0,x=u.length;_<x;_++){const v=u[_];n.bufferSubData(d,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}class Ki extends Wt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const r=e/2,o=t/2,l=Math.floor(i),c=Math.floor(a),d=l+1,p=c+1,u=e/l,h=t/c,_=[],x=[],v=[],f=[];for(let m=0;m<p;m++){const S=m*h-o;for(let b=0;b<d;b++){const M=b*u-r;x.push(M,-S,0),v.push(0,0,1),f.push(b/l),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<l;S++){const b=S+d*m,M=S+d*(m+1),N=S+1+d*(m+1),A=S+1+d*m;_.push(b,M,A),_.push(M,N,A)}this.setIndex(_),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.width,e.height,e.widthSegments,e.heightSegments)}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,e_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,d_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,u_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,__=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,S_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:$f,alphamap_pars_fragment:Yf,alphatest_fragment:Kf,alphatest_pars_fragment:Zf,aomap_fragment:Jf,aomap_pars_fragment:Qf,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:ap,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:dp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:gp,displacementmap_pars_vertex:xp,displacementmap_vertex:vp,emissivemap_fragment:bp,emissivemap_pars_fragment:yp,colorspace_fragment:Mp,colorspace_pars_fragment:Sp,envmap_fragment:Ep,envmap_common_pars_fragment:wp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:kp,envmap_vertex:Np,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Ip,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Up,lights_pars_begin:Op,lights_toon_fragment:Fp,lights_toon_pars_fragment:zp,lights_phong_fragment:Bp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:em,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:am,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:dm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:vm,packing:bm,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:Sm,dithering_pars_fragment:Em,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Nm,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Im,specularmap_fragment:jm,specularmap_pars_fragment:Um,tonemapping_fragment:Om,tonemapping_pars_fragment:km,transmission_fragment:Fm,transmission_pars_fragment:zm,uv_pars_fragment:Bm,uv_pars_vertex:Hm,uv_vertex:Gm,worldpos_vertex:Vm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:$m,cube_vert:Ym,cube_frag:Km,depth_vert:Zm,depth_frag:Jm,distanceRGBA_vert:Qm,distanceRGBA_frag:e_,equirect_vert:t_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:a_,meshbasic_frag:r_,meshlambert_vert:o_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:d_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:__,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:v_,points_frag:b_,shadow_vert:y_,shadow_frag:M_,sprite_vert:S_,sprite_frag:E_},pe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},cn={basic:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Dt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Dt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Dt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Dt([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Dt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Dt([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Dt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Dt([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Dt([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Dt([pe.lights,pe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};cn.physical={uniforms:Dt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const ks={r:0,b:0,g:0},$n=new hn,w_=new ut;function T_(n,e,t,i,a,r,o){const l=new Pe(0);let c=r===!0?0:1,d,p,u=null,h=0,_=null;function x(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function v(S){let b=!1;const M=x(S);M===null?m(l,c):M&&M.isColor&&(m(M,1),b=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(S,b){const M=x(b);M&&(M.isCubeTexture||M.mapping===ga)?(p===void 0&&(p=new ne(new it(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Xi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(N,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),$n.copy(b.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),p.material.uniforms.envMap.value=M,p.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(w_.makeRotationFromEuler($n)),p.material.toneMapped=st.getTransfer(M.colorSpace)!==ht,(u!==M||h!==M.version||_!==n.toneMapping)&&(p.material.needsUpdate=!0,u=M,h=M.version,_=n.toneMapping),p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new ne(new Ki(2,2),new zn({name:"BackgroundMaterial",uniforms:Xi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=st.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||_!==n.toneMapping)&&(d.material.needsUpdate=!0,u=M,h=M.version,_=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null))}function m(S,b){S.getRGB(ks,dd(n)),i.buffers.color.setClear(ks.r,ks.g,ks.b,b,o)}return{getClearColor:function(){return l},setClearColor:function(S,b=1){l.set(S),c=b,m(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(l,c)},render:v,addToRenderList:f}}function A_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=h(null);let r=a,o=!1;function l(g,E,P,z,X){let W=!1;const F=u(z,P,E);r!==F&&(r=F,d(r.object)),W=_(g,z,P,X),W&&x(g,z,P,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(g,E,P,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function d(g){return n.bindVertexArray(g)}function p(g){return n.deleteVertexArray(g)}function u(g,E,P){const z=P.wireframe===!0;let X=i[g.id];X===void 0&&(X={},i[g.id]=X);let W=X[E.id];W===void 0&&(W={},X[E.id]=W);let F=W[z];return F===void 0&&(F=h(c()),W[z]=F),F}function h(g){const E=[],P=[],z=[];for(let X=0;X<t;X++)E[X]=0,P[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:z,object:g,attributes:{},index:null}}function _(g,E,P,z){const X=r.attributes,W=E.attributes;let F=0;const Q=P.getAttributes();for(const B in Q)if(Q[B].location>=0){const me=X[B];let Se=W[B];if(Se===void 0&&(B==="instanceMatrix"&&g.instanceMatrix&&(Se=g.instanceMatrix),B==="instanceColor"&&g.instanceColor&&(Se=g.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function x(g,E,P,z){const X={},W=E.attributes;let F=0;const Q=P.getAttributes();for(const B in Q)if(Q[B].location>=0){let me=W[B];me===void 0&&(B==="instanceMatrix"&&g.instanceMatrix&&(me=g.instanceMatrix),B==="instanceColor"&&g.instanceColor&&(me=g.instanceColor));const Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),X[B]=Se,F++}r.attributes=X,r.attributesNum=F,r.index=z}function v(){const g=r.newAttributes;for(let E=0,P=g.length;E<P;E++)g[E]=0}function f(g){m(g,0)}function m(g,E){const P=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;P[g]=1,z[g]===0&&(n.enableVertexAttribArray(g),z[g]=1),X[g]!==E&&(n.vertexAttribDivisor(g,E),X[g]=E)}function S(){const g=r.newAttributes,E=r.enabledAttributes;for(let P=0,z=E.length;P<z;P++)E[P]!==g[P]&&(n.disableVertexAttribArray(P),E[P]=0)}function b(g,E,P,z,X,W,F){F===!0?n.vertexAttribIPointer(g,E,P,X,W):n.vertexAttribPointer(g,E,P,z,X,W)}function M(g,E,P,z){v();const X=z.attributes,W=P.getAttributes(),F=E.defaultAttributeValues;for(const Q in W){const B=W[Q];if(B.location>=0){let oe=X[Q];if(oe===void 0&&(Q==="instanceMatrix"&&g.instanceMatrix&&(oe=g.instanceMatrix),Q==="instanceColor"&&g.instanceColor&&(oe=g.instanceColor)),oe!==void 0){const me=oe.normalized,Se=oe.itemSize,he=e.get(oe);if(he===void 0)continue;const ue=he.buffer,$=he.type,te=he.bytesPerElement,de=$===n.INT||$===n.UNSIGNED_INT||oe.gpuType===xo;if(oe.isInterleavedBufferAttribute){const fe=oe.data,Ce=fe.stride,Ie=oe.offset;if(fe.isInstancedInterleavedBuffer){for(let He=0;He<B.locationSize;He++)m(B.location+He,fe.meshPerAttribute);g.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let He=0;He<B.locationSize;He++)f(B.location+He);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let He=0;He<B.locationSize;He++)b(B.location+He,Se/B.locationSize,$,me,Ce*te,(Ie+Se/B.locationSize*He)*te,de)}else{if(oe.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe,oe.meshPerAttribute);g.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<B.locationSize;fe++)f(B.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let fe=0;fe<B.locationSize;fe++)b(B.location+fe,Se/B.locationSize,$,me,Se*te,Se/B.locationSize*fe*te,de)}}else if(F!==void 0){const me=F[Q];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(B.location,me);break;case 3:n.vertexAttrib3fv(B.location,me);break;case 4:n.vertexAttrib4fv(B.location,me);break;default:n.vertexAttrib1fv(B.location,me)}}}}S()}function N(){R();for(const g in i){const E=i[g];for(const P in E){const z=E[P];for(const X in z)p(z[X].object),delete z[X];delete E[P]}delete i[g]}}function A(g){if(i[g.id]===void 0)return;const E=i[g.id];for(const P in E){const z=E[P];for(const X in z)p(z[X].object),delete z[X];delete E[P]}delete i[g.id]}function C(g){for(const E in i){const P=i[E];if(P[g.id]===void 0)continue;const z=P[g.id];for(const X in z)p(z[X].object),delete z[X];delete P[g.id]}}function R(){k(),o=!0,r!==a&&(r=a,d(r.object))}function k(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:R,resetDefaultState:k,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:f,disableUnusedAttributes:S}}function N_(n,e,t){let i;function a(d){i=d}function r(d,p){n.drawArrays(i,d,p),t.update(p,i,1)}function o(d,p,u){u!==0&&(n.drawArraysInstanced(i,d,p,u),t.update(p,i,u))}function l(d,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,p,0,u);let _=0;for(let x=0;x<u;x++)_+=p[x];t.update(_,i,1)}function c(d,p,u,h){if(u===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<d.length;x++)o(d[x],p[x],h[x]);else{_.multiDrawArraysInstancedWEBGL(i,d,0,p,0,h,0,u);let x=0;for(let v=0;v<u;v++)x+=p[v];for(let v=0;v<h.length;v++)t.update(x,i,h[v])}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function C_(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(C){return!(C!==rn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){const R=C===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==yn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vn&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const p=c(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){const C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:_,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:N,maxSamples:A}}function R_(n){const e=this;let t=null,i=0,a=!1,r=!1;const o=new Cn,l=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const _=u.length!==0||h||i!==0||a;return a=h,i=u.length,_},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=p(u,h,0)},this.setState=function(u,h,_){const x=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!a||x===null||x.length===0||r&&!f)r?p(null):d();else{const S=r?0:i,b=S*4;let M=m.clippingState||null;c.value=M,M=p(x,h,b,_);for(let N=0;N!==b;++N)M[N]=t[N];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(u,h,_,x){const v=u!==null?u.length:0;let f=null;if(v!==0){if(f=c.value,x!==!0||f===null){const m=_+v*4,S=h.matrixWorldInverse;l.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,M=_;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(S,l),o.normal.toArray(f,M),f[M+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function P_(n){let e=new WeakMap;function t(o,l){return l===Dr?o.mapping=Hi:l===Ir&&(o.mapping=Gi),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===Dr||l===Ir)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new Hf(c.height);return d.fromEquirectangularTexture(n,o),e.set(o,d),o.addEventListener("dispose",a),t(d.texture,o.mapping)}else return null}}return o}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class pd extends hd{constructor(e=-1,t=1,i=1,a=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=i-e,o=i+e,l=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Pi=4,Cl=[.125,.215,.35,.446,.526,.582],Jn=20,ir=new pd,Rl=new Pe;let sr=null,ar=0,rr=0,or=!1;const Kn=(1+Math.sqrt(5))/2,bi=1/Kn,Pl=[new I(-Kn,bi,0),new I(Kn,bi,0),new I(-bi,0,Kn),new I(bi,0,Kn),new I(0,Kn,-bi),new I(0,Kn,bi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class uo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){sr=this._renderer.getRenderTarget(),ar=this._renderer.getActiveCubeFace(),rr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sr,ar,rr),this._renderer.xr.enabled=or,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sr=this._renderer.getRenderTarget(),ar=this._renderer.getActiveCubeFace(),rr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:ps,format:rn,colorSpace:Bn,depthBuffer:!1},a=Ll(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(r)),this._blurMaterial=D_(r,e,t)}return a}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,ir)}_sceneToCubeUV(e,t,i,a){const l=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,h=p.toneMapping;p.getClearColor(Rl),p.toneMapping=jn,p.autoClear=!1;const _=new ti({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),x=new ne(new it,_);let v=!1;const f=e.background;f?f.isColor&&(_.color.copy(f),e.background=null,v=!0):(_.color.copy(Rl),v=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(l.up.set(0,c[m],0),l.lookAt(d[m],0,0)):S===1?(l.up.set(0,0,c[m]),l.lookAt(0,d[m],0)):(l.up.set(0,c[m],0),l.lookAt(0,0,d[m]));const b=this._cubeSize;Fs(a,S*b,m>2?b:0,b,b),p.setRenderTarget(a),v&&p.render(x,l),p.render(e,l)}x.geometry.dispose(),x.material.dispose(),p.toneMapping=h,p.autoClear=u,e.background=f}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===Hi||e.mapping===Gi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());const r=a?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;const c=this._cubeSize;Fs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ir)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Pl[(a-r-1)%Pl.length];this._blur(e,r-1,r,o,l)}t.autoClear=i}_blur(e,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,a,"latitudinal",r),this._halfBlur(o,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,o,l){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,u=new ne(this._lodPlanes[a],d),h=d.uniforms,_=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Jn-1),v=r/x,f=isFinite(r)?1+Math.floor(p*v):Jn;f>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Jn}`);const m=[];let S=0;for(let C=0;C<Jn;++C){const R=C/v,k=Math.exp(-R*R/2);m.push(k),C===0?S+=k:C<f&&(S+=2*k)}for(let C=0;C<m.length;C++)m[C]=m[C]/S;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=m,h.latitudinal.value=o==="latitudinal",l&&(h.poleAxis.value=l);const{_lodMax:b}=this;h.dTheta.value=x,h.mipInt.value=b-i;const M=this._sizeLods[a],N=3*M*(a>b-Pi?a-b+Pi:0),A=4*(this._cubeSize-M);Fs(t,N,A,3*M,2*M),c.setRenderTarget(t),c.render(u,ir)}}function L_(n){const e=[],t=[],i=[];let a=n;const r=n-Pi+1+Cl.length;for(let o=0;o<r;o++){const l=Math.pow(2,a);t.push(l);let c=1/l;o>n-Pi?c=Cl[o-n+Pi-1]:o===0&&(c=0),i.push(c);const d=1/(l-2),p=-d,u=1+d,h=[p,p,u,p,u,u,p,p,u,u,p,u],_=6,x=6,v=3,f=2,m=1,S=new Float32Array(v*x*_),b=new Float32Array(f*x*_),M=new Float32Array(m*x*_);for(let A=0;A<_;A++){const C=A%3*2/3-1,R=A>2?0:-1,k=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];S.set(k,v*x*A),b.set(h,f*x*A);const g=[A,A,A,A,A,A];M.set(g,m*x*A)}const N=new Wt;N.setAttribute("position",new on(S,v)),N.setAttribute("uv",new on(b,f)),N.setAttribute("faceIndex",new on(M,m)),e.push(N),a>Pi&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ll(n,e,t){const i=new ii(n,e,t);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fs(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function D_(n,e,t){const i=new Float32Array(Jn),a=new I(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Dl(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Il(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Co(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function I_(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const c=l.mapping,d=c===Dr||c===Ir,p=c===Hi||c===Gi;if(d||p){let u=e.get(l);const h=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==h)return t===null&&(t=new uo(n)),u=d?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{const _=l.image;return d&&_&&_.height>0||p&&_&&a(_)?(t===null&&(t=new uo(n)),u=d?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function a(l){let c=0;const d=6;for(let p=0;p<d;p++)l[p]!==void 0&&c++;return c===d}function r(l){const c=l.target;c.removeEventListener("dispose",r);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function j_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&sa("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function U_(n,e,t,i){const a={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);for(const x in h.morphAttributes){const v=h.morphAttributes[x];for(let f=0,m=v.length;f<m;f++)e.remove(v[f])}h.removeEventListener("dispose",o),delete a[h.id];const _=r.get(h);_&&(e.remove(_),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(u,h){return a[h.id]===!0||(h.addEventListener("dispose",o),a[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const x in h)e.update(h[x],n.ARRAY_BUFFER);const _=u.morphAttributes;for(const x in _){const v=_[x];for(let f=0,m=v.length;f<m;f++)e.update(v[f],n.ARRAY_BUFFER)}}function d(u){const h=[],_=u.index,x=u.attributes.position;let v=0;if(_!==null){const S=_.array;v=_.version;for(let b=0,M=S.length;b<M;b+=3){const N=S[b+0],A=S[b+1],C=S[b+2];h.push(N,A,A,C,C,N)}}else if(x!==void 0){const S=x.array;v=x.version;for(let b=0,M=S.length/3-1;b<M;b+=3){const N=b+0,A=b+1,C=b+2;h.push(N,A,A,C,C,N)}}else return;const f=new(sd(h)?cd:ld)(h,1);f.version=v;const m=r.get(u);m&&e.remove(m),r.set(u,f)}function p(u){const h=r.get(u);if(h){const _=u.index;_!==null&&h.version<_.version&&d(u)}else d(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:p}}function O_(n,e,t){let i;function a(h){i=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function c(h,_){n.drawElements(i,_,r,h*o),t.update(_,i,1)}function d(h,_,x){x!==0&&(n.drawElementsInstanced(i,_,r,h*o,x),t.update(_,i,x))}function p(h,_,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,h,0,x);let f=0;for(let m=0;m<x;m++)f+=_[m];t.update(f,i,1)}function u(h,_,x,v){if(x===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)d(h[m]/o,_[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(i,_,0,r,h,0,v,0,x);let m=0;for(let S=0;S<x;S++)m+=_[S];for(let S=0;S<v.length;S++)t.update(m,i,v[S])}}this.setMode=a,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=u}function k_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function F_(n,e,t){const i=new WeakMap,a=new lt;function r(o,l,c){const d=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=p!==void 0?p.length:0;let h=i.get(l);if(h===void 0||h.count!==u){let k=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();const _=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let b=0;_===!0&&(b=1),x===!0&&(b=2),v===!0&&(b=3);let M=l.attributes.position.count*b,N=1;M>e.maxTextureSize&&(N=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*N*4*u),C=new rd(A,M,N,u);C.type=vn,C.needsUpdate=!0;const R=b*4;for(let g=0;g<u;g++){const E=f[g],P=m[g],z=S[g],X=M*N*4*g;for(let W=0;W<E.count;W++){const F=W*R;_===!0&&(a.fromBufferAttribute(E,W),A[X+F+0]=a.x,A[X+F+1]=a.y,A[X+F+2]=a.z,A[X+F+3]=0),x===!0&&(a.fromBufferAttribute(P,W),A[X+F+4]=a.x,A[X+F+5]=a.y,A[X+F+6]=a.z,A[X+F+7]=0),v===!0&&(a.fromBufferAttribute(z,W),A[X+F+8]=a.x,A[X+F+9]=a.y,A[X+F+10]=a.z,A[X+F+11]=z.itemSize===4?a.w:1)}}h={count:u,texture:C,size:new Le(M,N)},i.set(l,h),l.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let v=0;v<d.length;v++)_+=d[v];const x=l.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function z_(n,e,t,i){let a=new WeakMap;function r(c){const d=i.render.frame,p=c.geometry,u=e.get(c,p);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;a.get(h)!==d&&(h.update(),a.set(h,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}class md extends jt{constructor(e,t,i,a,r,o,l,c,d,p=Ui){if(p!==Ui&&p!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===Ui&&(i=ni),i===void 0&&p===Wi&&(i=Vi),super(null,a,r,o,l,c,p,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Kt,this.minFilter=c!==void 0?c:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _d=new jt,jl=new md(1,1),gd=new rd,xd=new Tf,vd=new ud,Ul=[],Ol=[],kl=new Float32Array(16),Fl=new Float32Array(9),zl=new Float32Array(4);function Zi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let r=Ul[a];if(r===void 0&&(r=new Float32Array(a),Ul[a]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function va(n,e){let t=Ol[e];t===void 0&&(t=new Int32Array(e),Ol[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function B_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function H_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2fv(this.addr,e),Mt(t,e)}}function G_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;n.uniform3fv(this.addr,e),Mt(t,e)}}function V_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4fv(this.addr,e),Mt(t,e)}}function W_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;zl.set(i),n.uniformMatrix2fv(this.addr,!1,zl),Mt(t,i)}}function X_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;Fl.set(i),n.uniformMatrix3fv(this.addr,!1,Fl),Mt(t,i)}}function q_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,i))return;kl.set(i),n.uniformMatrix4fv(this.addr,!1,kl),Mt(t,i)}}function $_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2iv(this.addr,e),Mt(t,e)}}function K_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3iv(this.addr,e),Mt(t,e)}}function Z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4iv(this.addr,e),Mt(t,e)}}function J_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2uiv(this.addr,e),Mt(t,e)}}function eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3uiv(this.addr,e),Mt(t,e)}}function tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4uiv(this.addr,e),Mt(t,e)}}function ng(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(jl.compareFunction=id,r=jl):r=_d,t.setTexture2D(e||r,a)}function ig(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||xd,a)}function sg(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||vd,a)}function ag(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||gd,a)}function rg(n){switch(n){case 5126:return B_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return $_;case 35667:case 35671:return Y_;case 35668:case 35672:return K_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return Q_;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return ag}}function og(n,e){n.uniform1fv(this.addr,e)}function lg(n,e){const t=Zi(e,this.size,2);n.uniform2fv(this.addr,t)}function cg(n,e){const t=Zi(e,this.size,3);n.uniform3fv(this.addr,t)}function dg(n,e){const t=Zi(e,this.size,4);n.uniform4fv(this.addr,t)}function hg(n,e){const t=Zi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ug(n,e){const t=Zi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fg(n,e){const t=Zi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pg(n,e){n.uniform1iv(this.addr,e)}function mg(n,e){n.uniform2iv(this.addr,e)}function _g(n,e){n.uniform3iv(this.addr,e)}function gg(n,e){n.uniform4iv(this.addr,e)}function xg(n,e){n.uniform1uiv(this.addr,e)}function vg(n,e){n.uniform2uiv(this.addr,e)}function bg(n,e){n.uniform3uiv(this.addr,e)}function yg(n,e){n.uniform4uiv(this.addr,e)}function Mg(n,e,t){const i=this.cache,a=e.length,r=va(t,a);yt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let o=0;o!==a;++o)t.setTexture2D(e[o]||_d,r[o])}function Sg(n,e,t){const i=this.cache,a=e.length,r=va(t,a);yt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||xd,r[o])}function Eg(n,e,t){const i=this.cache,a=e.length,r=va(t,a);yt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||vd,r[o])}function wg(n,e,t){const i=this.cache,a=e.length,r=va(t,a);yt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||gd,r[o])}function Tg(n){switch(n){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return dg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return _g;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return vg;case 36295:return bg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return wg}}class Ag{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rg(t.type)}}class Ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tg(t.type)}}class Cg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const l=a[r];l.setValue(e,t[l.id],i)}}}const lr=/(\w+)(\])?(\[|\.)?/g;function Bl(n,e){n.seq.push(e),n.map[e.id]=e}function Rg(n,e,t){const i=n.name,a=i.length;for(lr.lastIndex=0;;){const r=lr.exec(i),o=lr.lastIndex;let l=r[1];const c=r[2]==="]",d=r[3];if(c&&(l=l|0),d===void 0||d==="["&&o+2===a){Bl(t,d===void 0?new Ag(l,n,e):new Ng(l,n,e));break}else{let u=t.map[l];u===void 0&&(u=new Cg(l),Bl(t,u)),t=u}}}class aa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=e.getActiveUniform(t,a),o=e.getUniformLocation(t,r.name);Rg(r,o,this)}}setValue(e,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,o=t.length;r!==o;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,r=e.length;a!==r;++a){const o=e[a];o.id in t&&i.push(o)}return i}}function Hl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Pg=37297;let Lg=0;function Dg(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=a;o<r;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}function Ig(n){const e=st.getPrimaries(st.workingColorSpace),t=st.getPrimaries(n);let i;switch(e===t?i="":e===da&&t===ca?i="LinearDisplayP3ToLinearSRGB":e===ca&&t===da&&(i="LinearSRGBToLinearDisplayP3"),n){case Bn:case xa:return[i,"LinearTransferOETF"];case nn:case Eo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Gl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Dg(n.getShaderSource(e),o)}else return a}function jg(n,e){const t=Ig(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ug(n,e){let t;switch(e){case Zu:t="Linear";break;case Ju:t="Reinhard";break;case Qu:t="Cineon";break;case Vc:t="ACESFilmic";break;case tf:t="AgX";break;case nf:t="Neutral";break;case ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zs=new I;function Og(){st.getLuminanceCoefficients(zs);const n=zs.x.toFixed(4),e=zs.y.toFixed(4),t=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Fg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=n.getActiveAttrib(e,a),o=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function ls(n){return n!==""}function Vl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(n){return n.replace(Bg,Gg)}const Hg=new Map;function Gg(n,e){let t=Ve[e];if(t===void 0){const i=Hg.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fo(t)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(n){return n.replace(Vg,Wg)}function Wg(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ql(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function qg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hi:case Gi:e="ENVMAP_TYPE_CUBE";break;case ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $g(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function Yg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gc:e="ENVMAP_BLENDING_MULTIPLY";break;case Yu:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function Kg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Zg(n,e,t,i){const a=n.getContext(),r=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=Xg(t),d=qg(t),p=$g(t),u=Yg(t),h=Kg(t),_=kg(t),x=Fg(r),v=a.createProgram();let f,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ls).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ls).join(`
`),m.length>0&&(m+=`
`)):(f=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),m=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==jn?Ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),Og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),o=fo(o),o=Vl(o,t),o=Wl(o,t),l=fo(l),l=Vl(l,t),l=Wl(l,t),o=Xl(o),l=Xl(l),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=S+f+o,M=S+m+l,N=Hl(a,a.VERTEX_SHADER,b),A=Hl(a,a.FRAGMENT_SHADER,M);a.attachShader(v,N),a.attachShader(v,A),t.index0AttributeName!==void 0?a.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function C(E){if(n.debug.checkShaderErrors){const P=a.getProgramInfoLog(v).trim(),z=a.getShaderInfoLog(N).trim(),X=a.getShaderInfoLog(A).trim();let W=!0,F=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,v,N,A);else{const Q=Gl(a,N,"vertex"),B=Gl(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+Q+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(z===""||X==="")&&(F=!1);F&&(E.diagnostics={runnable:W,programLog:P,vertexShader:{log:z,prefix:f},fragmentShader:{log:X,prefix:m}})}a.deleteShader(N),a.deleteShader(A),R=new aa(a,v),k=zg(a,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let k;this.getAttributes=function(){return k===void 0&&C(this),k};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=a.getProgramParameter(v,Pg)),g},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=A,this}let Jg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ex(e),t.set(e,i)),i}}class ex{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}}function tx(n,e,t,i,a,r,o){const l=new Ao,c=new Qg,d=new Set,p=[],u=a.logarithmicDepthBuffer,h=a.reverseDepthBuffer,_=a.vertexTextures;let x=a.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return d.add(g),g===0?"uv":`uv${g}`}function m(g,E,P,z,X){const W=z.fog,F=X.geometry,Q=g.isMeshStandardMaterial?z.environment:null,B=(g.isMeshStandardMaterial?t:e).get(g.envMap||Q),oe=B&&B.mapping===ga?B.image.height:null,me=v[g.type];g.precision!==null&&(x=a.getMaxPrecision(g.precision),x!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",x,"instead."));const Se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=Se!==void 0?Se.length:0;let ue=0;F.morphAttributes.position!==void 0&&(ue=1),F.morphAttributes.normal!==void 0&&(ue=2),F.morphAttributes.color!==void 0&&(ue=3);let $,te,de,fe;if(me){const Ot=cn[me];$=Ot.vertexShader,te=Ot.fragmentShader}else $=g.vertexShader,te=g.fragmentShader,c.update(g),de=c.getVertexShaderID(g),fe=c.getFragmentShaderID(g);const Ce=n.getRenderTarget(),Ie=X.isInstancedMesh===!0,He=X.isBatchedMesh===!0,Je=!!g.map,qe=!!g.matcap,L=!!B,Nt=!!g.aoMap,$e=!!g.lightMap,Ye=!!g.bumpMap,K=!!g.normalMap,V=!!g.displacementMap,ae=!!g.emissiveMap,T=!!g.metalnessMap,y=!!g.roughnessMap,D=g.anisotropy>0,G=g.clearcoat>0,ee=g.dispersion>0,Z=g.iridescence>0,_e=g.sheen>0,le=g.transmission>0,be=D&&!!g.anisotropyMap,Qe=G&&!!g.clearcoatMap,re=G&&!!g.clearcoatNormalMap,we=G&&!!g.clearcoatRoughnessMap,Fe=Z&&!!g.iridescenceMap,ze=Z&&!!g.iridescenceThicknessMap,Te=_e&&!!g.sheenColorMap,Ke=_e&&!!g.sheenRoughnessMap,Ge=!!g.specularMap,ct=!!g.specularColorMap,j=!!g.specularIntensityMap,ye=le&&!!g.transmissionMap,J=le&&!!g.thicknessMap,ie=!!g.gradientMap,xe=!!g.alphaMap,Me=g.alphaTest>0,Ze=!!g.alphaHash,gt=!!g.extensions;let Ut=jn;g.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(Ut=n.toneMapping);const et={shaderID:me,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:te,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:fe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:x,batching:He,batchingColor:He&&X._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&X.instanceColor!==null,instancingMorph:Ie&&X.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Bn,alphaToCoverage:!!g.alphaToCoverage,map:Je,matcap:qe,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:oe,aoMap:Nt,lightMap:$e,bumpMap:Ye,normalMap:K,displacementMap:_&&V,emissiveMap:ae,normalMapObjectSpace:K&&g.normalMapType===of,normalMapTangentSpace:K&&g.normalMapType===nd,metalnessMap:T,roughnessMap:y,anisotropy:D,anisotropyMap:be,clearcoat:G,clearcoatMap:Qe,clearcoatNormalMap:re,clearcoatRoughnessMap:we,dispersion:ee,iridescence:Z,iridescenceMap:Fe,iridescenceThicknessMap:ze,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ke,specularMap:Ge,specularColorMap:ct,specularIntensityMap:j,transmission:le,transmissionMap:ye,thicknessMap:J,gradientMap:ie,opaque:g.transparent===!1&&g.blending===ji&&g.alphaToCoverage===!1,alphaMap:xe,alphaTest:Me,alphaHash:Ze,combine:g.combine,mapUv:Je&&f(g.map.channel),aoMapUv:Nt&&f(g.aoMap.channel),lightMapUv:$e&&f(g.lightMap.channel),bumpMapUv:Ye&&f(g.bumpMap.channel),normalMapUv:K&&f(g.normalMap.channel),displacementMapUv:V&&f(g.displacementMap.channel),emissiveMapUv:ae&&f(g.emissiveMap.channel),metalnessMapUv:T&&f(g.metalnessMap.channel),roughnessMapUv:y&&f(g.roughnessMap.channel),anisotropyMapUv:be&&f(g.anisotropyMap.channel),clearcoatMapUv:Qe&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:re&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&f(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&f(g.sheenRoughnessMap.channel),specularMapUv:Ge&&f(g.specularMap.channel),specularColorMapUv:ct&&f(g.specularColorMap.channel),specularIntensityMapUv:j&&f(g.specularIntensityMap.channel),transmissionMapUv:ye&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:xe&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(K||D),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!F.attributes.uv&&(Je||xe),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:X.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Je&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===sn,flipSided:g.side===It,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:gt&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&g.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return et.vertexUv1s=d.has(1),et.vertexUv2s=d.has(2),et.vertexUv3s=d.has(3),d.clear(),et}function S(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)E.push(P),E.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(b(E,g),M(E,g),E.push(n.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function b(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapCubeUVHeight),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.morphAttributeCount),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function M(g,E){l.disableAll(),E.supportsVertexTextures&&l.enable(0),E.instancing&&l.enable(1),E.instancingColor&&l.enable(2),E.instancingMorph&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),E.dispersion&&l.enable(20),E.batchingColor&&l.enable(21),g.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reverseDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.alphaToCoverage&&l.enable(20),g.push(l.mask)}function N(g){const E=v[g.type];let P;if(E){const z=cn[E];P=kf.clone(z.uniforms)}else P=g.uniforms;return P}function A(g,E){let P;for(let z=0,X=p.length;z<X;z++){const W=p[z];if(W.cacheKey===E){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Zg(n,E,g,r),p.push(P)),P}function C(g){if(--g.usedTimes===0){const E=p.indexOf(g);p[E]=p[p.length-1],p.pop(),g.destroy()}}function R(g){c.remove(g)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:N,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:p,dispose:k}}function nx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function a(o,l,c){n.get(o)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $l(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yl(){const n=[];let e=0;const t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function o(u,h,_,x,v,f){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:_,groupOrder:x,renderOrder:u.renderOrder,z:v,group:f},n[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=_,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=v,m.group=f),e++,m}function l(u,h,_,x,v,f){const m=o(u,h,_,x,v,f);_.transmission>0?i.push(m):_.transparent===!0?a.push(m):t.push(m)}function c(u,h,_,x,v,f){const m=o(u,h,_,x,v,f);_.transmission>0?i.unshift(m):_.transparent===!0?a.unshift(m):t.unshift(m)}function d(u,h){t.length>1&&t.sort(u||ix),i.length>1&&i.sort(h||$l),a.length>1&&a.sort(h||$l)}function p(){for(let u=e,h=n.length;u<h;u++){const _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:p,sort:d}}function sx(){let n=new WeakMap;function e(i,a){const r=n.get(i);let o;return r===void 0?(o=new Yl,n.set(i,[o])):a>=r.length?(o=new Yl,r.push(o)):o=r[a],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ax(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function rx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ox=0;function lx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cx(n){const e=new ax,t=rx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new I);const a=new I,r=new ut,o=new ut;function l(d){let p=0,u=0,h=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let _=0,x=0,v=0,f=0,m=0,S=0,b=0,M=0,N=0,A=0,C=0;d.sort(lx);for(let k=0,g=d.length;k<g;k++){const E=d[k],P=E.color,z=E.intensity,X=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)p+=P.r*z,u+=P.g*z,h+=P.b*z;else if(E.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(E.sh.coefficients[F],z);C++}else if(E.isDirectionalLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Q=E.shadow,B=t.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,i.directionalShadow[_]=B,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=E.shadow.matrix,S++}i.directional[_]=F,_++}else if(E.isSpotLight){const F=e.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(P).multiplyScalar(z),F.distance=X,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,i.spot[v]=F;const Q=E.shadow;if(E.map&&(i.spotLightMap[N]=E.map,N++,Q.updateMatrices(E),E.castShadow&&A++),i.spotLightMatrix[v]=Q.matrix,E.castShadow){const B=t.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=W,M++}v++}else if(E.isRectAreaLight){const F=e.get(E);F.color.copy(P).multiplyScalar(z),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),i.rectArea[f]=F,f++}else if(E.isPointLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){const Q=E.shadow,B=t.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,i.pointShadow[x]=B,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=E.shadow.matrix,b++}i.point[x]=F,x++}else if(E.isHemisphereLight){const F=e.get(E);F.skyColor.copy(E.color).multiplyScalar(z),F.groundColor.copy(E.groundColor).multiplyScalar(z),i.hemi[m]=F,m++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=u,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==_||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==f||R.hemiLength!==m||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==N||R.numLightProbes!==C)&&(i.directional.length=_,i.spot.length=v,i.rectArea.length=f,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+N-A,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,R.directionalLength=_,R.pointLength=x,R.spotLength=v,R.rectAreaLength=f,R.hemiLength=m,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=N,R.numLightProbes=C,i.version=ox++)}function c(d,p){let u=0,h=0,_=0,x=0,v=0;const f=p.matrixWorldInverse;for(let m=0,S=d.length;m<S;m++){const b=d[m];if(b.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(f),u++}else if(b.isSpotLight){const M=i.spot[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(f),_++}else if(b.isRectAreaLight){const M=i.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(b.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),h++}else if(b.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(f),v++}}}return{setup:l,setupView:c,state:i}}function Kl(n){const e=new cx(n),t=[],i=[];function a(p){d.camera=p,t.length=0,i.length=0}function r(p){t.push(p)}function o(p){i.push(p)}function l(){e.setup(t)}function c(p){e.setupView(t,p)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function dx(n){let e=new WeakMap;function t(a,r=0){const o=e.get(a);let l;return o===void 0?(l=new Kl(n),e.set(a,[l])):r>=o.length?(l=new Kl(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}class hx extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ux extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mx(n,e,t){let i=new No;const a=new Le,r=new Le,o=new lt,l=new hx({depthPacking:rf}),c=new ux,d={},p=t.maxTextureSize,u={[Fn]:It,[It]:Fn,[sn]:sn},h=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:fx,fragmentShader:px}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const x=new Wt;x.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ne(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let m=this.type;this.render=function(A,C,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const k=n.getRenderTarget(),g=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),P=n.state;P.setBlending(In),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const z=m!==xn&&this.type===xn,X=m===xn&&this.type!==xn;for(let W=0,F=A.length;W<F;W++){const Q=A[W],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const oe=B.getFrameExtents();if(a.multiply(oe),r.copy(B.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(r.x=Math.floor(p/oe.x),a.x=r.x*oe.x,B.mapSize.x=r.x),a.y>p&&(r.y=Math.floor(p/oe.y),a.y=r.y*oe.y,B.mapSize.y=r.y)),B.map===null||z===!0||X===!0){const Se=this.type!==xn?{minFilter:Kt,magFilter:Kt}:{};B.map!==null&&B.map.dispose(),B.map=new ii(a.x,a.y,Se),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const me=B.getViewportCount();for(let Se=0;Se<me;Se++){const he=B.getViewport(Se);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),P.viewport(o),B.updateMatrices(Q,Se),i=B.getFrustum(),M(C,R,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===xn&&S(B,R),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(k,g,E)};function S(A,C){const R=e.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ii(a.x,a.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,R,h,v,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value=A.mapSize,_.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,R,_,v,null)}function b(A,C,R,k){let g=null;const E=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)g=E;else if(g=R.isPointLight===!0?c:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const P=g.uuid,z=C.uuid;let X=d[P];X===void 0&&(X={},d[P]=X);let W=X[z];W===void 0&&(W=g.clone(),X[z]=W,C.addEventListener("dispose",N)),g=W}if(g.visible=C.visible,g.wireframe=C.wireframe,k===xn?g.side=C.shadowSide!==null?C.shadowSide:C.side:g.side=C.shadowSide!==null?C.shadowSide:u[C.side],g.alphaMap=C.alphaMap,g.alphaTest=C.alphaTest,g.map=C.map,g.clipShadows=C.clipShadows,g.clippingPlanes=C.clippingPlanes,g.clipIntersection=C.clipIntersection,g.displacementMap=C.displacementMap,g.displacementScale=C.displacementScale,g.displacementBias=C.displacementBias,g.wireframeLinewidth=C.wireframeLinewidth,g.linewidth=C.linewidth,R.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const P=n.properties.get(g);P.light=R}return g}function M(A,C,R,k,g){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&g===xn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const z=e.update(A),X=A.material;if(Array.isArray(X)){const W=z.groups;for(let F=0,Q=W.length;F<Q;F++){const B=W[F],oe=X[B.materialIndex];if(oe&&oe.visible){const me=b(A,oe,k,g);A.onBeforeShadow(n,A,C,R,z,me,B),n.renderBufferDirect(R,null,z,me,A,B),A.onAfterShadow(n,A,C,R,z,me,B)}}}else if(X.visible){const W=b(A,X,k,g);A.onBeforeShadow(n,A,C,R,z,W,null),n.renderBufferDirect(R,null,z,W,A,null),A.onAfterShadow(n,A,C,R,z,W,null)}}const P=A.children;for(let z=0,X=P.length;z<X;z++)M(P[z],C,R,k,g)}function N(A){A.target.removeEventListener("dispose",N);for(const R in d){const k=d[R],g=A.target.uuid;g in k&&(k[g].dispose(),delete k[g])}}}const _x={[Tr]:Ar,[Nr]:Pr,[Cr]:Lr,[Bi]:Rr,[Ar]:Tr,[Pr]:Nr,[Lr]:Cr,[Rr]:Bi};function gx(n){function e(){let j=!1;const ye=new lt;let J=null;const ie=new lt(0,0,0,0);return{setMask:function(xe){J!==xe&&!j&&(n.colorMask(xe,xe,xe,xe),J=xe)},setLocked:function(xe){j=xe},setClear:function(xe,Me,Ze,gt,Ut){Ut===!0&&(xe*=gt,Me*=gt,Ze*=gt),ye.set(xe,Me,Ze,gt),ie.equals(ye)===!1&&(n.clearColor(xe,Me,Ze,gt),ie.copy(ye))},reset:function(){j=!1,J=null,ie.set(-1,0,0,0)}}}function t(){let j=!1,ye=!1,J=null,ie=null,xe=null;return{setReversed:function(Me){ye=Me},setTest:function(Me){Me?de(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(Me){J!==Me&&!j&&(n.depthMask(Me),J=Me)},setFunc:function(Me){if(ye&&(Me=_x[Me]),ie!==Me){switch(Me){case Tr:n.depthFunc(n.NEVER);break;case Ar:n.depthFunc(n.ALWAYS);break;case Nr:n.depthFunc(n.LESS);break;case Bi:n.depthFunc(n.LEQUAL);break;case Cr:n.depthFunc(n.EQUAL);break;case Rr:n.depthFunc(n.GEQUAL);break;case Pr:n.depthFunc(n.GREATER);break;case Lr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=Me}},setLocked:function(Me){j=Me},setClear:function(Me){xe!==Me&&(n.clearDepth(Me),xe=Me)},reset:function(){j=!1,J=null,ie=null,xe=null}}}function i(){let j=!1,ye=null,J=null,ie=null,xe=null,Me=null,Ze=null,gt=null,Ut=null;return{setTest:function(et){j||(et?de(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(et){ye!==et&&!j&&(n.stencilMask(et),ye=et)},setFunc:function(et,Ot,un){(J!==et||ie!==Ot||xe!==un)&&(n.stencilFunc(et,Ot,un),J=et,ie=Ot,xe=un)},setOp:function(et,Ot,un){(Me!==et||Ze!==Ot||gt!==un)&&(n.stencilOp(et,Ot,un),Me=et,Ze=Ot,gt=un)},setLocked:function(et){j=et},setClear:function(et){Ut!==et&&(n.clearStencil(et),Ut=et)},reset:function(){j=!1,ye=null,J=null,ie=null,xe=null,Me=null,Ze=null,gt=null,Ut=null}}}const a=new e,r=new t,o=new i,l=new WeakMap,c=new WeakMap;let d={},p={},u=new WeakMap,h=[],_=null,x=!1,v=null,f=null,m=null,S=null,b=null,M=null,N=null,A=new Pe(0,0,0),C=0,R=!1,k=null,g=null,E=null,P=null,z=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,F=0;const Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=F>=1):Q.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=F>=2);let B=null,oe={};const me=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),he=new lt().fromArray(me),ue=new lt().fromArray(Se);function $(j,ye,J,ie){const xe=new Uint8Array(4),Me=n.createTexture();n.bindTexture(j,Me),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<J;Ze++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ye+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Me}const te={};te[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),de(n.DEPTH_TEST),r.setFunc(Bi),$e(!1),Ye(rl),de(n.CULL_FACE),L(In);function de(j){d[j]!==!0&&(n.enable(j),d[j]=!0)}function fe(j){d[j]!==!1&&(n.disable(j),d[j]=!1)}function Ce(j,ye){return p[j]!==ye?(n.bindFramebuffer(j,ye),p[j]=ye,j===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ye),j===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ie(j,ye){let J=h,ie=!1;if(j){J=u.get(ye),J===void 0&&(J=[],u.set(ye,J));const xe=j.textures;if(J.length!==xe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ze=xe.length;Me<Ze;Me++)J[Me]=n.COLOR_ATTACHMENT0+Me;J.length=xe.length,ie=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ie=!0);ie&&n.drawBuffers(J)}function He(j){return _!==j?(n.useProgram(j),_=j,!0):!1}const Je={[Zn]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};Je[Iu]=n.MIN,Je[ju]=n.MAX;const qe={[Uu]:n.ZERO,[Ou]:n.ONE,[ku]:n.SRC_COLOR,[Er]:n.SRC_ALPHA,[Vu]:n.SRC_ALPHA_SATURATE,[Hu]:n.DST_COLOR,[zu]:n.DST_ALPHA,[Fu]:n.ONE_MINUS_SRC_COLOR,[wr]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[Bu]:n.ONE_MINUS_DST_ALPHA,[Wu]:n.CONSTANT_COLOR,[Xu]:n.ONE_MINUS_CONSTANT_COLOR,[qu]:n.CONSTANT_ALPHA,[$u]:n.ONE_MINUS_CONSTANT_ALPHA};function L(j,ye,J,ie,xe,Me,Ze,gt,Ut,et){if(j===In){x===!0&&(fe(n.BLEND),x=!1);return}if(x===!1&&(de(n.BLEND),x=!0),j!==Pu){if(j!==v||et!==R){if((f!==Zn||b!==Zn)&&(n.blendEquation(n.FUNC_ADD),f=Zn,b=Zn),et)switch(j){case ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ol:n.blendFunc(n.ONE,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ol:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}m=null,S=null,M=null,N=null,A.set(0,0,0),C=0,v=j,R=et}return}xe=xe||ye,Me=Me||J,Ze=Ze||ie,(ye!==f||xe!==b)&&(n.blendEquationSeparate(Je[ye],Je[xe]),f=ye,b=xe),(J!==m||ie!==S||Me!==M||Ze!==N)&&(n.blendFuncSeparate(qe[J],qe[ie],qe[Me],qe[Ze]),m=J,S=ie,M=Me,N=Ze),(gt.equals(A)===!1||Ut!==C)&&(n.blendColor(gt.r,gt.g,gt.b,Ut),A.copy(gt),C=Ut),v=j,R=!1}function Nt(j,ye){j.side===sn?fe(n.CULL_FACE):de(n.CULL_FACE);let J=j.side===It;ye&&(J=!J),$e(J),j.blending===ji&&j.transparent===!1?L(In):L(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),a.setMask(j.colorWrite);const ie=j.stencilWrite;o.setTest(ie),ie&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),V(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(j){k!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),k=j)}function Ye(j){j!==Cu?(de(n.CULL_FACE),j!==g&&(j===rl?n.cullFace(n.BACK):j===Ru?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),g=j}function K(j){j!==E&&(W&&n.lineWidth(j),E=j)}function V(j,ye,J){j?(de(n.POLYGON_OFFSET_FILL),(P!==ye||z!==J)&&(n.polygonOffset(ye,J),P=ye,z=J)):fe(n.POLYGON_OFFSET_FILL)}function ae(j){j?de(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function T(j){j===void 0&&(j=n.TEXTURE0+X-1),B!==j&&(n.activeTexture(j),B=j)}function y(j,ye,J){J===void 0&&(B===null?J=n.TEXTURE0+X-1:J=B);let ie=oe[J];ie===void 0&&(ie={type:void 0,texture:void 0},oe[J]=ie),(ie.type!==j||ie.texture!==ye)&&(B!==J&&(n.activeTexture(J),B=J),n.bindTexture(j,ye||te[j]),ie.type=j,ie.texture=ye)}function D(){const j=oe[B];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{n.texSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{n.texImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(j){he.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),he.copy(j))}function Te(j){ue.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),ue.copy(j))}function Ke(j,ye){let J=c.get(ye);J===void 0&&(J=new WeakMap,c.set(ye,J));let ie=J.get(j);ie===void 0&&(ie=n.getUniformBlockIndex(ye,j.name),J.set(j,ie))}function Ge(j,ye){const ie=c.get(ye).get(j);l.get(ye)!==ie&&(n.uniformBlockBinding(ye,ie,j.__bindingPointIndex),l.set(ye,ie))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},B=null,oe={},p={},u=new WeakMap,h=[],_=null,x=!1,v=null,f=null,m=null,S=null,b=null,M=null,N=null,A=new Pe(0,0,0),C=0,R=!1,k=null,g=null,E=null,P=null,z=null,he.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:de,disable:fe,bindFramebuffer:Ce,drawBuffers:Ie,useProgram:He,setBlending:L,setMaterial:Nt,setFlipSided:$e,setCullFace:Ye,setLineWidth:K,setPolygonOffset:V,setScissorTest:ae,activeTexture:T,bindTexture:y,unbindTexture:D,compressedTexImage2D:G,compressedTexImage3D:ee,texImage2D:we,texImage3D:Fe,updateUBOMapping:Ke,uniformBlockBinding:Ge,texStorage2D:Qe,texStorage3D:re,texSubImage2D:Z,texSubImage3D:_e,compressedTexSubImage2D:le,compressedTexSubImage3D:be,scissor:ze,viewport:Te,reset:ct}}function Zl(n,e,t,i){const a=xx(i);switch(t){case Yc:return n*e;case Zc:return n*e;case Jc:return n*e*2;case Qc:return n*e/a.components*a.byteLength;case yo:return n*e/a.components*a.byteLength;case ed:return n*e*2/a.components*a.byteLength;case Mo:return n*e*2/a.components*a.byteLength;case Kc:return n*e*3/a.components*a.byteLength;case rn:return n*e*4/a.components*a.byteLength;case So:return n*e*4/a.components*a.byteLength;case Js:case Qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kr:case zr:return Math.max(n,16)*Math.max(e,8)/4;case Or:case Fr:return Math.max(n,8)*Math.max(e,8)/2;case Br:case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wr:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $r:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yr:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case na:case so:case ao:return Math.ceil(n/4)*Math.ceil(e/4)*16;case td:case ro:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case lo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(n){switch(n){case yn:case Xc:return{byteLength:1,components:1};case hs:case qc:case ps:return{byteLength:2,components:1};case vo:case bo:return{byteLength:2,components:4};case ni:case xo:case vn:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function vx(n,e,t,i,a,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Le,p=new WeakMap;let u;const h=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,y){return _?new OffscreenCanvas(T,y):ua("canvas")}function v(T,y,D){let G=1;const ee=ae(T);if((ee.width>D||ee.height>D)&&(G=D/Math.max(ee.width,ee.height)),G<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor(G*ee.width),_e=Math.floor(G*ee.height);u===void 0&&(u=x(Z,_e));const le=y?x(Z,_e):u;return le.width=Z,le.height=_e,le.getContext("2d").drawImage(T,0,0,Z,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+_e+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function f(T){return T.generateMipmaps&&T.minFilter!==Kt&&T.minFilter!==an}function m(T){n.generateMipmap(T)}function S(T,y,D,G,ee=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=y;if(y===n.RED&&(D===n.FLOAT&&(Z=n.R32F),D===n.HALF_FLOAT&&(Z=n.R16F),D===n.UNSIGNED_BYTE&&(Z=n.R8)),y===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.R8UI),D===n.UNSIGNED_SHORT&&(Z=n.R16UI),D===n.UNSIGNED_INT&&(Z=n.R32UI),D===n.BYTE&&(Z=n.R8I),D===n.SHORT&&(Z=n.R16I),D===n.INT&&(Z=n.R32I)),y===n.RG&&(D===n.FLOAT&&(Z=n.RG32F),D===n.HALF_FLOAT&&(Z=n.RG16F),D===n.UNSIGNED_BYTE&&(Z=n.RG8)),y===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.RG8UI),D===n.UNSIGNED_SHORT&&(Z=n.RG16UI),D===n.UNSIGNED_INT&&(Z=n.RG32UI),D===n.BYTE&&(Z=n.RG8I),D===n.SHORT&&(Z=n.RG16I),D===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),D===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),D===n.UNSIGNED_INT&&(Z=n.RGB32UI),D===n.BYTE&&(Z=n.RGB8I),D===n.SHORT&&(Z=n.RGB16I),D===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),D===n.UNSIGNED_INT&&(Z=n.RGBA32UI),D===n.BYTE&&(Z=n.RGBA8I),D===n.SHORT&&(Z=n.RGBA16I),D===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&D===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),y===n.RGBA){const _e=ee?la:st.getTransfer(G);D===n.FLOAT&&(Z=n.RGBA32F),D===n.HALF_FLOAT&&(Z=n.RGBA16F),D===n.UNSIGNED_BYTE&&(Z=_e===ht?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(T,y){let D;return T?y===null||y===ni||y===Vi?D=n.DEPTH24_STENCIL8:y===vn?D=n.DEPTH32F_STENCIL8:y===hs&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ni||y===Vi?D=n.DEPTH_COMPONENT24:y===vn?D=n.DEPTH_COMPONENT32F:y===hs&&(D=n.DEPTH_COMPONENT16),D}function M(T,y){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Kt&&T.minFilter!==an?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function N(T){const y=T.target;y.removeEventListener("dispose",N),C(y),y.isVideoTexture&&p.delete(y)}function A(T){const y=T.target;y.removeEventListener("dispose",A),k(y)}function C(T){const y=i.get(T);if(y.__webglInit===void 0)return;const D=T.source,G=h.get(D);if(G){const ee=G[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(T),Object.keys(G).length===0&&h.delete(D)}i.remove(T)}function R(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const D=T.source,G=h.get(D);delete G[y.__cacheKey],o.memory.textures--}function k(T){const y=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let ee=0;ee<y.__webglFramebuffer[G].length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[G][ee]);else n.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)n.deleteFramebuffer(y.__webglFramebuffer[G]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const D=T.textures;for(let G=0,ee=D.length;G<ee;G++){const Z=i.get(D[G]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(D[G])}i.remove(T)}let g=0;function E(){g=0}function P(){const T=g;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),g+=1,T}function z(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function X(T,y){const D=i.get(T);if(T.isVideoTexture&&K(T),T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){const G=T.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(D,T,y);return}}t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+y)}function W(T,y){const D=i.get(T);if(T.version>0&&D.__version!==T.version){ue(D,T,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+y)}function F(T,y){const D=i.get(T);if(T.version>0&&D.__version!==T.version){ue(D,T,y);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+y)}function Q(T,y){const D=i.get(T);if(T.version>0&&D.__version!==T.version){$(D,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+y)}const B={[jr]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[Ur]:n.MIRRORED_REPEAT},oe={[Kt]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[bs]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},me={[lf]:n.NEVER,[pf]:n.ALWAYS,[cf]:n.LESS,[id]:n.LEQUAL,[df]:n.EQUAL,[ff]:n.GEQUAL,[hf]:n.GREATER,[uf]:n.NOTEQUAL};function Se(T,y){if(y.type===vn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===an||y.magFilter===Ia||y.magFilter===bs||y.magFilter===ei||y.minFilter===an||y.minFilter===Ia||y.minFilter===bs||y.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,B[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,B[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,B[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Kt||y.minFilter!==bs&&y.minFilter!==ei||y.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function he(T,y){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",N));const G=y.source;let ee=h.get(G);ee===void 0&&(ee={},h.set(G,ee));const Z=z(y);if(Z!==T.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),ee[Z].usedTimes++;const _e=ee[T.__cacheKey];_e!==void 0&&(ee[T.__cacheKey].usedTimes--,_e.usedTimes===0&&R(y)),T.__cacheKey=Z,T.__webglTexture=ee[Z].texture}return D}function ue(T,y,D){let G=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=n.TEXTURE_3D);const ee=he(T,y),Z=y.source;t.bindTexture(G,T.__webglTexture,n.TEXTURE0+D);const _e=i.get(Z);if(Z.version!==_e.__version||ee===!0){t.activeTexture(n.TEXTURE0+D);const le=st.getPrimaries(st.workingColorSpace),be=y.colorSpace===Pn?null:st.getPrimaries(y.colorSpace),Qe=y.colorSpace===Pn||le===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let re=v(y.image,!1,a.maxTextureSize);re=V(y,re);const we=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type);let ze=S(y.internalFormat,we,Fe,y.colorSpace,y.isVideoTexture);Se(G,y);let Te;const Ke=y.mipmaps,Ge=y.isVideoTexture!==!0,ct=_e.__version===void 0||ee===!0,j=Z.dataReady,ye=M(y,re);if(y.isDepthTexture)ze=b(y.format===Wi,y.type),ct&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,ze,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ze,re.width,re.height,0,we,Fe,null));else if(y.isDataTexture)if(Ke.length>0){Ge&&ct&&t.texStorage2D(n.TEXTURE_2D,ye,ze,Ke[0].width,Ke[0].height);for(let J=0,ie=Ke.length;J<ie;J++)Te=Ke[J],Ge?j&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Te.width,Te.height,we,Fe,Te.data):t.texImage2D(n.TEXTURE_2D,J,ze,Te.width,Te.height,0,we,Fe,Te.data);y.generateMipmaps=!1}else Ge?(ct&&t.texStorage2D(n.TEXTURE_2D,ye,ze,re.width,re.height),j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,we,Fe,re.data)):t.texImage2D(n.TEXTURE_2D,0,ze,re.width,re.height,0,we,Fe,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ge&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,ze,Ke[0].width,Ke[0].height,re.depth);for(let J=0,ie=Ke.length;J<ie;J++)if(Te=Ke[J],y.format!==rn)if(we!==null)if(Ge){if(j)if(y.layerUpdates.size>0){const xe=Zl(Te.width,Te.height,y.format,y.type);for(const Me of y.layerUpdates){const Ze=Te.data.subarray(Me*xe/Te.data.BYTES_PER_ELEMENT,(Me+1)*xe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Me,Te.width,Te.height,1,we,Ze,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,re.depth,we,Te.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ze,Te.width,Te.height,re.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,re.depth,we,Fe,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,ze,Te.width,Te.height,re.depth,0,we,Fe,Te.data)}else{Ge&&ct&&t.texStorage2D(n.TEXTURE_2D,ye,ze,Ke[0].width,Ke[0].height);for(let J=0,ie=Ke.length;J<ie;J++)Te=Ke[J],y.format!==rn?we!==null?Ge?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,J,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?j&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Te.width,Te.height,we,Fe,Te.data):t.texImage2D(n.TEXTURE_2D,J,ze,Te.width,Te.height,0,we,Fe,Te.data)}else if(y.isDataArrayTexture)if(Ge){if(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,ze,re.width,re.height,re.depth),j)if(y.layerUpdates.size>0){const J=Zl(re.width,re.height,y.format,y.type);for(const ie of y.layerUpdates){const xe=re.data.subarray(ie*J/re.data.BYTES_PER_ELEMENT,(ie+1)*J/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,re.width,re.height,1,we,Fe,xe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,we,Fe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,re.width,re.height,re.depth,0,we,Fe,re.data);else if(y.isData3DTexture)Ge?(ct&&t.texStorage3D(n.TEXTURE_3D,ye,ze,re.width,re.height,re.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,we,Fe,re.data)):t.texImage3D(n.TEXTURE_3D,0,ze,re.width,re.height,re.depth,0,we,Fe,re.data);else if(y.isFramebufferTexture){if(ct)if(Ge)t.texStorage2D(n.TEXTURE_2D,ye,ze,re.width,re.height);else{let J=re.width,ie=re.height;for(let xe=0;xe<ye;xe++)t.texImage2D(n.TEXTURE_2D,xe,ze,J,ie,0,we,Fe,null),J>>=1,ie>>=1}}else if(Ke.length>0){if(Ge&&ct){const J=ae(Ke[0]);t.texStorage2D(n.TEXTURE_2D,ye,ze,J.width,J.height)}for(let J=0,ie=Ke.length;J<ie;J++)Te=Ke[J],Ge?j&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,we,Fe,Te):t.texImage2D(n.TEXTURE_2D,J,ze,we,Fe,Te);y.generateMipmaps=!1}else if(Ge){if(ct){const J=ae(re);t.texStorage2D(n.TEXTURE_2D,ye,ze,J.width,J.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Fe,re)}else t.texImage2D(n.TEXTURE_2D,0,ze,we,Fe,re);f(y)&&m(G),_e.__version=Z.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function $(T,y,D){if(y.image.length!==6)return;const G=he(T,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+D);const Z=i.get(ee);if(ee.version!==Z.__version||G===!0){t.activeTexture(n.TEXTURE0+D);const _e=st.getPrimaries(st.workingColorSpace),le=y.colorSpace===Pn?null:st.getPrimaries(y.colorSpace),be=y.colorSpace===Pn||_e===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Qe=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,we=[];for(let ie=0;ie<6;ie++)!Qe&&!re?we[ie]=v(y.image[ie],!0,a.maxCubemapSize):we[ie]=re?y.image[ie].image:y.image[ie],we[ie]=V(y,we[ie]);const Fe=we[0],ze=r.convert(y.format,y.colorSpace),Te=r.convert(y.type),Ke=S(y.internalFormat,ze,Te,y.colorSpace),Ge=y.isVideoTexture!==!0,ct=Z.__version===void 0||G===!0,j=ee.dataReady;let ye=M(y,Fe);Se(n.TEXTURE_CUBE_MAP,y);let J;if(Qe){Ge&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Ke,Fe.width,Fe.height);for(let ie=0;ie<6;ie++){J=we[ie].mipmaps;for(let xe=0;xe<J.length;xe++){const Me=J[xe];y.format!==rn?ze!==null?Ge?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,Me.width,Me.height,ze,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,Ke,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,0,0,Me.width,Me.height,ze,Te,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe,Ke,Me.width,Me.height,0,ze,Te,Me.data)}}}else{if(J=y.mipmaps,Ge&&ct){J.length>0&&ye++;const ie=ae(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Ke,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(re){Ge?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,we[ie].width,we[ie].height,ze,Te,we[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,we[ie].width,we[ie].height,0,ze,Te,we[ie].data);for(let xe=0;xe<J.length;xe++){const Ze=J[xe].image[ie].image;Ge?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,Ze.width,Ze.height,ze,Te,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,Ke,Ze.width,Ze.height,0,ze,Te,Ze.data)}}else{Ge?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ze,Te,we[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,ze,Te,we[ie]);for(let xe=0;xe<J.length;xe++){const Me=J[xe];Ge?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,0,0,ze,Te,Me.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe+1,Ke,ze,Te,Me.image[ie])}}}f(y)&&m(n.TEXTURE_CUBE_MAP),Z.__version=ee.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function te(T,y,D,G,ee,Z){const _e=r.convert(D.format,D.colorSpace),le=r.convert(D.type),be=S(D.internalFormat,_e,le,D.colorSpace);if(!i.get(y).__hasExternalTextures){const re=Math.max(1,y.width>>Z),we=Math.max(1,y.height>>Z);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,be,re,we,y.depth,0,_e,le,null):t.texImage2D(ee,Z,be,re,we,0,_e,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ye(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,ee,i.get(D).__webglTexture,0,$e(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,ee,i.get(D).__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(T,y,D){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){const G=y.depthTexture,ee=G&&G.isDepthTexture?G.type:null,Z=b(y.stencilBuffer,ee),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=$e(y);Ye(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,Z,y.width,y.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,T)}else{const G=y.textures;for(let ee=0;ee<G.length;ee++){const Z=G[ee],_e=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),be=S(Z.internalFormat,_e,le,Z.colorSpace),Qe=$e(y);D&&Ye(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,be,y.width,y.height):Ye(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const G=i.get(y.depthTexture).__webglTexture,ee=$e(y);if(y.depthTexture.format===Ui)Ye(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,G,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,G,0);else if(y.depthTexture.format===Wi)Ye(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,G,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Ce(T){const y=i.get(T),D=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const G=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",ee)};G.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=G}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");fe(y.__webglFramebuffer,T)}else if(D){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=n.createRenderbuffer(),de(y.__webglDepthbuffer[G],T,!1);else{const ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),de(y.__webglDepthbuffer,T,!1);else{const G=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(T,y,D){const G=i.get(T);y!==void 0&&te(G.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Ce(T)}function He(T){const y=T.texture,D=i.get(T),G=i.get(y);T.addEventListener("dispose",A);const ee=T.textures,Z=T.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=y.version,o.memory.textures++),Z){D.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[le]=[];for(let be=0;be<y.mipmaps.length;be++)D.__webglFramebuffer[le][be]=n.createFramebuffer()}else D.__webglFramebuffer[le]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)D.__webglFramebuffer[le]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(_e)for(let le=0,be=ee.length;le<be;le++){const Qe=i.get(ee[le]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Ye(T)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const be=ee[le];D.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[le]);const Qe=r.convert(be.format,be.colorSpace),re=r.convert(be.type),we=S(be.internalFormat,Qe,re,be.colorSpace,T.isXRRenderTarget===!0),Fe=$e(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,we,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,D.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),de(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Se(n.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)te(D.__webglFramebuffer[le][be],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else te(D.__webglFramebuffer[le],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);f(y)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let le=0,be=ee.length;le<be;le++){const Qe=ee[le],re=i.get(Qe);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Se(n.TEXTURE_2D,Qe),te(D.__webglFramebuffer,T,Qe,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,0),f(Qe)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,G.__webglTexture),Se(le,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)te(D.__webglFramebuffer[be],T,y,n.COLOR_ATTACHMENT0,le,be);else te(D.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,le,0);f(y)&&m(le),t.unbindTexture()}T.depthBuffer&&Ce(T)}function Je(T){const y=T.textures;for(let D=0,G=y.length;D<G;D++){const ee=y[D];if(f(ee)){const Z=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_e=i.get(ee).__webglTexture;t.bindTexture(Z,_e),m(Z),t.unbindTexture()}}}const qe=[],L=[];function Nt(T){if(T.samples>0){if(Ye(T)===!1){const y=T.textures,D=T.width,G=T.height;let ee=n.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(T),le=y.length>1;if(le)for(let be=0;be<y.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<y.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);const Qe=i.get(y[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,D,G,0,0,D,G,ee,n.NEAREST),c===!0&&(qe.length=0,L.length=0,qe.push(n.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(qe.push(Z),L.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let be=0;be<y.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);const Qe=i.get(y[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function $e(T){return Math.min(a.maxSamples,T.samples)}function Ye(T){const y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function K(T){const y=o.render.frame;p.get(T)!==y&&(p.set(T,y),T.update())}function V(T,y){const D=T.colorSpace,G=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==Bn&&D!==Pn&&(st.getTransfer(D)===ht?(G!==rn||ee!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),y}function ae(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(d.width=T.naturalWidth||T.width,d.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(d.width=T.displayWidth,d.height=T.displayHeight):(d.width=T.width,d.height=T.height),d}this.allocateTextureUnit=P,this.resetTextureUnits=E,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=F,this.setTextureCube=Q,this.rebindTextures=Ie,this.setupRenderTarget=He,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ye}function bx(n,e){function t(i,a=Pn){let r;const o=st.getTransfer(a);if(i===yn)return n.UNSIGNED_BYTE;if(i===vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$c)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xc)return n.BYTE;if(i===qc)return n.SHORT;if(i===hs)return n.UNSIGNED_SHORT;if(i===xo)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Kc)return n.RGB;if(i===rn)return n.RGBA;if(i===Zc)return n.LUMINANCE;if(i===Jc)return n.LUMINANCE_ALPHA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===yo)return n.RED_INTEGER;if(i===ed)return n.RG;if(i===Mo)return n.RG_INTEGER;if(i===So)return n.RGBA_INTEGER;if(i===Js||i===Qs||i===ea||i===ta)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Or||i===kr||i===Fr||i===zr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Br||i===Hr||i===Gr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Br||i===Hr)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vr||i===Wr||i===Xr||i===qr||i===$r||i===Yr||i===Kr||i===Zr||i===Jr||i===Qr||i===eo||i===to||i===no||i===io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$r)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qr)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eo)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===to)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===no)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===io)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===so||i===ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===na)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===td||i===ro||i===oo||i===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class yx extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ln extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mx={type:"move"};class cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,o=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const v of e.hand.values()){const f=t.getJointPose(v,i),m=this._getHandJoint(d,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const p=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],h=p.position.distanceTo(u.position),_=.02,x=.005;d.inputState.pinching&&h>_+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&h<=_-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const a=new jt,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new zn({vertexShader:Sx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tx extends ai{constructor(e,t){super();const i=this;let a=null,r=1,o=null,l="local-floor",c=1,d=null,p=null,u=null,h=null,_=null,x=null;const v=new wx,f=t.getContextAttributes();let m=null,S=null;const b=[],M=[],N=new Le;let A=null;const C=new Vt;C.layers.enable(1),C.viewport=new lt;const R=new Vt;R.layers.enable(2),R.viewport=new lt;const k=[C,R],g=new yx;g.layers.enable(1),g.layers.enable(2);let E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=b[$];return te===void 0&&(te=new cr,b[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=b[$];return te===void 0&&(te=new cr,b[$]=te),te.getGripSpace()},this.getHand=function($){let te=b[$];return te===void 0&&(te=new cr,b[$]=te),te.getHandSpace()};function z($){const te=M.indexOf($.inputSource);if(te===-1)return;const de=b[te];de!==void 0&&(de.update($.inputSource,$.frame,d||o),de.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",X),a.removeEventListener("inputsourceschange",W);for(let $=0;$<b.length;$++){const te=M[$];te!==null&&(M[$]=null,b[$].disconnect(te))}E=null,P=null,v.reset(),e.setRenderTarget(m),_=null,h=null,u=null,a=null,S=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function($){d=$},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function($){if(a=$,a!==null){if(m=e.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",X),a.addEventListener("inputsourceschange",W),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(N),a.renderState.layers===void 0){const te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(a,t,te),a.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),S=new ii(_.framebufferWidth,_.framebufferHeight,{format:rn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let te=null,de=null,fe=null;f.depth&&(fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?Wi:Ui,de=f.stencil?Vi:ni);const Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(a,t),h=u.createProjectionLayer(Ce),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new ii(h.textureWidth,h.textureHeight,{format:rn,type:yn,depthTexture:new md(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await a.requestReferenceSpace(l),ue.setContext(a),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W($){for(let te=0;te<$.removed.length;te++){const de=$.removed[te],fe=M.indexOf(de);fe>=0&&(M[fe]=null,b[fe].disconnect(de))}for(let te=0;te<$.added.length;te++){const de=$.added[te];let fe=M.indexOf(de);if(fe===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=M.length){M.push(de),fe=Ie;break}else if(M[Ie]===null){M[Ie]=de,fe=Ie;break}if(fe===-1)break}const Ce=b[fe];Ce&&Ce.connect(de)}}const F=new I,Q=new I;function B($,te,de){F.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(de.matrixWorld);const fe=F.distanceTo(Q),Ce=te.projectionMatrix.elements,Ie=de.projectionMatrix.elements,He=Ce[14]/(Ce[10]-1),Je=Ce[14]/(Ce[10]+1),qe=(Ce[9]+1)/Ce[5],L=(Ce[9]-1)/Ce[5],Nt=(Ce[8]-1)/Ce[0],$e=(Ie[8]+1)/Ie[0],Ye=He*Nt,K=He*$e,V=fe/(-Nt+$e),ae=V*-Nt;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ae),$.translateZ(V),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const T=He+V,y=Je+V,D=Ye-ae,G=K+(fe-ae),ee=qe*Je/y*T,Z=L*Je/y*T;$.projectionMatrix.makePerspective(D,G,ee,Z,T,y),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function oe($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(a===null)return;let te=$.near,de=$.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(de=v.depthFar)),g.near=R.near=C.near=te,g.far=R.far=C.far=de,(E!==g.near||P!==g.far)&&(a.updateRenderState({depthNear:g.near,depthFar:g.far}),E=g.near,P=g.far);const fe=$.parent,Ce=g.cameras;oe(g,fe);for(let Ie=0;Ie<Ce.length;Ie++)oe(Ce[Ie],fe);Ce.length===2?B(g,C,R):g.projectionMatrix.copy(C.projectionMatrix),me($,g,fe)};function me($,te,de){de===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ho*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(h===null&&_===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let Se=null;function he($,te){if(p=te.getViewerPose(d||o),x=te,p!==null){const de=p.views;_!==null&&(e.setRenderTargetFramebuffer(S,_.framebuffer),e.setRenderTarget(S));let fe=!1;de.length!==g.cameras.length&&(g.cameras.length=0,fe=!0);for(let Ie=0;Ie<de.length;Ie++){const He=de[Ie];let Je=null;if(_!==null)Je=_.getViewport(He);else{const L=u.getViewSubImage(h,He);Je=L.viewport,Ie===0&&(e.setRenderTargetTextures(S,L.colorTexture,h.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(S))}let qe=k[Ie];qe===void 0&&(qe=new Vt,qe.layers.enable(Ie),qe.viewport=new lt,k[Ie]=qe),qe.matrix.fromArray(He.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(He.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Je.x,Je.y,Je.width,Je.height),Ie===0&&(g.matrix.copy(qe.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),fe===!0&&g.cameras.push(qe)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=u.getDepthInformation(de[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,a.renderState)}}for(let de=0;de<b.length;de++){const fe=M[de],Ce=b[de];fe!==null&&Ce!==void 0&&Ce.update(fe,te,d||o)}Se&&Se($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),x=null}const ue=new fd;ue.setAnimationLoop(he),this.setAnimationLoop=function($){Se=$},this.dispose=function(){}}}const Yn=new hn,Ax=new ut;function Nx(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,dd(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,S,b,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),p(f,m)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&_(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&l(f,m)):m.isPointsMaterial?c(f,m,S,b):m.isSpriteMaterial?d(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===It&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===It&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const S=e.get(m),b=S.envMap,M=S.envMapRotation;b&&(f.envMap.value=b,Yn.copy(M),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),f.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Yn)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function l(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,S,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function p(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function _(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===It&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const S=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Cx(n,e,t,i){let a={},r={},o=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){const M=b.program;i.uniformBlockBinding(S,M)}function d(S,b){let M=a[S.id];M===void 0&&(x(S),M=p(S),a[S.id]=M,S.addEventListener("dispose",f));const N=b.program;i.updateUBOMapping(S,N);const A=e.render.frame;r[S.id]!==A&&(h(S),r[S.id]=A)}function p(S){const b=u();S.__bindingPointIndex=b;const M=n.createBuffer(),N=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,N,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let S=0;S<l;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const b=a[S.id],M=S.uniforms,N=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,C=M.length;A<C;A++){const R=Array.isArray(M[A])?M[A]:[M[A]];for(let k=0,g=R.length;k<g;k++){const E=R[k];if(_(E,A,k,N)===!0){const P=E.__offset,z=Array.isArray(E.value)?E.value:[E.value];let X=0;for(let W=0;W<z.length;W++){const F=z[W],Q=v(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+X,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(S,b,M,N){const A=S.value,C=b+"_"+M;if(N[C]===void 0)return typeof A=="number"||typeof A=="boolean"?N[C]=A:N[C]=A.clone(),!0;{const R=N[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return N[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function x(S){const b=S.uniforms;let M=0;const N=16;for(let C=0,R=b.length;C<R;C++){const k=Array.isArray(b[C])?b[C]:[b[C]];for(let g=0,E=k.length;g<E;g++){const P=k[g],z=Array.isArray(P.value)?P.value:[P.value];for(let X=0,W=z.length;X<W;X++){const F=z[X],Q=v(F),B=M%N,oe=B%Q.boundary,me=B+oe;M+=oe,me!==0&&N-me<Q.storage&&(M+=N-me),P.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=Q.storage}}}const A=M%N;return A>0&&(M+=N-A),S.__size=M,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function f(S){const b=S.target;b.removeEventListener("dispose",f);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(a[b.id]),delete a[b.id],delete r[b.id]}function m(){for(const S in a)n.deleteBuffer(a[S]);o=[],a={},r={}}return{bind:c,update:d,dispose:m}}class Rx{constructor(e={}){const{canvas:t=gf(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const _=new Uint32Array(4),x=new Int32Array(4);let v=null,f=null;const m=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=jn,this.toneMappingExposure=1;const b=this;let M=!1,N=0,A=0,C=null,R=-1,k=null;const g=new lt,E=new lt;let P=null;const z=new Pe(0);let X=0,W=t.width,F=t.height,Q=1,B=null,oe=null;const me=new lt(0,0,W,F),Se=new lt(0,0,W,F);let he=!1;const ue=new No;let $=!1,te=!1;const de=new ut,fe=new ut,Ce=new I,Ie=new lt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function qe(){return C===null?Q:1}let L=i;function Nt(w,U){return t.getContext(w,U)}try{const w={alpha:!0,depth:a,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${go}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){const U="webgl2";if(L=Nt(U,w),L===null)throw Nt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $e,Ye,K,V,ae,T,y,D,G,ee,Z,_e,le,be,Qe,re,we,Fe,ze,Te,Ke,Ge,ct,j;function ye(){$e=new j_(L),$e.init(),Ge=new bx(L,$e),Ye=new C_(L,$e,e,Ge),K=new gx(L),Ye.reverseDepthBuffer&&K.buffers.depth.setReversed(!0),V=new k_(L),ae=new nx,T=new vx(L,$e,K,ae,Ye,Ge,V),y=new P_(b),D=new I_(b),G=new Wf(L),ct=new A_(L,G),ee=new U_(L,G,V,ct),Z=new z_(L,ee,G,V),ze=new F_(L,Ye,T),re=new R_(ae),_e=new tx(b,y,D,$e,Ye,ct,re),le=new Nx(b,ae),be=new sx,Qe=new dx($e),Fe=new T_(b,y,D,K,Z,h,c),we=new mx(b,Z,Ye),j=new Cx(L,V,Ye,K),Te=new N_(L,$e,V),Ke=new O_(L,$e,V),V.programs=_e.programs,b.capabilities=Ye,b.extensions=$e,b.properties=ae,b.renderLists=be,b.shadowMap=we,b.state=K,b.info=V}ye();const J=new Tx(b,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=$e.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=$e.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(W,F,!1))},this.getSize=function(w){return w.set(W,F)},this.setSize=function(w,U,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,F=U,t.width=Math.floor(w*Q),t.height=Math.floor(U*Q),q===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*Q,F*Q).floor()},this.setDrawingBufferSize=function(w,U,q){W=w,F=U,Q=q,t.width=Math.floor(w*q),t.height=Math.floor(U*q),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(g)},this.getViewport=function(w){return w.copy(me)},this.setViewport=function(w,U,q,Y){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,U,q,Y),K.viewport(g.copy(me).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Se)},this.setScissor=function(w,U,q,Y){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,U,q,Y),K.scissor(E.copy(Se).multiplyScalar(Q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){K.setScissorTest(he=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(w=!0,U=!0,q=!0){let Y=0;if(w){let O=!1;if(C!==null){const ce=C.texture.format;O=ce===So||ce===Mo||ce===yo}if(O){const ce=C.texture.type,ve=ce===yn||ce===ni||ce===hs||ce===Vi||ce===vo||ce===bo,Ae=Fe.getClearColor(),Ne=Fe.getClearAlpha(),Oe=Ae.r,ke=Ae.g,Re=Ae.b;ve?(_[0]=Oe,_[1]=ke,_[2]=Re,_[3]=Ne,L.clearBufferuiv(L.COLOR,0,_)):(x[0]=Oe,x[1]=ke,x[2]=Re,x[3]=Ne,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}U&&(Y|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),be.dispose(),Qe.dispose(),ae.dispose(),y.dispose(),D.dispose(),Z.dispose(),ct.dispose(),j.dispose(),_e.dispose(),J.dispose(),J.removeEventListener("sessionstart",jo),J.removeEventListener("sessionend",Uo),Hn.stop()};function ie(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const w=V.autoReset,U=we.enabled,q=we.autoUpdate,Y=we.needsUpdate,O=we.type;ye(),V.autoReset=w,we.enabled=U,we.autoUpdate=q,we.needsUpdate=Y,we.type=O}function Me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){const U=w.target;U.removeEventListener("dispose",Ze),gt(U)}function gt(w){Ut(w),ae.remove(w)}function Ut(w){const U=ae.get(w).programs;U!==void 0&&(U.forEach(function(q){_e.releaseProgram(q)}),w.isShaderMaterial&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,q,Y,O,ce){U===null&&(U=He);const ve=O.isMesh&&O.matrixWorld.determinant()<0,Ae=Bd(w,U,q,Y,O);K.setMaterial(Y,ve);let Ne=q.index,Oe=1;if(Y.wireframe===!0){if(Ne=ee.getWireframeAttribute(q),Ne===void 0)return;Oe=2}const ke=q.drawRange,Re=q.attributes.position;let at=ke.start*Oe,dt=(ke.start+ke.count)*Oe;ce!==null&&(at=Math.max(at,ce.start*Oe),dt=Math.min(dt,(ce.start+ce.count)*Oe)),Ne!==null?(at=Math.max(at,0),dt=Math.min(dt,Ne.count)):Re!=null&&(at=Math.max(at,0),dt=Math.min(dt,Re.count));const ft=dt-at;if(ft<0||ft===1/0)return;ct.setup(O,Y,Ae,q,Ne);let Ft,tt=Te;if(Ne!==null&&(Ft=G.get(Ne),tt=Ke,tt.setIndex(Ft)),O.isMesh)Y.wireframe===!0?(K.setLineWidth(Y.wireframeLinewidth*qe()),tt.setMode(L.LINES)):tt.setMode(L.TRIANGLES);else if(O.isLine){let De=Y.linewidth;De===void 0&&(De=1),K.setLineWidth(De*qe()),O.isLineSegments?tt.setMode(L.LINES):O.isLineLoop?tt.setMode(L.LINE_LOOP):tt.setMode(L.LINE_STRIP)}else O.isPoints?tt.setMode(L.POINTS):O.isSprite&&tt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)tt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))tt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const De=O._multiDrawStarts,wt=O._multiDrawCounts,nt=O._multiDrawCount,Zt=Ne?G.get(Ne).bytesPerElement:1,ri=ae.get(Y).currentProgram.getUniforms();for(let zt=0;zt<nt;zt++)ri.setValue(L,"_gl_DrawID",zt),tt.render(De[zt]/Zt,wt[zt])}else if(O.isInstancedMesh)tt.renderInstances(at,ft,O.count);else if(q.isInstancedBufferGeometry){const De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wt=Math.min(q.instanceCount,De);tt.renderInstances(at,ft,wt)}else tt.render(at,ft)};function et(w,U,q){w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=It,w.needsUpdate=!0,gs(w,U,q),w.side=Fn,w.needsUpdate=!0,gs(w,U,q),w.side=sn):gs(w,U,q)}this.compile=function(w,U,q=null){q===null&&(q=w),f=Qe.get(q),f.init(U),S.push(f),q.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==q&&w.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const Y=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ce=O.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){const Ae=ce[ve];et(Ae,q,O),Y.add(Ae)}else et(ce,q,O),Y.add(ce)}),S.pop(),f=null,Y},this.compileAsync=function(w,U,q=null){const Y=this.compile(w,U,q);return new Promise(O=>{function ce(){if(Y.forEach(function(ve){ae.get(ve).currentProgram.isReady()&&Y.delete(ve)}),Y.size===0){O(w);return}setTimeout(ce,10)}$e.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ot=null;function un(w){Ot&&Ot(w)}function jo(){Hn.stop()}function Uo(){Hn.start()}const Hn=new fd;Hn.setAnimationLoop(un),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(w){Ot=w,J.setAnimationLoop(w),w===null?Hn.stop():Hn.start()},J.addEventListener("sessionstart",jo),J.addEventListener("sessionend",Uo),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(U),U=J.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,U,C),f=Qe.get(w,S.length),f.init(U),S.push(f),fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ue.setFromProjectionMatrix(fe),te=this.localClippingEnabled,$=re.init(this.clippingPlanes,te),v=be.get(w,m.length),v.init(),m.push(v),J.enabled===!0&&J.isPresenting===!0){const ce=b.xr.getDepthSensingMesh();ce!==null&&Ea(ce,U,-1/0,b.sortObjects)}Ea(w,U,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(B,oe),Je=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Je&&Fe.addToRenderList(v,w),this.info.render.frame++,$===!0&&re.beginShadows();const q=f.state.shadowsArray;we.render(q,w,U),$===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=v.opaque,O=v.transmissive;if(f.setupLights(),U.isArrayCamera){const ce=U.cameras;if(O.length>0)for(let ve=0,Ae=ce.length;ve<Ae;ve++){const Ne=ce[ve];ko(Y,O,w,Ne)}Je&&Fe.render(w);for(let ve=0,Ae=ce.length;ve<Ae;ve++){const Ne=ce[ve];Oo(v,w,Ne,Ne.viewport)}}else O.length>0&&ko(Y,O,w,U),Je&&Fe.render(w),Oo(v,w,U);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(b,w,U),ct.resetDefaultState(),R=-1,k=null,S.pop(),S.length>0?(f=S[S.length-1],$===!0&&re.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Ea(w,U,q,Y){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ue.intersectsSprite(w)){Y&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);const ve=Z.update(w),Ae=w.material;Ae.visible&&v.push(w,ve,Ae,q,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ue.intersectsObject(w))){const ve=Z.update(w),Ae=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ie.copy(ve.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(Ae)){const Ne=ve.groups;for(let Oe=0,ke=Ne.length;Oe<ke;Oe++){const Re=Ne[Oe],at=Ae[Re.materialIndex];at&&at.visible&&v.push(w,ve,at,q,Ie.z,Re)}}else Ae.visible&&v.push(w,ve,Ae,q,Ie.z,null)}}const ce=w.children;for(let ve=0,Ae=ce.length;ve<Ae;ve++)Ea(ce[ve],U,q,Y)}function Oo(w,U,q,Y){const O=w.opaque,ce=w.transmissive,ve=w.transparent;f.setupLightsView(q),$===!0&&re.setGlobalState(b.clippingPlanes,q),Y&&K.viewport(g.copy(Y)),O.length>0&&_s(O,U,q),ce.length>0&&_s(ce,U,q),ve.length>0&&_s(ve,U,q),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function ko(w,U,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new ii(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?ps:yn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ce=f.state.transmissionRenderTarget[Y.id],ve=Y.viewport||g;ce.setSize(ve.z,ve.w);const Ae=b.getRenderTarget();b.setRenderTarget(ce),b.getClearColor(z),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),Je&&Fe.render(q);const Ne=b.toneMapping;b.toneMapping=jn;const Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),$===!0&&re.setGlobalState(b.clippingPlanes,Y),_s(w,q,Y),T.updateMultisampleRenderTarget(ce),T.updateRenderTargetMipmap(ce),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Re=0,at=U.length;Re<at;Re++){const dt=U[Re],ft=dt.object,Ft=dt.geometry,tt=dt.material,De=dt.group;if(tt.side===sn&&ft.layers.test(Y.layers)){const wt=tt.side;tt.side=It,tt.needsUpdate=!0,Fo(ft,q,Y,Ft,tt,De),tt.side=wt,tt.needsUpdate=!0,ke=!0}}ke===!0&&(T.updateMultisampleRenderTarget(ce),T.updateRenderTargetMipmap(ce))}b.setRenderTarget(Ae),b.setClearColor(z,X),Oe!==void 0&&(Y.viewport=Oe),b.toneMapping=Ne}function _s(w,U,q){const Y=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ce=w.length;O<ce;O++){const ve=w[O],Ae=ve.object,Ne=ve.geometry,Oe=Y===null?ve.material:Y,ke=ve.group;Ae.layers.test(q.layers)&&Fo(Ae,U,q,Ne,Oe,ke)}}function Fo(w,U,q,Y,O,ce){w.onBeforeRender(b,U,q,Y,O,ce),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(b,U,q,Y,w,ce),O.transparent===!0&&O.side===sn&&O.forceSinglePass===!1?(O.side=It,O.needsUpdate=!0,b.renderBufferDirect(q,U,Y,O,w,ce),O.side=Fn,O.needsUpdate=!0,b.renderBufferDirect(q,U,Y,O,w,ce),O.side=sn):b.renderBufferDirect(q,U,Y,O,w,ce),w.onAfterRender(b,U,q,Y,O,ce)}function gs(w,U,q){U.isScene!==!0&&(U=He);const Y=ae.get(w),O=f.state.lights,ce=f.state.shadowsArray,ve=O.state.version,Ae=_e.getParameters(w,O.state,ce,U,q),Ne=_e.getProgramCacheKey(Ae);let Oe=Y.programs;Y.environment=w.isMeshStandardMaterial?U.environment:null,Y.fog=U.fog,Y.envMap=(w.isMeshStandardMaterial?D:y).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Ze),Oe=new Map,Y.programs=Oe);let ke=Oe.get(Ne);if(ke!==void 0){if(Y.currentProgram===ke&&Y.lightsStateVersion===ve)return Bo(w,Ae),ke}else Ae.uniforms=_e.getUniforms(w),w.onBeforeCompile(Ae,b),ke=_e.acquireProgram(Ae,Ne),Oe.set(Ne,ke),Y.uniforms=Ae.uniforms;const Re=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=re.uniform),Bo(w,Ae),Y.needsLights=Gd(w),Y.lightsStateVersion=ve,Y.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.directionalShadowMap.value=O.state.directionalShadowMap,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotShadowMap.value=O.state.spotShadowMap,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMap.value=O.state.pointShadowMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=ke,Y.uniformsList=null,ke}function zo(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=aa.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Bo(w,U){const q=ae.get(w);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Bd(w,U,q,Y,O){U.isScene!==!0&&(U=He),T.resetTextureUnits();const ce=U.fog,ve=Y.isMeshStandardMaterial?U.environment:null,Ae=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bn,Ne=(Y.isMeshStandardMaterial?D:y).get(Y.envMap||ve),Oe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ke=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Re=!!q.morphAttributes.position,at=!!q.morphAttributes.normal,dt=!!q.morphAttributes.color;let ft=jn;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ft=b.toneMapping);const Ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tt=Ft!==void 0?Ft.length:0,De=ae.get(Y),wt=f.state.lights;if($===!0&&(te===!0||w!==k)){const Xt=w===k&&Y.id===R;re.setState(Y,w,Xt)}let nt=!1;Y.version===De.__version?(De.needsLights&&De.lightsStateVersion!==wt.state.version||De.outputColorSpace!==Ae||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==Ne||Y.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==re.numPlanes||De.numIntersection!==re.numIntersection)||De.vertexAlphas!==Oe||De.vertexTangents!==ke||De.morphTargets!==Re||De.morphNormals!==at||De.morphColors!==dt||De.toneMapping!==ft||De.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,De.__version=Y.version);let Zt=De.currentProgram;nt===!0&&(Zt=gs(Y,U,O));let ri=!1,zt=!1,wa=!1;const _t=Zt.getUniforms(),Mn=De.uniforms;if(K.useProgram(Zt.program)&&(ri=!0,zt=!0,wa=!0),Y.id!==R&&(R=Y.id,zt=!0),ri||k!==w){Ye.reverseDepthBuffer?(de.copy(w.projectionMatrix),vf(de),bf(de),_t.setValue(L,"projectionMatrix",de)):_t.setValue(L,"projectionMatrix",w.projectionMatrix),_t.setValue(L,"viewMatrix",w.matrixWorldInverse);const Xt=_t.map.cameraPosition;Xt!==void 0&&Xt.setValue(L,Ce.setFromMatrixPosition(w.matrixWorld)),Ye.logarithmicDepthBuffer&&_t.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),k!==w&&(k=w,zt=!0,wa=!0)}if(O.isSkinnedMesh){_t.setOptional(L,O,"bindMatrix"),_t.setOptional(L,O,"bindMatrixInverse");const Xt=O.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),_t.setValue(L,"boneTexture",Xt.boneTexture,T))}O.isBatchedMesh&&(_t.setOptional(L,O,"batchingTexture"),_t.setValue(L,"batchingTexture",O._matricesTexture,T),_t.setOptional(L,O,"batchingIdTexture"),_t.setValue(L,"batchingIdTexture",O._indirectTexture,T),_t.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&_t.setValue(L,"batchingColorTexture",O._colorsTexture,T));const Ta=q.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0)&&ze.update(O,q,Zt),(zt||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,_t.setValue(L,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Mn.envMap.value=Ne,Mn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&U.environment!==null&&(Mn.envMapIntensity.value=U.environmentIntensity),zt&&(_t.setValue(L,"toneMappingExposure",b.toneMappingExposure),De.needsLights&&Hd(Mn,wa),ce&&Y.fog===!0&&le.refreshFogUniforms(Mn,ce),le.refreshMaterialUniforms(Mn,Y,Q,F,f.state.transmissionRenderTarget[w.id]),aa.upload(L,zo(De),Mn,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(aa.upload(L,zo(De),Mn,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(L,"center",O.center),_t.setValue(L,"modelViewMatrix",O.modelViewMatrix),_t.setValue(L,"normalMatrix",O.normalMatrix),_t.setValue(L,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Xt=Y.uniformsGroups;for(let Aa=0,Vd=Xt.length;Aa<Vd;Aa++){const Ho=Xt[Aa];j.update(Ho,Zt),j.bind(Ho,Zt)}}return Zt}function Hd(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Gd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,q){ae.get(w.texture).__webglTexture=U,ae.get(w.depthTexture).__webglTexture=q;const Y=ae.get(w);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const q=ae.get(w);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,q=0){C=w,N=U,A=q;let Y=!0,O=null,ce=!1,ve=!1;if(w){const Ne=ae.get(w);if(Ne.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ne.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Ne.__hasExternalTextures)T.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Re=w.depthTexture;if(Ne.__boundDepthTexture!==Re){if(Re!==null&&ae.has(Re)&&(w.width!==Re.image.width||w.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ve=!0);const ke=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?O=ke[U][q]:O=ke[U],ce=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?O=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[q]:O=ke,g.copy(w.viewport),E.copy(w.scissor),P=w.scissorTest}else g.copy(me).multiplyScalar(Q).floor(),E.copy(Se).multiplyScalar(Q).floor(),P=he;if(K.bindFramebuffer(L.FRAMEBUFFER,O)&&Y&&K.drawBuffers(w,O),K.viewport(g),K.scissor(E),K.setScissorTest(P),ce){const Ne=ae.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ne.__webglTexture,q)}else if(ve){const Ne=ae.get(w.texture),Oe=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.__webglTexture,q||0,Oe)}R=-1},this.readRenderTargetPixels=function(w,U,q,Y,O,ce,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){K.bindFramebuffer(L.FRAMEBUFFER,Ae);try{const Ne=w.texture,Oe=Ne.format,ke=Ne.type;if(!Ye.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-Y&&q>=0&&q<=w.height-O&&L.readPixels(U,q,Y,O,Ge.convert(Oe),Ge.convert(ke),ce)}finally{const Ne=C!==null?ae.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,U,q,Y,O,ce,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){const Ne=w.texture,Oe=Ne.format,ke=Ne.type;if(!Ye.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-Y&&q>=0&&q<=w.height-O){K.bindFramebuffer(L.FRAMEBUFFER,Ae);const Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(U,q,Y,O,Ge.convert(Oe),Ge.convert(ke),0);const at=C!==null?ae.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,at);const dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xf(L,dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(Re),L.deleteSync(dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,q=0){w.isTexture!==!0&&(sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const Y=Math.pow(2,-q),O=Math.floor(w.image.width*Y),ce=Math.floor(w.image.height*Y),ve=U!==null?U.x:0,Ae=U!==null?U.y:0;T.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,ve,Ae,O,ce),K.unbindTexture()},this.copyTextureToTexture=function(w,U,q=null,Y=null,O=0){w.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1],U=arguments[2],O=arguments[3]||0,q=null);let ce,ve,Ae,Ne,Oe,ke;q!==null?(ce=q.max.x-q.min.x,ve=q.max.y-q.min.y,Ae=q.min.x,Ne=q.min.y):(ce=w.image.width,ve=w.image.height,Ae=0,Ne=0),Y!==null?(Oe=Y.x,ke=Y.y):(Oe=0,ke=0);const Re=Ge.convert(U.format),at=Ge.convert(U.type);T.setTexture2D(U,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const dt=L.getParameter(L.UNPACK_ROW_LENGTH),ft=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ft=L.getParameter(L.UNPACK_SKIP_PIXELS),tt=L.getParameter(L.UNPACK_SKIP_ROWS),De=L.getParameter(L.UNPACK_SKIP_IMAGES),wt=w.isCompressedTexture?w.mipmaps[O]:w.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,wt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ae),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Oe,ke,ce,ve,Re,at,wt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Oe,ke,wt.width,wt.height,Re,wt.data):L.texSubImage2D(L.TEXTURE_2D,O,Oe,ke,ce,ve,Re,at,wt),L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,De),O===0&&U.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(w,U,q=null,Y=null,O=0){w.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,w=arguments[2],U=arguments[3],O=arguments[4]||0);let ce,ve,Ae,Ne,Oe,ke,Re,at,dt;const ft=w.isCompressedTexture?w.mipmaps[O]:w.image;q!==null?(ce=q.max.x-q.min.x,ve=q.max.y-q.min.y,Ae=q.max.z-q.min.z,Ne=q.min.x,Oe=q.min.y,ke=q.min.z):(ce=ft.width,ve=ft.height,Ae=ft.depth,Ne=0,Oe=0,ke=0),Y!==null?(Re=Y.x,at=Y.y,dt=Y.z):(Re=0,at=0,dt=0);const Ft=Ge.convert(U.format),tt=Ge.convert(U.type);let De;if(U.isData3DTexture)T.setTexture3D(U,0),De=L.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)T.setTexture2DArray(U,0),De=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const wt=L.getParameter(L.UNPACK_ROW_LENGTH),nt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zt=L.getParameter(L.UNPACK_SKIP_PIXELS),ri=L.getParameter(L.UNPACK_SKIP_ROWS),zt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke),w.isDataTexture||w.isData3DTexture?L.texSubImage3D(De,O,Re,at,dt,ce,ve,Ae,Ft,tt,ft.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(De,O,Re,at,dt,ce,ve,Ae,Ft,ft.data):L.texSubImage3D(De,O,Re,at,dt,ce,ve,Ae,Ft,tt,ft),L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ri),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt),O===0&&U.generateMipmaps&&L.generateMipmap(De),K.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),K.unbindTexture()},this.resetState=function(){N=0,A=0,C=null,K.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Eo?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===xa?"display-p3":"srgb"}}class bd extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Px{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=co,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Lt=new I;class fa{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=dn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),a=rt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),a=rt(a,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yd extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yi;const ss=new I,Mi=new I,Si=new I,Ei=new Le,as=new Le,Md=new ut,Bs=new I,rs=new I,Hs=new I,Jl=new Le,dr=new Le,Ql=new Le;class Lx extends Et{constructor(e=new yd){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new Wt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Px(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new fa(i,3,0,!1)),yi.setAttribute("uv",new fa(i,2,3,!1))}this.geometry=yi,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mi.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Si.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mi.multiplyScalar(-Si.z);const i=this.material.rotation;let a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));const o=this.center;Gs(Bs.set(-.5,-.5,0),Si,o,Mi,a,r),Gs(rs.set(.5,-.5,0),Si,o,Mi,a,r),Gs(Hs.set(.5,.5,0),Si,o,Mi,a,r),Jl.set(0,0),dr.set(1,0),Ql.set(1,1);let l=e.ray.intersectTriangle(Bs,rs,Hs,!1,ss);if(l===null&&(Gs(rs.set(-.5,.5,0),Si,o,Mi,a,r),dr.set(0,1),l=e.ray.intersectTriangle(Bs,Hs,rs,!1,ss),l===null))return;const c=e.ray.origin.distanceTo(ss);c<e.near||c>e.far||t.push({distance:c,point:ss.clone(),uv:Yt.getInterpolation(ss,Bs,rs,Hs,Jl,dr,Ql,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Gs(n,e,t,i,a,r){Ei.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(as.x=r*Ei.x-a*Ei.y,as.y=a*Ei.x+r*Ei.y):as.copy(Ei),n.copy(e),n.x+=as.x,n.y+=as.y,n.applyMatrix4(Md)}class ec extends jt{constructor(e,t,i,a,r,o,l,c,d){super(e,t,i,a,r,o,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class us extends Wt{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);const r=[],o=[],l=[],c=[],d=new I,p=new Le;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const _=i+u/t*a;d.x=e*Math.cos(_),d.y=e*Math.sin(_),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(o[h]/e+1)/2,p.y=(o[h+1]/e+1)/2,c.push(p.x,p.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xe extends Wt{constructor(e=1,t=1,i=1,a=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const d=this;a=Math.floor(a),r=Math.floor(r);const p=[],u=[],h=[],_=[];let x=0;const v=[],f=i/2;let m=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(p),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(_,2));function S(){const M=new I,N=new I;let A=0;const C=(t-e)/i;for(let R=0;R<=r;R++){const k=[],g=R/r,E=g*(t-e)+e;for(let P=0;P<=a;P++){const z=P/a,X=z*c+l,W=Math.sin(X),F=Math.cos(X);N.x=E*W,N.y=-g*i+f,N.z=E*F,u.push(N.x,N.y,N.z),M.set(W,C,F).normalize(),h.push(M.x,M.y,M.z),_.push(z,1-g),k.push(x++)}v.push(k)}for(let R=0;R<a;R++)for(let k=0;k<r;k++){const g=v[k][R],E=v[k+1][R],P=v[k+1][R+1],z=v[k][R+1];e>0&&(p.push(g,E,z),A+=3),t>0&&(p.push(E,P,z),A+=3)}d.addGroup(m,A,0),m+=A}function b(M){const N=x,A=new Le,C=new I;let R=0;const k=M===!0?e:t,g=M===!0?1:-1;for(let P=1;P<=a;P++)u.push(0,f*g,0),h.push(0,g,0),_.push(.5,.5),x++;const E=x;for(let P=0;P<=a;P++){const X=P/a*c+l,W=Math.cos(X),F=Math.sin(X);C.x=k*F,C.y=f*g,C.z=k*W,u.push(C.x,C.y,C.z),h.push(0,g,0),A.x=W*.5+.5,A.y=F*.5*g+.5,_.push(A.x,A.y),x++}for(let P=0;P<a;P++){const z=N+P,X=E+P;M===!0?p.push(X,X+1,z):p.push(X+1,X,z),R+=3}d.addGroup(m,R,M===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ki extends Xe{constructor(e=1,t=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,i,a,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new ki(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ro extends Wt{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};const r=[],o=[];l(a),d(i),p(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function l(S){const b=new I,M=new I,N=new I;for(let A=0;A<t.length;A+=3)_(t[A+0],b),_(t[A+1],M),_(t[A+2],N),c(b,M,N,S)}function c(S,b,M,N){const A=N+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const k=S.clone().lerp(M,R/A),g=b.clone().lerp(M,R/A),E=A-R;for(let P=0;P<=E;P++)P===0&&R===A?C[R][P]=k:C[R][P]=k.clone().lerp(g,P/E)}for(let R=0;R<A;R++)for(let k=0;k<2*(A-R)-1;k++){const g=Math.floor(k/2);k%2===0?(h(C[R][g+1]),h(C[R+1][g]),h(C[R][g])):(h(C[R][g+1]),h(C[R+1][g+1]),h(C[R+1][g]))}}function d(S){const b=new I;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(S),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function p(){const S=new I;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const M=f(S)/2/Math.PI+.5,N=m(S)/Math.PI+.5;o.push(M,1-N)}x(),u()}function u(){for(let S=0;S<o.length;S+=6){const b=o[S+0],M=o[S+2],N=o[S+4],A=Math.max(b,M,N),C=Math.min(b,M,N);A>.9&&C<.1&&(b<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),N<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function _(S,b){const M=S*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function x(){const S=new I,b=new I,M=new I,N=new I,A=new Le,C=new Le,R=new Le;for(let k=0,g=0;k<r.length;k+=9,g+=6){S.set(r[k+0],r[k+1],r[k+2]),b.set(r[k+3],r[k+4],r[k+5]),M.set(r[k+6],r[k+7],r[k+8]),A.set(o[g+0],o[g+1]),C.set(o[g+2],o[g+3]),R.set(o[g+4],o[g+5]),N.copy(S).add(b).add(M).divideScalar(3);const E=f(N);v(A,g+0,S,E),v(C,g+2,b,E),v(R,g+4,M,E)}}function v(S,b,M,N){N<0&&S.x===1&&(o[b]=S.x-1),M.x===0&&M.z===0&&(o[b]=N/2/Math.PI+.5)}function f(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.vertices,e.indices,e.radius,e.details)}}class Po extends Ro{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,a=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-i,0,-a,i,0,a,-i,0,a,i,-a,-i,0,-a,i,0,a,-i,0,a,i,0,-i,0,-a,i,0,-a,-i,0,a,i,0,a],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Po(e.radius,e.detail)}}class $t extends Wt{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let d=0;const p=[],u=new I,h=new I,_=[],x=[],v=[],f=[];for(let m=0;m<=i;m++){const S=[],b=m/i;let M=0;m===0&&o===0?M=.5/t:m===i&&c===Math.PI&&(M=-.5/t);for(let N=0;N<=t;N++){const A=N/t;u.x=-e*Math.cos(a+A*r)*Math.sin(o+b*l),u.y=e*Math.cos(o+b*l),u.z=e*Math.sin(a+A*r)*Math.sin(o+b*l),x.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),f.push(A+M,1-b),S.push(d++)}p.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const b=p[m][S+1],M=p[m][S],N=p[m+1][S],A=p[m+1][S+1];(m!==0||o>0)&&_.push(b,M,A),(m!==i-1||c<Math.PI)&&_.push(M,N,A)}this.setIndex(_),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dn extends Wt{constructor(e=1,t=.4,i=12,a=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:r},i=Math.floor(i),a=Math.floor(a);const o=[],l=[],c=[],d=[],p=new I,u=new I,h=new I;for(let _=0;_<=i;_++)for(let x=0;x<=a;x++){const v=x/a*r,f=_/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),l.push(u.x,u.y,u.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),h.subVectors(u,p).normalize(),c.push(h.x,h.y,h.z),d.push(x/a),d.push(_/i)}for(let _=1;_<=i;_++)for(let x=1;x<=a;x++){const v=(a+1)*_+x-1,f=(a+1)*(_-1)+x-1,m=(a+1)*(_-1)+x,S=(a+1)*_+x;o.push(v,f,S),o.push(f,m,S)}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class je extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qi extends je{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lo extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Dx extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const hr=new ut,tc=new I,nc=new I;class Sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),hr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ic=new ut,os=new I,ur=new I;class Ix extends Sd{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,a=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),os.setFromMatrixPosition(e.matrixWorld),i.position.copy(os),ur.copy(i.position),ur.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ur),i.updateMatrixWorld(),a.makeTranslation(-os.x,-os.y,-os.z),ic.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic)}}class pa extends Lo{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new Ix}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class jx extends Sd{constructor(){super(new pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sc extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new jx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ux{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ac(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=ac();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ac(){return performance.now()}const rc=new ut;class Ox{constructor(e,t,i=0,a=1/0){this.ray=new To(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rc),this}intersectObject(e,t=!0,i=[]){return po(e,this,i,t),i.sort(oc),i}intersectObjects(e,t=!0,i=[]){for(let a=0,r=e.length;a<r;a++)po(e[a],this,i,t);return i.sort(oc),i}}function oc(n,e){return n.distance-e.distance}function po(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){const r=n.children;for(let o=0,l=r.length;o<l;o++)po(r[o],e,t,!0)}}class lc{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kx extends ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);const cc={type:"change"},Do={type:"start"},Ed={type:"end"},Vs=new To,dc=new Cn,Fx=Math.cos(70*_f.DEG2RAD),bt=new I,kt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fr=1e-6;class zx extends kx{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Ri.ROTATE,TWO:Ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new si,this._lastTargetPosition=new I,this._quat=new si().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lc,this._sphericalDelta=new lc,this._scale=1,this._panOffset=new I,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new I,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hx.bind(this),this._onPointerDown=Bx.bind(this),this._onPointerUp=Gx.bind(this),this._onContextMenu=Kx.bind(this),this._onMouseWheel=Xx.bind(this),this._onKeyDown=qx.bind(this),this._onTouchStart=$x.bind(this),this._onTouchMove=Yx.bind(this),this._onMouseDown=Vx.bind(this),this._onMouseMove=Wx.bind(this),this._interceptControlDown=Zx.bind(this),this._interceptControlUp=Jx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cc),this.update(),this.state=ot.NONE}update(e=null){const t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=kt:i>Math.PI&&(i-=kt),a<-Math.PI?a+=kt:a>Math.PI&&(a-=kt),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const l=bt.length();o=this._clampDistance(l*this._scale);const c=l-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const d=new I(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(l),this.object.updateMatrixWorld(),o=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vs.origin.copy(this.object.position),Vs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vs.direction))<Fx?this.object.lookAt(this.target):(dc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vs.intersectPlane(dc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fr||this._lastTargetPosition.distanceToSquared(this.target)>fr?(this.dispatchEvent(cc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kt/60*this.autoRotateSpeed*e:kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;bt.copy(a).sub(this.target);let r=bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=e-i.left,r=t-i.top,o=i.width,l=i.height;this._mouse.x=a/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-kt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,r=Math.sqrt(i*i+a*a);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),a=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(a,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,a=e.pageY-t.y,r=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Bx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Hx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Gx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ed),this.state=ot.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Vx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ot.DOLLY;break;case Ii.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}break;case Ii.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(Do)}function Wx(n){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Xx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(n.preventDefault(),this.dispatchEvent(Do),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ed))}function qx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function $x(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ri.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ot.TOUCH_ROTATE;break;case Ri.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case Ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ot.TOUCH_DOLLY_PAN;break;case Ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(Do)}function Yx(n){switch(this._trackPointer(n),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ot.NONE}}function Kx(n){this.enabled!==!1&&n.preventDefault()}function Zx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Qx extends bd{constructor(){super();const e=new it;e.deleteAttribute("uv");const t=new je({side:It}),i=new je,a=new pa(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const r=new ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ne(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const l=new ne(e,i);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);const c=new ne(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const d=new ne(e,i);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);const p=new ne(e,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);const u=new ne(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const h=new ne(e,wi(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const _=new ne(e,wi(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);const x=new ne(e,wi(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);const v=new ne(e,wi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const f=new ne(e,wi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const m=new ne(e,wi(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function wi(n){const e=new ti;return e.color.setScalar(n),e}const ln=()=>new qi({color:14086394,transparent:!0,opacity:.34,roughness:.02,metalness:0,transmission:.9,thickness:.3,ior:1.5,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.35,side:sn}),e0=new je({color:10185535,roughness:.8}),Tt=new je({color:10134701,roughness:.35,metalness:.75});function Ws(n,e,t,i){const a=Math.max(.02,e*Math.min(1,Math.max(.05,i))),r=new Ln,o=new Xe(n,n,a,32,1,!1),l=new qi({color:new Pe(t),roughness:.08,metalness:0,transparent:!0,opacity:.86,transmission:.35,ior:1.33,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.1}),c=new ne(o,l);if(c.position.y=a/2,r.add(c),n>.05){const d=new ne(new us(n*.99,40),new qi({color:new Pe(t).offsetHSL(0,0,.08),roughness:.03,metalness:0,transparent:!0,opacity:.95,transmission:.15,clearcoat:1,envMapIntensity:1.5}));d.rotation.x=-Math.PI/2,d.position.y=a-.001,r.add(d);const p=new ne(new Dn(n*.985,.008,8,40),new je({color:new Pe(t).offsetHSL(0,0,.12),roughness:.2,transparent:!0,opacity:.85}));p.rotation.x=Math.PI/2,p.position.y=a-.004,r.add(p)}return r}const t0=["dropper","spoon","wire"];function n0(n){const e=n.y??0;return t0.indexOf(n.kind)>=0||(n.kind==="tube"||n.kind==="flask"||n.kind==="beaker")&&e>.3}function i0(n){const e=new Ln,t=(n.x??0)*.62,i=(n.z??0)*.62,a=n.y??0,r=n.kind==="tube"||n.kind==="flask"||n.kind==="beaker",o=a+(n.kind==="wire"?.55:r?.34:.3),l=o+.26,c=new je({color:2373711,roughness:.5,metalness:.45}),d=new ne(new it(.4,.06,.3),c);d.position.set(t+.34,.03,i),e.add(d);const p=new ne(new Xe(.018,.018,l,12),Tt);p.position.set(t+.34,l/2,i),e.add(p);const u=new ne(new it(.36,.028,.028),Tt);u.position.set(t+.17,o,i),e.add(u);const h=new ne(new Dn(r?.13:.07,.016,8,20),Tt);return h.rotation.x=Math.PI/2,h.position.set(t,o,i),e.add(h),e}function s0(n,e={}){const t=new Ln,i=n.scale??1,a=n.liquid??"#7fc4d8",r=n.level??(n.liquid?.55:0);if(n.kind==="beaker"||n.kind==="jar"){const o=n.kind==="beaker"?.4:.33,l=n.kind==="beaker"?.8:1,c=new ne(new Xe(o,o*.94,l,32,1,!0),ln());c.position.y=l/2,t.add(c);const d=new ne(new us(o*.94,32),ln());d.rotation.x=-Math.PI/2,d.position.y=.005,t.add(d);const p=new ne(new Dn(o,.022,10,40),new je({color:16777215,transparent:!0,opacity:.75,roughness:.1}));p.rotation.x=Math.PI/2,p.position.y=l,t.add(p),n.liquid&&t.add(Ws(o*.93,l,a,r))}else if(n.kind==="tube"){const c=new ne(new Xe(.11,.11,.8,24,1,!0),ln());c.position.y=.8/2,t.add(c);const d=new ne(new $t(.11,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),ln());t.add(d);const p=new ne(new Dn(.11,.014,8,24),new je({color:16777215,transparent:!0,opacity:.8}));p.rotation.x=Math.PI/2,p.position.y=.8,t.add(p);const u=new ne(new Dn(.11*.95,.012,8,24),new je({color:16777215,transparent:!0,opacity:.6}));u.rotation.x=Math.PI/2,u.position.y=.012,t.add(u),n.liquid&&t.add(Ws(.11*.9,.8,a,r))}else if(n.kind==="flask"){const o=new ne(new Xe(.1,.38,.72,28,1,!0),ln());o.position.y=.36,t.add(o);const l=new ne(new Xe(.1,.1,.3,20,1,!0),ln());l.position.y=.86,t.add(l);const c=new ne(new us(.38,28),ln());if(c.rotation.x=-Math.PI/2,c.position.y=.005,t.add(c),n.liquid){const d=r,p=.72*d,u=new ne(new Xe(.38*(.45+.55*d),.38,p,26),new je({color:new Pe(a),roughness:.3,transparent:!0,opacity:.9}));u.position.y=p/2,t.add(u)}}else if(n.kind==="burner"){const o=new ne(new Xe(.22,.26,.1,20),Tt);o.position.y=.05,t.add(o);const l=new ne(new Xe(.07,.08,.5,16),Tt);l.position.y=.35,t.add(l)}else if(n.kind==="balance"){const o=new ne(new it(.9,.08,.6),Tt);o.position.y=.04,t.add(o);const l=new ne(new Xe(.05,.05,.5,12),Tt);l.position.y=.3,t.add(l);const c=new ne(new Xe(.3,.3,.03,24),Tt);c.position.y=.56,t.add(c)}else if(n.kind==="stand"){const o=new ne(new it(.55,.06,.4),Tt);o.position.y=.03,t.add(o);const l=new ne(new Xe(.035,.035,1.5,12),Tt);l.position.y=.78,t.add(l);const c=new ne(new it(.5,.04,.06),Tt);c.position.set(.22,1.05,0),t.add(c)}else if(n.kind==="cell"){const o=new ne(new it(1.1,.5,.6),ln());o.position.y=.25,t.add(o),t.add(Ws(0,0,a,.1));const l=new ne(new it(1.04,.36,.54),new je({color:new Pe(a),transparent:!0,opacity:.55,roughness:.2}));l.position.y=.22,t.add(l),[-.32,.32].forEach(c=>{const d=new ne(new it(.05,.5,.42),Tt);d.position.set(c,.34,0),t.add(d)})}else if(n.kind==="tray"){const o=new ne(new it(1.4,.06,.7),new je({color:14212835,roughness:.4,metalness:.5}));o.position.y=.03,t.add(o)}else if(n.kind==="spoon"){const o=new ne(new Xe(.018,.018,.7,10),Tt);o.position.y=.35,t.add(o);const l=new ne(new $t(.07,14,10,0,Math.PI*2,0,Math.PI/2),Tt);l.rotation.x=Math.PI,l.position.y=.02,t.add(l)}else if(n.kind==="dropper"){const o=new ne(new Xe(.05,.02,.5,14),ln());o.position.y=.25,t.add(o);const l=new ne(new $t(.09,16,12),new je({color:14241615,roughness:.6}));l.position.y=.55,t.add(l)}else if(n.kind==="watch"){const o=new ne(new Xe(.32,.32,.06,28,1,!0),ln());o.position.y=.03,t.add(o),n.liquid&&t.add(Ws(.3,.06,a,Math.min(1,r)))}else if(n.kind==="electrode"){const o=new ne(new it(.06,.95,.5),new je({color:new Pe(n.metal??"#b8c0c8"),roughness:.32,metalness:.85}));o.position.y=.48,t.add(o);const l=new ne(new Xe(.025,.025,.16,10),Tt);l.position.y=1.02,t.add(l)}else if(n.kind==="meter"){const o=new ne(new it(.62,.42,.18),new je({color:1780550,roughness:.5}));o.position.y=.21,t.add(o);const l=new ne(new Ki(.46,.24),new je({color:13624275,emissive:1985068,emissiveIntensity:.25}));l.position.set(0,.23,.1),t.add(l)}else if(n.kind==="wire"){const o=new ne(new Xe(.02,.02,.7,10),new je({color:12088115,metalness:.9,roughness:.3}));o.rotation.z=Math.PI/2,o.position.y=.6,t.add(o)}else if(n.kind==="lamp"){const o=new ne(new Xe(.11,.13,.07,18),new je({color:2831940,roughness:.5,metalness:.5}));o.position.y=.035,t.add(o);const l=(e.tint??[]).some(d=>d.id===n.id),c=new ne(new $t(.13,20,16),new qi({color:l?16773304:14279916,roughness:.05,transmission:.85,thickness:.2,transparent:!0,opacity:.55,emissive:new Pe(l?16769162:0),emissiveIntensity:l?1.4:0}));if(c.position.y=.26,t.add(c),l){const d=new pa(16768922,1.6,2.2,2);d.position.y=.28,t.add(d)}}else if(n.kind==="battery"){const o=new Pe(n.color??"#1e3a5f"),l=new ne(new it(.5,.24,.24),new je({color:o,roughness:.45,metalness:.3}));l.position.y=.12,t.add(l);const c=new ne(new Xe(.035,.035,.05,12),Tt);c.position.set(.19,.26,0),t.add(c);const d=new ne(new Xe(.045,.045,.03,12),new je({color:2763306,roughness:.7}));d.position.set(-.19,.25,0),t.add(d)}else if(n.kind==="magnet"){const o=new ne(new it(.26,.16,.16),new je({color:12597547,roughness:.4,metalness:.2}));o.position.set(-.14,.08,0),t.add(o);const l=new ne(new it(.26,.16,.16),new je({color:2388387,roughness:.4,metalness:.2}));l.position.set(.14,.08,0),t.add(l)}else if(n.kind==="compass"){const o=new ne(new Xe(.17,.17,.04,24),new je({color:15988472,roughness:.3}));o.position.y=.03,t.add(o);const l=new ne(new Dn(.17,.014,8,26),Tt);l.rotation.x=Math.PI/2,l.position.y=.05,t.add(l);const c=new ne(new it(.26,.012,.035),new je({color:12597547,roughness:.4}));c.position.y=.055,c.rotation.y=(e.tint??[]).some(d=>d.id===n.id)?Math.PI/2:n.rotate??0,t.add(c)}else if(n.kind==="ball"){const o=new ne(new $t(.14,24,18),new je({color:new Pe(n.metal??n.color??"#c94f4f"),roughness:.35}));o.position.y=.14,t.add(o)}else if(n.kind==="seed"){const o=new ne(new $t(.055,14,12),new je({color:new Pe(n.color??"#b98b4a"),roughness:.6}));o.scale.set(1,.7,.75),o.position.y=.04,t.add(o)}else if(n.kind==="block"){const o=new ne(new it(.26,.26,.26),new je({color:new Pe(n.color??"#8d9aa6"),roughness:.72,metalness:.05}));o.position.y=.13,t.add(o)}else if(n.kind==="plant"){const o=new ne(new Xe(.15,.12,.18,18),new je({color:11100479,roughness:.7}));o.position.y=.09,t.add(o);const l=new ne(new Xe(.14,.14,.03,18),new je({color:4863268,roughness:.9}));l.position.y=.18,t.add(l);const c=new ne(new Xe(.014,.018,.42,10),new je({color:4160058,roughness:.7}));c.position.y=.39,t.add(c),[-1,1].forEach(d=>{const p=new ne(new $t(.09,14,10),new je({color:5151301,roughness:.6}));p.scale.set(1.5,.35,.9),p.position.set(d*.1,.42,0),p.rotation.z=d*.4,t.add(p)})}else if(n.kind==="rock"){const o=new ne(new Po(.2,0),new je({color:new Pe(n.color??"#9a958c"),roughness:.9,flatShading:!0}));o.position.y=.17,o.scale.set(1.1,.85,1),t.add(o)}else if(n.kind==="balloon"){const o=new ne(new $t(.16,22,16),new je({color:new Pe(n.color??"#d95f8a"),roughness:.25}));o.position.y=.42,o.scale.set(1,1.15,1),t.add(o);const l=new ne(new Xe(.03,.05,.06,10),new je({color:new Pe(n.color??"#d95f8a"),roughness:.3}));l.position.y=.24,t.add(l);const c=new ne(new Xe(.006,.006,.22,6),new je({color:14606046,roughness:.8}));c.position.y=.11,t.add(c)}else if(n.kind==="nail"){const o=new ne(new Xe(.022,.012,.42,12),new je({color:10134443,roughness:.35,metalness:.85}));o.position.y=.21,t.add(o);const l=new ne(new Xe(.055,.055,.03,14),new je({color:11055288,roughness:.3,metalness:.85}));l.position.y=.43,t.add(l)}else if(n.kind==="candle"){const o=new ne(new Xe(.07,.075,.34,18),new je({color:15919830,roughness:.55}));o.position.y=.17,t.add(o);const l=new ne(new Xe(.008,.008,.07,6),new je({color:2829099,roughness:.9}));if(l.position.y=.37,t.add(l),(e.flame??[]).indexOf(n.id)>=0){const c=new ne(new ki(.055,.2,16),new ti({color:16762977,transparent:!0,opacity:.92}));c.position.y=.49,t.add(c);const d=new pa(16757596,1.1,1.8,2);d.position.y=.5,t.add(d)}}else if(n.kind==="ruler"){const o=new ne(new it(.9,.025,.13),new je({color:14205066,roughness:.6}));o.position.y=.015,t.add(o)}else if(n.kind==="car"){const o=new ne(new it(.34,.12,.18),new je({color:new Pe(n.color??"#2f6fa8"),roughness:.4}));o.position.y=.12,t.add(o);const l=new ne(new it(.16,.09,.16),new je({color:13624303,roughness:.2}));l.position.set(-.02,.21,0),t.add(l),[-.11,.11].forEach(c=>{[-.09,.09].forEach(d=>{const p=new ne(new Xe(.045,.045,.03,14),new je({color:2302755,roughness:.8}));p.rotation.x=Math.PI/2,p.position.set(c,.05,d),t.add(p)})})}else if(n.kind==="cable"){const o=new ne(new it(.86,.03,.05),new je({color:new Pe(n.color??"#8c2f2f"),roughness:.65}));o.position.y=.016,o.rotation.y=n.rotate??0,t.add(o)}else if(n.kind==="plate"){const o=new ne(new Xe(.3,.26,.04,26),new je({color:16054265,roughness:.25}));o.position.y=.02,t.add(o)}return t.scale.setScalar(i*1.15),t.position.set((n.x??0)*.62,n.y??0,(n.z??0)*.62),n.rotate&&(t.rotation.y=n.rotate),t.userData.itemId=n.id,t.userData.kind=n.kind,t.traverse(o=>{o.userData.itemId=n.id}),t}function ba({items:n,fx:e={},onPick:t,selected:i,focus:a,height:r=320,hint:o="لفّ المشهد بإصبعك، ودوس على أي أداة"}){const l=se.useRef(null),[c,d]=se.useState(!1);return se.useEffect(()=>{const p=l.current;if(!p)return;const u=new bd,h=document.createElement("canvas");h.width=4,h.height=256;const _=h.getContext("2d");if(_){const K=_.createLinearGradient(0,0,0,256);K.addColorStop(0,"#0d1b2e"),K.addColorStop(.55,"#1c3554"),K.addColorStop(1,"#31536f"),_.fillStyle=K,_.fillRect(0,0,4,256)}const x=new ec(h);x.colorSpace=nn,u.background=x;const v=new Vt(38,1,.1,100);v.position.set(0,2.15,3.75);const f=new Rx({antialias:!0,alpha:!1});f.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),f.shadowMap.enabled=!0,f.shadowMap.type=Hc,f.toneMapping=Vc,f.toneMappingExposure=1.05,p.appendChild(f.domElement),f.domElement.style.width="100%",f.domElement.style.display="block",f.domElement.style.borderRadius="14px",f.domElement.style.touchAction="none";const m=new zx(v,f.domElement);m.enablePan=!1,m.enableDamping=!0,m.dampingFactor=.09,m.minDistance=2.6,m.maxDistance=8,m.minPolarAngle=.35,m.maxPolarAngle=Math.PI/2.15,m.target.set(0,.58,0);const S=new uo(f);u.environment=S.fromScene(new Qx,.05).texture,u.add(new Dx(14674421,2768213,.9));const b=new sc(16777215,2.4);b.position.set(2.2,4.2,2.6),b.castShadow=!0,b.shadow.mapSize.set(1024,1024),b.shadow.camera.left=-3,b.shadow.camera.right=3,b.shadow.camera.top=3,b.shadow.camera.bottom=-3,b.shadow.camera.near=.5,b.shadow.camera.far=12,b.shadow.bias=-6e-4,u.add(b);const M=new sc(16777215,.55);M.position.set(-3,2.5,-2),u.add(M);const N=new ne(new it(4.4,.22,2.4),e0);N.position.y=-.11,N.receiveShadow=!0,u.add(N);const A=new ne(new it(4.36,.04,2.36),new je({color:15922938,roughness:.38,metalness:.04}));A.position.y=.01,A.receiveShadow=!0,u.add(A);const C=new ne(new Ki(8,5),new je({color:1914196,roughness:.95}));C.position.set(0,2.1,-2),C.receiveShadow=!0,u.add(C);const R=new ne(new it(2.6,.012,1.25),new je({color:2835031,roughness:.9}));R.position.set(0,.032,.05),R.receiveShadow=!0,u.add(R);const k=new ne(new it(3.4,.06,.34),new je({color:10185535,roughness:.8}));k.position.set(0,1.28,-1.55),k.castShadow=!0,u.add(k),[8369096,13148287,9417627,12166088].forEach((K,V)=>{const ae=new Ln,T=new ne(new Xe(.09,.09,.26,16),new qi({color:K,roughness:.15,transmission:.6,thickness:.2,transparent:!0,opacity:.85}));T.position.y=.13,ae.add(T);const y=new ne(new Xe(.035,.045,.1,12),new je({color:14673902,roughness:.4}));y.position.y=.31,ae.add(y),ae.position.set(-1.15+V*.52,1.31,-1.55),u.add(ae)});const E=[],P=[],z=[],X={},W=new Set((e.precipitate??[]).map(K=>K.id));n.map(K=>W.has(K.id)?{...K,liquid:void 0,level:0}:K).forEach(K=>{var ae,T;const V=s0(K,e);if(V.traverse(y=>{const D=y;D.isMesh&&(D.castShadow=!0,D.receiveShadow=!0)}),u.add(V),z.push(V),X[K.id]=V,n0(K)){const y=i0(K);y.traverse(D=>{const G=D;G.isMesh&&(G.castShadow=!0,G.receiveShadow=!0)}),u.add(y)}if((K.kind==="beaker"||K.kind==="jar"||K.kind==="flask"||K.kind==="tube")&&(ae=e.bubbles)!=null&&ae.includes(K.id)){const y=K.kind==="tube"?.09:.3,D=(K.kind==="tube"?.8:K.kind==="jar"?1:.72)*.9;for(let G=0;G<16;G+=1){const ee=new ne(new $t(.022+Math.random()*.02,8,6),new je({color:16777215,transparent:!0,opacity:.85,roughness:.2})),Z=(K.x??0)+(Math.random()-.5)*y*1.6,_e=(K.z??0)+(Math.random()-.5)*y*1.6,le=Math.random()*.1;ee.position.set(Z,le,_e),u.add(ee),E.push({mesh:ee,speed:.25+Math.random()*.5,top:D,base:le,radius:y,cx:Z,cz:_e})}}if(K.kind==="burner"&&((T=e.flame)!=null&&T.includes(K.id))){const y=(K.x??0)*.62,D=(K.z??0)*.62,G=new ne(new ki(.14,.5,20,1,!0),new ti({color:3108304,transparent:!0,opacity:.45,side:sn}));G.position.set(y,(K.y??0)+.78,D),u.add(G);const ee=new ne(new ki(.085,.36,20),new ti({color:9422079,transparent:!0,opacity:.95}));ee.position.set(y,(K.y??0)+.72,D),u.add(ee);const Z=new ne(new ki(.035,.14,16),new ti({color:16777215,transparent:!0,opacity:.95}));Z.position.set(y,(K.y??0)+.66,D),u.add(Z);const _e=new pa(7648511,1.4,2.4,2);_e.position.set(y,(K.y??0)+.7,D),u.add(_e),P.push({mesh:ee,phase:Math.random()*Math.PI,extra:G,core:Z,light:_e})}});const Q=[];(e.drip??[]).forEach(K=>{var Z,_e;const V=X[K.id],ae=n.find(le=>le.id===K.to);if(!V||!ae)return;const T=V.position.clone(),y=(ae.y??0)+(ae.kind==="tube"?.78:ae.kind==="beaker"?.72:.9),D=new I((ae.x??0)*.62,y+.16,(ae.z??0)*.62),G=((Z=(e.tint??[]).find(le=>le.id===K.to))==null?void 0:Z.color)??((_e=(e.precipitate??[]).find(le=>le.id===K.to))==null?void 0:_e.color)??"#9ed2f0",ee=[];for(let le=0;le<3;le+=1){const be=new ne(new $t(.026,10,8),new qi({color:new Pe(G),roughness:.1,transmission:.4,transparent:!0,opacity:.92}));be.position.set(D.x,-5,D.z),u.add(be),ee.push(be)}Q.push({g:V,from:T,to:D,t:-.6,dropY:y,drops:ee,color:G})});const B=[];(e.steam??[]).forEach(K=>{const V=n.find(ae=>ae.id===K);if(V)for(let ae=0;ae<12;ae+=1){const T=document.createElement("canvas");T.width=64,T.height=64;const y=T.getContext("2d");if(y){const _e=y.createRadialGradient(32,32,2,32,32,30);_e.addColorStop(0,"rgba(255,255,255,0.85)"),_e.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=_e,y.fillRect(0,0,64,64)}const D=new ec(T),G=new Lx(new yd({map:D,transparent:!0,opacity:.5,depthWrite:!1})),ee=(V.x??0)*.62+(Math.random()-.5)*.18,Z=(V.z??0)*.62+(Math.random()-.5)*.18;G.position.set(ee,.55+Math.random()*.2,Z),G.scale.setScalar(.16+Math.random()*.1),u.add(G),B.push({mesh:G,speed:.22+Math.random()*.2,life:Math.random(),ox:ee,oz:Z,top:1.25})}});const oe=new Map;(e.tint??[]).forEach(K=>oe.set(K.id,K.color));const me=new Map;(e.gas??[]).forEach(K=>me.set(K.id,K.color)),z.forEach(K=>{const V=K.userData.itemId,ae=oe.get(V)??me.get(V);ae&&K.traverse(T=>{const y=T;if(!y.isMesh)return;const D=y.material;!D||!("color"in D)||(D.transparent&&D.opacity<.45?(D.color=new Pe(ae),D.opacity=.55):D.color=new Pe(ae))})}),(e.precipitate??[]).forEach(K=>{const V=n.find(ee=>ee.id===K.id),ae=z.find(ee=>ee.userData.itemId===K.id);if(!V||!ae)return;const T=V.kind==="tube",y=T?.088:V.kind==="jar"?.29:.33,D=T?.22:.2,G=new ne(new Xe(y,y,D,28),new je({color:new Pe(K.color),roughness:.5,metalness:.02}));G.position.y=D/2+.015,G.castShadow=!0,ae.add(G)});const Se=new Ox,he=new Le;let ue=null;const $=(K,V,ae)=>{if(!ue||!t){ue=null;return}const T=Math.hypot(K-ue.x,V-ue.y);if(ue=null,T>ae)return;const y=f.domElement.getBoundingClientRect();he.x=(K-y.left)/y.width*2-1,he.y=-((V-y.top)/y.height)*2+1,Se.setFromCamera(he,v);const G=Se.intersectObjects(u.children,!0).find(ee=>{var Z;return ee.object.userData.itemId&&((Z=n.find(_e=>_e.id===ee.object.userData.itemId))==null?void 0:Z.clickable)!==!1});G&&t(G.object.userData.itemId)},te=typeof window<"u"&&"PointerEvent"in window,de=K=>{K.isPrimary!==!1&&(ue={x:K.clientX,y:K.clientY})},fe=K=>{K.isPrimary!==!1&&$(K.clientX,K.clientY,14)},Ce=()=>{ue=null},Ie=K=>{const V=K.touches[0];V&&(ue={x:V.clientX,y:V.clientY})},He=K=>{const V=K.changedTouches[0];V&&$(V.clientX,V.clientY,16)};te?(f.domElement.addEventListener("pointerdown",de,{passive:!0}),f.domElement.addEventListener("pointerup",fe,{passive:!0}),f.domElement.addEventListener("pointercancel",Ce),window.addEventListener("pointerup",fe,{passive:!0})):(f.domElement.addEventListener("touchstart",Ie,{passive:!0}),f.domElement.addEventListener("touchend",He,{passive:!0}));const Je=()=>{const K=p.clientWidth||320;f.setSize(K,r,!1),v.aspect=K/r,v.updateProjectionMatrix()};Je(),window.addEventListener("resize",Je),d(!0);const qe=[];(e.move??[]).forEach(K=>{const V=X[K.id];if(!V)return;const ae=V.position.clone(),T=new I(K.x===void 0?ae.x:K.x*.62,K.y===void 0?ae.y:K.y,K.z===void 0?ae.z:K.z*.62);qe.push({g:V,from:ae,to:T,ms:Math.max(150,K.ms??700),t:0})});const L=[];(e.spin??[]).forEach(K=>{const V=X[K.id];V&&L.push({g:V,speed:K.speed??1})});let Nt=0;const $e=new Ux,Ye=()=>{const K=Math.min(.05,$e.getDelta());E.forEach(V=>{V.mesh.position.y+=V.speed*K,V.mesh.position.y>V.top&&(V.mesh.position.y=V.base,V.mesh.position.x=V.cx+(Math.random()-.5)*V.radius,V.mesh.position.z=V.cz+(Math.random()-.5)*V.radius)}),P.forEach(V=>{V.phase+=K*9,V.mesh.scale.y=.9+Math.sin(V.phase)*.16,V.mesh.scale.x=.94+Math.cos(V.phase*.8)*.08,V.extra&&(V.extra.scale.y=.95+Math.sin(V.phase*.7+1)*.12,V.extra.rotation.y+=K*1.6),V.core&&(V.core.scale.y=.92+Math.cos(V.phase*1.3)*.1),V.light&&(V.light.intensity=1.15+Math.sin(V.phase*2.1)*.35)}),Q.forEach(V=>{V.t+=K;const ae=V.t%3.6,T=Math.max(0,Math.min(1,ae/1.9)),y=G=>G<.5?2*G*G:1-Math.pow(-2*G+2,2)/2;if(T<=0)V.g.position.copy(V.from),V.g.rotation.z=0;else if(T<.42)V.g.position.lerpVectors(V.from,V.to,y(T/.42)),V.g.rotation.z=0;else if(T<.72)V.g.position.copy(V.to),V.g.rotation.z=-.5*Math.min(1,(T-.42)/.1);else{const G=y((T-.72)/.28);V.g.position.lerpVectors(V.to,V.from,G),V.g.rotation.z=-.5*(1-G)}const D=.48;V.drops.forEach((G,ee)=>{const Z=(ae-D-ee*.12)/.34;Z>0&&Z<1?(G.visible=!0,G.position.set(V.to.x,V.to.y-.12-Z*.42,V.to.z),G.scale.setScalar(1-Z*.25)):G.visible=!1})}),B.forEach(V=>{V.life+=K*V.speed,V.life>1&&(V.life=0),V.mesh.position.y=.55+V.life*(V.top-.55),V.mesh.position.x=V.ox+Math.sin(V.life*7)*.05,V.mesh.position.z=V.oz+Math.cos(V.life*5)*.04;const ae=V.mesh.material;ae.opacity=.42*(1-V.life),V.mesh.scale.setScalar(.14+V.life*.22)}),qe.forEach(V=>{if(V.t>=1)return;V.t=Math.min(1,V.t+K*1e3/V.ms);const ae=V.t<.5?2*V.t*V.t:1-Math.pow(-2*V.t+2,2)/2;V.g.position.lerpVectors(V.from,V.to,ae)}),L.forEach(V=>{V.g.rotation.y+=K*V.speed}),m.update(),f.render(u,v),Nt=requestAnimationFrame(Ye)};return Ye(),()=>{cancelAnimationFrame(Nt),window.removeEventListener("resize",Je),f.domElement.removeEventListener("pointerdown",de),f.domElement.removeEventListener("pointerup",fe),f.domElement.removeEventListener("pointercancel",Ce),window.removeEventListener("pointerup",fe),f.domElement.removeEventListener("touchstart",Ie),f.domElement.removeEventListener("touchend",He),m.dispose(),u.traverse(K=>{var ae,T,y;const V=K;if(V.isMesh){(T=(ae=V.geometry)==null?void 0:ae.dispose)==null||T.call(ae);const D=V.material;Array.isArray(D)?D.forEach(G=>{var ee;return(ee=G.dispose)==null?void 0:ee.call(G)}):(y=D==null?void 0:D.dispose)==null||y.call(D)}}),f.dispose(),f.domElement.parentElement===p&&p.removeChild(f.domElement)}},[n,e,t,r,a,i]),s.jsxs("div",{className:"lab3d",children:[s.jsx("div",{ref:l,className:"lab3d__canvas",style:{minHeight:r}}),c?null:s.jsx("div",{className:"lab3d__loading",children:"جاري تحميل المشهد…"}),s.jsx("div",{className:"lab3d__hint",children:o}),t?s.jsx("div",{className:"lab3d__chips",children:n.filter(p=>p.label).map(p=>s.jsx("button",{type:"button",className:"lab3d__chip",onClick:()=>t(p.id),children:p.label},p.id))}):null,i?s.jsxs("div",{className:"lab3d__sel",children:["الأداة المختارة: ",i]}):null]})}function ya({title:n,kicker:e,sub:t,children:i}){return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:e}),s.jsx("h1",{className:"c-pagehead__title",children:n}),s.jsx("p",{className:"c-pagehead__sub",children:t})]}),i,s.jsx("div",{className:"chem-foot",children:s.jsx(Ee,{to:"/lab/chem",className:"c-btn c-btn--ghost-dark",children:"رجوع لمعمل الكيمياء"})})]})})}function a0(n){const e=new Map,t=new Map,i=new Map,a=new Map,r=new Map,o=new Set,l=new Set,c=new Set,d=new Set;n.forEach(u=>{(u.tint??[]).forEach(h=>e.set(h.id,h.color)),(u.gas??[]).forEach(h=>t.set(h.id,h.color)),(u.precipitate??[]).forEach(h=>i.set(h.id,h.color)),(u.move??[]).forEach(h=>a.set(h.id,h)),(u.spin??[]).forEach(h=>r.set(h.id,h)),(u.bubbles??[]).forEach(h=>o.add(h)),(u.flame??[]).forEach(h=>l.add(h)),(u.steam??[]).forEach(h=>c.add(h)),(u.spark??[]).forEach(h=>d.add(h))});const p={};return e.size&&(p.tint=[...e].map(([u,h])=>({id:u,color:h}))),t.size&&(p.gas=[...t].map(([u,h])=>({id:u,color:h}))),i.size&&(p.precipitate=[...i].map(([u,h])=>({id:u,color:h}))),a.size&&(p.move=[...a.values()]),r.size&&(p.spin=[...r.values()]),o.size&&(p.bubbles=[...o]),l.size&&(p.flame=[...l]),c.size&&(p.steam=[...c]),d.size&&(p.spark=[...d]),p}function r0({cfg:n}){var b;const[e,t]=se.useState(0),[i,a]=se.useState(null),[r,o]=se.useState(""),l=e>0?n.steps[e-1]:null,c=se.useMemo(()=>a0(n.steps.slice(0,e).map(M=>M.fx)),[n,e]),d=l?c:{},p=l?l.rows:n.start.rows,u=l?l.note:n.start.note;se.useEffect(()=>{t(0),a(null),o("")},[n.id]);const h=se.useMemo(()=>{if(!l)return d;const M=n.items.filter(R=>R.kind==="dropper");if(!M.length)return d;const N=new Set(n.items.filter(R=>["tube","beaker","flask","jar","watch"].indexOf(R.kind)>=0).map(R=>R.id)),A=[...l.fx.tint??[],...l.fx.precipitate??[]].filter(R=>N.has(R.id)&&!M.some(k=>k.id===R.id));if(!A.length)return d;const C=A.map((R,k)=>({id:(M[k]??M[0]).id,to:R.id}));return{...d,drip:C}},[n,l,d]),_=se.useCallback(M=>{const N=n.items.find(A=>A.id===M);a((N==null?void 0:N.label)??M)},[n]),x=n.steps.length,v=e>=x,f=e===0?n.steps[0]:n.steps[e-1],m=e===0?1:e,S=M=>{if(!(M<e)){if(M>e){o(`لسه في خطوة قبل دي — اعمل «${n.steps[e].label}» الأول.`);return}o(""),t(e+1)}};return s.jsxs(ya,{kicker:n.unit,title:n.title,sub:n.goal,children:[s.jsxs("div",{className:"chem-guide",children:[s.jsxs("div",{className:"chem-guide__top",children:[s.jsx("span",{className:"chem-guide__num",children:v?"خلصت ✓":`الخطوة ${m} من ${x}`}),s.jsx("span",{className:"chem-guide__title",children:v?"التجربة كاملة":f.label})]}),v?s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"تمّت التجربة:"})," عملت كل الخطوات بالترتيب. راجع القراءات تحت، أو دوس «إعادة التجربة» لو عايز تعيدها من الأول."]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"المطلوب:"})," ",f.label,"."]}),s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"اللي هتشوفه بعدها:"})," ",(f.rows||[]).map(M=>`${M[0]}: ${M[1]}`).join(" — ")]})]})]}),s.jsx(ba,{items:n.items,fx:h,onPick:_,selected:i??void 0,focus:l?l.focus??((b=n.items[0])==null?void 0:b.id):void 0}),s.jsxs("div",{className:"chem-pick",children:[n.steps.map((M,N)=>s.jsxs("button",{type:"button",className:N<e?"c-btn c-btn--ghost-dark chem-step chem-step--done":N===e?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",disabled:N<e,onClick:()=>S(N),children:[N<e?"✓ ":`${N+1}. `,M.label]},M.key)),e>0?s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark chem-step",onClick:()=>{t(0),o("")},children:"إعادة التجربة"}):null]}),r?s.jsx("p",{className:"chem-warn",children:r}):null,s.jsx("div",{className:"chem-read",children:p.map(([M,N])=>s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:M}),s.jsx("b",{children:N})]},M))}),l!=null&&l.eq?s.jsx("div",{className:"chem-eq",dir:"ltr",children:l.eq}):null,s.jsx("p",{className:"chem-note",children:u})]})}const hc=[{id:"hcl",name:"حمض هيدروكلوريك مخفف",kind:"acid",color:"#eef7fb"},{id:"naoh",name:"هيدروكسيد صوديوم",kind:"base",color:"#eef7fb"},{id:"water",name:"ماء مقطر",kind:"neutral",color:"#eef7fb"}],uc=[{id:"litmus",name:"عباد الشمس",acid:["أحمر","#d1495b"],base:["أزرق","#2f6fbf"],neutral:["بنفسجي","#8a5fa8"]},{id:"phenol",name:"فينولفثالين",acid:["عديم اللون","#eef7fb"],base:["وردي قرمزي","#e0559b"],neutral:["عديم اللون","#eef7fb"]},{id:"methyl",name:"ميثيل برتقالي",acid:["أحمر","#e2453f"],base:["أصفر","#f2c53d"],neutral:["برتقالي","#ef9a3d"]},{id:"bromo",name:"بروموثيمول أزرق",acid:["أصفر","#f0d94a"],base:["أزرق","#2b6fb5"],neutral:["أخضر","#3f9e63"]}];function wd({step:n,total:e,title:t,need:i,see:a,finished:r,doneText:o}){return s.jsxs("div",{className:"chem-guide",children:[s.jsxs("div",{className:"chem-guide__top",children:[s.jsx("span",{className:"chem-guide__num",children:r?"خلصت ✓":`الخطوة ${n} من ${e}`}),s.jsx("span",{className:"chem-guide__title",children:r?"التجربة كاملة":t})]}),r?s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"تمّت التجربة:"})," ",o]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"المطلوب:"})," ",i]}),s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"اللي هتشوفه بعدها:"})," ",a]})]})]})}function o0(){const[n,e]=se.useState(hc[0]),[t,i]=se.useState(uc[0]),[a,r]=se.useState(!1),[o,l]=se.useState(!1),[c,d]=se.useState(!1),[p,u]=se.useState(!1),[h,_]=se.useState(""),x=t[n.kind],v=a?x[1]:n.color,f=o?c?a?p?4:3:2:1:0,m=f>=4,b=[{t:"اختار المحلول",need:"اختار محلول من التلاتة (حمض، قاعدة، متعادل).",see:"الكأس بيتغيّر للمحلول اللي اخترته، والقراءات تحت بتتحدّث."},{t:"اختار الكاشف",need:"اختار كاشف من الأربعة.",see:"اسم الكاشف بيظهر في القراءات، والقطارة بقت جاهزة."},{t:"أضف قطرات الكاشف",need:"دوس «أضف قطرات الكاشف» أو دوس على القطارة في المشهد.",see:"لون المحلول في الكأس بيتغيّر للون الكاشف في الوسط ده."},{t:"اقرأ النتيجة",need:"اقرأ اللون ونوع المحلول، وبعدها دوس «قرأت النتيجة».",see:"تعرف ليه الكاشف ده بالذات بيتستخدم مع الحمض أو القاعدة."}][Math.min(f,3)],M=()=>{if(!o||!c){_(`لسه في خطوة قبل دي — ${o?"اختار «الكاشف» الأول":"اختار «المحلول» الأول"}.`);return}r(!0),u(!1),_("")};return s.jsxs(ya,{kicker:"الباب الثاني — التحليل الكيميائي",title:"الكواشف والدلالة",sub:"تختار المحلول والكاشف، وتشوف اللون اللي بيتحول ليه فعليًا.",children:[s.jsx(wd,{step:f+1,total:4,title:b.t,need:b.need,see:b.see,finished:m,doneText:"اخترت المحلول والكاشف، أضفت القطرات، وقرأت اللون. جرّب كاشف تاني على نفس المحلول وشوف اللون بيختلف إزاي."}),s.jsx(ba,{items:[{id:"beaker",kind:"beaker",x:-.7,z:.2,liquid:v,level:.55,label:"كأس به المحلول"},{id:"drop",kind:"dropper",x:.55,z:.35,y:.55,label:"قطارة الكاشف"},{id:"watch",kind:"watch",x:1.1,z:-.6,label:"طبق ساعة"}],fx:a?{tint:[{id:"beaker",color:x[1]}]}:{},onPick:N=>{N==="drop"&&M()}}),s.jsx("div",{className:"chem-pick",children:hc.map(N=>s.jsx("button",{type:"button",className:N.id===n.id?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step",onClick:()=>{e(N),r(!1),u(!1),l(!0),_("")},children:N.name},N.id))}),s.jsx("div",{className:"chem-pick",children:uc.map(N=>s.jsx("button",{type:"button",className:o?N.id===t.id?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:()=>{i(N),r(!1),u(!1),d(!0),_("")},children:N.name},N.id))}),s.jsxs("div",{className:"chem-pick",children:[s.jsx("button",{type:"button",className:o&&c?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:M,children:"أضف قطرات الكاشف"}),s.jsx("button",{type:"button",className:a?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:()=>{if(!a){_("لسه في خطوة قبل دي — أضف قطرات الكاشف الأول.");return}u(!0),_("")},children:"قرأت النتيجة"}),a?s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark chem-step",onClick:()=>{r(!1),u(!1)},children:"اغسل الكأس"}):null]}),h?s.jsx("p",{className:"chem-warn",children:h}):null,s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"المحلول"}),s.jsx("b",{children:n.name})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الكاشف"}),s.jsx("b",{children:t.name})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"اللون بعد الإضافة"}),s.jsx("b",{children:a?x[0]:"لسه مضفناش"})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"نوع المحلول"}),s.jsx("b",{children:n.kind==="acid"?"حمضي":n.kind==="base"?"قاعدي":"متعادل"})]})]}),s.jsx("p",{className:"chem-note",children:t.id==="phenol"?"الفينولفثالين بيفضل عديم اللون في الحمض والمتعادل، وبس بيبقى وردي في القاعدة — عشان كده بنستخدمه في معايرة حمض بقاعدة.":t.id==="methyl"?"الميثيل البرتقالي أحمر في الحمض وأصفر في القاعدة، وبيتدرج في المنطقة الوسطى.":t.id==="bromo"?"بروموثيمول أزرق أخضر في المتعادل، أصفر في الحمض، أزرق في القاعدة.":"عباد الشمس أبسط كاشف: أحمر في الحمض وأزرق في القاعدة."})]})}const fc=[{name:"حمض هيدروكلوريك 0.1 مولر",ph:1,color:"#d1495b"},{name:"عصير ليمون",ph:2.5,color:"#e2683f"},{name:"خل",ph:3,color:"#e88a3c"},{name:"قهوة",ph:5,color:"#d8a13d"},{name:"لبن",ph:6.5,color:"#c9c34a"},{name:"ماء مقطر",ph:7,color:"#4f9e63"},{name:"محلول ملح طعام",ph:7,color:"#3f9e9a"},{name:"صابون سائل",ph:9.5,color:"#3f7fae"},{name:"لبن مغنيسيا",ph:10,color:"#3f66b5"},{name:"هيدروكسيد صوديوم 0.1 مولر",ph:13,color:"#5b3fa8"}];function l0(){const[n,e]=se.useState(5),[t,i]=se.useState(!1),[a,r]=se.useState(!1),[o,l]=se.useState(!1),[c,d]=se.useState(""),p=fc[n],u=p.ph<7?"حمضي":p.ph===7?"متعادل":"قاعدي",h=p.ph<4?"أحمر":p.ph<6?"برتقالي":p.ph<7?"أصفر":p.ph===7?"أخضر":p.ph<10?"أزرق":"بنفسجي",_=t?a?o?3:2:1:0,x=_>=3,f=[{t:"اختار المحلول",need:"اختار محلول من القايمة (عصير، خل، صابون…).",see:"الكأس وأنبوبة الدليل العام بيتغيّروا للون اللي بيوافق المحلول."},{t:"اقرأ pH",need:"اقرأ رقم pH من القراءات، وبعدها دوس «قرأت pH».",see:"الرقم بيقول المحلول حمضي ولا متعادل ولا قاعدي."},{t:"صنّف المحلول",need:"قارن pH بـ ٧ وقول نوع المحلول، وبعدها دوس «صنّفت المحلول».",see:"تعرف إن أقل من ٧ حمضي، ويساوي ٧ متعادل، وأكبر من ٧ قاعدي."}][Math.min(_,2)];return s.jsxs(ya,{kicker:"الباب الثاني — التحليل الكيميائي",title:"قياس pH بالدليل العام",sub:"تقيس حموضة وقاعدية محاليل مختلفة، وتشوف اللون الرقم اللي بيوافقه.",children:[s.jsx(wd,{step:_+1,total:3,title:f.t,need:f.need,see:f.see,finished:x,doneText:"اخترت المحلول، قرأت pH، وصنّفت المحلول. جرّب محلول تاني وشوف اللون بيتغيّر إزاي مع الرقم."}),s.jsx(ba,{items:[{id:"beaker",kind:"beaker",x:-.6,z:.2,liquid:p.color,level:.55,label:"كأس به المحلول"},{id:"tube",kind:"tube",x:.7,z:.2,liquid:p.color,level:.6,label:"أنبوبة الدليل العام"}],fx:{tint:[{id:"beaker",color:p.color}]},onPick:()=>{}}),s.jsx("div",{className:"chem-pick",children:fc.map((m,S)=>s.jsx("button",{type:"button",className:S===n?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step",onClick:()=>{e(S),i(!0),r(!1),l(!1),d("")},children:m.name},m.name))}),s.jsxs("div",{className:"chem-pick",children:[s.jsx("button",{type:"button",className:t?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:()=>{if(!t){d("لسه في خطوة قبل دي — اختار المحلول الأول.");return}r(!0),d("")},children:"قرأت pH"}),s.jsx("button",{type:"button",className:a?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:()=>{if(!a){d("لسه في خطوة قبل دي — اقرأ pH الأول.");return}l(!0),d("")},children:"صنّفت المحلول"})]}),c?s.jsx("p",{className:"chem-warn",children:c}):null,s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"المحلول"}),s.jsx("b",{children:p.name})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"قراءة pH"}),s.jsx("b",{children:p.ph})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"التصنيف"}),s.jsx("b",{children:u})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"لون الدليل العام"}),s.jsx("b",{children:h})]})]}),s.jsx("p",{className:"chem-note",children:"الدليل العام بيدّي لون واحد لكل مدى pH، وبنقارن اللون بجدول الألوان عشان نعرف الرقم."})]})}const c0="التحليل الكيميائي والكشف عن الأيونات",pc={titration:"التحليل الكيميائي والكشف عن الأيونات",electrolysis:"الكيمياء الكهربية",corrosion:"الكيمياء الكهربية","le-chatelier":"الاتزان وسرعة التفاعل","transition-colors":"العناصر الانتقالية",yield:"حسابات كيميائية",unsaturation:"الاختبارات العضوية",aldehydes:"الاختبارات العضوية","acids-alcohols":"الاختبارات العضوية"},d0="التحضيرات المعملية",h0="الاختبارات العضوية",ma=[...zc.map(n=>({id:n.id,title:n.title,unit:n.unit,goal:n.goal,section:pc[n.id]??"الاختبارات العضوية"})),...Fc.map(n=>({id:n.id,title:n.title,unit:n.unit,goal:n.goal,section:pc[n.id]??"التجارب الأساسية"})),...Oc.map(n=>({id:n.id,title:n.title,unit:n.unit,goal:n.goal,section:d0})),...kc.map(n=>({id:n.id,title:n.title,unit:n.unit,goal:n.goal,section:h0})),...Uc.map(n=>({id:n.id,title:n.title,unit:n.unit,goal:n.goal,section:c0})),...jc.map(n=>({id:n.id,title:n.title,unit:n.unit,goal:n.goal,section:"الكشف عن الغازات وتحضيرها"})),{id:"indicators",title:"الكواشف والدلالة",unit:"الباب الثاني — التحليل الكيميائي",goal:"تجرب كل كاشف على حمض وقاعدة ومتعادل، وتشوف اللون الناتج.",section:"الكواشف والدلالة"},{id:"ph-meter",title:"قياس pH بالدليل العام",unit:"الباب الثاني — التحليل الكيميائي",goal:"تقيس pH محاليل مختلفة وتصنّفها حمضي أو قاعدي.",section:"الكواشف والدلالة"}];function mc({id:n}){const e=jc.find(t=>t.id===n)??Uc.find(t=>t.id===n)??Oc.find(t=>t.id===n)??kc.find(t=>t.id===n)??Fc.find(t=>t.id===n)??zc.find(t=>t.id===n);return e?s.jsx(r0,{cfg:e}):n==="indicators"?s.jsx(o0,{}):n==="ph-meter"?s.jsx(l0,{}):null}const Ti=[{id:"mg",name:"ماغنسيوم",e0:-2.37,color:"#c9ced6"},{id:"zn",name:"زنك",e0:-.76,color:"#b8c0c8"},{id:"fe",name:"حديد",e0:-.44,color:"#8d949c"},{id:"cu",name:"نحاس",e0:.34,color:"#c8763a"},{id:"ag",name:"فضة",e0:.8,color:"#dfe3e8"}],Xs=[{label:"اختار قطب ١",see:"لون القطب الشمال في المشهد بيتغيّر للمعدن اللي اخترته."},{label:"اختار قطب ٢ مختلف",see:"القطب اليمين بيتغيّر، والمشهد بقى فيه معدنَين مختلفين."},{label:"اقفل الدايرة",see:"شرارة على السلك، وفرق الجهد E°cell بيظهر بالفولت."},{label:"اقرأ فرق الجهد",see:"الأنود (الأكثر نشاطًا) بيتأكسد، والكاثود بيترسّب عليه المعدن، والقراءة = E°cathode − E°anode."}];function u0(){const[n,e]=se.useState(Ti[1]),[t,i]=se.useState(Ti[3]),[a,r]=se.useState(!1),[o,l]=se.useState(!1),[c,d]=se.useState(!1),[p,u]=se.useState(!1),[h,_]=se.useState(""),x=n.e0<t.e0?n:t,v=n.e0<t.e0?t:n,f=Number((v.e0-x.e0).toFixed(2)),m=o&&c&&n.id!==t.id,S=o?m?a?p?4:3:2:1:0,b=S>=Xs.length,M=Xs[Math.min(S,Xs.length-1)],N=g=>{e(g),l(!0),u(!1),_("")},A=g=>{if(!o){_("لسه في خطوة قبل دي — اختار «قطب ١» الأول.");return}i(g),d(!0),u(!1),_("")},C=()=>{if(!m){_(`لسه في خطوة قبل دي — ${o?"اختار «قطب ٢» معدن مختلف عن قطب ١":"اختار «قطب ١» الأول"}.`);return}r(!0),_("")},R=()=>{if(!a){_("لسه في خطوة قبل دي — اعمل «اقفل الدايرة» الأول.");return}u(!0),_("")},k=()=>{e(Ti[1]),i(Ti[3]),r(!1),l(!1),d(!1),u(!1),_("")};return s.jsxs(ya,{kicker:"الباب الرابع — الكيمياء الكهربية",title:"الخلية الجلفانية",sub:"تختار المعدنين، تقفل الدايرة، وتقرأ فرق الجهد المحسوب من جهود الأكسدة والاختزال القياسية.",children:[s.jsxs("div",{className:"chem-guide",children:[s.jsxs("div",{className:"chem-guide__top",children:[s.jsx("span",{className:"chem-guide__num",children:b?"خلصت ✓":`الخطوة ${S+1} من ${Xs.length}`}),s.jsx("span",{className:"chem-guide__title",children:b?"التجربة كاملة":M.label})]}),b?s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"تمّت التجربة:"})," عملت الخطوات بالترتيب: اخترت المعدنين، قفلت الدايرة، وقرأت فرق الجهد. جرّب معدنَين تانيين وشوف القراءة بتتغيّر إزاي."]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"المطلوب:"})," ",M.label,"."]}),s.jsxs("div",{className:"chem-guide__row",children:[s.jsx("b",{children:"اللي هتشوفه بعدها:"})," ",M.see]})]})]}),s.jsx(ba,{items:[{id:"cell",kind:"cell",x:0,z:.15,scale:.86,liquid:"#bfe0f2",label:"حوض الإلكتروليت"},{id:"left",kind:"electrode",x:-.32,z:0,y:.02,metal:n.color,label:`قطب ${n.name}`},{id:"right",kind:"electrode",x:.32,z:0,y:.02,metal:t.color,label:`قطب ${t.name}`},{id:"meter",kind:"meter",x:0,z:-.78,y:.02,scale:.9,label:"الڤولتميتر"},{id:"wire",kind:"wire",x:0,z:-.5,y:.02,label:"السلك"}],fx:a?{spark:["wire"]}:{},onPick:g=>{(g==="wire"||g==="meter"||g==="left"||g==="right")&&(a?(r(!1),u(!1),_("")):C())}}),s.jsx("div",{className:"chem-pick",children:Ti.map(g=>s.jsxs("button",{type:"button",className:g.id===n.id?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step",onClick:()=>N(g),children:["قطب ١: ",g.name]},`a-${g.id}`))}),s.jsx("div",{className:"chem-pick",children:Ti.map(g=>s.jsxs("button",{type:"button",className:o?g.id===t.id?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:()=>A(g),children:["قطب ٢: ",g.name]},`b-${g.id}`))}),s.jsxs("div",{className:"chem-pick",children:[s.jsx("button",{type:"button",className:m?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:C,children:"اقفل الدايرة"}),a?s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark chem-step",onClick:()=>{r(!1),u(!1)},children:"افتح الدايرة"}):null,s.jsx("button",{type:"button",className:a?"c-btn c-btn--gold chem-step":"c-btn c-btn--ghost-dark chem-step chem-step--wait",onClick:R,children:"اقرأ فرق الجهد"}),o?s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark chem-step",onClick:k,children:"إعادة التجربة"}):null]}),h?s.jsx("p",{className:"chem-warn",children:h}):null,s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الأنود (أكسدة)"}),s.jsx("b",{children:x.name})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الكاثود (اختزال)"}),s.jsx("b",{children:v.name})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"جهود الأقطاب"}),s.jsxs("b",{dir:"ltr",children:[x.e0," / ",v.e0]})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"فرق الجهد E°cell"}),s.jsx("b",{dir:"ltr",children:a?`${f} V`:"الدايرة مفتوحة"})]})]}),a?s.jsxs("div",{className:"chem-eq",dir:"ltr",children:["E°cell = E°cathode − E°anode = ",v.e0," − (",x.e0,") = ",f," V"]}):null,s.jsx("p",{className:"chem-note",children:a?`الفلز الأكثر نشاطًا (${x.name}) بيتأكسد ويدوب، وأيوناته بتتكوّن في المحلول، والإلكترونات بتمشي في السلك للكاثود ${v.name}.`:"مفيش قراءة والدايرة مفتوحة — الإلكترونات محتاجة مسار مقفول عشان تعدّي."})]})}const f0={galvanic:"الكيمياء الكهربية",electrolysis:"الكيمياء الكهربية",corrosion:"الكيمياء الكهربية",titration:"التحليل الكيميائي والكشف عن الأيونات",ions:"التحليل الكيميائي والكشف عن الأيونات","le-chatelier":"الاتزان وسرعة التفاعل","transition-colors":"العناصر الانتقالية",unsaturation:"الاختبارات العضوية",aldehydes:"الاختبارات العضوية","acids-alcohols":"الاختبارات العضوية","co2-gas":"الكشف عن الغازات وتحضيرها",yield:"حسابات كيميائية"},Td=["galvanic","le-chatelier","unsaturation","aldehydes"],Fi=50,ds=n=>yc()||Td.indexOf(n)>=0,Ad=[{id:"le-chatelier",title:"قاعدة لوشاتيليه",unit:"الباب الثالث — الاتزان الكيميائي",goal:"تشوف بنفسك إزاي التفاعل المتزن بيرد على إضافة مادة أو تسخين أو تخفيف، وفي أي اتجاه بيتحرك اللون."},{id:"titration",title:"معايرة حمض وقاعدة",unit:"الباب الثاني — التحليل الكيميائي",goal:"تضيف القاعدة نقطة نقطة، وتشوف pH بيتغير إزاي ولون الدليل بيقلب عند نقطة التعادل، وتحسب تركيز الحمض."},{id:"ions",title:"الكشف عن الأيونات",unit:"الباب الثاني — التحليل الكيميائي",goal:"تختبر ملح مجهول بالكواشف، وتستنتج الكاتيون والأنيون من لون الراسب وسلوكه، زي سؤال العملي بالظبط."},{id:"unsaturation",title:"الكشف عن عدم التشبع",unit:"الباب الخامس — الكيمياء العضوية",goal:"تفرّق بين المركب المشبع وغير المشبع بماء البروم، وتفهم ليه اللون بيزول."},{id:"aldehydes",title:"الكشف عن الألدهيدات",unit:"الباب الخامس — الكيمياء العضوية",goal:"تستخدم كاشف فهلنج وتولنز وتفرّق بين الألدهيد والكيتون والكحول."},{id:"acids-alcohols",title:"الكشف عن الكحولات والأحماض",unit:"الباب الخامس — الكيمياء العضوية",goal:"تفرّق بين الكحول والحامض الكربوكسيلي ببيكربونات الصوديوم والصوديوم."},{id:"co2-gas",title:"تحضير غاز وتحقّق منه",unit:"الباب الثاني — التحليل الكيميائي",goal:"تحضّر ثاني أكسيد الكربون وتتأكد منه بتعكير ماء الجير."},{id:"yield",title:"حساب المردود الفعلي",unit:"الباب الثاني — التحليل الكيميائي",goal:"تحسب المردود النسبة المئوية من نتيجة تجربة حقيقية وتفهم معنى الفقد."},{id:"corrosion",title:"تآكل الحديد والحماية منه",unit:"الباب الرابع — الكيمياء الكهربية",goal:"تشوف سرعة صدأ الحديد في بيئات مختلفة، وإزاي الجلفنة والقطب الفدائي بيحمّوه."},{id:"transition-colors",title:"ألوان أيونات العناصر الانتقالية",unit:"الباب الأول — العناصر الانتقالية",goal:"تشوف لون كل أيون، وإزاي اللون بيتغير لما حالة الأكسدة تتغير بالأكسدة أو الاختزال."},{id:"electrolysis",title:"التحليل الكهربي",unit:"الباب الرابع — الكيمياء الكهربية",goal:"تختار المحلول والأقطاب وشدة التيار، وتشوف النواتج عند كل قطب، وتحسب كتلة المترسب بقانون فاراداي."},{id:"galvanic",title:"الخلية الجلفانية",unit:"الباب الرابع — الكيمياء الكهربية",goal:"تعرف مين الأنود ومين الكاثود، وتحسب القوة الدافعة الكهربية من جهود الأقطاب، وتشوف اتجاه حركة الإلكترونات."}],Ma=[...Ad.filter(n=>!ma.some(e=>e.id===n.id)).map(n=>({...n,section:f0[n.id]??"التجارب الأساسية"})),...ma],Nd=["الكشف عن الغازات وتحضيرها","الكواشف والدلالة","التحليل الكيميائي والكشف عن الأيونات","التحضيرات المعملية","الاختبارات العضوية","الكيمياء الكهربية","الاتزان وسرعة التفاعل","العناصر الانتقالية","حسابات كيميائية","التجارب الأساسية"].map(e=>({name:e,items:Ma.filter(t=>t.section===e)})).filter(e=>e.items.length>0);function p0(){return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"معمل افتراضي"}),s.jsx("h1",{className:"c-pagehead__title",children:"معمل الكيمياء — ثانوي"}),s.jsx("p",{className:"c-pagehead__sub",children:"تجارب منهج الكيمياء لتالتة ثانوي. كل تجربة بتعملها بإيدك وتقرأ نتيجتها، مش فيديو تتفرج عليه."})]}),Nd.map(n=>s.jsxs("div",{className:"chem-section",children:[s.jsxs("h2",{className:"chem-section__title",children:[n.name," ",s.jsxs("span",{children:[n.items.length," تجربة"]})]}),s.jsx("ul",{className:"ct-list",children:n.items.map(e=>s.jsxs("li",{className:"ct-card",children:[s.jsxs("div",{className:"ct-card__body",children:[s.jsx("b",{children:e.title}),s.jsx("span",{children:e.unit}),s.jsx("span",{children:e.goal})]}),ds(e.id)?s.jsx(Ee,{to:`/lab/chem/${e.id}`,className:"c-btn c-btn--gold",children:"افتح التجربة — مجاني"}):s.jsx(Ee,{to:`/lab/chem/${e.id}`,className:"c-btn c-btn--ghost-dark",children:"🔒 ضمن اشتراك المعمل"})]},e.id))})]},n.name)),s.jsx("p",{className:"c-finenote",children:"باقي تجارب المنهج بتتضاف واحدة واحدة — كل تجربة بتتفتح أول ما تخلص وتتجرب."})]})})}const Ai=[{id:"zn",name:"زنك Zn",symbol:"Zn",e0:-.76,ionColor:"#e8eef5",ionName:"Zn²⁺"},{id:"fe",name:"حديد Fe",symbol:"Fe",e0:-.44,ionColor:"#bfe3c6",ionName:"Fe²⁺"},{id:"cu",name:"نحاس Cu",symbol:"Cu",e0:.34,ionColor:"#5fb7e8",ionName:"Cu²⁺"},{id:"ag",name:"فضة Ag",symbol:"Ag",e0:.8,ionColor:"#eef2f7",ionName:"Ag⁺"}];function m0(){const[n,e]=H.useState("zn"),[t,i]=H.useState("cu"),[a,r]=H.useState(!1),o=Ai.find(h=>h.id===n)||Ai[0],l=Ai.find(h=>h.id===t)||Ai[2],c=o.id===l.id,d=o.e0<=l.e0?o:l,p=o.e0<=l.e0?l:o,u=Math.abs(l.e0-o.e0);return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الرابع — الكيمياء الكهربية"}),s.jsx("h1",{className:"c-pagehead__title",children:"الخلية الجلفانية"}),s.jsx("p",{className:"c-pagehead__sub",children:"اختار قطبين وحطهم في المحلولين، وبعدها وصّل السلك. شوف الفولتميتر بيقرأ كام، والإلكترونات بتمشي في أي اتجاه، ومين اللي بيتأكسد ومين اللي بيترسّب."})]}),s.jsxs("div",{className:"chem-pick",children:[s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"القطب الشمال (يسار)"}),s.jsx("select",{value:n,onChange:h=>{e(h.target.value),r(!1)},children:Ai.map(h=>s.jsx("option",{value:h.id,children:h.name},h.id))})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"القطب الجنوب (يمين)"}),s.jsx("select",{value:t,onChange:h=>{i(h.target.value),r(!1)},children:Ai.map(h=>s.jsx("option",{value:h.id,children:h.name},h.id))})]})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 340 250",className:"chem-svg",role:"img","aria-label":"خلية جلفانية بقطبين ومحلولين وقنطرة ملحية",children:[s.jsx("rect",{x:"20",y:"120",width:"120",height:"100",rx:"8",fill:"#fff",stroke:"#c8d0da",strokeWidth:"2"}),s.jsx("rect",{x:"200",y:"120",width:"120",height:"100",rx:"8",fill:"#fff",stroke:"#c8d0da",strokeWidth:"2"}),s.jsx("rect",{x:"24",y:"150",width:"112",height:"66",rx:"5",fill:o.ionColor,opacity:"0.85"}),s.jsx("rect",{x:"204",y:"150",width:"112",height:"66",rx:"5",fill:l.ionColor,opacity:"0.85"}),s.jsx("rect",{x:"66",y:"60",width:"16",height:"120",rx:"3",fill:o.id==="cu"?"#c8763c":o.id==="ag"?"#9aa7b4":o.id==="fe"?"#8a8f96":"#7f8c9b"}),s.jsx("rect",{x:"258",y:"60",width:"16",height:"120",rx:"3",fill:l.id==="cu"?"#c8763c":l.id==="ag"?"#9aa7b4":l.id==="fe"?"#8a8f96":"#7f8c9b"}),s.jsx("path",{d:"M90 118 Q170 78 250 118",fill:"none",stroke:"#b9c4d2",strokeWidth:"9",strokeLinecap:"round",opacity:"0.9"}),s.jsx("path",{d:"M74 60 L74 30 L150 30",fill:"none",stroke:"#5b6b7d",strokeWidth:"3"}),s.jsx("path",{d:"M266 60 L266 30 L190 30",fill:"none",stroke:"#5b6b7d",strokeWidth:"3"}),s.jsx("circle",{cx:"170",cy:"30",r:"17",fill:a&&!c?"#10233f":"#e8edf3",stroke:"#5b6b7d",strokeWidth:"2"}),s.jsx("text",{x:"170",y:"35",textAnchor:"middle",fontSize:"10",fontWeight:"700",fill:a&&!c?"#e6c877":"#8b97a6",children:c?"0.00":`${u.toFixed(2)}V`}),a&&!c?s.jsxs("g",{className:"chem-flow",children:[s.jsx("circle",{cx:"120",cy:"30",r:"3.5",fill:"#e6c877",children:s.jsx("animate",{attributeName:"cx",values:d===o?"74;266":"266;74",dur:"2.2s",repeatCount:"indefinite"})}),s.jsx("circle",{cx:"200",cy:"30",r:"3.5",fill:"#e6c877",children:s.jsx("animate",{attributeName:"cx",values:d===o?"74;266":"266;74",dur:"2.2s",begin:"1.1s",repeatCount:"indefinite"})})]}):null,s.jsx("text",{x:"80",y:"240",textAnchor:"middle",fontSize:"11",fill:"#3a4a5e",children:o.symbol}),s.jsx("text",{x:"272",y:"240",textAnchor:"middle",fontSize:"11",fill:"#3a4a5e",children:l.symbol})]})}),s.jsx("button",{type:"button",className:`c-btn ${a?"c-btn--ghost-dark":"c-btn--gold"}`,onClick:()=>r(!a),disabled:c,children:c?"اختار قطبين مختلفين":a?"افصل السلك":"وصّل السلك وشغّل الخلية"}),a&&!c?s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"القوة الدافعة الكهربية"}),s.jsxs("b",{dir:"ltr",children:[u.toFixed(2)," V"]})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الأنود (بيتأكسد)"}),s.jsxs("b",{children:[d.name," → ",d.ionName]})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الكاثود (بيترسّب)"}),s.jsxs("b",{children:[p.ionName," → ",p.symbol]})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"اتجاه الإلكترونات"}),s.jsxs("b",{children:["من ",d.symbol," إلى ",p.symbol]})]}),s.jsxs("p",{className:"chem-note",children:["الحساب: E° للخلية = جهد الكاثود − جهد الأنود = ",p.e0.toFixed(2)," − (",d.e0.toFixed(2),") = ",u.toFixed(2)," فولت. والقطب اللي جهده أقل هو اللي بيتأكسد دايمًا."]})]}):s.jsx("p",{className:"c-finenote",children:"وصّل السلك عشان تشوف القراءة واتجاه الإلكترونات."})]})})}const _0=[{id:"add-fe",label:"أضف Fe³⁺",shift:"right",reason:"زيادة تركيز المتفاعلات بتدفع التفاعل ناحية اليمين (النواتج)، فاللون بيغمق."},{id:"add-scn",label:"أضف SCN⁻",shift:"right",reason:"زيادة تركيز المتفاعلات بتدفع التفاعل ناحية اليمين، فاللون بيغمق."},{id:"add-naoh",label:"أضف NaOH",shift:"left",reason:"الهيدروكسيد بيرتبط بأيون الحديد الثلاثي وينزل راسب، فتركيز المتفاعلات بيقل فيتحرك التفاعل ناحية الشمال واللون بيفتح."},{id:"heat",label:"سخّن المحلول",shift:"left",reason:"تفاعل تكوين المعقد طارد للحرارة، فالتسخين بيشجّع التفاعل العكسي (ناحية المتفاعلات) واللون بيفتح."},{id:"cool",label:"برّد المحلول",shift:"right",reason:"التبريد بيشجّع التفاعل الطارد للحرارة (ناحية النواتج)، فاللون بيغمق."},{id:"dilute",label:"خفّف بالماء",shift:"left",reason:"التخفيف بيقلل تركيز كل المواد، والاتزان بيتحرك ناحية الجانب اللي فيه عدد مولات أكبر (المتفاعلات هنا) واللون بيفتح."}];function Cd(){const[n,e]=H.useState(45),[t,i]=H.useState([]),a=o=>{e(l=>o.shift==="right"?Math.min(100,l+12):Math.max(8,l-12)),i(l=>[{label:o.label,reason:o.reason,shift:o.shift},...l].slice(0,6))},r=.12+n/100*.8;return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الثالث — الاتزان الكيميائي"}),s.jsx("h1",{className:"c-pagehead__title",children:"قاعدة لوشاتيليه"}),s.jsx("p",{className:"c-pagehead__sub",children:"المحلول ده فيه تفاعل متزن: Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ (المعقد الأحمر). جرّب كل تصرف وشوف اللون بيرد إزاي والتفاعل بيتحرك في أي اتجاه."})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 200 170",className:"chem-svg chem-svg--flask",role:"img","aria-label":"كأس به محلول متزن لونه بيتغير",children:[s.jsx("path",{d:"M40 30 L40 130 Q40 155 70 155 L130 155 Q160 155 160 130 L160 30",fill:"#fff",stroke:"#c8d0da",strokeWidth:"3"}),s.jsx("path",{d:"M44 70 L44 130 Q44 150 70 150 L130 150 Q156 150 156 130 L156 70 Z",fill:"#b3261e",opacity:r}),s.jsx("text",{x:"100",y:"20",textAnchor:"middle",fontSize:"11",fill:"#3a4a5e",children:"FeSCN²⁺"})]})}),s.jsx("div",{className:"chem-buttons",children:_0.map(o=>s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:()=>a(o),children:o.label},o.id))}),s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"شدة اللون (تركيز المعقد)"}),s.jsxs("b",{children:[n,"٪"]})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"ثابت الاتزان K"}),s.jsx("b",{children:"ثابت — بيتغيرش بالتركيز"})]}),t.length===0?s.jsx("p",{className:"chem-note",children:"ابدأ بأي تصرف من الأزرار فوق، وشوف اللون والسبب."}):null,t.map((o,l)=>s.jsxs("p",{className:"chem-note",children:[s.jsx("b",{children:o.label})," — التفاعل اتحرك ناحية ",o.shift==="right"?"اليمين (النواتج)":"الشمال (المتفاعلات)",". ",o.reason]},l))]}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:()=>{e(45),i([])},children:"ابدأ من جديد"})]})})}function Rd(){const[n,e]=H.useState(0),[t,i]=H.useState([]),[a,r]=H.useState(null),o=.1,l=25,c=.1,d=b=>{const M=o*l,N=c*b,A=l+b;if(Math.abs(N-M)<1e-9)return 7;if(N<M){const R=(M-N)/A;return-Math.log10(R)}const C=(N-M)/A;return 14+Math.log10(C)},p=d(n),u=p>=8.2,h=b=>{const M=Math.min(50,Math.round((n+b)*10)/10);e(M),i(N=>[...N,{v:M,ph:d(M)}].slice(-80)),a===null&&d(M)>=8.2&&r(M)},_=()=>{e(0),i([]),r(null)},x=280,v=120,f=b=>b/50*x,m=b=>v-b/14*v,S=t.map((b,M)=>`${M===0?"M":"L"}${f(b.v).toFixed(1)},${m(b.ph).toFixed(1)}`).join(" ");return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الثاني — التحليل الكيميائي"}),s.jsx("h1",{className:"c-pagehead__title",children:"معايرة حمض وقاعدة"}),s.jsx("p",{className:"c-pagehead__sub",children:"في الكأس ٢٥ مل حمض هيدروكلوريك مجهول التركيز + دليل الفينولفثالين. افتح السحّاحة وأضف هيدروكسيد الصوديوم نقطة نقطة، وشوف pH ولون الدليل."})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 320 210",className:"chem-svg",role:"img","aria-label":"سحّاحة وكأس معايرة",children:[s.jsx("rect",{x:"150",y:"8",width:"20",height:"90",rx:"4",fill:"#eef2f7",stroke:"#c8d0da",strokeWidth:"2"}),s.jsx("rect",{x:"150",y:98-Math.min(88,n/50*88),width:"20",height:Math.min(88,n/50*88),rx:"4",fill:"#9fd0e8"}),s.jsx("rect",{x:"156",y:"98",width:"8",height:"14",fill:"#c8d0da"}),s.jsx("path",{d:"M100 120 L100 180 Q100 198 120 198 L200 198 Q220 198 220 180 L220 120",fill:"#fff",stroke:"#c8d0da",strokeWidth:"3"}),s.jsx("path",{d:"M104 140 L104 180 Q104 194 120 194 L200 194 Q216 194 216 180 L216 140 Z",fill:u?"#e35d8a":"#dfeaf3",opacity:u?.75:.9}),s.jsx("text",{x:"160",y:"172",textAnchor:"middle",fontSize:"10",fill:"#3a4a5e",children:u?"وردي":"عديم اللون"})]})}),s.jsxs("div",{className:"chem-buttons",children:[s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:()=>h(.1),children:"أضف نقطة (٠.١ مل)"}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:()=>h(.5),children:"أضف ٠.٥ مل"}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:()=>h(5),children:"أضف ٥ مل"}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:_,children:"ابدأ من جديد"})]}),s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الحجم المضاف من NaOH"}),s.jsxs("b",{dir:"ltr",children:[n.toFixed(1)," mL"]})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"pH المحلول"}),s.jsx("b",{dir:"ltr",children:p.toFixed(2)})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"لون الدليل"}),s.jsx("b",{children:u?"وردي — خلصت المعايرة":"عديم اللون"})]}),a!==null?s.jsxs("p",{className:"chem-note",children:["لقيت نقطة التعادل عند ",a.toFixed(1)," مل تقريبًا. الحساب: تركيز الحمض = (تركيز القاعدة × حجم القاعدة) ÷ حجم الحمض = (٠.١ × ",a.toFixed(1),") ÷ ٢٥ = ",(.1*a/25).toFixed(3)," مولار. والمفروض تكون ٠.١٠٠ مولار لأن الحمض في التجربة ٠.١ مولار — وده اللي بيأكد إن القياس صح."]}):s.jsx("p",{className:"chem-note",children:"أضف نقطة نقطة لحد ما اللون يقلب وردي — عندها بنقرأ الحجم من السحّاحة."})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:`0 0 ${x} ${v}`,className:"chem-svg",role:"img","aria-label":"منحنى المعايرة pH مقابل الحجم",children:[s.jsx("line",{x1:"0",y1:m(7),x2:x,y2:m(7),stroke:"#e0e6ee",strokeWidth:"1",strokeDasharray:"4 4"}),S?s.jsx("path",{d:S,fill:"none",stroke:"#10233f",strokeWidth:"2"}):null,t.length>0?s.jsx("circle",{cx:f(n),cy:m(p),r:"3.5",fill:"#e6c877"}):null,s.jsx("text",{x:"4",y:"12",fontSize:"9",fill:"#8b97a6",children:"pH"}),s.jsx("text",{x:x-40,y:v-4,fontSize:"9",fill:"#8b97a6",children:"الحجم (مل)"})]})})]})})}const qs=[{id:"fe3cl",label:"ملح أ",cation:"Fe³⁺",anion:"Cl⁻",tests:{naoh:{reagent:"NaOH",result:"راسب بني محمر",color:"#8a4b2a",note:"هيدروكسيد الحديد الثلاثي — لا يذوب في زيادة الكاشف."},nh3:{reagent:"NH₄OH",result:"راسب بني محمر",color:"#8a4b2a",note:"نفس الراسب، ودليل على الحديد الثلاثي."},agno3:{reagent:"AgNO₃",result:"راسب أبيض",color:"#eef2f7",note:"كلوريد الفضة — يذوب في الأمونيا، وده اللي يفرقه عن البروميد واليوديد."},bacl2:{reagent:"BaCl₂",result:"لا يوجد راسب",color:"transparent",note:"مفيش كبريتات."}}},{id:"cu-so4",label:"ملح ب",cation:"Cu²⁺",anion:"SO₄²⁻",tests:{naoh:{reagent:"NaOH",result:"راسب أزرق",color:"#2f6fd0",note:"هيدروكسيد النحاس الثنائي — لا يذوب في زيادة الصودا."},nh3:{reagent:"NH₄OH",result:"راسب أزرق يذوب في الزيادة",color:"#1b4f9c",note:"كوّن معقد أزرق غامق مع زيادة الأمونيا — علامة النحاس."},agno3:{reagent:"AgNO₃",result:"لا يوجد راسب",color:"transparent",note:"مفيش هاليدات."},bacl2:{reagent:"BaCl₂",result:"راسب أبيض",color:"#f4f7fa",note:"كبريتات الباريوم — لا يذوب في الأحماض."}}},{id:"zn-cl",label:"ملح ج",cation:"Zn²⁺",anion:"Cl⁻",tests:{naoh:{reagent:"NaOH",result:"راسب أبيض يذوب في الزيادة",color:"#e8eef5",note:"هيدروكسيد الزنك مذبذب — يذوب في زيادة الصودا."},nh3:{reagent:"NH₄OH",result:"راسب أبيض يذوب في الزيادة",color:"#e8eef5",note:"بيكوّن معقد أميني ذائب."},agno3:{reagent:"AgNO₃",result:"راسب أبيض",color:"#eef2f7",note:"كلوريد الفضة."},bacl2:{reagent:"BaCl₂",result:"لا يوجد راسب",color:"transparent",note:"مفيش كبريتات."}}},{id:"al-so4",label:"ملح د",cation:"Al³⁺",anion:"SO₄²⁻",tests:{naoh:{reagent:"NaOH",result:"راسب أبيض يذوب في الزيادة",color:"#eef2f7",note:"هيدروكسيد الألومنيوم مذبذب."},nh3:{reagent:"NH₄OH",result:"راسب أبيض لا يذوب في الزيادة",color:"#eef2f7",note:"الفرق بينه وبين الزنك: الأمونيا ما بتذوبوش."},agno3:{reagent:"AgNO₃",result:"لا يوجد راسب",color:"transparent",note:"مفيش هاليدات."},bacl2:{reagent:"BaCl₂",result:"راسب أبيض",color:"#f4f7fa",note:"كبريتات الباريوم."}}}],g0=[{id:"naoh",label:"هيدروكسيد صوديوم NaOH"},{id:"nh3",label:"أمونيا NH₄OH"},{id:"agno3",label:"نترات فضة AgNO₃"},{id:"bacl2",label:"كلوريد باريوم BaCl₂"}];function Pd(){const[n,e]=H.useState(qs[0].id),[t,i]=H.useState([]),[a,r]=H.useState(""),[o,l]=H.useState(null),[c,d]=H.useState(!1),p=qs.find(v=>v.id===n)||qs[0],u=t.length?p.tests[t[t.length-1]]:null,h=v=>{e(v),i([]),r(""),l(null),d(!1)},_=v=>{i(f=>f.includes(v)?f:[...f,v]),l(null)},x=()=>{const v=a===`${p.cation} و ${p.anion}`;l(v),v&&d(!0)};return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الثاني — التحليل الكيميائي"}),s.jsx("h1",{className:"c-pagehead__title",children:"الكشف عن الأيونات"}),s.jsx("p",{className:"c-pagehead__sub",children:"قدامك ملح مجهول. جرّب الكواشف واحدة واحدة، وشوف لون الراسب وسلوكه، وبعدها استنتج الكاتيون والأنيون."})]}),s.jsx("div",{className:"chem-pick",children:s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"الملح المجهول"}),s.jsx("select",{value:n,onChange:v=>h(v.target.value),children:qs.map(v=>s.jsx("option",{value:v.id,children:v.label},v.id))})]})}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 220 170",className:"chem-svg chem-svg--flask",role:"img","aria-label":"أنبوبة اختبار بها راسب",children:[s.jsx("path",{d:"M80 20 L80 130 Q80 160 110 160 Q140 160 140 130 L140 20",fill:"#fff",stroke:"#c8d0da",strokeWidth:"3"}),s.jsx("path",{d:"M84 70 L84 130 Q84 155 110 155 Q136 155 136 130 L136 70 Z",fill:"#dfeaf3",opacity:"0.6"}),u&&u.color!=="transparent"?s.jsx("ellipse",{cx:"110",cy:"148",rx:"24",ry:"8",fill:u.color}):null]})}),s.jsx("div",{className:"chem-buttons",children:g0.map(v=>s.jsx("button",{type:"button",className:`c-btn ${t.includes(v.id)?"c-btn--gold":"c-btn--ghost-dark"}`,onClick:()=>_(v.id),children:v.label},v.id))}),s.jsxs("div",{className:"chem-read",children:[t.length===0?s.jsx("p",{className:"chem-note",children:"جرّب أول كاشف."}):null,t.map(v=>{const f=p.tests[v];return s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:f.reagent}),s.jsx("b",{children:f.result})]},v)}),u?s.jsx("p",{className:"chem-note",children:u.note}):null]}),s.jsxs("div",{className:"chem-read",children:[s.jsx("p",{className:"chem-note",children:"استنتجت إيه؟ اختار الكاتيون والأنيون."}),s.jsxs("select",{className:"c-code-form__input",value:a,onChange:v=>{r(v.target.value),l(null)},children:[s.jsx("option",{value:"",children:"اختار الناتج"}),s.jsx("option",{value:"Fe³⁺ و Cl⁻",children:"Fe³⁺ و Cl⁻"}),s.jsx("option",{value:"Cu²⁺ و SO₄²⁻",children:"Cu²⁺ و SO₄²⁻"}),s.jsx("option",{value:"Zn²⁺ و Cl⁻",children:"Zn²⁺ و Cl⁻"}),s.jsx("option",{value:"Al³⁺ و SO₄²⁻",children:"Al³⁺ و SO₄²⁻"})]}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:x,disabled:!a,children:"تحقق من استنتاجك"}),o===!0?s.jsxs("p",{className:"chem-note",children:["صح ✓ الملح فيه ",p.cation," و ",p.anion,"."]}):null,o===!1?s.jsx("p",{className:"chem-note",children:"مش صح. جرّب كاشف تاني وراجع لون الراسب وسلوكه في الزيادة."}):null,s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:()=>d(!0),children:"وريني الإجابة"}),c?s.jsxs("p",{className:"chem-note",children:["الإجابة: ",p.cation," و ",p.anion,"."]}):null]})]})})}const pr=[{id:"cuso4",label:"محلول كبريتات النحاس CuSO₄",cathodeCu:!0,anodeWithCu:"نحاس يذوب",anodeWithInert:"أكسجين O₂",metal:"Cu",M:63.5,n:2},{id:"nacl",label:"محلول كلوريد الصوديوم NaCl",cathodeCu:!1,anodeWithCu:"كلور Cl₂",anodeWithInert:"كلور Cl₂",metal:null,M:0,n:0},{id:"h2so4",label:"حمض كبريتيك مخفف H₂SO₄",cathodeCu:!1,anodeWithCu:"أكسجين O₂",anodeWithInert:"أكسجين O₂",metal:null,M:0,n:0}];function Ld(){const[n,e]=H.useState("cuso4"),[t,i]=H.useState("inert"),[a,r]=H.useState(2),[o,l]=H.useState(30),c=pr.find(h=>h.id===n)||pr[0],d=c.cathodeCu?"نحاس يترسب على الكاثود":"تصاعد هيدروجين H₂",p=t==="copper"?c.anodeWithCu:c.anodeWithInert,u=c.M?c.M*a*o*60/(c.n*96500):0;return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الرابع — الكيمياء الكهربية"}),s.jsx("h1",{className:"c-pagehead__title",children:"التحليل الكهربي"}),s.jsx("p",{className:"c-pagehead__sub",children:"اختار المحلول ونوع الأقطاب، وحدد شدة التيار والمدة، وشوف النواتج عند كل قطب وكتلة المعدن المترسب."})]}),s.jsxs("div",{className:"chem-pick",children:[s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"المحلول"}),s.jsx("select",{value:n,onChange:h=>e(h.target.value),children:pr.map(h=>s.jsx("option",{value:h.id,children:h.label},h.id))})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"الأقطاب"}),s.jsxs("select",{value:t,onChange:h=>i(h.target.value),children:[s.jsx("option",{value:"inert",children:"جرافيت (خامد)"}),s.jsx("option",{value:"copper",children:"نحاس (نشط)"})]})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsxs("span",{children:["شدة التيار: ",a," أمبير"]}),s.jsx("input",{type:"range",min:1,max:10,value:a,onChange:h=>r(Number(h.target.value))})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsxs("span",{children:["المدة: ",o," دقيقة"]}),s.jsx("input",{type:"range",min:5,max:90,step:5,value:o,onChange:h=>l(Number(h.target.value))})]})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 320 200",className:"chem-svg",role:"img","aria-label":"خلية تحليل كهربي بقطبين ومحلول",children:[s.jsx("rect",{x:"40",y:"90",width:"240",height:"100",rx:"8",fill:"#fff",stroke:"#c8d0da",strokeWidth:"2"}),s.jsx("rect",{x:"44",y:"120",width:"232",height:"66",rx:"5",fill:n==="cuso4"?"#7cc4ee":"#dfeaf3",opacity:"0.85"}),s.jsx("rect",{x:"90",y:"40",width:"14",height:"130",rx:"3",fill:t==="copper"?"#c8763c":"#4a4f57"}),s.jsx("rect",{x:"216",y:"40",width:"14",height:"130",rx:"3",fill:t==="copper"?"#c8763c":"#4a4f57"}),s.jsx("path",{d:"M97 40 L97 20 L160 20",fill:"none",stroke:"#5b6b7d",strokeWidth:"3"}),s.jsx("path",{d:"M223 40 L223 20 L160 20",fill:"none",stroke:"#5b6b7d",strokeWidth:"3"}),s.jsx("rect",{x:"140",y:"10",width:"40",height:"20",rx:"4",fill:"#10233f"}),s.jsxs("text",{x:"160",y:"24",textAnchor:"middle",fontSize:"10",fill:"#e6c877",children:[a,"A"]}),s.jsx("text",{x:"97",y:"188",textAnchor:"middle",fontSize:"10",fill:"#3a4a5e",children:"كاثود"}),s.jsx("text",{x:"223",y:"188",textAnchor:"middle",fontSize:"10",fill:"#3a4a5e",children:"أنود"})]})}),s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"عند الكاثود (القطب السالب)"}),s.jsx("b",{children:d})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"عند الأنود (القطب الموجب)"}),s.jsx("b",{children:p})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"شدة التيار × المدة"}),s.jsxs("b",{dir:"ltr",children:[a," A × ",o," min = ",a*o*60," C"]})]}),c.M?s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"كتلة النحاس المترسبة"}),s.jsxs("b",{dir:"ltr",children:[u.toFixed(3)," g"]})]}):null,s.jsx("p",{className:"chem-note",children:c.M?`الحساب بقانون فاراداي: الكتلة = (الكتلة المولية × شدة التيار × الزمن بالثواني) ÷ (عدد الإلكترونات × ٩٦٥٠٠) = (٦٣.٥ × ${a} × ${o*60}) ÷ (٢ × ٩٦٥٠٠) = ${u.toFixed(3)} جرام.`:"المحلول ده بيطلع غازات عند القطبين، والغازات بتتقاس بالحجم مش بالكتلة."}),t==="copper"&&n==="cuso4"?s.jsx("p",{className:"chem-note",children:"لما الأقطاب نحاس والمحلول كبريتات نحاس: النحاس بيترسب على الكاثود وبيذوب من الأنود بنفس المعدل — تركيز المحلول بيفضل ثابت."}):null]})]})})}const mr=[{id:"distilled",label:"ماء مقطر",rate:1},{id:"salt",label:"ماء مملح",rate:4},{id:"acid",label:"حمض مخفف",rate:7},{id:"dry",label:"هواء جاف",rate:0}],_r=[{id:"none",label:"بدون حماية",factor:1,note:"الحديد مكشوف، فالصدأ بيحصل بأسرع معدل في البيئة اللي اختارتها."},{id:"paint",label:"طلاء عازل",factor:.1,note:"الطلاء بيعزل الحديد عن الهواء والماء، فالصدأ بيقل جدًا — بس لو الطلاء اتخرم بيرجع يصدأ من مكانه."},{id:"galv",label:"جلفنة (طبقة زنك)",factor:.05,note:"الزنك بيحمي الحديد بطريقتين: طبقة عازلة، وكمان بيشتغل قطب فدائي لو الطبقة اتخدشت."},{id:"sacrificial",label:"قطب فدائي مغنيسيوم",factor:.02,note:"المغنيسيوم جهده أقل من الحديد فبيتأكسد هو بدل الحديد — ده الحماية الكاثودية."}];function Dd(){const[n,e]=H.useState("salt"),[t,i]=H.useState("none"),a=mr.find(c=>c.id===n)||mr[0],r=_r.find(c=>c.id===t)||_r[0],o=a.rate*r.factor,l=Math.min(100,Math.round(o*14));return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الرابع — الكيمياء الكهربية"}),s.jsx("h1",{className:"c-pagehead__title",children:"تآكل الحديد والحماية منه"}),s.jsx("p",{className:"c-pagehead__sub",children:"اختار البيئة اللي فيها الحديد وطريقة الحماية، وشوف سرعة الصدأ بتتغير إزاي وليه."})]}),s.jsxs("div",{className:"chem-pick",children:[s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"البيئة"}),s.jsx("select",{value:n,onChange:c=>e(c.target.value),children:mr.map(c=>s.jsx("option",{value:c.id,children:c.label},c.id))})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"الحماية"}),s.jsx("select",{value:t,onChange:c=>i(c.target.value),children:_r.map(c=>s.jsx("option",{value:c.id,children:c.label},c.id))})]})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 220 160",className:"chem-svg chem-svg--flask",role:"img","aria-label":"مسمار حديد في بيئة تسبب الصدأ",children:[s.jsx("rect",{x:"60",y:"60",width:"100",height:"80",rx:"8",fill:"#fff",stroke:"#c8d0da",strokeWidth:"2"}),s.jsx("rect",{x:"64",y:"90",width:"92",height:"46",rx:"5",fill:n==="dry"?"#f4f7fa":n==="acid"?"#f3e6c8":"#dfeaf3"}),s.jsx("rect",{x:"104",y:"20",width:"12",height:"100",rx:"3",fill:t==="galv"?"#b9c4d2":"#8a8f96"}),s.jsx("circle",{cx:"110",cy:"18",r:"12",fill:t==="galv"?"#b9c4d2":"#8a8f96"}),l>0?s.jsx("rect",{x:"104",y:100-l*.5,width:"12",height:l*.5,fill:"#8a4b2a",opacity:"0.85"}):null]})}),s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"سرعة الصدأ"}),s.jsxs("b",{children:[l,"٪"]})]}),s.jsxs("div",{className:"sv-bar",children:[s.jsx("div",{children:s.jsx("div",{className:"sv-bar__track",children:s.jsx("span",{style:{width:`${l}%`}})})}),s.jsx("b",{children:l})]}),s.jsx("p",{className:"chem-note",children:r.note}),n==="salt"?s.jsx("p",{className:"chem-note",children:"الماء المملح بيوصّل التيار أحسن من الماء العادي، فالخلية الجلفانية الصغيرة بتشتغل أسرع والصدأ بيزيد."}):null,n==="acid"?s.jsx("p",{className:"chem-note",children:"الوسط الحمضي بيذيب طبقة الأكسيد الواقية، فالحديد بيتعرض للصدأ بسرعة."}):null,n==="dry"?s.jsx("p",{className:"chem-note",children:"من غير رطوبة مفيش إلكتروليت، فالصدأ تقريبًا بيقف — وده سبب إن الحديد في الجو الجاف بيفضل سليم."}):null]})]})})}const gr=[{id:"fe2",label:"Fe²⁺",color:"#a8c98f",name:"حديد ثنائي",oxidized:{label:"Fe³⁺",color:"#c98b2e",note:"أكسدة الحديد الثنائي لثلاثي بيفتح اللون للبني المصفر."}},{id:"fe3",label:"Fe³⁺",color:"#c98b2e",name:"حديد ثلاثي",oxidized:null},{id:"cu2",label:"Cu²⁺",color:"#2f6fd0",name:"نحاس ثنائي",oxidized:null},{id:"mn2",label:"Mn²⁺",color:"#f2f4f7",name:"منجنيز ثنائي (شبه عديم اللون)",oxidized:{label:"MnO₄⁻",color:"#7b1fa2",note:"أكسدة المنجنيز الثنائي بيدي بيرمنجنات بنفسجي غامق — تغير لون واضح جدًا."}},{id:"cr3",label:"Cr³⁺",color:"#3f8f5f",name:"كروم ثلاثي (أخضر)",oxidized:{label:"Cr₂O₇²⁻",color:"#e2761b",note:"أكسدة الكروم الثلاثي بيدي ثاني كرومات برتقالي."}}];function Id(){const[n,e]=H.useState("fe2"),[t,i]=H.useState(!1),a=gr.find(l=>l.id===n)||gr[0],r=t&&a.oxidized?a.oxidized:a,o=l=>{e(l),i(!1)};return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الأول — العناصر الانتقالية"}),s.jsx("h1",{className:"c-pagehead__title",children:"ألوان أيونات العناصر الانتقالية"}),s.jsx("p",{className:"c-pagehead__sub",children:"اختار أيون وشوف لونه، وبعدها جرّب الأكسدة وشوف اللون بيتغير إزاي مع تغيّر حالة الأكسدة."})]}),s.jsx("div",{className:"chem-pick",children:s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"الأيون"}),s.jsx("select",{value:n,onChange:l=>o(l.target.value),children:gr.map(l=>s.jsxs("option",{value:l.id,children:[l.label," — ",l.name]},l.id))})]})}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 200 150",className:"chem-svg chem-svg--flask",role:"img","aria-label":"أنبوبة بها محلول ملوّن",children:[s.jsx("path",{d:"M70 20 L70 110 Q70 140 100 140 Q130 140 130 110 L130 20",fill:"#fff",stroke:"#c8d0da",strokeWidth:"3"}),s.jsx("path",{d:"M74 60 L74 110 Q74 135 100 135 Q126 135 126 110 L126 60 Z",fill:r.color,opacity:"0.9"}),s.jsx("text",{x:"100",y:"105",textAnchor:"middle",fontSize:"12",fill:"#10233f",children:r.label})]})}),s.jsxs("div",{className:"chem-buttons",children:[s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:()=>i(!0),disabled:!a.oxidized||t,children:"أكسدة (عامل مؤكسد)"}),s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:()=>i(!1),children:"رجّع الحالة الأصلية"})]}),s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"الأيون الحالي"}),s.jsx("b",{children:r.label})]}),s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"اللون"}),s.jsx("b",{children:r.label==="Mn²⁺"?"شبه عديم اللون":r.label==="Cu²⁺"?"أزرق":r.label==="Fe²⁺"?"أخضر باهت":r.label==="Fe³⁺"?"بني مصفر":r.label==="Cr³⁺"?"أخضر":r.label==="MnO₄⁻"?"بنفسجي":"برتقالي"})]}),t&&a.oxidized?s.jsx("p",{className:"chem-note",children:a.oxidized.note}):null,a.oxidized?null:s.jsx("p",{className:"chem-note",children:"الأيون ده في أعلى حالة أكسدة شائعة، فمش بيتأكسد تاني بعامل مؤكسد عادي."})]})]})})}function Sa({title:n,unit:e,intro:t,samplesLabel:i,samples:a,reagents:r,results:o}){const[l,c]=H.useState(a[0].id),[d,p]=H.useState(r[0].id),[u,h]=H.useState([]),_=a.find(f=>f.id===l)||a[0],x=r.find(f=>f.id===d)||r[0],v=()=>{const f=o[_.id]&&o[_.id][x.id];f&&h(m=>[{sample:_.label,reagent:x.label,result:f},...m].slice(0,8))};return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:e}),s.jsx("h1",{className:"c-pagehead__title",children:n}),s.jsx("p",{className:"c-pagehead__sub",children:t})]}),s.jsxs("div",{className:"chem-pick",children:[s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:i}),s.jsx("select",{value:l,onChange:f=>c(f.target.value),children:a.map(f=>s.jsx("option",{value:f.id,children:f.label},f.id))})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsx("span",{children:"الكاشف"}),s.jsx("select",{value:d,onChange:f=>p(f.target.value),children:r.map(f=>s.jsx("option",{value:f.id,children:f.label},f.id))})]})]}),s.jsx("div",{className:"chem-stage",children:s.jsxs("svg",{viewBox:"0 0 200 150",className:"chem-svg chem-svg--flask",role:"img","aria-label":"أنبوبة اختبار فيها الكاشف",children:[s.jsx("path",{d:"M70 20 L70 110 Q70 140 100 140 Q130 140 130 110 L130 20",fill:"#fff",stroke:"#c8d0da",strokeWidth:"3"}),s.jsx("path",{d:"M74 60 L74 110 Q74 135 100 135 Q126 135 126 110 L126 60 Z",fill:u[0]?u[0].result.color:"#dfeaf3",opacity:"0.9"})]})}),s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:v,children:"أضف الكاشف"}),s.jsxs("div",{className:"chem-read",children:[u.length===0?s.jsx("p",{className:"chem-note",children:"اختار المادة والكاشف وبعدها دوس «أضف الكاشف»."}):null,u.map((f,m)=>s.jsxs("div",{children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsxs("span",{children:[f.sample," + ",f.reagent]}),s.jsx("b",{children:f.result.result})]}),s.jsx("p",{className:"chem-note",children:f.result.note})]},m)),u.length>0?s.jsx("button",{type:"button",className:"c-btn c-btn--ghost-dark",onClick:()=>h([]),children:"ابدأ من جديد"}):null]})]})})}const At="transparent";function jd(){return s.jsx(Sa,{title:"الكشف عن عدم التشبع",unit:"الباب الخامس — الكيمياء العضوية",intro:"ماء البروم لونه أصفر برتقالي. ضيفه للمركب وشوف اللون بيزول ولا لأ — لو زال يبقى المركب غير مشبع.",samplesLabel:"المركب",samples:[{id:"hexane",label:"هكسان (ألكان مشبع)"},{id:"ethene",label:"إيثين (ألكين غير مشبع)"},{id:"ethyne",label:"إيثاين (ألكاين غير مشبع)"}],reagents:[{id:"br2",label:"ماء البروم"}],results:{hexane:{br2:{result:"اللون ثابت — لا يوجد تفاعل",color:"#e2a02b",note:"الألكانات مشبعة ومفيهاش روابط مزدوجة، فماء البروم ما بيتفاعلش معاها."}},ethene:{br2:{result:"اللون بيزول بسرعة",color:At,note:"الرابطة المزدوجة بتتكسر وبتضيف ذرتين بروم — وده دليل عدم التشبع."}},ethyne:{br2:{result:"اللون بيزول (بمعدل أبطأ)",color:At,note:"الألكاين فيه رابطة ثلاثية، بيضيف بروم برضه لكن التفاعل أهدى من الألكين."}}}})}function Ud(){return s.jsx(Sa,{title:"الكشف عن الألدهيدات",unit:"الباب الخامس — الكيمياء العضوية",intro:"فهلنج وتولنز بيكشفوا عن مجموعة الألدهيد. جرّبهم على ميثانال وإيثانال وأسيتون وإيثانول وشوف الفرق.",samplesLabel:"المركب",samples:[{id:"methanal",label:"ميثانال (فورمالدهيد)"},{id:"ethanal",label:"إيثانال (أسيتالدهيد)"},{id:"acetone",label:"أسيتون (كيتون)"},{id:"ethanol",label:"إيثانول (كحول)"}],reagents:[{id:"fehling",label:"كاشف فهلنج"},{id:"tollens",label:"كاشف تولنز"}],results:{methanal:{fehling:{result:"راسب أحمر طوبي",color:"#b3402a",note:"الألدهيد بيختزل أيونات النحاس الثنائي لأكسيد نحاس أحمر — دليل الألدهيد."},tollens:{result:"مرآة فضية",color:"#c9ced6",note:"الفضة بتترسب على جدار الأنبوبة — كاشف تولنز."}},ethanal:{fehling:{result:"راسب أحمر طوبي",color:"#b3402a",note:"نفس النتيجة: إيثانال فيه مجموعة ألدهيد."},tollens:{result:"مرآة فضية",color:"#c9ced6",note:"تولنز إيجابي برضه."}},acetone:{fehling:{result:"لا يوجد تفاعل",color:At,note:"الكيتون مش ألدهيد، فمابيختزلش فهلنج."},tollens:{result:"لا يوجد تفاعل",color:At,note:"تولنز كمان سلبي — وده اللي بيفرق الكيتون عن الألدهيد."}},ethanol:{fehling:{result:"لا يوجد تفاعل",color:At,note:"الكحول مش ألدهيد، مفيش اختزال."},tollens:{result:"لا يوجد تفاعل",color:At,note:"تولنز سلبي."}}}})}function Od(){return s.jsx(Sa,{title:"الكشف عن الكحولات والأحماض",unit:"الباب الخامس — الكيمياء العضوية",intro:"بيكربونات الصوديوم بتفور مع الأحماض بس، والصوديوم بيتفاعل مع الكحول والأحماض. جرّب وشوف الفرق.",samplesLabel:"المركب",samples:[{id:"ethanol",label:"إيثانول (كحول)"},{id:"ethanoic",label:"حمض إيثانويك (حمض كربوكسيلي)"},{id:"hexane",label:"هكسان (ألكان)"}],reagents:[{id:"nahco3",label:"بيكربونات الصوديوم NaHCO₃"},{id:"na",label:"صوديوم Na"},{id:"indicator",label:"ورقة عبّاد الشمس"}],results:{ethanol:{nahco3:{result:"لا يوجد فوران",color:At,note:"الكحول أضعف من إنه يحرر ثاني أكسيد الكربون من البيكربونات."},na:{result:"فوران وتصاعد هيدروجين",color:At,note:"الصوديوم بيتفاعل مع هيدروجين مجموعة الهيدروكسيل وبيطلع هيدروجين."},indicator:{result:"محايد تقريبًا",color:At,note:"الكحول مش حمضي ولا قاعدي."}},ethanoic:{nahco3:{result:"فوران وتصاعد CO₂",color:At,note:"الحامض الكربوكسيلي بيحرر ثاني أكسيد الكربون — وده اللي بيفرقه عن الكحول."},na:{result:"فوران وتصاعد هيدروجين",color:At,note:"الصوديوم بيتفاعل مع الحمض بعنف أكبر."},indicator:{result:"عبّاد الشمس بيحمر",color:At,note:"الحمض بيحمّر ورقة العباد."}},hexane:{nahco3:{result:"لا يوجد فوران",color:At,note:"الألكان مش حمضي."},na:{result:"لا يوجد تفاعل ملحوظ",color:At,note:"الألكان مش بيحتوي هيدروكسيل ولا كربوكسيل."},indicator:{result:"محايد",color:At,note:"مفيش تغيّر في اللون."}}}})}function kd(){return s.jsx(Sa,{title:"تحضير غاز وتحقّق منه",unit:"الباب الثاني — التحليل الكيميائي",intro:"بنحضّر ثاني أكسيد الكربون من كربونات وحمض، وبنتأكد منه بتعكير ماء الجير.",samplesLabel:"المادة",samples:[{id:"caco3",label:"كربونات كالسيوم (رخام) + حمض هيدروكلوريك"},{id:"na2co3",label:"كربونات صوديوم + حمض هيدروكلوريك"}],reagents:[{id:"lime",label:"ماء الجير"},{id:"excess",label:"زيادة ماء الجير (غاز إضافي)"}],results:{caco3:{lime:{result:"ماء الجير بيتعكّر (راسب أبيض)",color:"#f2f5f8",note:"ثاني أكسيد الكربون بيكوّن كربونات كالسيوم غير ذائبة — ده التحقق القياسي من الغاز."},excess:{result:"الراسب بيذوب تاني مع زيادة الغاز",color:At,note:"زيادة الغاز بتحوّل الكربونات لبيكربونات ذائبة، فالعكارة بتزول."}},na2co3:{lime:{result:"ماء الجير بيتعكّر (راسب أبيض)",color:"#f2f5f8",note:"نفس الغاز ونفس التحقق."},excess:{result:"الراسب بيذوب تاني مع زيادة الغاز",color:At,note:"بيكربونات الصوديوم ذائبة، فالعكارة بتختفي."}}}})}function Fd(){const[n,e]=H.useState(20),[t,i]=H.useState(15),a=n>0?Math.round(t/n*100):0;return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الباب الثاني — التحليل الكيميائي"}),s.jsx("h1",{className:"c-pagehead__title",children:"حساب المردود الفعلي"}),s.jsx("p",{className:"c-pagehead__sub",children:"من نتيجة تجربة حقيقية: عندك كتلة نظرية من الحساب وكتلة فعلية اتجمعت من التجربة. احسب المردود النسبة المئوية."})]}),s.jsxs("div",{className:"chem-pick",children:[s.jsxs("label",{className:"chem-pick__row",children:[s.jsxs("span",{children:["الكتلة النظرية: ",n," جم"]}),s.jsx("input",{type:"range",min:5,max:50,value:n,onChange:r=>e(Number(r.target.value))})]}),s.jsxs("label",{className:"chem-pick__row",children:[s.jsxs("span",{children:["الكتلة الفعلية: ",t," جم"]}),s.jsx("input",{type:"range",min:0,max:50,value:t,onChange:r=>i(Number(r.target.value))})]})]}),s.jsxs("div",{className:"chem-read",children:[s.jsxs("div",{className:"chem-read__row",children:[s.jsx("span",{children:"المردود النسبة المئوية"}),s.jsxs("b",{dir:"ltr",children:[a,"%"]})]}),s.jsxs("div",{className:"sv-bar",children:[s.jsx("div",{children:s.jsx("div",{className:"sv-bar__track",children:s.jsx("span",{style:{width:`${Math.min(100,a)}%`}})})}),s.jsx("b",{children:a})]}),s.jsxs("p",{className:"chem-note",children:["الحساب: المردود = (الكتلة الفعلية ÷ الكتلة النظرية) × ١٠٠ = (",t," ÷ ",n,") × ١٠٠ = ",a,"٪.",a<100?" الفرق بيرجع لفقد في الترشيح أو النقل أو تفاعلات جانبية — وده طبيعي في أي تجربة.":" مردود ١٠٠٪ نادر جدًا في الواقع."]})]})]})})}function _c({experiment:n}){return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:n.unit}),s.jsx("h1",{className:"c-pagehead__title",children:n.title}),s.jsx("p",{className:"c-pagehead__sub",children:n.goal})]}),s.jsxs("div",{className:"c-code-card c-code-card--locked",children:[s.jsx("div",{className:"c-code-card__seal c-code-card__seal--lock","aria-hidden":"true",children:"🔒"}),s.jsx("h1",{className:"c-code-card__title",children:"التجربة دي ضمن اشتراك المعمل"}),s.jsxs("p",{className:"c-code-card__sub",children:["اشتراك المعمل ",Fi," جنيه للسنة كاملة (دفعة واحدة) وبيفتح كل تجارب الكيمياء (٨ تجارب) على حسابك طول السنة الدراسية. وفي ٤ تجارب مفتوحة مجانًا تقدر تجربها دلوقتي من غير أي دفع."]}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsxs(Ee,{to:"/lab/chem/subscribe",className:"c-btn c-btn--gold",children:["افتح المعمل كامل — ",Fi," جنيه للسنة"]}),s.jsx(Ee,{to:"/lab/chem",className:"c-btn c-btn--ghost-dark",children:"شوف التجارب المجانية"})]}),s.jsxs("p",{className:"c-code-card__hint",children:["لو انت مشترك والاشتراك لسه مقفول، اعمل ",s.jsx(Ee,{to:"/account",children:"دخول لحسابك تاني"})," — الاشتراك مربوط بالحساب اللي دفع."]})]})]})})}function x0(){const[n,e]=H.useState(vt()),[t,i]=H.useState("loading"),[a,r]=H.useState(""),[o,l]=H.useState("cash"),[c,d]=H.useState(""),[p,u]=H.useState(!1),[h,_]=H.useState("");H.useEffect(()=>$i(()=>e(vt())),[]),H.useEffect(()=>{if(!n){i("none");return}bh().then(f=>{i(f&&f.status?f.status:"none"),r(f&&f.reason||"")})},[n]);const x=async f=>{if(!f)return;_("بنجهّز الصورة…");const m=await new Promise(A=>{const C=new FileReader;C.onload=()=>A(String(C.result||"")),C.readAsDataURL(f)}),S=await new Promise((A,C)=>{const R=new Image;R.onload=()=>A(R),R.onerror=C,R.src=m}),b=Math.min(1,1e3/Math.max(S.width,S.height)),M=document.createElement("canvas");M.width=Math.round(S.width*b),M.height=Math.round(S.height*b);const N=M.getContext("2d");if(!N){d(m),_("الصورة جاهزة.");return}N.drawImage(S,0,0,M.width,M.height),d(M.toDataURL("image/jpeg",.7)),_("الصورة جاهزة للرفع.")},v=async()=>{if(p)return;if(!c){_("ارفع صورة الإيصال الأول.");return}u(!0);const f=await Mh(o,Fi,c);if(u(!1),!f.ok){_(f.error==="already_pending"?"عندك طلب مستني التحقق بالفعل.":f.error==="no_auth"?"سجّل دخولك الأول.":"مقدرناش نبعت الطلب، جرّب تاني.");return}i("pending")};return n?s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap c-wrap--narrow",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"اشتراك المعمل"}),s.jsxs("h1",{className:"c-pagehead__title",children:["معمل الكيمياء — ",Fi," جنيه للسنة"]}),s.jsx("p",{className:"c-pagehead__sub",children:"دفعة واحدة تفتح المعمل طول السنة الدراسية: تحضير الغازات والكشف عنها، الكواشف والدلالة، الكشف عن الأيونات، التحضيرات المعملية، الاختبارات العضوية، الكيمياء الكهربية، الاتزان وسرعة التفاعل، والعناصر الانتقالية — كلها تجارب ثلاثية الأبعاد بتعملها بإيدك خطوة بخطوة."})]}),t==="approved"?s.jsxs("div",{className:"pay-state is-ok",children:[s.jsx("b",{children:"اشتراك المعمل اتفعّل ✓"}),s.jsx("span",{children:"كل تجارب الكيمياء مفتوحة على حسابك."}),s.jsx(Ee,{to:"/lab/chem",className:"c-btn c-btn--gold",children:"افتح المعمل"})]}):t==="pending"?s.jsxs("div",{className:"pay-state is-wait",children:[s.jsx("b",{children:"استلمنا الإيصال ✓"}),s.jsx("span",{children:"بنراجع الدفع ونفعّل الاشتراك خلال ساعات. مش محتاج تعمل حاجة تانية."})]}):s.jsxs(s.Fragment,{children:[t==="rejected"?s.jsxs("div",{className:"pay-state is-bad",children:[s.jsx("b",{children:"الإيصال اترفض"}),s.jsxs("span",{children:["السبب: ",a||"الإيصال مش واضح","."]})]}):null,s.jsxs("div",{className:"pay-sum",children:[s.jsx("span",{className:"pay-sum__label",children:"الاشتراك المطلوب"}),s.jsxs("span",{className:"pay-sum__value",children:[Fi," ",s.jsx("em",{children:"جنيه للسنة الدراسية — دفعة واحدة"})]})]}),s.jsx("div",{className:"pay-methods",children:Zs.map(f=>s.jsxs("button",{type:"button",className:`pay-method ${o===f.id?"is-on":""}`,onClick:()=>l(f.id),children:[s.jsx("span",{className:"pay-method__icon",children:f.icon}),s.jsx("span",{className:"pay-method__name",children:f.name})]},f.id))}),s.jsxs("label",{className:"pay-upload",children:[s.jsx("input",{type:"file",accept:"image/*",onChange:f=>void x(f.target.files&&f.target.files[0])}),s.jsx("span",{children:c?"الصورة جاهزة — تقدر تغيّرها":"📷 صوّر الإيصال أو اختار صورة"})]}),h?s.jsx("p",{className:"c-finenote",children:h}):null,s.jsx("button",{type:"button",className:"c-btn c-btn--gold",onClick:v,disabled:p||!c,children:p?"بنبعت…":"ارفع الإيصال وفعّل الاشتراك"})]})]})}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("h1",{className:"c-code-card__title",children:"الاشتراك محتاج حساب"}),s.jsx("p",{className:"c-code-card__sub",children:"سجّل حسابك الأول عشان الاشتراك يتسجل عليه ويتفتح تلقائي بعد الدفع."}),s.jsx(Ee,{to:"/account",className:"c-btn c-btn--gold",children:"اعمل حساب / ادخل"})]})})})}function v0({id:n}){return s.jsx(b0,{id:n})}function b0({id:n}){const e=Ma.find(a=>a.id===n),[t,i]=H.useState(ds(n)?!0:null);if(H.useEffect(()=>{if(ds(n)){i(!0);return}yh().then(i)},[n]),!ds(n)){if(t===null)return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsx("p",{className:"lb-empty",children:"بنتأكد من اشتراكك…"})})});if(!t)return e?s.jsx(_c,{experiment:e}):s.jsx(_c,{experiment:{id:n,title:"التجربة",unit:"معمل الكيمياء",goal:""}})}return ma.some(a=>a.id===n)?s.jsx(mc,{id:n}):n==="galvanic"?s.jsx(u0,{}):n==="le-chatelier"?s.jsx(Cd,{}):n==="titration"?s.jsx(Rd,{}):n==="ions"?s.jsx(Pd,{}):n==="electrolysis"?s.jsx(Ld,{}):n==="corrosion"?s.jsx(Dd,{}):n==="transition-colors"?s.jsx(Id,{}):n==="unsaturation"?s.jsx(jd,{}):n==="aldehydes"?s.jsx(Ud,{}):n==="acids-alcohols"?s.jsx(Od,{}):n==="co2-gas"?s.jsx(kd,{}):n==="yield"?s.jsx(Fd,{}):ma.some(a=>a.id===n)?s.jsx(mc,{id:n}):s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap c-wrap--narrow",children:s.jsxs("div",{className:"c-code-card",children:[s.jsx("h1",{className:"c-code-card__title",children:"التجربة دي لسه بتتبني"}),s.jsx("p",{className:"c-code-card__sub",children:"بنتأكد منها الأول قبل ما تفتح للطلبة."}),s.jsx(Ee,{to:"/lab/chem",className:"c-btn c-btn--gold",children:"معمل الكيمياء"})]})})})}const Io=Object.freeze(Object.defineProperty({__proto__:null,ALL_EXPERIMENTS:Ma,AcidsAlcoholsLab:Od,AldehydesLab:Ud,CHEM_EXPERIMENTS:Ad,CHEM_SECTIONS:Nd,ChemLabHub:p0,ChemLabPage:v0,Co2GasLab:kd,CorrosionLab:Dd,ElectrolysisLab:Ld,FREE_LABS:Td,GalvanicLab:m0,IonsLab:Pd,LAB_PRICE:Fi,LabSubscribePage:x0,LeChatelierLab:Cd,TitrationLab:Rd,TransitionColorsLab:Id,UnsaturationLab:jd,YieldLab:Fd,isFreeLab:ds},Symbol.toStringTag,{value:"Module"}));function y0(){const[n,e]=H.useState(On());H.useEffect(()=>_a(()=>e(On())),[]);const t=H.useMemo(()=>{const a=[];for(const r of kn){const o=n.lessons[r.slug];if(!o||!o.wrong||o.wrong.length===0)continue;const l=o.wrong.map(c=>{const d=r.exam[c-1];if(!d)return null;const p=d.opts[d.a]||"";return{ord:c,text:d.q,correct:p}}).filter(Boolean);l.length&&a.push({slug:r.slug,title:r.title,gradeLabel:r.gradeLabel,tries:o.tries,lastAt:o.lastAt,items:l})}return a.sort((r,o)=>r.lastAt<o.lastAt?1:-1),a},[n]),i=t.reduce((a,r)=>a+r.items.length,0);return s.jsx("section",{className:"c-section c-section--first",children:s.jsxs("div",{className:"c-wrap",children:[s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"متابعة شخصية"}),s.jsx("h1",{className:"c-pagehead__title",children:"أخطائي"}),s.jsx("p",{className:"c-pagehead__sub",children:"كل سؤال غلطت فيه بيتجمع هنا مع الإجابة الصحيحة والسبب، وتقدر تعيد الاختبار على طول."})]}),t.length===0?s.jsxs("div",{className:"c-code-card",children:[s.jsx("div",{className:"c-code-card__seal",children:"✓"}),s.jsx("h2",{className:"c-code-card__title",children:"مفيش أخطاء مسجّلة"}),s.jsx("p",{className:"c-code-card__sub",children:"خلّص اختبار أي درس، وأي سؤال تغلط فيه هيظهر هنا تلقائيًا عشان تراجعه."}),s.jsx("div",{className:"c-hero__actions",children:s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--gold",children:"اختار صفك"})})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"mk-sum",children:[s.jsx("span",{className:"mk-sum__num",children:i}),s.jsxs("span",{className:"mk-sum__label",children:["سؤال محتاج مراجعة في ",t.length," درس"]})]}),t.map(a=>s.jsxs("div",{className:"mk-card",children:[s.jsxs("div",{className:"mk-card__head",children:[s.jsxs("div",{children:[s.jsx("b",{className:"mk-card__title",children:a.title}),s.jsxs("span",{className:"mk-card__meta",children:[a.gradeLabel," · ",a.items.length," سؤال غلط"]})]}),s.jsx(Ee,{to:`/lesson/${a.slug}/exam`,className:"mk-card__btn",children:"أعد الاختبار"})]}),s.jsx("ul",{className:"mk-list",children:a.items.map(r=>s.jsxs("li",{className:"mk-item",children:[s.jsx("span",{className:"mk-item__num",children:r.ord}),s.jsxs("div",{className:"mk-item__body",children:[s.jsx("p",{className:"mk-item__q",children:s.jsx(tn,{html:r.text})}),s.jsxs("p",{className:"mk-item__a",children:["الإجابة الصح: ",s.jsx("b",{children:s.jsx(tn,{html:r.correct})})]})]})]},r.ord))})]},a.slug))]})]})})}const M0=H.lazy(()=>Be(()=>import("./Chemistry-CkCTjkhy.js"),__vite__mapDeps([0,1,2])).then(n=>({default:n.ChemistryPage}))),S0=H.lazy(()=>Be(()=>import("./Physics-BEkUxZn-.js"),__vite__mapDeps([3,1,2])).then(n=>({default:n.PhysicsPage}))),E0=H.lazy(()=>Be(()=>import("./ChemG12-D9M7gwJp.js"),__vite__mapDeps([4,1,2,5])).then(n=>({default:n.ChemG12Page}))),w0=H.lazy(()=>Be(()=>import("./ChemBank-CnPdyQ7e.js"),__vite__mapDeps([6,1,2,5])).then(n=>({default:n.ChemBankIndexPage}))),T0=H.lazy(()=>Be(()=>import("./ChemBank-CnPdyQ7e.js"),__vite__mapDeps([6,1,2,5])).then(n=>({default:n.ChemBankLessonPage}))),A0=H.lazy(()=>Be(()=>import("./AdminPortal-DpIxJuPM.js"),__vite__mapDeps([7,1,2])).then(n=>({default:n.AdminPortal}))),N0=H.lazy(()=>Be(()=>import("./AdminDesk-BHGipSUN.js"),__vite__mapDeps([8,1,2,7,9])).then(n=>({default:n.AdminGate}))),gc=H.lazy(()=>Be(()=>import("./AdminApp-eCbvAPOJ.js"),__vite__mapDeps([10,1,2,7,11,12])).then(n=>({default:n.AdminApp}))),C0=H.lazy(()=>Be(()=>import("./HomeA-BAD0ddYR.js"),__vite__mapDeps([13,1,2])).then(n=>({default:n.HomeA}))),R0=H.lazy(()=>Be(()=>import("./HomeB-kYBUDIig.js"),__vite__mapDeps([14,1,2])).then(n=>({default:n.HomeB}))),xc=H.lazy(()=>Be(()=>import("./AdminStatus-Bz-iZ0go.js"),__vite__mapDeps([15,1,2,11])).then(n=>({default:n.AdminStatus}))),P0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.AcidBaseLab}))),L0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.CircuitLab}))),D0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.CopperIronLab}))),I0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.FossilLab}))),j0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.LabIndex}))),U0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.MendelLab}))),O0=H.lazy(()=>Be(()=>import("./Lab-CQl_M1Qb.js"),__vite__mapDeps([16,1,2])).then(n=>({default:n.OerstedLab}))),k0=H.lazy(()=>Be(()=>import("./Diagnostic-CHCeUG3m.js"),__vite__mapDeps([17,1,2])).then(n=>({default:n.DiagnosticPage}))),vc=H.lazy(()=>Be(()=>import("./ExamPage-raLuErOp.js"),__vite__mapDeps([18,1,2])).then(n=>({default:n.ExamPage}))),F0=H.lazy(()=>Be(()=>import("./AdminSurvey-CSRLnSeo.js"),__vite__mapDeps([19,1,2])).then(n=>({default:n.AdminSurveyPage}))),z0=H.lazy(()=>Be(()=>import("./AdminSupport-BrRnLsB3.js"),__vite__mapDeps([9,1,2])).then(n=>({default:n.AdminSupportPage}))),B0=H.lazy(()=>Be(()=>import("./Contest-CTNOp1AW.js"),__vite__mapDeps([20,1,2])).then(n=>({default:n.ContestListPage}))),H0=H.lazy(()=>Be(()=>import("./Contest-CTNOp1AW.js"),__vite__mapDeps([20,1,2])).then(n=>({default:n.ContestPlayPage}))),G0=H.lazy(()=>Be(()=>Promise.resolve().then(()=>Io),void 0).then(n=>({default:n.ChemLabHub}))),Gt=H.lazy(()=>Be(()=>Promise.resolve().then(()=>Io),void 0).then(n=>({default:n.ChemLabPage}))),V0=H.lazy(()=>Be(()=>Promise.resolve().then(()=>Io),void 0).then(n=>({default:n.LabSubscribePage}))),W0=H.lazy(()=>Be(()=>import("./E3Lab-DZVDlee6.js"),__vite__mapDeps([21,1,2])).then(n=>({default:n.E3LabHub}))),X0=H.lazy(()=>Be(()=>import("./E3Lab-DZVDlee6.js"),__vite__mapDeps([21,1,2])).then(n=>({default:n.E3LabPage}))),q0=H.lazy(()=>Be(()=>import("./E1Lab-Jk7RSQEE.js"),__vite__mapDeps([22,1,2])).then(n=>({default:n.E1LabHub}))),$0=H.lazy(()=>Be(()=>import("./E1Lab-Jk7RSQEE.js"),__vite__mapDeps([22,1,2])).then(n=>({default:n.E1LabPage}))),Y0=H.lazy(()=>Be(()=>import("./AdminPayments-wNeS8Lma.js"),__vite__mapDeps([23,1,2])).then(n=>({default:n.AdminPayments}))),K0=H.lazy(()=>Be(()=>import("./ModelAnswers-C5DXMo9C.js"),__vite__mapDeps([24,1,2])).then(n=>({default:n.ModelAnswersPage}))),Z0=H.lazy(()=>Be(()=>import("./PhysicsLab-Ct6zuwdQ.js"),__vite__mapDeps([25,1,2])).then(n=>({default:n.S3PhysicsHub}))),Ni=H.lazy(()=>Be(()=>import("./PhysicsLab-Ct6zuwdQ.js"),__vite__mapDeps([25,1,2])).then(n=>({default:n.S3PhysicsLabPage})));H.lazy(()=>Be(()=>import("./ModelQuiz-CAaHEw2Z.js"),__vite__mapDeps([26,1,2,27])).then(n=>({default:n.ModelQuizPage})));const J0=H.lazy(()=>Be(()=>import("./ModelQuiz-CAaHEw2Z.js"),__vite__mapDeps([26,1,2,27])).then(n=>({default:n.ModelQuizRoute})));function xr(){return s.jsx("div",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap",children:s.jsx("p",{style:{textAlign:"center",color:"#5b6b7c",fontSize:14},children:"بيتحمّل…"})})})}function Q0(){return s.jsx("section",{className:"c-section c-section--first",children:s.jsx("div",{className:"c-wrap",children:s.jsxs("div",{className:"c-pagehead",children:[s.jsx("div",{className:"c-kicker",children:"الصفحة غير موجودة"}),s.jsx("h1",{className:"c-pagehead__title",children:"الرابط ده مش موجود على المنصة"}),s.jsx("p",{className:"c-pagehead__sub",children:"يمكن الدرس لسه ما فتحش. ارجع للرئيسية أو اختار صفك من الصفوف الستة."}),s.jsxs("div",{className:"c-hero__actions",children:[s.jsx(Ee,{to:"/",className:"c-btn c-btn--gold",children:"الرئيسية"}),s.jsx(Ee,{to:"/grades",className:"c-btn c-btn--ghost-dark",children:"الصفوف الستة"})]})]})})})}const bc=["p4","p5","p6","e1","e2","e3","s1","s2","s3"],zd="oraiby-guest-v1";function ev(){try{return window.sessionStorage.getItem(zd)==="1"}catch{return!1}}function tv(){const[,n]=H.useState(0);H.useEffect(()=>Sh(()=>n(l=>l+1)),[]),H.useEffect(()=>$i(()=>n(l=>l+1)),[]);const[e,t]=H.useState(ev),i=vt();if(typeof window<"u"&&window.location.hash.indexOf("#/admin/status")===0)return s.jsx(Ca,{children:s.jsx(xc,{})});if(typeof window<"u"&&window.location.hash.indexOf("#/admin-portal")===0)return window.location.replace("./admin/"),s.jsx(xr,{});const a=typeof window<"u"&&(window.location.hash.indexOf("#/admin-portal")===0||window.location.hash.indexOf("#/admin-login")===0),r=typeof window<"u"?window.location.hash:"",o=/^#\/exam\//.test(r)||/^#\/lesson\/[^/]+\/exam$/.test(r)||/^#\/survey/.test(r)||/^#\/admin/.test(r);return/^#\/desk/.test(r)?s.jsx(H.Suspense,{fallback:s.jsx(xr,{}),children:s.jsx(gc,{})}):!i&&!e&&!a&&!o?s.jsx(Ca,{children:s.jsx(Yo,{gate:!0,onGuest:()=>{try{window.sessionStorage.setItem(zd,"1")}catch{}t(!0)}})}):s.jsx(Ca,{children:s.jsx(H.Suspense,{fallback:s.jsx(xr,{}),children:s.jsxs(Eh,{children:[s.jsx(ge,{path:"/",element:s.jsx(Zo,{})}),s.jsx(ge,{path:"/grades",element:s.jsx(Ph,{})}),s.jsx(ge,{path:"/preview-a",element:s.jsx(C0,{})}),s.jsx(ge,{path:"/preview-b",element:s.jsx(R0,{})}),s.jsx(ge,{path:"/preview-m",element:s.jsx(Zo,{})}),s.jsx(ge,{path:"/subjects",element:s.jsx(uu,{})}),_o.map(l=>s.jsx(ge,{path:`/subject/${l.id}`,element:s.jsx(mu,{subjectId:l.id})},l.id)),s.jsx(ge,{path:"/access",element:s.jsx(Kh,{})}),s.jsx(ge,{path:"/admin",element:s.jsx(N0,{})}),s.jsx(ge,{path:"/desk",element:s.jsx(gc,{})}),s.jsx(ge,{path:"/search",element:s.jsx(su,{})}),s.jsx(ge,{path:"/progress",element:s.jsx(ru,{})}),s.jsx(ge,{path:"/admin-portal",element:s.jsx(A0,{})}),s.jsx(ge,{path:"/admin/status",element:s.jsx(xc,{})}),s.jsx(ge,{path:"/chemistry",element:s.jsx(M0,{})}),s.jsx(ge,{path:"/physics",element:s.jsx(S0,{})}),s.jsx(ge,{path:"/chem-g12",element:s.jsx(E0,{})}),s.jsx(ge,{path:"/chem-g12/bank",element:s.jsx(w0,{})}),s.jsx(ge,{path:"/chem-g12/bank/:lessonId",element:s.jsx(T0,{})}),s.jsx(ge,{path:"/account",element:s.jsx(Yo,{})}),s.jsx(ge,{path:"/leaderboard",element:s.jsx(gu,{})}),s.jsx(ge,{path:"/board",element:s.jsx(xu,{})}),s.jsx(ge,{path:"/report",element:s.jsx(vu,{})}),s.jsx(ge,{path:"/pay",element:s.jsx(yu,{})}),bc.map(l=>s.jsx(ge,{path:`/diagnostic/${l}`,element:$s(l)?s.jsx(k0,{gradeId:l}):s.jsx(vs,{gradeId:l})},`diag-${l}`)),s.jsx(ge,{path:"/admin/payments",element:s.jsx(Y0,{})}),s.jsx(ge,{path:"/mistakes",element:s.jsx(y0,{})}),s.jsx(ge,{path:"/survey",element:s.jsx(wu,{})}),s.jsx(ge,{path:"/admin/survey",element:s.jsx(F0,{})}),s.jsx(ge,{path:"/admin/support",element:s.jsx(z0,{})}),s.jsx(ge,{path:"/contest",element:s.jsx(B0,{})}),kn.map(l=>s.jsx(ge,{path:`/contest/${l.slug}`,element:s.jsx(H0,{slug:l.slug})},`contest-${l.slug}`)),s.jsx(ge,{path:"/lab",element:s.jsx(j0,{})}),s.jsx(ge,{path:"/lab/copper-iron",element:s.jsx(D0,{})}),s.jsx(ge,{path:"/lab/circuit",element:s.jsx(L0,{})}),s.jsx(ge,{path:"/lab/oersted",element:s.jsx(O0,{})}),s.jsx(ge,{path:"/lab/mendel",element:s.jsx(U0,{})}),s.jsx(ge,{path:"/lab/fossil",element:s.jsx(I0,{})}),s.jsx(ge,{path:"/lab/acid-base",element:s.jsx(P0,{})}),s.jsx(ge,{path:"/models/e3",element:s.jsx(K0,{})}),s.jsx(ge,{path:"/models/e3/quiz/:modelNumber",element:s.jsx(J0,{})}),s.jsx(ge,{path:"/lab/s3",element:s.jsx(Z0,{})}),s.jsx(ge,{path:"/lab/s3/ohm",element:s.jsx(Ni,{id:"ohm"})}),s.jsx(ge,{path:"/lab/s3/series-parallel",element:s.jsx(Ni,{id:"series-parallel"})}),s.jsx(ge,{path:"/lab/s3/emf",element:s.jsx(Ni,{id:"emf"})}),s.jsx(ge,{path:"/lab/s3/kirchhoff",element:s.jsx(Ni,{id:"kirchhoff"})}),s.jsx(ge,{path:"/lab/s3/magnetic-wire",element:s.jsx(Ni,{id:"magnetic-wire"})}),s.jsx(ge,{path:"/lab/s3/magnetic-loop",element:s.jsx(Ni,{id:"magnetic-loop"})}),s.jsx(ge,{path:"/lab/chem",element:s.jsx(G0,{})}),s.jsx(ge,{path:"/lab/chem/subscribe",element:s.jsx(V0,{})}),s.jsx(ge,{path:"/lab/e3",element:s.jsx(W0,{})}),s.jsx(ge,{path:"/lab/e1",element:s.jsx(q0,{})}),["static","magnetic-field","gravity","density","conduct","periodic","cells","growth","yeast","solar","eclipse"].map(l=>s.jsx(ge,{path:`/lab/e1/${l}`,element:s.jsx($0,{id:l})},`e1-${l}`)),["copper-iron","circuit","oersted","mendel","fossil","acid-base","combustion","co2-test","conductivity","silver","hard-water","speed"].map(l=>s.jsx(ge,{path:`/lab/e3/${l}`,element:s.jsx(X0,{id:l})},`e3-${l}`)),s.jsx(ge,{path:"/lab/chem/galvanic",element:s.jsx(Gt,{id:"galvanic"})}),s.jsx(ge,{path:"/lab/chem/le-chatelier",element:s.jsx(Gt,{id:"le-chatelier"})}),s.jsx(ge,{path:"/lab/chem/titration",element:s.jsx(Gt,{id:"titration"})}),s.jsx(ge,{path:"/lab/chem/ions",element:s.jsx(Gt,{id:"ions"})}),s.jsx(ge,{path:"/lab/chem/electrolysis",element:s.jsx(Gt,{id:"electrolysis"})}),s.jsx(ge,{path:"/lab/chem/transition-colors",element:s.jsx(Gt,{id:"transition-colors"})}),s.jsx(ge,{path:"/lab/chem/yield",element:s.jsx(Gt,{id:"yield"})}),Ma.filter(l=>["galvanic","le-chatelier","titration","ions","electrolysis","transition-colors","yield","co2-gas","acids-alcohols","aldehydes","unsaturation","corrosion"].indexOf(l.id)<0).map(l=>s.jsx(ge,{path:`/lab/chem/${l.id}`,element:s.jsx(Gt,{id:l.id})},`chem-${l.id}`)),s.jsx(ge,{path:"/lab/chem/co2-gas",element:s.jsx(Gt,{id:"co2-gas"})}),s.jsx(ge,{path:"/lab/chem/acids-alcohols",element:s.jsx(Gt,{id:"acids-alcohols"})}),s.jsx(ge,{path:"/lab/chem/aldehydes",element:s.jsx(Gt,{id:"aldehydes"})}),s.jsx(ge,{path:"/lab/chem/unsaturation",element:s.jsx(Gt,{id:"unsaturation"})}),s.jsx(ge,{path:"/lab/chem/corrosion",element:s.jsx(Gt,{id:"corrosion"})}),bc.map(l=>s.jsx(ge,{path:`/grade/${l}`,element:$s(l)?s.jsx(Lh,{gradeId:l}):s.jsx(vs,{gradeId:l})},l)),kn.map(l=>{const c=$s(l.gradeId)||Lc.has(l.slug),d=[...l.sections.map(p=>p.id),"video","exam","game","apps"];return s.jsxs(H.Fragment,{children:[s.jsx(ge,{path:`/lesson/${l.slug}`,element:c?s.jsx($o,{doc:l}):s.jsx(vs,{gradeId:l.gradeId})}),s.jsx(ge,{path:`/exam/${l.gradeId}/${l.slug}`,element:s.jsx(vc,{doc:l})},"public-exam"),d.map(p=>s.jsx(ge,{path:`/lesson/${l.slug}/${p}`,element:p==="exam"?s.jsx(vc,{doc:l}):c?s.jsx($o,{doc:l,section:p}):s.jsx(vs,{gradeId:l.gradeId})},p))]},l.slug)}),s.jsx(ge,{path:"*",element:s.jsx(Q0,{})})]})})})}function nv(){try{return window.top!==window.self}catch{return!0}}function iv(){typeof document>"u"||!nv()&&"serviceWorker"in navigator&&navigator.serviceWorker.getRegistrations().then(n=>n.forEach(e=>e.unregister())).catch(()=>{})}iv();wh(document.getElementById("root")).render(s.jsx(Th,{children:s.jsx(tv,{})}));const sv=900;requestAnimationFrame(()=>{const n=Number(window.__oraibySplashT0)||Date.now(),e=Math.max(0,sv-(Date.now()-n));setTimeout(()=>{const t=window.__oraibyHideSplash;typeof t=="function"&&t()},e+120)});export{kh as E,r0 as S,yr as V,Be as _,_u as p};
