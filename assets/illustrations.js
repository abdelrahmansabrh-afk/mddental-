/* Original line illustrations (no stock photos). viewBox 0 0 160 120.
   s = stroke colour (ink), a = accent colour (line colour). Real photos override these:
   set img:"assets/products/<file>.webp" on a product in data.js. */
window.MD_ILL = (function(){
  const S = (a, body) => `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke="#0F2433" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="80" cy="62" r="50" fill="${a}" fill-opacity=".10" stroke="none"/>${body.replace(/\$A/g,a)}</svg>`;
  const tint = 'fill="$A" fill-opacity=".28"';
  const d = {
    scanner: `<path d="M34 86 L114 44 q9-5 13 3 l2 4 q4 8-5 12 L44 104 q-8 4-12-3 l-2-4 q-4-8 4-11z" fill="#fff"/><path d="M114 44 q9-5 13 3 l2 4 q4 8-5 12 l-12 6z" ${tint}/><path d="M50 92 l30-15"/><circle cx="121" cy="54" r="3" fill="$A" stroke="none"/>`,
    printer: `<rect x="44" y="18" width="72" height="88" rx="6" fill="#fff"/><rect x="52" y="30" width="56" height="48" rx="3" ${tint}/><path d="M58 40h44"/><path d="M80 40v10"/><path d="M68 70 q12-14 24 0" stroke="$A"/><path d="M44 88h72"/><circle cx="100" cy="97" r="3" fill="$A" stroke="none"/>`,
    cure: `<rect x="36" y="76" width="88" height="26" rx="5" fill="#fff"/><path d="M46 76 q0-40 34-40 t34 40" ${tint}/><path d="M80 22v-8M58 28l-5-6M102 28l5-6" stroke="$A"/><circle cx="110" cy="89" r="3" fill="$A" stroke="none"/>`,
    bottle: `<rect x="60" y="38" width="40" height="66" rx="7" fill="#fff"/><rect x="66" y="22" width="28" height="16" rx="3" fill="$A"/><rect x="60" y="58" width="40" height="24" ${tint}/><path d="M68 70h24"/>`,
    box: `<rect x="28" y="38" width="104" height="60" rx="8" fill="#fff"/><path d="M28 54h104" /><g fill="$A" fill-opacity=".35">${[0,1,2,3,4].map(i=>`<circle cx="${44+i*18}" cy="70" r="5"/><circle cx="${44+i*18}" cy="86" r="5"/>`).join("")}</g>`,
    implant: `<path d="M70 26h20v8l-2 56q-8 16-16 0l-2-56z" fill="#fff"/><path d="M70 26h20v8H70z" fill="$A"/>${[44,54,64,74,84].map(y=>`<path d="M${68+(y-44)/14} ${y}h${24-(y-44)/7}" stroke="$A"/>`).join("")}`,
    abutment: `<path d="M68 30 q12-10 24 0 l-2 26H70z" fill="#fff"/><path d="M64 56h32l-4 10H68z" ${tint}/><path d="M72 66h16v32q-8 10-16 0z" fill="#fff"/><path d="M72 76h16M72 86h16" stroke="$A"/>`,
    kit: `<rect x="26" y="30" width="108" height="70" rx="8" fill="#fff"/><rect x="34" y="38" width="92" height="54" rx="4" ${tint}/>${[0,1,2,3].map(i=>`<rect x="${44+i*20}" y="${48+i%2*4}" width="8" height="${28-i*3}" rx="3" fill="#fff"/>`).join("")}`,
    vial: `<rect x="62" y="34" width="36" height="66" rx="6" fill="#fff"/><rect x="58" y="24" width="44" height="12" rx="3" fill="$A"/><g fill="$A" fill-opacity=".55" stroke="none">${[[70,80],[78,86],[88,78],[74,92],[86,92],[92,86],[70,70],[84,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4"/>`).join("")}</g>`,
    bracket: `<rect x="56" y="40" width="48" height="40" rx="6" fill="#fff"/><path d="M50 50h60M50 70h60" stroke="$A"/><rect x="64" y="48" width="32" height="24" rx="3" ${tint}/><path d="M20 60h120" stroke="$A" stroke-width="3"/>`,
    wire: `<path d="M28 34 q0 66 52 66 t52-66" stroke="$A" stroke-width="4"/><path d="M28 34 q0 66 52 66 t52-66" stroke="#0F2433" stroke-width="1.2"/>`,
    aligner: `<path d="M30 32 q0 70 50 70 t50-70 h-16 q0 52-34 52 t-34-52z" ${tint}/><path d="M42 40 q2 20 10 30M118 40 q-2 20-10 30" stroke="#fff"/>`,
    file: `<rect x="70" y="16" width="20" height="26" rx="4" fill="$A"/><path d="M80 42v8"/><path d="M80 50 ${Array.from({length:9},(_,i)=>`L${i%2?84:76} ${54+i*6}`).join(" ")} L80 108" stroke="$A"/><path d="M80 50v58" stroke-width="1"/>`,
    points: `${[56,68,80,92,104].map((x,i)=>`<path d="M${x} 24 L${80+(x-80)*.25} 104" stroke="${i%2?"$A":"#0F2433"}" stroke-width="${4-i%2}"/>`).join("")}`,
    syringe: `<rect x="34" y="50" width="70" height="20" rx="4" fill="#fff"/><rect x="40" y="54" width="40" height="12" ${tint}/><path d="M104 60h34M18 52v16M18 60h16"/><path d="M48 50v-6M60 50v-6M72 50v-6"/>`,
    tube: `<path d="M38 46 h70 l14 8 v12 l-14 8 h-70 q-6 0-6-6 v-16 q0-6 6-6z" fill="#fff"/><path d="M122 56h10v8h-10" fill="$A"/><rect x="50" y="52" width="40" height="16" rx="2" ${tint}/>`,
    compule: `<path d="M30 54h62l20-6v24l-20-6H30z" fill="#fff"/><path d="M112 48l18-4v32l-18-4" ${tint}/><path d="M30 54v12M18 60h12"/><circle cx="56" cy="60" r="4" fill="$A" stroke="none"/>`,
    bond: `<rect x="44" y="44" width="34" height="56" rx="6" fill="#fff"/><rect x="48" y="30" width="26" height="14" rx="3" fill="$A"/><rect x="44" y="64" width="34" height="18" ${tint}/><path d="M100 30 L116 98" stroke-width="3"/><path d="M114 92 l6 12" stroke="$A" stroke-width="5"/>`,
    cartridge: `<rect x="26" y="42" width="56" height="16" rx="3" fill="#fff"/><rect x="26" y="62" width="56" height="16" rx="3" ${tint}/><path d="M82 46 h10 l40 12 v4 l-40 12 h-10z" fill="#fff"/><path d="M96 54 l6 6-6 6M108 56 l6 4-6 4" stroke="$A"/>`,
    jar: `<rect x="48" y="44" width="64" height="58" rx="8" fill="#fff"/><rect x="44" y="30" width="72" height="16" rx="4" fill="$A"/><path d="M48 76 q32-10 64 0v18q0 8-8 8H56q-8 0-8-8z" ${tint}/>`,
    chair: `<path d="M34 34 q-6 0-4 8 l10 30 h38 l34 16 q8 4 12-2 l2-4" fill="none" stroke-width="5" stroke="$A"/><path d="M60 72v24M44 98h48"/><path d="M106 30 q14 6 6 18" /><circle cx="104" cy="28" r="6" fill="#fff"/>`,
    lamp: `<path d="M40 100h40M60 100V48 l40-16"/><path d="M96 22h36l-6 22h-24z" fill="#fff"/><path d="M104 44 q10 10 20 0" ${tint}/><path d="M114 54v12M102 52l-6 10M126 52l6 10" stroke="$A"/>`,
    handpiece: `<path d="M26 96 l70-54 l8 9 l-70 54 q-6 4-10-1 q-3-4 2-8z" ${tint}/><path d="M96 42 l8-12 h20 v14 h-12 l-8 7z" fill="#fff"/><path d="M118 44v12" stroke-width="3"/><path d="M44 88 l40-31" stroke="#fff" stroke-width="2"/>`,
    sensor: `<rect x="46" y="34" width="56" height="40" rx="8" fill="#fff"/><rect x="54" y="42" width="40" height="24" rx="3" ${tint}/><path d="M74 74 q0 22 30 26 t30 0"/>`,
    pano: `<path d="M50 108h60M80 108V20"/><path d="M80 34h-34v10h34" fill="#fff"/><path d="M46 44 q-8 18 6 30 M114 44 q8 18-6 30" stroke="$A"/><path d="M80 34h34v10H80" fill="#fff"/><circle cx="80" cy="58" r="10" ${tint}/>`,
    cbct: `<rect x="30" y="30" width="100" height="70" rx="35" fill="#fff"/><circle cx="80" cy="65" r="22" ${tint}/><path d="M54 106h52"/><circle cx="80" cy="65" r="8" fill="#fff"/>`,
    autoclave: `<rect x="28" y="34" width="104" height="66" rx="8" fill="#fff"/><circle cx="68" cy="67" r="22" ${tint}/><circle cx="68" cy="67" r="13" fill="#fff"/><rect x="104" y="48" width="18" height="10" rx="2" fill="$A"/><path d="M106 70h14M106 80h14"/>`,
    spray: `<path d="M58 54h44v46q0 6-6 6H64q-6 0-6-6z" fill="#fff"/><path d="M66 40h28v14H66z" fill="$A"/><path d="M94 44h14l6 6"/><path d="M118 40l8-4M120 48h9M118 56l8 4" stroke="$A"/><rect x="58" y="70" width="44" height="18" ${tint}/>`,
    shield: `<path d="M40 32 h80 v8 h-80z" fill="$A"/><path d="M42 40 q-4 50 38 64 q42-14 38-64z" ${tint}/><path d="M60 52 q4 24 20 34" stroke="#fff"/>`,
    dam: `<path d="M38 28 q-10 32 0 64 M122 28 q10 32 0 64" stroke-width="3.5"/><rect x="40" y="30" width="80" height="60" rx="4" ${tint}/><circle cx="80" cy="60" r="5" fill="#fff"/><circle cx="64" cy="60" r="2.5" fill="#fff" stroke="none"/><circle cx="96" cy="60" r="2.5" fill="#fff" stroke="none"/>`,
    glove: `<path d="M60 106 v-40 l-10-18 q-2-6 4-6 l10 14 v-34 q0-6 6-6 t6 6 v-6 q0-6 6-6 t6 6 v6 q0-6 6-6 t6 6 v8 q0-6 6-6 t6 6 v42 q0 18-14 34z" ${tint}/><path d="M60 96h44"/>`,
    mask: `<path d="M44 42 q36-10 72 0 v30 q-36 24-72 0z" ${tint}/><path d="M50 54h60M50 64h60" stroke="#fff"/><path d="M44 46 q-18 4-14 18 q2 10 14 8M116 46 q18 4 14 18 q-2 10-14 8"/>`,
    cup: `<path d="M50 36h44l-6 64H56z" fill="#fff"/><path d="M53 60h38l-3 40H56z" ${tint}/><rect x="98" y="50" width="34" height="44" rx="3" fill="$A" fill-opacity=".35"/><path d="M98 62h34M98 74h34"/>`,
    mirror: `<path d="M50 104 L92 40" stroke-width="5"/><circle cx="100" cy="30" r="12" ${tint}/><path d="M70 104 L104 52 q6-8 14-4" stroke-width="4" stroke="$A"/>`,
    plier: `<path d="M48 104 L74 64 M112 104 L86 64" stroke-width="5" stroke="$A"/><circle cx="80" cy="58" r="7" fill="#fff"/><path d="M76 54 L66 20 M84 54 L94 20" stroke-width="4"/>`,
    /* activities */
    lecture: `<rect x="30" y="24" width="100" height="56" rx="4" fill="#fff"/><path d="M40 66 l20-18 14 10 22-24 24 20" stroke="$A"/><path d="M80 80v14M62 104l18-10 18 10"/><circle cx="44" cy="100" r="5" ${tint}/><circle cx="116" cy="100" r="5" ${tint}/>`,
    handson: `<rect x="26" y="70" width="108" height="10" rx="3" ${tint}/><path d="M44 70 q4-30 24-30 q10 0 12 10"/><path d="M116 70 q-4-30-24-30" /><path d="M78 58 L96 30" stroke="$A" stroke-width="4"/><circle cx="80" cy="62" r="5" fill="#fff"/>`,
    expo: `<path d="M26 100V48l54-24 54 24v52" fill="#fff"/><path d="M26 48h108" /><rect x="44" y="62" width="22" height="38" ${tint}/><rect x="94" y="62" width="22" height="38" ${tint}/><path d="M80 24v-8l10 4-10 4" stroke="$A"/>`,
    student: `<path d="M24 52 l56-24 56 24-56 24z" ${tint}/><path d="M48 64v22 q32 18 64 0V64"/><path d="M128 56v26" stroke="$A"/><circle cx="128" cy="86" r="3" fill="$A" stroke="none"/>`,
    ribbon: `<path d="M20 60 q30-36 60 0 t60 0" stroke="$A" stroke-width="5"/>`
  };
  const byProduct = {
    "odyx-scanner":"scanner","odyx-printer":"printer","odyx-cure":"cure","odyx-resins":"bottle","odyx-scanbody":"box",
    "imp-fixtures":"implant","imp-abut":"abutment","imp-kit":"kit","imp-graft":"vial",
    "ort-brackets":"bracket","ort-wires":"wire","ort-aligner":"aligner",
    "endo-files":"file","endo-obt":"points","endo-irr":"syringe","endo-sealer":"tube",
    "mat-comp":"compule","mat-bond":"bond","mat-cement":"cartridge","mat-imp":"cartridge","mat-acryl":"jar",
    "eq-chair":"chair","eq-light":"lamp","eq-hand":"handpiece",
    "img-io":"sensor","img-pano":"pano","img-cbct":"cbct",
    "st-auto":"autoclave","st-dis":"spray","st-ppe":"shield",
    "con-dam":"dam","odyx-scanner":"scanner","odyx-resin":"bottle","distal":"aligner","composite-fix":"compule","tristar":"aligner","pliers":"plier","path":"file","cleanmed":"spray","con-gloves":"glove","con-masks":"mask","con-disp":"cup","con-instr":"mirror"
  };
  const byLine = { digital:"printer", brackets:"bracket", wires:"wire", aligners:"aligner", instruments:"mirror", endo:"file", restorative:"compule", prevention:"bottle", impression:"cartridge" };
  return {
    draw:(kind, accent) => S(accent, d[kind] || d.box),
    product:(id, accent) => S(accent, d[byProduct[id]] || d.box),
    line:(id, accent) => S(accent, d[byLine[id]] || d.box)
  };
})();
