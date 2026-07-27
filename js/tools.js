/* Working pilgrim tools — Qibla, Prayer, Currency, Tawaf, Hijri */
(function(){
  const KAABA = { lat:21.4225, lng:39.8262 };
  const $ = s=>document.querySelector(s);

  const duas = [
    { title:'Travel Dua', category:'travel', icon:'fa-solid fa-route', arabic:'اللّهُمَّ اتِـنَا فِي السَّفَرِ بِالْبَرَكَةِ', roman:'Allahumma atina fis safari bil-barakah', translation:'O Allah, grant us blessing in our journey.', reference:'Sunan Abi Dawud', details:'Recite before leaving and ask for safety, ease and acceptance.' },
    { title:'Ihram Dua', category:'ihram', icon:'fa-solid fa-person-walking', arabic:'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ', roman:'Labbaikallahumma labbaik', translation:'Here I am, O Allah, here I am.', reference:'Sahih Muslim', details:'A beautiful supplication to begin Ihram with sincerity and devotion.' },
    { title:'Tawaf Dua', category:'tawaf', icon:'fa-solid fa-kaaba', arabic:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً', roman:'Rabbana atina fid-dunya hasanah', translation:'Our Lord, grant us good in this world.', reference:'Quran 2:201', details:'A meaningful dua to recite while circling the Kaaba with presence.' },
    { title:'Sai Dua', category:'sai', icon:'fa-solid fa-shoe-prints', arabic:'رَبِّ اغْفِرْ وَارْحَمْ', roman:'Rabbi ighfir warham', translation:'My Lord, forgive and have mercy.', reference:'Jami` at-Tirmidhi', details:'Use this supplication while moving between Safa and Marwah.' },
    { title:'Mina Dua', category:'mina', icon:'fa-solid fa-campground', arabic:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ', roman:'Allahumma inni a\'udhu bika minal hammi wal hazan', translation:'O Allah, I seek refuge in You from sorrow and grief.', reference:'Muslim', details:'A calm and grounding dua for the days spent in Mina.' },
    { title:'Arafat Dua', category:'arafat', icon:'fa-solid fa-mountain', arabic:'لا إِلٰهَ إِلَّا اللَّهُ وَحْدَهُ لا شَرِيكَ لَهُ', roman:'La ilaha illallah wahdahu la sharika lah', translation:'There is no god but Allah, alone, without partner.', reference:'Muslim', details:'Recite with humility and remember Allah in the plains of Arafat.' },
    { title:'Muzdalifah Dua', category:'muzdalifah', icon:'fa-solid fa-moon', arabic:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا', roman:'Allahumma inni as-aluka ilman nafi\'an', translation:'O Allah, I ask You for beneficial knowledge.', reference:'Ibn Majah', details:'A beautiful supplication for the night in Muzdalifah.' },
    { title:'Ramy Dua', category:'ramy', icon:'fa-solid fa-bullseye', arabic:'اللَّهُ أَكْبَرُ', roman:'Allahu Akbar', translation:'Allah is the Greatest.', reference:'Sahih al-Bukhari', details:'Say it with conviction while throwing the pebbles.' },
    { title:'Tawaf al-Wada Dua', category:'wada', icon:'fa-solid fa-hands-praying', arabic:'اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ', roman:'Allahumma ajirni minan nar', translation:'O Allah, protect me from the Fire.', reference:'Ibn Majah', details:'A simple and powerful supplication before departure.' }
  ];

  const videos = [
    { title:'How to Perform Umrah', category:'Umrah', duration:'12:15', image:'images/p11.jfif', description:'A clear guide through each ritual with confidence and ease.', youtubeURL:'https://www.youtube.com/watch?v=LSZ6ACkqKM0' },
    { title:'Hajj Essentials for First Timers', category:'Hajj', duration:'10:40', image:'images/h11.jfif', description:'Prepare for Hajj with practical advice and a calm approach.', youtubeURL:'https://www.youtube.com/watch?v=YYTsRBZMDP8&list=PLsF39TzFrYcXgSA2DwjvYK4Y6STrd7JY6&index=2' },
    { title:'Women\'s Guidance for Hajj', category:'Women', duration:'8:20', image:'images/womenguide1.jfif', description:'Helpful insights tailored for women pilgrims and families.', youtubeURL:'https://www.youtube.com/watch?v=2_iaQVH6zqM' },
    { title:'Senior Support and Comfort', category:'Senior', duration:'7:50', image:'images/sineorguide1.jfif', description:'Simple tips for comfort, mobility and stress-free travel.', youtubeURL:'https://www.youtube.com/shorts/FX0Yh249g_s' },
    { title:'Powerful Duas for Travel', category:'Duas', duration:'9:10', image:'images/dua1.jfif', description:'Learn a few essential supplications for every journey.', youtubeURL:'https://www.youtube.com/results?search_query=Powerful+Duas+for+Travel+in+hajj+or+umrah' }
  ];

  const checklistItems = [
    'Passport', 'Visa', 'Vaccination Certificate', 'Ihram', 'Prayer Mat', 'Tasbeeh', 'Medicines', 'Power Bank', 'Phone Charger', 'Umbrella', 'Comfortable Shoes', 'Water Bottle', 'Travel Documents'
  ];

  function toast(msg){
    let t = document.querySelector('.toast');
    if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
    t.textContent=msg; t.classList.add('show');
    clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200);
  }

  // ---- QIBLA ----
  let qBearing=0, dHeading=0;
  function bearingTo(lat,lng){
    const r=d=>d*Math.PI/180, g=x=>x*180/Math.PI;
    const φ1=r(lat), φ2=r(KAABA.lat), Δλ=r(KAABA.lng-lng);
    const y=Math.sin(Δλ)*Math.cos(φ2);
    const x=Math.cos(φ1)*Math.sin(φ2)-Math.sin(φ1)*Math.cos(φ2)*Math.cos(Δλ);
    return (g(Math.atan2(y,x))+360)%360;
  }
  function updateNeedle(){
    const n=$('.qibla-needle'); if(n) n.style.transform=`translate(-50%,0) rotate(${qBearing-dHeading}deg)`;
  }
  window.qLocate = function(){
    const out=$('#qiblaOut'); if(!navigator.geolocation){ out.textContent='Geolocation unavailable'; return; }
    out.textContent='Locating…';
    navigator.geolocation.getCurrentPosition(p=>{
      qBearing=bearingTo(p.coords.latitude,p.coords.longitude);
      out.textContent=`Qibla: ${qBearing.toFixed(1)}° from North`;
      updateNeedle();
    }, ()=>{ out.textContent='Permission denied — try Calibrate'; });
  };
  window.qCalibrate = function(){
    if(typeof DeviceOrientationEvent!=='undefined' && DeviceOrientationEvent.requestPermission){
      DeviceOrientationEvent.requestPermission().then(s=>{ if(s==='granted') listenOrient(); else toast('Permission denied'); });
    } else { listenOrient(); toast('Compass calibrated'); }
  };
  function listenOrient(){
    window.addEventListener('deviceorientation', e=>{
      if(e.webkitCompassHeading){ dHeading=e.webkitCompassHeading; updateNeedle(); }
      else if(e.alpha!=null){ dHeading=360-e.alpha; updateNeedle(); }
    });
  }

  // ---- PRAYER TIMES ----
  window.loadPrayer = async function(){
    const list=$('#prayerList'); list.innerHTML='<li>Loading…</li>';
    try{
      const d=new Date();
      const u=`https://api.aladhan.com/v1/timingsByCity/${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}?city=Mecca&country=Saudi%20Arabia&method=4`;
      const j=await (await fetch(u)).json();
      const t=j.data.timings;
      const order=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
      const now=d.getHours()*60+d.getMinutes();
      let next=null;
      order.forEach(n=>{ const [h,m]=t[n].split(':').map(Number); if(!next && h*60+m>now) next=n; });
      list.innerHTML = order.map(n=>`<li class="${n===next?'next':''}"><span>${n}</span><span>${t[n]}</span></li>`).join('');
    }catch(e){ list.innerHTML='<li>Failed to load</li>'; }
  };

  // ---- CURRENCY ----
  const RATES = { SAR:1, PKR:74.5, USD:0.27, AED:0.98, INR:22.5, GBP:0.21 };
  window.convertCur = function(){
    const amt=parseFloat($('#curAmt').value)||0;
    const f=$('#curFrom').value, t=$('#curTo').value;
    const out=(amt/RATES[f])*RATES[t];
    $('#curOut').textContent=`${amt.toFixed(2)} ${f} = ${out.toFixed(2)} ${t}`;
  };

  // ---- TAWAF ----
  let tCount=parseInt(localStorage.getItem('tawafCount')||'0',10);
  function renderTawaf(){
    $('#tawafNum').firstChild.nodeValue = tCount;
    document.querySelectorAll('.tdot').forEach((d,i)=>d.classList.toggle('done', i<tCount));
  }
  window.tInc = function(){
    if(tCount<7){ tCount++; localStorage.setItem('tawafCount',tCount);
      if(navigator.vibrate) navigator.vibrate(tCount===7?[200,100,300]:120);
      renderTawaf();
      $('#tawafOut').textContent = tCount===7 ? '✓ Tawaf Complete — May Allah accept it' : '';
    }
  };
  window.tReset = function(){ tCount=0; localStorage.setItem('tawafCount',0); renderTawaf(); $('#tawafOut').textContent=''; };

  // ---- HIJRI ----
  function gregorianToHijri(date){
    const d=date.getDate(); const m=date.getMonth()+1; const y=date.getFullYear();
    // Calculate Julian Day Number
    const a=Math.floor((14-m)/12);
    const y2=y+4800-a;
    const m2=m+12*a-3;
    const jdn=d+Math.floor((153*m2+2)/5)+365*y2+Math.floor(y2/4)-Math.floor(y2/100)+Math.floor(y2/400)-32045;
    // Convert JDN to Hijri
    const n=Math.floor((jdn-1948440+10632)/10631);
    let l=jdn-1948440+10632-10631*n;
    if(l<354) l=l+354;
    const q=Math.floor(l/10631)*30+Math.floor((l%10631)/354);
    let r=(l%10631)%354;
    if(r===0 && l!==0) r=354;
    const monthDays=[30,29,30,29,30,29,30,29,30,29,30,r>325?30:29];
    let month=0, day=r-2;
    if(day<=0) day+=29;
    for(let i=0; i<12; i++){
      if(day<=monthDays[i]){ month=i+1; break; }
      day-=monthDays[i];
    }
    const year=30*n+q+1;
    return {day:day,month:month,year:year};
  }

  window.loadHijri = function(){
    const out=$('#hijriOut');
    out.innerHTML='<div class="muted">Updating date…</div>';
    try{
      const d=new Date();
      const h=gregorianToHijri(d);
      const months=['Muharram','Safar','Rabiʻ I','Rabiʻ II','Jumada I','Jumada II','Rajab','Shaʻban','Ramadan','Shawwal','Dhuʻl-Qiʻdah','Dhuʻl-Ḥijjah'];
      out.innerHTML = `<div class="hijri-big">
        <div class="day">${h.day}</div>
        <div class="month">${months[h.month-1]} (${h.month.toString().padStart(2,'0')})</div>
        <div class="greg">${h.year} AH · ${d.toDateString()}</div>
      </div>`;
    }catch(e){ out.innerHTML='<div>Could not calculate date</div>'; }
  };

  function initPremiumSections(){
    const duaSearch = document.getElementById('duaSearch');
    const duaFilters = document.querySelectorAll('#duaFilters .filter-btn');
    const duasGrid = document.getElementById('duasGrid');
    const videoFilters = document.querySelectorAll('#videoFilters .filter-btn');
    const videosGrid = document.getElementById('videosGrid');
    const checklistItemsEl = document.getElementById('checklistItems');
    const checklistProgressText = document.getElementById('checklistProgressText');
    const checklistProgressBar = document.getElementById('checklistProgressBar');
    const printChecklistBtn = document.getElementById('printChecklistBtn');
    const downloadChecklistBtn = document.getElementById('downloadChecklistBtn');

    if(duasGrid){
      let activeCategory='all'; let searchTerm='';
      function renderDuas(){
        const filtered = duas.filter(d=> (activeCategory==='all'||d.category===activeCategory) && d.title.toLowerCase().includes(searchTerm.toLowerCase()) );
        duasGrid.innerHTML = filtered.map((d,index)=>`<article class="premium-card dua-card ${index%2===0?'':'alt'}">
          <div class="card-icon"><i class="${d.icon}"></i></div>
          <div class="card-pill">${d.category}</div>
          <h4>${d.title}</h4>
          <p class="dua-arabic">${d.arabic}</p>
          <p class="dua-roman">${d.roman}</p>
          <p class="dua-translation">${d.translation}</p>
          <div class="dua-actions">
            <button class="tool-btn gold-btn small" data-copy="${d.arabic}"><i class="fa-solid fa-copy"></i> Copy</button>
            <button class="tool-btn gold-btn small" data-share="${d.title}"><i class="fa-solid fa-share-nodes"></i> Share</button>
            <button class="tool-btn gold-btn small" data-toggle="${d.title}"><i class="fa-solid fa-chevron-down"></i> Expand</button>
          </div>
          <div class="dua-details">
            <p><strong>Reference:</strong> ${d.reference}</p>
            <p>${d.details}</p>
          </div>
        </article>`).join('');
      }
      renderDuas();
      if(duaSearch){ duaSearch.addEventListener('input', e=>{searchTerm=e.target.value; renderDuas();}); }
      duaFilters.forEach(btn=>btn.addEventListener('click', ()=>{ activeCategory=btn.dataset.filter; duaFilters.forEach(b=>b.classList.toggle('active', b===btn)); renderDuas(); }));
      duasGrid.addEventListener('click', e=>{
        const btn=e.target.closest('button');
        if(!btn) return;
        const card=btn.closest('.dua-card');
        if(btn.dataset.copy){ navigator.clipboard.writeText(btn.dataset.copy).then(()=>toast('Dua copied')); }
        if(btn.dataset.share){ navigator.share({ title:'Dua from Safar-e-Haram', text:btn.dataset.share }).catch(()=>toast('Share cancelled')); }
        if(btn.dataset.toggle){ card.classList.toggle('expanded'); btn.innerHTML = card.classList.contains('expanded') ? '<i class="fa-solid fa-chevron-up"></i> Collapse' : '<i class="fa-solid fa-chevron-down"></i> Expand'; }
      });
    }

    if(videosGrid){
      let activeVideoCategory='all';
      function renderVideos(){
        const filtered = videos.filter(v=> activeVideoCategory==='all' || v.category===activeVideoCategory);
        videosGrid.innerHTML = filtered.map(v=>`<article class="premium-card video-card">
          <div class="video-thumb-wrap">
            <img class="video-thumb" src="${v.image}" alt="${v.title}">
            <span class="video-badge">${v.category}</span>
          </div>
          <div class="video-meta"><span><i class="fa-solid fa-clock"></i> ${v.duration}</span><span>${v.category}</span></div>
          <h4>${v.title}</h4>
          <p>${v.description}</p>
          <a href="${v.youtubeURL}" target="_blank" rel="noopener" class="tool-btn gold-btn small"><i class="fa-solid fa-play"></i> Watch Now</a>
        </article>`).join('');
      }
      renderVideos();
      videoFilters.forEach(btn=>btn.addEventListener('click', ()=>{ activeVideoCategory=btn.dataset.filter; videoFilters.forEach(b=>b.classList.toggle('active', b===btn)); renderVideos(); }));
    }

    if(checklistItemsEl){
      const saved = JSON.parse(localStorage.getItem('pilgrimChecklist')||'[]');
      function renderChecklist(){
        checklistItemsEl.innerHTML = checklistItems.map((item,index)=>`<li class="${saved.includes(item)?'done':''}">
          <label><input type="checkbox" data-item="${item}" ${saved.includes(item)?'checked':''}> <span>${item}</span></label>
        </li>`).join('');
        const doneCount = checklistItems.filter(item=>saved.includes(item)).length;
        const percent = Math.round((doneCount / checklistItems.length) * 100);
        checklistProgressText.textContent = `${percent}%`;
        checklistProgressBar.style.width = `${percent}%`;
      }
      renderChecklist();
      checklistItemsEl.addEventListener('change', e=>{
        const item = e.target.dataset.item;
        if(!item) return;
        const next = e.target.checked ? [...saved, item] : saved.filter(i=>i!==item);
        localStorage.setItem('pilgrimChecklist', JSON.stringify(next));
        renderChecklist();
      });
      if(printChecklistBtn){ printChecklistBtn.addEventListener('click', ()=>window.print()); }
      if(downloadChecklistBtn){ downloadChecklistBtn.addEventListener('click', ()=>{
        const text = checklistItems.map(item=>`${item}: ${saved.includes(item)?'Done':'Pending'}`).join('\n');
        const blob = new Blob([text], { type:'text/plain;charset=utf-8' });
        const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='pilgrim-checklist.txt'; a.click(); URL.revokeObjectURL(url);
      }); }
    }
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    if(document.getElementById('tawafNum')) renderTawaf();
    if(document.getElementById('prayerList')) loadPrayer();
    if(document.getElementById('hijriOut')) loadHijri();
    const qLocateBtn=document.getElementById('qLocateBtn'); if(qLocateBtn) qLocateBtn.addEventListener('click', window.qLocate);
    const qCalibrateBtn=document.getElementById('qCalibrateBtn'); if(qCalibrateBtn) qCalibrateBtn.addEventListener('click', window.qCalibrate);
    const prayerRefreshBtn=document.getElementById('prayerRefreshBtn'); if(prayerRefreshBtn) prayerRefreshBtn.addEventListener('click', loadPrayer);
    const hijriRefreshBtn=document.getElementById('hijriRefreshBtn'); if(hijriRefreshBtn) hijriRefreshBtn.addEventListener('click', loadHijri);
    const tawafIncBtn=document.getElementById('tawafIncBtn'); if(tawafIncBtn) tawafIncBtn.addEventListener('click', tInc);
    const tawafResetBtn=document.getElementById('tawafResetBtn'); if(tawafResetBtn) tawafResetBtn.addEventListener('click', tReset);
    const convertBtn=document.getElementById('convertBtn'); if(convertBtn) convertBtn.addEventListener('click', window.convertCur);
    initPremiumSections();
  });
})();
