/* Noor — Safar-e-Haram AI Assistant
   Smart keyword-based answers for Hajj, Umrah, rituals, women, seniors, tools.
   Adds a floating chat widget to every page. */
(function(){
  const KB = [
    // ---- Hajj basics ----
    { id:'hajj_def', kws:['what is hajj','hajj kya','hajj meaning','define hajj'],
      a:"Hajj is the annual Islamic pilgrimage to Makkah, the fifth pillar of Islam. Every adult Muslim who is physically and financially able must perform it once in their lifetime. It takes place from 8th to 13th of Dhul-Hijjah." },
    { id:'hajj_pillars', kws:['pillars of hajj','arkan','arkan-e-hajj','farz of hajj'],
      a:"The 4 Arkan (pillars) of Hajj are: 1) Ihram (intention + sacred dress), 2) Wuquf-e-Arafat (standing at Arafat on 9 Dhul-Hijjah), 3) Tawaf-az-Ziyarah (Tawaf-al-Ifadah), and 4) Sa'i between Safa & Marwah. Missing any pillar invalidates the Hajj." },
    { id:'hajj_types', kws:['types of hajj','tamattu','qiran','ifrad'],
      a:"There are 3 types of Hajj: • Tamattu — Umrah first, exit Ihram, then re-enter for Hajj (most common for non-residents). • Qiran — One Ihram for both Umrah & Hajj together. • Ifrad — Hajj only, no Umrah." },
    { id:'arafat', kws:['9 dhul hijjah','arafat','wuquf','day of arafah'],
      a:"9 Dhul-Hijjah is Yawm-al-Arafah, the most important day of Hajj. Pilgrims stand at the plain of Arafat from Zuhr to Maghrib in du'a and dhikr. The Prophet ﷺ said: 'Hajj is Arafah.' Missing Arafat means missing Hajj." },
    { id:'rami', kws:['rami','jamarat','stoning','pebbles'],
      a:"Rami is throwing 7 pebbles at each of the 3 Jamarat (Sughra, Wusta, Aqaba) in Mina. On 10 Dhul-Hijjah only Jamarat-al-Aqaba is stoned (7 pebbles). On 11, 12 (and optionally 13) all three are stoned after Zuhr." },
    { id:'muzdalifah', kws:['muzdalifah','collect pebbles'],
      a:"After Maghrib on 9 Dhul-Hijjah, pilgrims travel from Arafat to Muzdalifah. Pray Maghrib + Isha combined, sleep under the open sky, and collect 49 (or 70) small pebbles for Rami at Jamarat." },
    { id:'qurbani', kws:['qurbani','sacrifice','hady','dam'],
      a:"On 10 Dhul-Hijjah, pilgrims of Tamattu' & Qiran must offer Qurbani (sacrifice a sheep, goat, or share of a cow/camel). Today this is usually pre-paid through your agency or the IDB Adahi project." },
    { id:'tawaf_wada', kws:['tawaf al wada','farewell tawaf'],
      a:"Tawaf-al-Wada (farewell Tawaf) is the last act before leaving Makkah. It is wajib for non-residents. Menstruating women are exempt." },

    // ---- Umrah ----
    { id:'umrah_def', kws:['what is umrah','umrah kya','umrah meaning'],
      a:"Umrah is the 'lesser pilgrimage' — performable any time of year. It has 4 steps: 1) Ihram from Miqat, 2) Tawaf of the Kaaba (7 rounds), 3) Sa'i between Safa & Marwah (7 trips), 4) Halq/Qasr (shave or trim hair). It takes 3–5 hours." },
    { id:'umrah_pillars', kws:['umrah pillars','umrah farz'],
      a:"The 2 Arkan of Umrah are Ihram and Tawaf. The 2 Wajibat are Sa'i and Halq/Qasr. Skipping a wajib requires a dam (sacrifice)." },
    { id:'umrah_cost', kws:['umrah cost','umrah price','umrah package'],
      a:"Umrah packages on Safar-e-Haram range from PKR 285,000 (7 days economy) to PKR 720,000 (15 days luxury). All include visa, flights, hotel, transport, and Ziyarat. See the Umrah Packages page." },
    { id:'miqat', kws:['miqat','where to wear ihram'],
      a:"Miqat is the boundary where pilgrims must enter Ihram. Major Miqats: • Dhul-Hulayfah (Madinah) • Juhfah (Egypt/Syria) • Qarn-al-Manazil (Najd) • Yalamlam (Yemen, Pakistan, India) • Dhat Irq (Iraq). Crossing without Ihram requires dam." },

    // ---- Ihram & rules ----
    { id:'ihram', kws:['ihram','ihram clothing','what to wear'],
      a:"For men: 2 unstitched white cloths (Izar + Rida), no head covering, no perfume. For women: any modest clothing covering everything except face & hands. Both: no scent, no cutting nails/hair, no hunting, no marriage contracts, no marital relations." },
    { id:'ihram_forbidden', kws:['ihram forbidden','muharramat','prohibited in ihram'],
      a:"Forbidden in Ihram: 1) Cutting hair or nails 2) Perfume 3) Hunting 4) Sexual relations 5) Marriage contracts 6) For men: stitched clothing & covering head 7) For women: covering face & wearing gloves. Breaking a rule may require fidya (compensation)." },

    // ---- Women ----
    { id:'women_mahram', kws:['women hajj','female pilgrim','mahram','can woman go alone'],
      a:"Traditionally a woman needs a mahram (husband or close male relative). Saudi Arabia now allows women aged 18+ to perform Hajj/Umrah in an organised group without a mahram. Many scholars permit this; consult your local scholar." },
    { id:'menstruation', kws:['menstruation','periods during hajj','haid'],
      a:"A menstruating woman can perform every ritual EXCEPT Tawaf and prayer. She still stands at Arafat, sleeps at Muzdalifah, stones Jamarat, etc. She must delay Tawaf-al-Ifadah until pure. She is exempt from Tawaf-al-Wada." },
    { kws:['women ihram','what woman wears'],
      a:"A woman wears her normal modest clothing as Ihram — no special dress required. She does NOT cover her face or wear gloves while in Ihram. She may lower a loose cloth over her face if non-mahram men are nearby." },

    // ---- Seniors / health ----
    { id:'elderly_wheelchair', kws:['elderly','senior','old age hajj','wheelchair'],
      a:"Wheelchair service is available for Tawaf (lower & upper floors) and Sa'i. Cost: ~150–250 SAR per round. Many Safar-e-Haram packages include a dedicated companion. Hajj on behalf of a deceased or permanently disabled parent (Hajj-e-Badal) is permitted." },
    { kws:['medicine','medication hajj','medical'],
      a:"Carry a 2-week supply of regular medicines in original packaging with a doctor's note. Saudi pharmacies are well-stocked. Hospitals in Makkah/Madinah/Mina are free for pilgrims in emergencies." },

    // ---- Practical ----
    { kws:['best time umrah','when go umrah'],
      a:"Avoid Ramadan (extremely crowded, prices triple) and Hajj season (Dhul-Hijjah). Best months: Shawwal, Dhul-Qa'da, Muharram, Safar, Rabi-ul-Awwal. Weather is pleasant Nov–Feb." },
    { id:'vaccine', kws:['vaccine','vaccination','meningitis'],
      a:"Saudi Arabia requires a Meningitis ACWY vaccination certificate (valid 3 years, taken at least 10 days before travel). COVID-19 and seasonal flu vaccines are recommended." },
    { kws:['visa','hajj visa','umrah visa'],
      a:"Hajj visas are issued only via approved Ministry agencies — direct application is not possible. Umrah e-visas are now issued in minutes via the Nusuk app for 60+ nationalities. Your agency handles visa for all our packages." },
    { id:'luggage', kws:['luggage','what to pack','packing'],
      a:"Pack light: 2 Ihram sets (men), 4–5 modest outfits (women), unscented soap, prayer mat, slippers (numbered for the Haram), medicines, power adapter (Type G), small backpack, dates, and a refillable water bottle." },
    { kws:['ziyarat','madinah visit','rawda'],
      a:"In Madinah, visit Masjid-an-Nabawi, pray in Riyadh-ul-Jannah (Rawdah), visit Jannat-al-Baqi, Masjid Quba (first mosque), Masjid Qiblatain, and Mount Uhud with the graves of the Shuhada." },

    // ---- App / site ----
    { id:'booking', kws:['booking','book package','how to book'],
      a:"Click any package's 'Book Now' button → fill the registration form → our team contacts you within 24 hours to confirm payment, documents, and travel dates." },
    { kws:['contact','phone','email','support'],
      a:"Reach us at hello@safareharam.com or +966 5000 00000. Live support is on the Contact section of the home page, 9 AM – 9 PM AST." },
    { id:'refund', kws:['refund','cancel','cancellation'],
      a:"Cancellation 60+ days before departure: 80% refund. 30–60 days: 50%. Under 30 days: visa/airfare non-refundable but hotel portion refundable based on the agency's terms." },
    { id:'tools_info', kws:['tools','qibla','prayer time','tawaf counter','hijri'],
      a:"Open the Tools page for: Qibla Compass (uses your GPS), live Makkah Prayer Times, SAR/PKR/USD Currency Converter, Tawaf Counter (saves your progress), and today's Hijri Date." },

    // ---- Greetings ----
    { id:'salam_greet', kws:['salam','assalam','hello','hi','hey'],
      a:"Wa alaikum as-salam wa rahmatullah 🌙 I'm Noor, your Safar-e-Haram assistant. Ask me anything about Hajj, Umrah, rituals, packages, or the holy cities." },
    { id:'thanks', kws:['thank','shukran','jazak'],
      a:"You're welcome — may Allah accept your intentions and make your journey blessed. Ameen 🤲" },
    { id:'who_are_you', kws:['who are you','what are you','your name'],
      a:"I'm Noor, the AI guide of Safar-e-Haram. I answer questions about Hajj, Umrah, packages, rituals, and the holy cities — 24/7, in plain language." },
  ];

  function answer(q){
    const t = q.toLowerCase();
    let best = null, bestScore = 0;
    for(const item of KB){
      let score = 0;
      for(const k of item.kws){
        if(t.includes(k)) score += k.length;
      }
      if(score > bestScore){ bestScore = score; best = item; }
    }
    if(best){
      try{
        const lang = (window.SEH_I18N && window.SEH_I18N.getLang) ? window.SEH_I18N.getLang() : 'en';
        const key = 'assistant.kb.' + (best.id || 'unknown');
        if(window.SEH_I18N && window.SEH_I18N.DICT && window.SEH_I18N.DICT[lang] && window.SEH_I18N.DICT[lang][key]){
          return window.SEH_I18N.DICT[lang][key];
        }
      }catch(e){}
      return best.a;
    }
    // fallback localized unknown
    if(window.SEH_I18N && window.SEH_I18N.DICT){
      const lang = (window.SEH_I18N.getLang && window.SEH_I18N.getLang()) || 'en';
      return (window.SEH_I18N.DICT[lang] && window.SEH_I18N.DICT[lang]['assistant.unknown']) || "I'm not sure about that yet. Try asking about Hajj steps, Umrah, Ihram rules, Arafat, Tawaf, Rami, women's guidance, seniors, packages, or our tools.";
    }
    return "I'm not sure about that yet. Try asking about Hajj steps, Umrah, Ihram rules, Arafat, Tawaf, Rami, women's guidance, seniors, packages, or our tools.";
  }

  function build(){
    if(document.getElementById('noor-wrap')) return;
    const w = document.createElement('div');
    w.id = 'noor-wrap';
    w.innerHTML = `
      <button id="noor-fab" aria-label="Open Noor AI"><i class="fa-solid fa-robot"></i></button>
      <div id="noor-panel" hidden>
        <header>
          <div class="n-avatar"><i class="fa-solid fa-robot"></i></div>
          <div>
            <strong>Noor AI</strong>
            <small>Hajj & Umrah Assistant</small>
          </div>
          <button id="noor-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
        </header>
        <div id="noor-log">
          <div class="n-msg bot">As-salamu alaykum 🌙 I'm Noor. Ask me anything about Hajj, Umrah, rituals, packages, women guidance, seniors, or the tools.</div>
          <div class="n-preview">What is Hajj? Pillars of Hajj Umrah steps Ihram rules Best time for Umrah? Women & menstruation</div>
          <div class="n-chips">
            <button>What is Hajj?</button>
            <button>Pillars of Hajj</button>
            <button>Umrah steps</button>
            <button>Ihram rules</button>
            <button>Best time for Umrah?</button>
            <button>Women & menstruation</button>
          </div>
        </div>
        <form id="noor-form">
          <input id="noor-input" placeholder="Ask Noor anything…" autocomplete="off">
          <button type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
        </form>
      </div>`;
    document.body.appendChild(w);

    const fab = document.getElementById('noor-fab');
    const panel = document.getElementById('noor-panel');
    const closeBtn = document.getElementById('noor-close');
    const log = document.getElementById('noor-log');
    const form = document.getElementById('noor-form');
    const input = document.getElementById('noor-input');

    function openPanel(){ panel.hidden = false; panel.style.display = 'flex'; fab.style.display = 'none'; input.focus(); document.body.classList.add('modal-open'); }
    function closePanel(){ panel.hidden = true; panel.style.display = 'none'; fab.style.display = 'flex'; document.body.classList.remove('modal-open'); }

    fab.addEventListener('click', openPanel);
    closeBtn.addEventListener('click', closePanel);

    function addMsg(text, who){
      const msg = document.createElement('div');
      msg.className = 'n-msg ' + who;
      msg.textContent = text;
      log.appendChild(msg);
      log.scrollTop = log.scrollHeight;
    }

    function askQuestion(question){
      addMsg(question, 'user');
      setTimeout(() => addMsg(answer(question), 'bot'), 260);
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = input.value.trim();
      if(!text) return;
      input.value = '';
      askQuestion(text);
    });

    log.querySelectorAll('.n-chips button').forEach(button => {
      button.addEventListener('click', () => askQuestion(button.textContent));
    });

    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && !panel.hidden){
        closePanel();
      }
    });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ()=>{ build(); if(window.SEH_I18N) window.SEH_I18N.applyLang(window.SEH_I18N.getLang()); });
  else { build(); if(window.SEH_I18N) window.SEH_I18N.applyLang(window.SEH_I18N.getLang()); }
})();
