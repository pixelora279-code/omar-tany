const KEY="omarTanyProjectsV1",CHALLENGE="omarTanyChallengeV1";
const catalog=[
{m:"كرتون",n:"منظم مكتبي متعدد الخانات",t:30,type:"cardboard",d:"حوّل صندوقًا نظيفًا إلى خانات للأقلام والكراسات والأوراق الصغيرة. قِس الأدوات أولًا لتناسبها الخانات.",tools:"كرتون نظيف، ورق تغليف، لاصق آمن"},
{m:"كرتون",n:"بيت صغير للكتب والقصص",t:60,type:"cardboard",d:"رتّب قطع كرتون جاهزة لتكوين رف خفيف للقصص والدفاتر. لا تضع عليه أشياء ثقيلة وثبّته على سطح مستوٍ.",tools:"كرتون سميك، ورق، لاصق"},
{m:"كرتون",n:"لوحة تنظيم المهام",t:30,type:"cardboard",d:"استخدم جزءًا مسطحًا من الكرتون كلوحة، وأضف بطاقات ورقية قابلة للتبديل لمهام الأسبوع.",tools:"كرتون مسطح، قصاصات ورق، ألوان"},
{m:"ورق",n:"دفتر ملاحظات من ورق مستخدم",t:30,type:"paper",d:"اجمع أوراقًا نظيفة مستخدمة من جهة واحدة، رتّبها في حجم موحد، ثم اجمعها بمشبك ورقي آمن.",tools:"أوراق مستخدمة، مشبك ورقي، غلاف ورقي"},
{m:"ورق",n:"بطاقات تهنئة ثلاثية الطبقات",t:15,type:"paper",d:"اطوِ ورقة سميكة وأضف طبقات من قصاصات ملونة لتكوين بطاقة تهنئة شخصية.",tools:"ورق نظيف، ألوان، غراء ورقي"},
{m:"ورق",n:"لوحة كولاج تحكي قصة",t:30,type:"paper",d:"اختر قصاصات من مجلات قديمة ورتبها في لوحة تحكي موضوعًا مثل الطبيعة أو السفر قبل لصقها.",tools:"مجلات قديمة، ورق أساس، غراء"},
{m:"بلاستيك نظيف",n:"حامل أدوات مكتبية",t:15,type:"plastic",d:"استخدم عبوة منزلية نظيفة ومجهزة مسبقًا بحواف آمنة تمامًا، ثم زيّنها لتجميع الأقلام والمسطرة.",tools:"عبوة نظيفة آمنة الحواف، ملصقات"},
{m:"بلاستيك نظيف",n:"وعاء ترتيب للألعاب الصغيرة",t:15,type:"plastic",d:"حوّل عبوة واسعة ونظيفة ذات حواف آمنة إلى وعاء لحفظ قطع الألعاب أو مستلزمات الأشغال اليدوية.",tools:"عبوة نظيفة آمنة الحواف، ملصقات"},
{m:"بلاستيك نظيف",n:"مزهرية ديكور جافة",t:30,type:"plastic",d:"زيّن عبوة نظيفة مجهزة مسبقًا لتصبح مزهرية للزهور الورقية أو الأغصان الجافة فقط.",tools:"عبوة نظيفة، ورق ملون، ألوان"},
{m:"قماش",n:"علامة كتاب قماشية",t:15,type:"fabric",d:"استخدم قصاصة قماش نظيفة ذات حواف جاهزة، وأضف شريطًا صغيرًا لتصنع علامة مميزة لكتابك.",tools:"قصاصة قماش، شريط قماشي، لاصق أقمشة"},
{m:"قماش",n:"كيس هدايا قابل لإعادة الاستخدام",t:30,type:"fabric",d:"لفّ هدية صغيرة بقطعة قماش نظيفة واربطها بشريط قماشي بدل ورق التغليف أحادي الاستخدام.",tools:"قطعة قماش نظيفة، شريط قماشي"},
{m:"قماش",n:"لوحة حائط من بقايا الأقمشة",t:60,type:"fabric",d:"رتّب قصاصات القماش بألوان متناسقة على قاعدة كرتونية، وثبّتها باستخدام لاصق مناسب.",tools:"قصاصات قماش، كرتون، لاصق"},
{m:"علب معدنية آمنة",n:"حامل أقلام مكتبي",t:30,type:"metal",d:"استخدم علبة نظيفة أزال شخص بالغ حوافها الحادة وجهّزها مسبقًا، ثم غلّف سطحها الخارجي للزينة.",tools:"علبة مجهزة وآمنة الحواف، ورق تغليف"},
{m:"علب معدنية آمنة",n:"وعاء ديكور للزهور الورقية",t:30,type:"metal",d:"زيّن علبة معدنية نظيفة ومجهزة مسبقًا لتصبح وعاءً للزهور الورقية أو أدوات الرسم الخفيفة.",tools:"علبة مجهزة وآمنة الحواف، ألوان، ورق"},
{m:"أكثر من خامة",n:"محطة تنظيم للمذاكرة",t:60,type:"mix",d:"ادمج قاعدة كرتونية مع جيوب ورقية وحامل أقلام من عبوة نظيفة لتجهيز ركن مذاكرة مرتب.",tools:"كرتون، ورق، عبوة نظيفة آمنة"},
{m:"أكثر من خامة",n:"لوحة ذكريات عائلية",t:60,type:"mix",d:"اصنع لوحة من الكرتون وزيّنها بإطارات ورقية وشرائط قماشية لعرض رسومات أو بطاقات العائلة.",tools:"كرتون، ورق، قصاصات قماش"},
{m:"كرتون",n:"فواصل ترتيب للأدراج",t:15,type:"cardboard",d:"استخدم شرائط كرتون مجهزة مسبقًا بمقاسات الدرج لتقسيمه إلى مساحات صغيرة منظمة.",tools:"كرتون نظيف، لاصق آمن"},
{m:"ورق",n:"دفتر ملاحظات منزلي",t:60,type:"paper",d:"اجمع أوراقًا نظيفة مستخدمة من جهة واحدة، رتّبها في حجم موحد، وأضف غلافًا ورقيًا ملونًا.",tools:"أوراق مستعملة، غلاف ورقي، مشبك ورقي آمن"},
{m:"بلاستيك نظيف",n:"منظم أدوات الرسم",t:60,type:"plastic",d:"رتّب عبوات نظيفة مجهزة مسبقًا بحواف آمنة على قاعدة كرتونية لتجميع أدوات الرسم.",tools:"عبوات نظيفة آمنة الحواف، كرتون، لاصق"},
{m:"قماش",n:"لوحة جيوب قماشية",t:60,type:"fabric",d:"ثبّت قصاصات قماش ذات حواف جاهزة على قاعدة كرتونية لتكوين جيوب للأوراق والأشياء الخفيفة.",tools:"قصاصات قماش، كرتون، لاصق مناسب"},
{m:"علب معدنية آمنة",n:"طقم منظمات للمكتب",t:60,type:"metal",d:"زيّن علبًا معدنية نظيفة جهّز شخص بالغ حوافها مسبقًا، وثبّتها على قاعدة لترتيب الأدوات الخفيفة.",tools:"علب آمنة الحواف مجهزة مسبقًا، كرتون، ورق تغليف"},
{m:"أكثر من خامة",n:"إطار صور مزيّن",t:30,type:"mix",d:"كوّن إطارًا خفيفًا من الكرتون وزيّنه بقصاصات ورق وقماش لعرض رسمة أو صورة.",tools:"كرتون، ورق، قصاصات قماش، لاصق"}
];
function ideaIllustration(type){
const art={
cardboard:['#eadcc7','#b98e5d','<path d="M65 80h150v105H65z" fill="#c99f70"/><path d="M65 80l75-28 75 28-75 28z" fill="#dfbd91"/><path d="M140 108v77M105 94v91M175 94v91" stroke="#fff2dc" stroke-width="5"/><path d="M85 130h40M155 130h40" stroke="#8c6747" stroke-width="5"/>'],
paper:['#e8efe3','#7c9a72','<path d="M78 55h105l35 35v115H78z" fill="#fffdf5" stroke="#9aab91" stroke-width="4"/><path d="M183 55v38h35M98 112h95M98 137h75M98 162h85" stroke="#8da487" stroke-width="5" stroke-linecap="round"/><path d="M110 85l14 12 24-25" fill="none" stroke="#c79d68" stroke-width="6" stroke-linecap="round"/>'],
plastic:['#e5eee9','#6f9b87','<path d="M112 55h55v20l18 18v108H94V93l18-18z" fill="#a9d1bd" stroke="#6f9b87" stroke-width="5"/><path d="M112 55h55v18h-55z" fill="#d5e8dd"/><path d="M105 125h88M105 145h88" stroke="#f6fff8" stroke-width="5"/><path d="M130 38h20v17h-20z" fill="#6f9b87"/>'],
fabric:['#eee8df','#b78b77','<path d="M75 72q30-20 60 0t60 0v110q-30 20-60 0t-60 0z" fill="#cfa99a"/><path d="M75 105q30-20 60 0t60 0M75 145q30-20 60 0t60 0" fill="none" stroke="#fff4e8" stroke-width="6"/><path d="M100 82l-10 90M145 82l-10 90M190 82l-10 90" stroke="#a97868" stroke-width="3" opacity=".6"/>'],
metal:['#e8ece5','#879b88','<path d="M100 75h100v115H100z" fill="#c4d0c3" stroke="#879b88" stroke-width="5"/><ellipse cx="150" cy="75" rx="50" ry="13" fill="#e4ece2" stroke="#879b88" stroke-width="5"/><path d="M112 115h76M112 140h76M112 165h76" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M135 55h30" stroke="#879b88" stroke-width="6" stroke-linecap="round"/>'],
mix:['#e8eee4','#78977c','<path d="M65 100h90v90H65z" fill="#c99f70"/><path d="M155 120h70v70h-70z" fill="#a9d1bd"/><path d="M65 100l45-22 45 22" fill="#dfbd91"/><path d="M175 95h30v25h-30z" fill="#d8b9a8"/><path d="M85 125h50M85 150h50M170 145h40" stroke="#fff8ed" stroke-width="5" stroke-linecap="round"/>']
};
const [bg,accent,shape]=art[type]||art.mix;
return '<svg class="idea-visual" viewBox="0 0 280 220" role="img" aria-label="رسم توضيحي لشكل المشروع"><rect width="280" height="220" rx="16" fill="'+bg+'"/><circle cx="224" cy="48" r="24" fill="'+accent+'" opacity=".15"/>'+shape+'</svg>';
}
function projects(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return []}}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(s){let e=document.getElementById("toast");e.textContent=s;e.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>e.classList.remove("show"),2400)}
function makeIdeas(){
const m=document.getElementById("mat").value;
const t=Number(document.getElementById("time").value);
const tool=document.getElementById("tools").value.trim();
const out=document.getElementById("results");
const list=catalog.filter(x=>x.m===m&&x.t<=t).sort((a,b)=>b.t-a.t).slice(0,5);
if(!list.length){const available=catalog.filter(x=>x.m===m);const hint=available.length?"أقرب فكرة تحتاج "+Math.min(...available.map(x=>x.t))+" دقيقة. اختار وقتًا أطول.":"جرّب خامة تانية.";out.innerHTML='<div class="placeholder"><h3>مفيش أفكار مناسبة للوقت المختار</h3><p>'+safe(hint)+'</p></div>';return;}
const steps={
"منظم مكتبي متعدد الخانات":["جهّز صندوقًا كرتونيًا نظيفًا وقِس الأدوات.","قسّم الصندوق إلى خانات بقطع كرتون جاهزة.","ثبّت الفواصل بلاصق مناسب واتركها تجف.","جرّب وضع الأدوات وتأكد من ثبات المنظم."],
"بطاقات تهنئة ثلاثية الطبقات":["اختر ورقة أساس واطوها من المنتصف.","رتّب قصاصات الورق فوقها قبل اللصق.","ألصق الطبقات واترك البطاقة تجف.","اكتب رسالة قصيرة وزيّن الغلاف."],
"علامة كتاب قماشية":["اختر قصاصة قماش نظيفة بحواف جاهزة.","قصّها إلى شريط مناسب بمساعدة بالغ عند الحاجة.","أضف شريطًا قماشيًا للزينة باستخدام لاصق مناسب.","اتركها تجف ثم جرّبها داخل كتاب."],
"محطة تنظيم للمذاكرة":["جهّز قاعدة كرتونية نظيفة وثابتة.","كوّن جيوبًا ورقية وحامل أقلام من عبوات آمنة مجهزة مسبقًا.","رتّب الأجزاء على القاعدة قبل تثبيتها.","اختبر المحطة بوضع أدوات خفيفة فقط."]
};
const fallback=["جهّز الخامات النظيفة والأدوات الآمنة.","رتّب القطع وجرب شكل المشروع قبل التثبيت.","ثبّت الأجزاء باستخدام لاصق مناسب واتركها تجف.","اختبر النتيجة وسجّل ما يمكن تحسينه."];
out.innerHTML='<div class="idea-results"><div class="idea-results-head"><h3>أفكار مناسبة ليك ✦</h3><span>'+list.length+' أفكار</span></div>'+list.map((x,i)=>'<article class="idea-card">'+ideaIllustration(x.type)+'<div class="idea-card-content"><h4>'+(i+1)+'. '+safe(x.n)+'</h4><p>'+safe(x.d)+'</p><small>◷ '+x.t+' دقيقة　 •　 '+safe(x.tools+(tool?" • أدواتك: "+tool:""))+'</small><details class="idea-steps"><summary>اعرف خطوات التنفيذ</summary><ol>'+(steps[x.n]||fallback).map(z=>'<li>'+safe(z)+'</li>').join("")+'</ol></details><span class="ai-note">رسم توضيحي — ليس صورة لتنفيذ فعلي</span></div></article>').join("")+'</div>';
}
document.getElementById("generate").addEventListener("click",()=>{makeIdeas();document.getElementById("results").scrollIntoView({behavior:"smooth",block:"nearest"});toast("تم تحديث الاقتراحات ✦")});
["mat","time"].forEach(id=>document.getElementById(id).addEventListener("change",makeIdeas));
document.querySelectorAll(".material").forEach(b=>b.onclick=()=>{document.querySelectorAll(".material").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");document.getElementById("mat").value=b.dataset.m;document.getElementById("pmat").value=b.dataset.m;document.getElementById("ideas").scrollIntoView({behavior:"smooth"});makeIdeas()});
function render(){let list=projects(),grid=document.getElementById("galleryGrid");grid.querySelectorAll(".userProject").forEach(x=>x.remove());document.getElementById("empty").hidden=list.length>0;list.slice().reverse().forEach(p=>{let a=document.createElement("article");a.className="userProject";a.innerHTML='<div class="art">🌱<small>'+safe(p.material)+'</small></div><div class="cardbody"><i>مشروع محفوظ على جهازك</i><h3>'+safe(p.name)+'</h3><p>'+safe(p.desc)+'</p><p>بواسطة: '+safe(p.creator||"مبدع")+'</p><button class="delete" data-id="'+p.id+'">حذف من هذا الجهاز</button></div>';grid.prepend(a)});grid.querySelectorAll(".delete").forEach(b=>b.onclick=()=>{localStorage.setItem(KEY,JSON.stringify(projects().filter(p=>p.id!==b.dataset.id)));render();toast("تم حذف المشروع من هذا الجهاز.")});let weight=list.reduce((s,p)=>s+(+p.weight||0),0);document.getElementById("count").textContent=list.length;document.getElementById("kg").textContent=weight.toFixed(1)+" كجم";document.getElementById("types").textContent=new Set(list.map(p=>p.material)).size}
document.getElementById("projectForm").onsubmit=e=>{e.preventDefault();let p={id:String(Date.now()),name:document.getElementById("pname").value.trim(),material:document.getElementById("pmat").value,desc:document.getElementById("pdesc").value.trim(),weight:document.getElementById("weight").value,creator:document.getElementById("creator").value.trim()};let all=projects();all.push(p);localStorage.setItem(KEY,JSON.stringify(all));e.target.reset();document.getElementById("message").textContent="اتحفظ مشروعك على الجهاز بنجاح. تقدر تشوفه في معرض المبدعين.";render();toast("مشروعك بقى له عُمْر تاني!");document.getElementById("gallery").scrollIntoView({behavior:"smooth"})};
document.getElementById("join").onclick=()=>{localStorage.setItem(CHALLENGE,"yes");document.getElementById("challengeMsg").textContent="رائع! سجلنا انضمامك للتحدي على هذا الجهاز. ابدأ بفكرة آمنة وشارك مشروعك.";toast("تم تسجيل انضمامك للتحدي محليًا.")};
if(localStorage.getItem(CHALLENGE)==="yes")document.getElementById("challengeMsg").textContent="أنت بالفعل ضمن المشاركين في التحدي على هذا الجهاز. بالتوفيق!";
document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("open"));document.getElementById("year").textContent=new Date().getFullYear();render();makeIdeas();
