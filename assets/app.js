/* Extracted from inline <script> in wiradigital-gabungan.html */

// ============================================================
// SHARED DATA
// ============================================================
const RG = ['linear-gradient(135deg,#15B8A6,#3dd6c4)','linear-gradient(135deg,#E8A33D,#f0c068)',
  'linear-gradient(135deg,#5B5BD6,#8a7bff)','linear-gradient(135deg,#E1306C,#f06292)',
  'linear-gradient(135deg,#1877F2,#5fa3ff)','linear-gradient(135deg,#0E8C7E,#15B8A6)',
  'linear-gradient(135deg,#9333EA,#c084fc)','linear-gradient(135deg,#0EA5E9,#67d3f5)'];
const PM = {fb:{c:'#1877F2',g:'f'},ig:{c:'#E1306C',g:'◉'},tiktok:{c:'#000',g:'♪'},x:{c:'#111',g:'𝕏'},threads:{c:'#000',g:'⊚'}};

const CREATORS = [
  {h:'@nadia.daily',  ni:'Gaya Hidup · KL',           reach:'1.2J', p:['tiktok','ig','threads'], s:{fb:74,ig:91,tiktok:96,x:60,threads:93,all:94}},
  {h:'@aiman.creates',ni:'Teknologi · Selangor',       reach:'880K', p:['tiktok','fb'],           s:{fb:88,ig:82,tiktok:90,x:71,threads:88,all:90}},
  {h:'@faiz.makan',   ni:'Makanan · Penang',           reach:'640K', p:['ig','threads'],          s:{fb:69,ig:89,tiktok:80,x:55,threads:86,all:87}},
  {h:'@siti.travels', ni:'Pelancongan · Johor',        reach:'510K', p:['tiktok','x'],            s:{fb:62,ig:78,tiktok:88,x:74,threads:70,all:83}},
  {h:'@raq.fitness',  ni:'Kesihatan · Sabah',          reach:'430K', p:['ig','fb'],               s:{fb:81,ig:84,tiktok:76,x:52,threads:66,all:79}},
  {h:'@hana.beauty',  ni:'Gaya Hidup · KL',            reach:'390K', p:['ig','tiktok'],           s:{fb:58,ig:86,tiktok:83,x:48,threads:64,all:77}},
  {h:'@danish.tech',  ni:'Teknologi · Melaka',         reach:'320K', p:['x','threads'],           s:{fb:54,ig:62,tiktok:70,x:82,threads:80,all:75}},
  {h:'@ain.foodie',   ni:'Makanan · KL',               reach:'280K', p:['tiktok','ig'],           s:{fb:60,ig:80,tiktok:84,x:50,threads:62,all:73}},
  {h:'@zul.travels',  ni:'Pelancongan · Terengganu',   reach:'210K', p:['fb','ig'],               s:{fb:76,ig:71,tiktok:64,x:45,threads:58,all:70}},
  {h:'@mira.wellness',ni:'Kesihatan · Perak',          reach:'180K', p:['threads','ig'],          s:{fb:52,ig:68,tiktok:60,x:57,threads:74,all:67}},
  {h:'@khai.gaming',  ni:'Teknologi · Kedah',          reach:'150K', p:['tiktok','x'],            s:{fb:48,ig:55,tiktok:79,x:66,threads:54,all:64}},
  {h:'@lisa.lifestyle',ni:'Gaya Hidup · Johor',        reach:'120K', p:['ig','fb'],               s:{fb:64,ig:72,tiktok:58,x:42,threads:50,all:61}},
];

const RCTX = {
  all:'<b>Wira Index</b> · gabungan berwajaran 5 platform',
  fb:'<b>Facebook Page</b> · kedudukan ikut skor FB Page sahaja',
  ig:'<b>Instagram</b> · kedudukan ikut skor IG sahaja',
  tiktok:'<b>TikTok</b> · kedudukan ikut skor TikTok sahaja',
  x:'<b>X</b> · kedudukan ikut skor X sahaja',
  threads:'<b>Threads</b> · kedudukan ikut skor Threads sahaja'
};

// ============================================================
// HOME — MODE SWITCH
// ============================================================
const COPY = {
  gig:{word:"freelancer berbakat",sub:"Pemilik bisnes upah freelancer untuk siapkan kerja, atau buka projek untuk bidaan. Pembayaran escrow selamat dari mula hingga siap.",cap:"Pasaran gaya Fiverr/Upwork — cari freelancer ikut kemahiran, harga & ulasan.",cta:"Jelajah Pasaran"},
  creator:{word:"content creator bertauliah",sub:"Setiap content creator diaudit merentas IG, FB Page, TikTok, X & Threads jadi satu skor 0–100. Jenama pilih ikut Wira Index, niche & kadar — bayaran dilindungi escrow.",cap:"Pasaran content creator — skor bertauliah merentas 5 platform, carta terbuka & kempen jenama.",cta:"Semak skor content creator"}
};

const STEPS = {
  gig:[
    {h:"Cari & Pilih",p:"Semak portfolio, ulasan & harga. Pilih pakej perkhidmatan atau buka projek untuk bidaan."},
    {h:"Bayar Secara Escrow",p:"Dana anda disimpan selamat dalam escrow. Freelancer terima bayaran hanya selepas anda berpuas hati."},
    {h:"Terima & Luluskan",p:"Semak hasil kerja. Luluskan untuk melepaskan bayaran, atau minta semakan percuma."}
  ],
  creator:[
    {h:"Audit & Skor",p:"Content creator sambung platform melalui API rasmi → dapat skor 0–100 bertauliah dalam 30 saat."},
    {h:"Cari & Jemput",p:"Jenama tapis content creator ikut Wira Index, niche, kadar & lokasi. Jemput ke kempen."},
    {h:"Kempen & Escrow",p:"Danakan kempen melalui escrow. Content creator hantar hasil kerja, anda luluskan, bayaran dilepaskan."}
  ]
};

function syncSlider(wrapId, sliderId, mode){
  const ws = document.getElementById(wrapId);
  if(!ws) return;
  const btns = ws.querySelectorAll('button');
  const slider = document.getElementById(sliderId);
  btns.forEach(b=>b.classList.toggle('on', b.dataset.mode===mode));
  const active = ws.querySelector('button.on');
  if(!active) return;
  slider.style.width = active.offsetWidth + 'px';
  slider.style.transform = `translateX(${active.offsetLeft - 5}px)`;
  slider.style.background = mode==='creator' ? 'var(--creator)' : 'var(--gig)';
}

function runScore(){
  const num = document.getElementById('scoreNum');
  const fill = document.getElementById('meterFill');
  if(!num || !fill) return;

  const target = 84;
  let v = 0;
  fill.style.width = target + '%';
  clearInterval(window._si);
  window._si = setInterval(()=>{
    v += 3; if(v>=target){v=target;clearInterval(window._si);}
    num.textContent = v;
  },22);

  document.querySelectorAll('#creatorView .fbar i').forEach(i=>{
    i.style.width = '0';
    requestAnimationFrame(()=>{ i.style.width = i.dataset.w; });
  });
}

function setMode(mode){
  const c = COPY[mode];
  document.body.classList.toggle('creator-mode', mode==='creator');
  const swWord = document.getElementById('swWord');
  const heroSub = document.getElementById('heroSub');
  const switchCap = document.getElementById('switchCap');
  const primaryCta = document.getElementById('primaryCta');
  const gigView = document.getElementById('gigView');
  const creatorView = document.getElementById('creatorView');
  if(swWord) swWord.textContent = c.word;
  if(heroSub) heroSub.textContent = c.sub;
  if(switchCap) switchCap.textContent = c.cap;
  if(primaryCta) primaryCta.textContent = c.cta;
  if(gigView) gigView.style.display = mode==='gig'?'block':'none';
  if(creatorView) creatorView.style.display = mode==='creator'?'block':'none';
  syncSlider('modeswitch','slider',mode);
  if(mode==='creator') runScore();
}

function renderSteps(mode){
  const wrap = document.getElementById('howSteps');
  if(!wrap) return;
  wrap.innerHTML = STEPS[mode].map((s,i)=>
    `<div class="step"><div class="num">${i+1}</div><h3>${s.h}</h3><p>${s.p}</p></div>`
  ).join('');

  const howTitle = document.getElementById('howTitle');
  if(howTitle) howTitle.textContent = mode==='gig'?'Bagaimana Upah Freelancer berfungsi?':'Bagaimana Upah Content Creator berfungsi?';
  syncSlider('howSwitch','howSlider',mode);
}

// ============================================================
// HOME — RANKING PREVIEW
// ============================================================
function renderRank(key){
  const rankCtx = document.getElementById('rankCtx');
  const rankPodium = document.getElementById('rankPodium');
  const rankRows = document.getElementById('rankRows');
  if(!rankCtx || !rankPodium || !rankRows) return;

  rankCtx.innerHTML = RCTX[key];
  const ranked = CREATORS.map(c=>({...c,score:c.s[key]})).filter(c=>c.score>=50).sort((a,b)=>b.score-a.score);

  const order=[ranked[1],ranked[0],ranked[2]], cls=['second','first','third'], medal=['🥈','🥇','🥉'];
  rankPodium.innerHTML = order.map((c,i)=>{
    if(!c) return '<div></div>';
    const idx=CREATORS.findIndex(x=>x.h===c.h);
    return `<div class="pod ${cls[i]}"><div class="medal">${medal[i]}</div>
      <div class="pav" style="background:${RG[idx%RG.length]}">${c.h[1].toUpperCase()}</div>
      <div class="ph">${c.h}</div><div class="pn">${c.ni}</div>
      <div class="psc">${c.score}<small>/100</small></div>
      <div class="pp-row">${c.p.map(p=>`<span class="pp" style="background:${PM[p].c}">${PM[p].g}</span>`).join('')}</div></div>`;
  }).join('');

  const deltas=['up','up','flat','down','up','flat','up','down','flat','up'];
  rankRows.innerHTML = ranked.slice(3).map((c,i)=>{
    const idx=CREATORS.findIndex(x=>x.h===c.h), d=deltas[i%deltas.length];
    const dsym=d==='up'?'▲':d==='down'?'▼':'–', dnum=d==='flat'?'':Math.floor(Math.random()*3+1);
    return `<div class="brow"><span class="rk">${i+4}<span class="delta ${d}">${dsym}${dnum}</span></span>
      <div class="who"><span class="av" style="background:${RG[idx%RG.length]}">${c.h[1].toUpperCase()}</span>
        <div><div class="hn">${c.h}<span class="vbadge">✓ Disahkan</span></div><div class="ni">${c.ni}</div></div></div>
      <span class="reach col-reach">${c.reach} jangkauan</span>
      <span class="scorecell"><span class="bar"><i data-w="${c.score}%"></i></span><span class="v">${c.score}</span></span></div>`;
  }).join('');

  requestAnimationFrame(()=>{
    rankRows.querySelectorAll('.bar i').forEach(i=>{i.style.width=i.dataset.w;});
  });
}

function initHome(){
  // mode switch
  document.querySelectorAll('#modeswitch button').forEach(b=>{
    b.addEventListener('click',()=>setMode(b.dataset.mode));
  });

  // how it works
  document.querySelectorAll('#howSwitch button').forEach(b=>{
    b.addEventListener('click',()=>renderSteps(b.dataset.mode));
  });

  // ranking preview tabs
  document.querySelectorAll('#rankTabs .rtab').forEach(t=>{
    t.addEventListener('click',()=>{
      document.querySelectorAll('#rankTabs .rtab').forEach(x=>x.classList.remove('on'));
      t.classList.add('on');
      renderRank(t.dataset.key);
    });
  });

  // niche chips (visual only)
  document.querySelectorAll('#rankNiche .chip').forEach(c=>{
    c.addEventListener('click',()=>{
      document.querySelectorAll('#rankNiche .chip').forEach(x=>x.classList.remove('on'));
      c.classList.add('on');
    });
  });

  // init
  renderSteps('gig');
  renderRank('all');

  requestAnimationFrame(()=>{
    syncSlider('modeswitch','slider','gig');
    syncSlider('howSwitch','howSlider','gig');
  });

  window.addEventListener('resize',()=>{
    const mode = document.body.classList.contains('creator-mode')?'creator':'gig';
    syncSlider('modeswitch','slider',mode);
    const howActive = document.querySelector('#howSwitch button.on');
    if(howActive) syncSlider('howSwitch','howSlider',howActive.dataset.mode);
  });
}

// ============================================================
// CARTA PAGE — FULL RANKING
// ============================================================
function renderCarta(key){
  const cartaCtxNote = document.getElementById('cartaCtxNote');
  const cartaPodium = document.getElementById('cartaPodium');
  const cartaRows = document.getElementById('cartaRows');
  if(!cartaCtxNote || !cartaPodium || !cartaRows) return;

  cartaCtxNote.innerHTML = RCTX[key];
  const ranked = CREATORS.map(c=>({...c,score:c.s[key]})).filter(c=>c.score>=50).sort((a,b)=>b.score-a.score);

  const order=[ranked[1],ranked[0],ranked[2]], cls=['second','first','third'], medal=['🥈','🥇','🥉'];
  cartaPodium.innerHTML = order.map((c,i)=>{
    if(!c) return '<div></div>';
    const idx=CREATORS.findIndex(x=>x.h===c.h);
    return `<div class="pod ${cls[i]}"><div class="medal">${medal[i]}</div>
      <div class="pav" style="background:${RG[idx%RG.length]}">${c.h[1].toUpperCase()}</div>
      <div class="ph">${c.h}</div><div class="pn">${c.ni}</div>
      <div class="psc">${c.score}<small>/100</small></div>
      <div class="pp-row">${c.p.map(p=>`<span class="pp" style="background:${PM[p].c}">${PM[p].g}</span>`).join('')}</div></div>`;
  }).join('');

  const deltas=['up','up','flat','down','up','flat','up','down','flat','up'];
  cartaRows.innerHTML = ranked.slice(3).map((c,i)=>{
    const idx=CREATORS.findIndex(x=>x.h===c.h), d=deltas[i%deltas.length];
    const dsym=d==='up'?'▲':d==='down'?'▼':'–', dnum=d==='flat'?'':Math.floor(Math.random()*3+1);
    return `<div class="row"><span class="rk">${i+4}<span class="delta ${d}">${dsym}${dnum}</span></span>
      <div class="who"><span class="av" style="background:${RG[idx%RG.length]}">${c.h[1].toUpperCase()}</span>
        <div><div class="hn">${c.h}<span class="vbadge">✓ Disahkan</span></div><div class="ni">${c.ni}</div></div></div>
      <span class="reach col-reach">${c.reach} jangkauan</span>
      <span class="scorecell"><span class="bar"><i data-w="${c.score}%"></i></span><span class="v">${c.score}</span></span></div>`;
  }).join('');

  requestAnimationFrame(()=>{
    cartaRows.querySelectorAll('.bar i').forEach(i=>{i.style.width=i.dataset.w;});
  });
}

function initCarta(){
  document.querySelectorAll('#cartaTabs .tab').forEach(t=>{
    t.addEventListener('click',()=>{
      document.querySelectorAll('#cartaTabs .tab').forEach(x=>x.classList.remove('on'));
      t.classList.add('on');
      renderCarta(t.dataset.key);
    });
  });

  document.querySelectorAll('#cartaNiche .chip').forEach(c=>{
    c.addEventListener('click',()=>{
      document.querySelectorAll('#cartaNiche .chip').forEach(x=>x.classList.remove('on'));
      c.classList.add('on');
    });
  });

  renderCarta('all');
}

// ============================================================
// INIT ON LOAD
// ============================================================
window.addEventListener('DOMContentLoaded',()=>{
  if(document.getElementById('howSteps') && document.getElementById('rankRows')) initHome();
  if(document.getElementById('cartaRows')) initCarta();
});

