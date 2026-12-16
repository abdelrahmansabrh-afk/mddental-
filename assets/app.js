/* MD Dental — shared site script: header/footer, language, 360 ring, catalog, order list, forms */
(function(){
  const C = window.MD_CONFIG, LINES = window.MD_LINES, BRANDS = window.MD_BRANDS, PRODUCTS = window.MD_PRODUCTS;
  const AR = window.MD_AR || {};
  const store = {
    get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
    set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  };
  const waReady = /^\d{10,15}$/.test(C.whatsapp);
  const emailReady = !/example/.test(C.email);

  /* ---------- language ---------- */
  const qsLang = new URLSearchParams(location.search).get("lang");
  let lang = (qsLang === "ar" || qsLang === "en") ? qsLang : store.get("md_lang", "en");
  const t = (en, ar) => lang === "ar" ? ar : en;

  const UI = {
    home:["Home","الرئيسية"], about:["About","من نحن"], lines:["Products","المنتجات"], md360:["MD 360°","MD 360°"],
    brands:["Brands","العلامات"], events:["Events","الفعاليات"], upcoming:["Upcoming","القادمة"], past:["Past","السابقة"], register:["Register on WhatsApp","سجّل على واتساب"], interest:["Ask about the next date","اسأل عن الموعد القادم"], noUp:["New dates are announced here and on WhatsApp first. Tell us which activity interests you and we will message you.","المواعيد الجديدة تُعلن هنا وعلى واتساب أولاً. قل لنا أي نشاط يهمك وسنراسلك."], seats:["seats","مقعد"], dealers:["For dealers","للموزعين"], contact:["Contact","تواصل معنا"],
    order:["Order list","قائمة الطلب"], menu:["Menu","القائمة"], langBtn:["عربي","English"],
    skip:["Skip to content","انتقل إلى المحتوى"],
    tagline:["Everything your clinic needs, from one supplier.","كل ما تحتاجه عيادتك، من مورد واحد."],
    since:["Dental supplier in Egypt since 2013.","مورد مستلزمات أسنان في مصر منذ 2013."],
    company:["Company","الشركة"], shop:["Shop","التسوق"], reach:["Reach us","تواصل"],
    rights:["All rights reserved.","جميع الحقوق محفوظة."],
    priceReq:["Price on request","السعر عند الطلب"], add:["Add to order list","أضف لقائمة الطلب"], added:["Added","تمت الإضافة"],
    soon:["Coming soon","قريباً"], all:["All products","كل المنتجات"], spec:["Specialty","التخصص"], brand:["Brand","العلامة"], allB:["All brands","كل العلامات"], opts:["options","اختيار"], choose:["Choose","اختر"], count:["products","منتج"], search:["Search products","ابحث عن منتج"],
    photo:["Product photo","صورة المنتج"], empty:["No products match. Clear the search or pick another line.","لا توجد منتجات مطابقة. امسح البحث أو اختر خطاً آخر."],
    olEmpty:["Your order list is empty. Add products from the catalog.","قائمة الطلب فارغة. أضف منتجات من الكتالوج."],
    browse:["Browse products","تصفح المنتجات"],
    name:["Name","الاسم"], clinic:["Clinic / lab","العيادة / المعمل"], phone:["Mobile","الموبايل"], city:["City","المدينة"], notes:["Notes","ملاحظات"],
    sendWa:["Send order on WhatsApp","أرسل الطلب على واتساب"], sendMail:["Send by email","أرسل بالبريد"],
    olNote:["We reply with prices and delivery time. Nothing is charged online.","نرد عليك بالأسعار وموعد التوصيل. لا يتم الدفع أونلاين."],
    waMissing:["WhatsApp number not set yet — orders go by email.","رقم واتساب لم يُضف بعد — الطلبات تُرسل بالبريد."],
    removed:["Removed","تم الحذف"], need:["Add your name and mobile first.","أضف الاسم ورقم الموبايل أولاً."],
    ringHint:["Tap a segment to open that line.","اضغط على أي جزء لفتح الخط."],
    ringIdle:["9 product lines","9 خطوط منتجات"], ringIdleD:["One supplier for the whole clinic.","مورد واحد للعيادة كلها."],
    sentMail:["Your email app is opening with the message ready.","سيفتح تطبيق البريد والرسالة جاهزة."]
  };
  const u = k => t(UI[k][0], UI[k][1]);

  /* ---------- header & footer ---------- */
  const page = document.body.dataset.page;
  const navItems = [["index.html","home"],["md360.html","md360"],["products.html","lines"],["brands.html","brands"],["events.html","events"],["dealers.html","dealers"],["about.html","about"],["contact.html","contact"]];
  const logoImg = (dark) => `<img class="logo-img${dark?" on-dark":""}" src="assets/md-logo.png" alt="MD Dental" width="130" height="78">`;
  const logoSvg = `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">${LINES.map((l,i)=>arcPath(20,20,19,13,i*40+3,(i+1)*40-3,l.color)).join("")}<text x="20" y="24.5" text-anchor="middle" font-size="11" font-weight="800" fill="#0F2433" font-family="Inter,sans-serif">MD</text></svg>`;

  function renderChrome(){
    const head = document.getElementById("site-head");
    head.innerHTML = `<a class="skip" href="#main">${u("skip")}</a>
    <div class="wrap">
      <a class="logo" href="index.html">${logoImg(false)}</a>
      <nav class="nav" id="nav" aria-label="Main">${navItems.map(([h,k])=>`<a href="${h}"${page===h.replace(".html","")?' aria-current="page"':''}>${u(k)}</a>`).join("")}</nav>
      <div class="head-tools">
        <button class="lang-btn" id="langBtn" lang="${lang==="ar"?"en":"ar"}">${u("langBtn")}</button>
        <button class="cart-btn" id="cartBtn" aria-label="${u("order")}"><span class="cl">${u("order")}</span> <span class="cart-count" id="cartCount">0</span></button>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav">${u("menu")}</button>
      </div>
    </div>`;
    const foot = document.getElementById("site-foot");
    const yr = new Date().getFullYear();
    foot.innerHTML = `<div class="wrap">
      <div class="foot-grid">
        <div><a class="logo" href="index.html">${logoImg(true)}</a><p>${u("tagline")}</p><p class="small" style="margin-top:8px">${u("since")}</p></div>
        <div><h4>${u("company")}</h4><a href="about.html">${u("about")}</a><a href="events.html">${u("events")}</a><a href="md360.html">${u("md360")}</a><a href="brands.html">${u("brands")}</a></div>
        <div><h4>${u("shop")}</h4><a href="products.html">${u("lines")}</a><a href="dealers.html">${u("dealers")}</a><a href="#" data-open-cart>${u("order")}</a></div>
        <div><h4>${u("reach")}</h4><a href="contact.html">${t(C.address_en,C.address_ar)}</a><a href="tel:${C.phone.replace(/\s/g,"")}" dir="ltr">${C.phone}</a><a href="mailto:${C.email}">${C.email}</a>${Object.entries(C.social||{}).filter(([k,v])=>v).map(([k,v])=>`<a href="${v}" target="_blank" rel="noopener">${k[0].toUpperCase()+k.slice(1)}</a>`).join("")}</div>
      </div>
      <div class="foot-bottom"><span>© ${yr} MD Dental. ${u("rights")}</span><span>${t("Egypt","مصر")}</span></div>
    </div>`;
    document.getElementById("langBtn").onclick = () => { lang = lang==="ar"?"en":"ar"; store.set("md_lang",lang); applyLang(); };
    document.getElementById("menuBtn").onclick = e => { const n=document.getElementById("nav"); const o=n.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded",o); };
    document.getElementById("cartBtn").onclick = openDrawer;
    foot.querySelector("[data-open-cart]").onclick = e => { e.preventDefault(); openDrawer(); };
    updateCount();
  }

  function applyLang(){
    document.documentElement.lang = lang;
    document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      if(el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const ar = AR[el.dataset.i18n];
      el.innerHTML = (lang==="ar" && ar) ? ar : el.dataset.en;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el=>{
      if(el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
      const ar = AR[el.dataset.i18nPh];
      el.placeholder = (lang==="ar" && ar) ? ar : el.dataset.enPh;
    });
    const tk = "title."+page, dk = "desc."+page;
    if(!document.body.dataset.enTitle) document.body.dataset.enTitle = document.title;
    document.title = (lang==="ar" && AR[tk]) ? AR[tk] : document.body.dataset.enTitle;
    const md = document.querySelector('meta[name="description"]');
    if(md){ if(!md.dataset.en) md.dataset.en = md.content; md.content = (lang==="ar" && AR[dk]) ? AR[dk] : md.dataset.en; }
    renderChrome(); renderDynamic(); renderDrawer();
  }

  /* ---------- 360 ring ---------- */
  function polar(cx,cy,r,deg){ const a=(deg-90)*Math.PI/180; return [cx+r*Math.cos(a), cy+r*Math.sin(a)]; }
  function arcPath(cx,cy,R,r,a0,a1,color,extra){
    const [x0,y0]=polar(cx,cy,R,a0),[x1,y1]=polar(cx,cy,R,a1),[x2,y2]=polar(cx,cy,r,a1),[x3,y3]=polar(cx,cy,r,a0);
    const lg = (a1-a0)>180?1:0;
    return `<path d="M${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 ${lg} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)} A${r} ${r} 0 ${lg} 0 ${x3.toFixed(2)} ${y3.toFixed(2)}Z" fill="${color}" ${extra||""}/>`;
  }
  function renderRing(){
    const host = document.getElementById("ring"); if(!host) return;
    const segs = LINES.map((l,i)=>{
      const a0=i*40+1.6, a1=(i+1)*40-1.6;
      return `<g class="seg" data-i="${i}" tabindex="0" role="link" aria-label="${t(l.en,l.ar)}" style="animation-delay:${i*60}ms">${arcPath(250,250,240,168,a0,a1,l.color, l.status==="soon"?'fill-opacity=".35"':'')}</g>`;
    }).join("");
    // degree ticks on the inner rim
    let ticks=""; for(let d=0; d<360; d+=10){ const [x0,y0]=polar(250,250,160,d),[x1,y1]=polar(250,250,d%40===0?148:154,d); ticks+=`<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#9AA8B1" stroke-width="${d%40===0?1.6:1}"/>`; }
    host.innerHTML = `<svg viewBox="0 0 500 500" aria-hidden="false" role="img" aria-label="MD 360°: ${LINES.length} product lines">${segs}${ticks}</svg>
      <div class="ring-center"><div class="big">360<span>°</span></div><div class="label" id="ringLabel">${u("ringIdle")}</div><div class="desc" id="ringDesc">${u("ringIdleD")}</div></div>`;
    const lab = host.querySelector("#ringLabel"), desc = host.querySelector("#ringDesc");
    const set = i => {
      host.classList.toggle("has-active", i!==null);
      host.querySelectorAll(".seg").forEach(s=>s.classList.toggle("active", +s.dataset.i===i));
      if(i===null){ lab.textContent=u("ringIdle"); desc.textContent=u("ringIdleD"); return; }
      const l=LINES[i]; lab.textContent=t(l.en,l.ar); desc.textContent = l.status==="soon" ? u("soon") : t(l.den,l.dar);
    };
    host.querySelectorAll(".seg").forEach(s=>{
      const i=+s.dataset.i, go=()=>location.href="products.html?line="+LINES[i].id;
      s.addEventListener("mouseenter",()=>set(i)); s.addEventListener("focus",()=>set(i));
      s.addEventListener("mouseleave",()=>set(null)); s.addEventListener("blur",()=>set(null));
      s.addEventListener("click",go); s.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go(); } });
    });
    let auto = -1, pausedUntil = 0;
    host.addEventListener("pointerenter",()=>pausedUntil=Date.now()+8000);
    host.addEventListener("focusin",()=>pausedUntil=Date.now()+8000);
    clearInterval(window.__ringT);
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
      window.__ringT = setInterval(()=>{
        if(Date.now()<pausedUntil || document.hidden || host.matches(":hover")) return;
        auto = (auto+1) % (LINES.length+1);
        set(auto===LINES.length ? null : auto);
      }, 2400);
    }
    const hint = document.getElementById("ringHint"); if(hint) hint.textContent = u("ringHint");
  }

  /* ---------- lines list, brands ---------- */
  function renderLines(){
    const host = document.getElementById("lines"); if(!host) return;
    host.innerHTML = LINES.map(l=>`<a class="line-item" href="products.html?line=${l.id}">
      <span class="line-ill">${(()=>{ const ph=PRODUCTS.find(p=>p.line===l.id&&p.img); return ph?`<img src="${ph.img}" alt="" loading="lazy">`:window.MD_ILL.line(l.id,l.color); })()}</span><span class="swatch" style="background:${l.color}"></span><h3>${t(l.en,l.ar)}</h3><p>${t(l.den,l.dar)}</p>
      ${l.status==="soon"?`<span class="soon">${u("soon")}</span>`:""}</a>`).join("");
  }
  function renderBrands(){
    document.querySelectorAll("[data-brands]").forEach(host=>{
      host.innerHTML = BRANDS.map(b=>{ const n=PRODUCTS.filter(p=>p.brand===b.name).reduce((a,p)=>a+p.variants.length,0); return `<a class="brand" href="products.html?brand=${encodeURIComponent(b.name)}"><strong>${b.name}</strong><span>${t(b.country_en,b.country_ar)}</span>${n?`<em>${n} ${u("opts")}</em>`:""}</a>`; }).join("");
    });
  }

  /* ---------- catalog (product families with variants, from Odoo) ---------- */
  const QS = new URLSearchParams(location.search);
  let activeLine = QS.get("line") || "all", activeBrand = QS.get("brand") || "all";
  let query = QS.get("q") || "";
  const esc = x => String(x).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const BRAND_LIST = [...new Set(PRODUCTS.map(p=>p.brand).filter(Boolean))];
  function famVisual(p, l){ return p.img ? `<img src="${p.img}" alt="${esc(t(p.en,p.ar))}" loading="lazy" decoding="async">` : window.MD_ILL.product(p.id, l.color); }
  function renderCatalog(){
    const f = document.getElementById("filters"), grid = document.getElementById("products"); if(!f||!grid) return;
    const btn = (kind,id,label,color) => `<button class="filter" data-${kind}="${id}" aria-pressed="${(kind==="line"?activeLine:activeBrand)===id}">${color?`<i style="background:${color}"></i>`:""}${label}</button>`;
    f.innerHTML = `<input type="search" id="q" placeholder="${u("search")}" value="${esc(query)}" aria-label="${u("search")}">
      <div class="flab">${u("spec")}</div>${btn("line","all",u("all"),"var(--ink)")}${LINES.map(l=>btn("line",l.id,t(l.en,l.ar),l.color)).join("")}
      <div class="flab">${u("brand")}</div>${btn("brand","all",u("allB"))}${BRAND_LIST.map(b=>btn("brand",b,b)).join("")}`;
    const sync = () => { const q=new URLSearchParams(); if(activeLine!=="all") q.set("line",activeLine); if(activeBrand!=="all") q.set("brand",activeBrand); history.replaceState(null,"",q.toString()?"?"+q:location.pathname); };
    f.querySelectorAll("[data-line]").forEach(b=>b.onclick=()=>{ activeLine=b.dataset.line; sync(); renderCatalog(); });
    f.querySelectorAll("[data-brand]").forEach(b=>b.onclick=()=>{ activeBrand=b.dataset.brand; sync(); renderCatalog(); });
    const q = f.querySelector("#q"); q.oninput = () => { query=q.value; drawGrid(); };
    drawGrid();
    function drawGrid(){
      const ql = query.trim().toLowerCase();
      const list = PRODUCTS.filter(p => (activeLine==="all"||p.line===activeLine) && (activeBrand==="all"||p.brand===activeBrand) &&
        (!ql || (p.en+" "+p.ar+" "+p.brand+" "+p.variants.map(v=>v.name+" "+v.code).join(" ")).toLowerCase().includes(ql)));
      const L = LINES.find(l=>l.id===activeLine);
      const head = document.getElementById("catTitle");
      if(head) head.textContent = L ? t(L.en,L.ar) : (activeBrand!=="all" ? activeBrand : u("all"));
      const sub = document.getElementById("catSub");
      if(sub) sub.textContent = (L ? t(L.den,L.dar)+" " : "") + `${list.length} ${u("count")} · ${list.reduce((a,p)=>a+p.variants.length,0)} ${u("opts")}`;
      if(!list.length){ grid.innerHTML = `<div class="empty">${u("empty")}</div>`; return; }
      grid.innerHTML = list.map(p=>{
        const l = LINES.find(x=>x.id===p.line);
        const sel = p.variants.length>1 ? `<label class="vlab"><span class="sr">${u("choose")}</span><select data-var="${p.id}">${p.variants.map(v=>`<option value="${esc(v.code)}">${esc(v.name)}</option>`).join("")}</select></label>` : `<div class="v1">${esc(p.variants[0].name)}</div>`;
        return `<article class="product"><div class="ph${p.img?" photo":""}"><b style="background:${l.color}"></b>${famVisual(p,l)}</div>
          <div class="body"><div class="meta">${t(l.en,l.ar)}${p.brand?" · "+p.brand:""}</div><h3>${esc(t(p.en,p.ar))}</h3>
          ${p.variants.length>1?`<div class="small muted">${p.variants.length} ${u("opts")}</div>`:""}
          ${sel}<div class="price">${u("priceReq")}</div>
          <button class="btn btn-primary" data-add="${p.id}">${u("add")}</button></div></article>`;
      }).join("");
      grid.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{
        const fid=b.dataset.add, sel=grid.querySelector(`select[data-var="${fid}"]`);
        const code = sel ? sel.value : PRODUCTS.find(p=>p.id===fid).variants[0].code;
        addToList(fid+"::"+code); b.textContent=u("added"); setTimeout(()=>b.textContent=u("add"),1400);
      });
    }
  }
  function lookup(key){ const [fid,code]=key.split("::"); const p=PRODUCTS.find(x=>x.id===fid); if(!p) return null; const v=p.variants.find(x=>String(x.code)===code); return v?{p,v}:null; }

  /* ---------- order list ---------- */
  let list = store.get("md_order", {});
  const save = () => { store.set("md_order", list); updateCount(); renderDrawer(); };
  function addToList(id){ list[id]=(list[id]||0)+1; save(); toast(u("added")); }
  function updateCount(){ const el=document.getElementById("cartCount"); if(el) el.textContent = Object.values(list).reduce((a,b)=>a+b,0); }
  function ensureDrawer(){
    if(document.getElementById("drawer")) return;
    document.body.insertAdjacentHTML("beforeend",`<div class="drawer-back" id="drawerBack"></div>
      <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" hidden></aside>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
    document.getElementById("drawerBack").onclick = closeDrawer;
    document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeDrawer(); });
  }
  function openDrawer(){ ensureDrawer(); renderDrawer(); const d=document.getElementById("drawer"); d.hidden=false; requestAnimationFrame(()=>document.body.classList.add("drawer-open")); setTimeout(()=>d.querySelector("button, input")?.focus(),50); }
  function closeDrawer(){ document.body.classList.remove("drawer-open"); const d=document.getElementById("drawer"); if(d) setTimeout(()=>d.hidden=true,250); }
  function renderDrawer(){
    ensureDrawer();
    const d = document.getElementById("drawer");
    const ids = Object.keys(list).filter(k=>lookup(k));
    const saved = store.get("md_contact",{});
    d.innerHTML = `<div class="drawer-head"><h2 id="drawerTitle" style="font-size:1.25rem">${u("order")}</h2><button class="x-btn" aria-label="Close" id="xBtn">×</button></div>
      <div class="drawer-body">${ids.length ? ids.map(id=>{ const {p,v}=lookup(id); return `<div class="ol-item"><div><div class="n">${esc(t(p.en,p.ar))}</div><div class="small muted">${esc(v.name)} · #${esc(v.code)}</div></div>
        <div class="qty"><button data-dec="${id}" aria-label="-">−</button><span>${list[id]}</span><button data-inc="${id}" aria-label="+">+</button></div></div>`; }).join("")
        : `<p class="muted" style="padding:24px 0">${u("olEmpty")}</p><a class="btn btn-ghost" href="products.html">${u("browse")}</a>`}
      ${ids.length ? `<form class="form" id="olForm" style="margin-top:20px" novalidate>
        <div class="row"><div class="field"><label for="olName">${u("name")}</label><input id="olName" required autocomplete="name" value="${saved.name||""}"></div>
        <div class="field"><label for="olPhone">${u("phone")}</label><input id="olPhone" required type="tel" autocomplete="tel" dir="ltr" value="${saved.phone||""}"></div></div>
        <div class="row"><div class="field"><label for="olClinic">${u("clinic")}</label><input id="olClinic" value="${saved.clinic||""}"></div>
        <div class="field"><label for="olCity">${u("city")}</label><input id="olCity" value="${saved.city||""}"></div></div>
        <div class="field"><label for="olNotes">${u("notes")}</label><textarea id="olNotes"></textarea></div></form>` : ""}
      </div>
      ${ids.length ? `<div class="drawer-foot">${waReady?"":`<div class="notice">${u("waMissing")}</div>`}
        <button class="btn btn-wa" id="sendWa" ${waReady?"":"disabled"}>${u("sendWa")}</button>
        <button class="btn btn-ghost" id="sendMail">${u("sendMail")}</button>
        <p class="small muted">${u("olNote")}</p></div>` : ""}`;
    d.querySelector("#xBtn").onclick = closeDrawer;
    d.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{ list[b.dataset.inc]++; save(); });
    d.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{ const k=b.dataset.dec; list[k]--; if(list[k]<=0){ delete list[k]; toast(u("removed")); } save(); });
    const msg = () => {
      const v = id => (d.querySelector("#"+id)?.value||"").trim();
      const c = {name:v("olName"),phone:v("olPhone"),clinic:v("olClinic"),city:v("olCity")};
      if(!c.name||!c.phone){ toast(u("need")); d.querySelector(c.name?"#olPhone":"#olName").focus(); return null; }
      store.set("md_contact",c);
      const lines = ids.map(id=>{ const {p,v}=lookup(id); return `• [${v.code}] ${p.en} — ${v.name} × ${list[id]}`; }).join("\n");
      return `MD Dental — order request\n\n${lines}\n\nName: ${c.name}\nMobile: ${c.phone}\nClinic/lab: ${c.clinic||"-"}\nCity: ${c.city||"-"}\nNotes: ${v("olNotes")||"-"}`;
    };
    const wa = d.querySelector("#sendWa"); if(wa) wa.onclick = () => { const m=msg(); if(m){ const url=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`; if(!window.open(url,"_blank","noopener")) location.href=url; } };
    const ml = d.querySelector("#sendMail"); if(ml) ml.onclick = () => { const m=msg(); if(m){ location.href=`mailto:${C.email}?subject=${encodeURIComponent("Order request — MD Dental website")}&body=${encodeURIComponent(m)}`; toast(u("sentMail")); } };
  }
  function toast(s){ const el=document.getElementById("toast"); if(!el) return; el.textContent=s; el.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove("show"),1800); }

  /* ---------- forms (dealer / contact) → mailto ---------- */
  function wireForms(){
    document.querySelectorAll("form[data-mailto]").forEach(f=>{
      f.onsubmit = e => {
        e.preventDefault();
        if(!f.reportValidity()) return;
        const rows = [...f.elements].filter(x=>x.name).map(x=>`${x.dataset.label||x.name}: ${x.value||"-"}`).join("\n");
        location.href = `mailto:${C.email}?subject=${encodeURIComponent(f.dataset.mailto)}&body=${encodeURIComponent(rows)}`;
        const st = f.querySelector("[data-status]"); if(st) st.textContent = u("sentMail");
      };
    });
  }

  /* ---------- video, contact facts, wa float ---------- */
  function renderVideo(){
    const v = document.getElementById("heroVideo"); if(!v || v.dataset.done) return;
    v.dataset.done = 1;
    const video = document.createElement("video");
    Object.assign(video,{muted:true,loop:true,playsInline:true,autoplay:!matchMedia("(prefers-reduced-motion: reduce)").matches,preload:"metadata"});
    video.setAttribute("aria-label","MD Dental");
    video.src = C.heroVideo;
    video.onloadeddata = () => { v.querySelector(".video-ph")?.remove(); video.classList.add("ready"); };
    video.onerror = () => video.remove();
    v.prepend(video);
  }
  function renderContactBits(){
    document.querySelectorAll("[data-c]").forEach(el=>{
      const k = el.dataset.c;
      if(k==="address") el.textContent = t(C.address_en,C.address_ar);
      if(k==="phone"){ el.textContent = C.phone; el.href = "tel:"+C.phone.replace(/\s/g,""); }
      if(k==="email"){ el.textContent = C.email; el.href = "mailto:"+C.email; }
      if(k==="wa"){ el.href = waReady ? "https://wa.me/"+C.whatsapp : "contact.html"; }
      if(k==="map") el.src = "https://maps.google.com/maps?q="+encodeURIComponent(C.mapQuery)+"&z=14&output=embed";
    });
    if(!document.getElementById("waFloat")){
      document.body.insertAdjacentHTML("beforeend",`<a class="wa-float" id="waFloat" href="${waReady?"https://wa.me/"+C.whatsapp:"contact.html"}" ${waReady?'target="_blank" rel="noopener"':''} aria-label="WhatsApp"><svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-2.6-1.6 9.6 9.6 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.3-.5a.6.6 0 0 0 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg></a>`);
    }
  }

  /* ---------- events & programmes ---------- */
  const PROG = window.MD_PROGRAMMES || [], EVENTS = window.MD_EVENTS || [];
  const waLink = text => waReady ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}` : "contact.html";
  const today = (()=>{ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; })();
  const fmtDate = (s, mo) => { const [y,m,dd]=s.split("-").map(Number); return new Date(y,m-1,dd).toLocaleDateString(lang==="ar"?"ar-EG":"en-GB", mo?{month:"long",year:"numeric"}:{day:"numeric",month:"long",year:"numeric"}); };
  function eventCard(e, past){
    const pr = PROG.find(p=>p.id===e.type) || PROG[0];
    return `<article class="event${past?" past":""}"><div class="ev-ill">${e.img?`<img src="${e.img}" alt="" loading="lazy">`:window.MD_ILL.draw(pr?pr.ill:"lecture", "#1C5BD0")}</div>
      <div class="ev-body"><div class="ev-date">${e.end ? fmtDate(e.date).replace(/\s\d{4}$|\s[\u0660-\u0669]{4}$/,"")+" – "+fmtDate(e.end) : fmtDate(e.date, e.monthOnly)}</div><h3>${t(e.en,e.ar)}</h3>
      <div class="small muted">${t(e.place_en,e.place_ar)}${pr?" · "+t(pr.en,pr.ar):""}${e.seats?` · ${e.seats} ${u("seats")}`:""}</div>
      <p class="muted">${t(e.den,e.dar)}</p>
      ${past?"":`<a class="btn btn-wa" href="${waLink("Register: "+e.en+" — "+e.date)}" ${waReady?'target="_blank" rel="noopener"':''}>${u("register")}</a>`}</div></article>`;
  }
  function renderEvents(){
    const up = EVENTS.filter(e=>e.date>=today).sort((a,b)=>a.date<b.date?-1:1);
    const past = EVENTS.filter(e=>e.date<today).sort((a,b)=>a.date<b.date?1:-1);
    const empty = `<div class="ev-empty"><p>${u("noUp")}</p><a class="btn btn-wa" href="${waLink("I'd like to hear about MD Dental's next scientific day / workshop")}" ${waReady?'target="_blank" rel="noopener"':''}>${u("interest")}</a></div>`;
    document.querySelectorAll("[data-events-up]").forEach(h=>h.innerHTML = up.length ? up.slice(0, +h.dataset.limit||99).map(e=>eventCard(e,false)).join("") : empty);
    document.querySelectorAll("[data-events-past]").forEach(h=>h.innerHTML = past.map(e=>eventCard(e,true)).join(""));
    document.querySelectorAll("[data-gallery]").forEach(h=>h.innerHTML=(window.MD_GALLERY||[]).map(g=>`<figure><img src="${g.img}" alt="${esc(t(g.en,g.ar))}" loading="lazy"><figcaption>${esc(t(g.en,g.ar))}</figcaption></figure>`).join(""));
    document.querySelectorAll("[data-programmes]").forEach(h=>h.innerHTML = PROG.map(p=>`<div class="prog"><div class="prog-ill${p.img?" ph-photo":""}">${p.img?`<img src="${p.img}" alt="" loading="lazy">`:window.MD_ILL.draw(p.ill, "#1C5BD0")}</div><h3>${t(p.en,p.ar)}</h3><p>${t(p.den,p.dar)}</p>
      <a href="${waLink("Interested in: "+p.en)}" ${waReady?'target="_blank" rel="noopener"':''}>${u("interest")}</a></div>`).join(""));
  }

  /* ---------- brand marquee ---------- */
  function renderMarquee(){
    document.querySelectorAll("[data-marquee]").forEach(h=>{
      const row = BRANDS.map(b=>`<span class="mq-item"><strong>${b.name}</strong><small>${t(b.country_en,b.country_ar)}</small></span>`).join("");
      h.innerHTML = `<div class="mq-track">${row}<span aria-hidden="true" class="mq-dup">${row}</span></div>`;
    });
  }

  /* ---------- count-up facts ---------- */
  function renderCounters(){
    document.querySelectorAll("[data-count]").forEach(el=>{
      const end = +el.dataset.count, plain = el.dataset.plain!==undefined;
      const fmt = n => plain ? String(n) : n.toLocaleString(lang==="ar"?"ar-EG":"en-US");
      if(matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)){ el.textContent=fmt(end); return; }
      el.textContent = fmt(plain ? end-12 : 0);
      const io = new IntersectionObserver(es=>{ if(!es[0].isIntersecting) return; io.disconnect();
        const start = plain ? end-12 : 0, t0 = performance.now(), dur = 1100;
        const step = now => { const k=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-k,3); el.textContent = fmt(Math.round(start+(end-start)*e)); if(k<1) requestAnimationFrame(step); };
        requestAnimationFrame(step); },{threshold:.5});
      io.observe(el);
    });
  }

  /* ---------- ODYX ribbon: steps light up in order ---------- */
  function renderRibbon(){
    document.querySelectorAll("[data-ribbon]").forEach(h=>{
      const steps = [...h.querySelectorAll(".rb-step")]; if(!steps.length) return;
      h.querySelectorAll("[data-ill]").forEach(d=>d.innerHTML = window.MD_ILL.draw(d.dataset.ill, "#3FD0C2").replace(/#0F2433/g,"#E4F2F1").replace('fill="#fff"','fill="#11504F"'));
      let i = 0; clearInterval(h._t);
      const go = () => { steps.forEach((s,k)=>s.classList.toggle("on", k<=i)); h.style.setProperty("--rb", (i/(steps.length-1)*100)+"%"); i = (i+1) % steps.length; };
      if(matchMedia("(prefers-reduced-motion: reduce)").matches){ steps.forEach(s=>s.classList.add("on")); h.style.setProperty("--rb","100%"); return; }
      go(); h._t = setInterval(go, 1500);
    });
  }

  /* ---------- reveal on scroll (one gentle rise per section) ---------- */
  function setupReveal(){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("rv-on");
    document.querySelectorAll("main .band > .wrap, main .facts-band").forEach(el=>el.classList.add("rv"));
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }),{rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el));
  }
  addEventListener("scroll", ()=>document.body.classList.toggle("scrolled", scrollY>8), {passive:true});

  function renderDynamic(){ renderRing(); renderLines(); renderBrands(); renderCatalog(); renderContactBits(); renderVideo(); renderEvents(); renderMarquee(); renderCounters(); renderRibbon(); setupReveal(); }

  document.addEventListener("DOMContentLoaded", ()=>{ wireForms(); applyLang(); });
})();
