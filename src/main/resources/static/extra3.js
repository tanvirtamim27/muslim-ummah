(()=>{
    const TX={
        bn:{nQuran:"কুরআন শরীফ",qSearch:"সূরার নাম বা নম্বর লিখুন...",qAy:"আয়াত",qMec:"মাক্কী",qMed:"মাদানী",qAll:"সব সূরা",qBm:"বুকমার্ক",qLast:"শেষ পড়া",
            qBack:"‹ সূরা তালিকা",qPlay:"পুরো সূরা শুনুন",qPause:"থামান",qTrOn:"উচ্চারণ",qLoad:"লোড হচ্ছে...",
            qErr:"কুরআন লোড হয়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",qNoBm:"কোনো বুকমার্ক নেই। আয়াতের পাশের 🔖 চাপুন।",qNone:"কিছু পাওয়া যায়নি",
            qAerr:"অডিও চালানো যায়নি। ইন্টারনেট দেখুন।",
            qNote:"১১৪টি সূরা আরবি, উচ্চারণ ও অনুবাদসহ। তিলাওয়াত শুনতে ইন্টারনেট লাগবে।",
            qSrc:"আরবি পাঠ ও অনুবাদ (মুহিউদ্দীন খান): Al-Quran Cloud। তিলাওয়াত: মিশারী আল-আফাসী।",
            qTrNote:"উচ্চারণ ইংরেজি হরফে দেওয়া হয়েছে। বাংলা হরফের উচ্চারণ এই উৎসে নেই।"},
        en:{nQuran:"Holy Quran",qSearch:"Type a surah name or number...",qAy:"Ayah",qMec:"Meccan",qMed:"Medinan",qAll:"All surahs",qBm:"Bookmarks",qLast:"Last read",
            qBack:"‹ Surah list",qPlay:"Play whole surah",qPause:"Pause",qTrOn:"Transliteration",qLoad:"Loading...",
            qErr:"Could not load the Quran. Check your connection and try again.",qNoBm:"No bookmarks yet. Tap 🔖 next to an ayah.",qNone:"Nothing found",
            qAerr:"Could not play audio. Check your connection.",
            qNote:"All 114 surahs with Arabic, transliteration and translation. Listening needs an internet connection.",
            qSrc:"Arabic text & translation (Sahih International): Al-Quran Cloud. Recitation: Mishary Alafasy.",
            qTrNote:"Transliteration is in English letters."}};
    Object.assign(I18N.bn,TX.bn);Object.assign(I18N.en,TX.en);

    const API="https://api.alquran.cloud/v1",CDN="https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
    const SBN="আল-ফাতিহা|আল-বাকারা|আলে ইমরান|আন-নিসা|আল-মায়িদা|আল-আনআম|আল-আরাফ|আল-আনফাল|আত-তাওবা|ইউনুস|হুদ|ইউসুফ|আর-রা'দ|ইবরাহীম|আল-হিজর|আন-নাহল|আল-ইসরা|আল-কাহফ|মারইয়াম|ত্বহা|আল-আম্বিয়া|আল-হাজ্জ|আল-মু'মিনূন|আন-নূর|আল-ফুরকান|আশ-শুআরা|আন-নামল|আল-কাসাস|আল-আনকাবূত|আর-রূম|লুকমান|আস-সাজদা|আল-আহযাব|সাবা|ফাতির|ইয়াসীন|আস-সাফফাত|সোয়াদ|আয-যুমার|গাফির|ফুসসিলাত|আশ-শূরা|আয-যুখরুফ|আদ-দুখান|আল-জাসিয়া|আল-আহকাফ|মুহাম্মাদ|আল-ফাতহ|আল-হুজুরাত|ক্বাফ|আয-যারিয়াত|আত-তূর|আন-নাজম|আল-কামার|আর-রহমান|আল-ওয়াকিয়া|আল-হাদীদ|আল-মুজাদালা|আল-হাশর|আল-মুমতাহিনা|আস-সাফ|আল-জুমুআ|আল-মুনাফিকূন|আত-তাগাবুন|আত-তালাক|আত-তাহরীম|আল-মুলক|আল-কলম|আল-হাক্কাহ|আল-মা'আরিজ|নূহ|আল-জিন|আল-মুযযাম্মিল|আল-মুদ্দাসসির|আল-কিয়ামাহ|আদ-দাহর|আল-মুরসালাত|আন-নাবা|আন-নাযিআত|আবাসা|আত-তাকভীর|আল-ইনফিতার|আল-মুতাফফিফীন|আল-ইনশিকাক|আল-বুরূজ|আত-তারিক|আল-আ'লা|আল-গাশিয়া|আল-ফাজর|আল-বালাদ|আশ-শামস|আল-লাইল|আদ-দুহা|আল-ইনশিরাহ|আত-তীন|আল-আলাক|আল-কদর|আল-বাইয়্যিনাহ|আয-যিলযাল|আল-আদিয়াত|আল-কারিয়াহ|আত-তাকাসুর|আল-আসর|আল-হুমাযাহ|আল-ফীল|কুরাইশ|আল-মাউন|আল-কাউসার|আল-কাফিরূন|আন-নাসর|আল-লাহাব|আল-ইখলাস|আল-ফালাক|আন-নাস".split("|");
    const BIS="بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
    const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
    const dia=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"");

    /* ---- পেজ, মেনু ও প্লেয়ার যোগ ---- */
    document.querySelector("main").insertAdjacentHTML("beforeend",`
<section id="quran" class="page" hidden>
  <div id="qList">
    <h2 class="ph" data-i18n="nQuran"></h2>
    <p class="note" data-i18n="qNote"></p>
    <div id="qLast"></div>
    <div id="qTabs" class="dtabs"></div>
    <input id="qQ" type="search" class="sq">
    <div id="qGrid" class="qgrid"></div>
  </div>
  <div id="qRead" hidden>
    <div class="qbar box">
      <button id="qBack" class="ghost" data-i18n="qBack"></button>
      <div class="qtitle"><h2 id="qName"></h2><small id="qMeta"></small></div>
      <div class="qtools">
        <button id="qPlayAll" class="ghost"></button>
        <button id="qFm" class="ghost" aria-label="A-">A−</button>
        <button id="qFp" class="ghost" aria-label="A+">A+</button>
        <label class="qtg"><input type="checkbox" id="qTrT"><span data-i18n="qTrOn"></span></label>
      </div>
    </div>
    <p id="qBis" class="qbis">${BIS}</p>
    <div id="qAy" class="qays"></div>
    <p id="qSrc" class="note"></p>
  </div>
</section>`);
    document.body.insertAdjacentHTML("beforeend",`
<div id="qPlayer" class="qplayer" hidden>
  <button id="qpPrev" aria-label="Previous">⏮</button><button id="qpTog" aria-label="Play/Pause">⏸</button><button id="qpNext" aria-label="Next">⏭</button>
  <span id="qpT"></span><button id="qpX" aria-label="Close">✕</button>
</div>`);
    PAGES.push("quran");
    document.querySelector('#drawer a[href="#tasbih"]').insertAdjacentHTML("beforebegin",`<a href="#quran"><i>📖</i><span data-i18n="nQuran"></span></a>`);
    document.querySelector('#home .cards a[href="#tasbih"]').insertAdjacentHTML("beforebegin",`<a class="fc" href="#quran"><i>📖</i><span data-i18n="nQuran"></span></a>`);

    /* ---- অবস্থা ---- */
    let SL=null,curS=null,qs="",qt="all",pk=-1,cont=false;
    let qp=store.get("quranPrefs",{fs:2.2,tr:true}),bms=store.get("quranBm",[]),last=store.get("quranLast",null);
    const aud=new Audio();aud.preload="auto";
    const cache={};
    const sname=n=>lang==="bn"?SBN[n-1]:SL[n-1].englishName;
    const arName=s=>s.name.replace(/^\S+\s+/,"");
    const isBm=(n,i)=>bms.some(b=>b.n===n&&b.i===i);
    const toggleBm=(n,i)=>{bms=isBm(n,i)?bms.filter(b=>!(b.n===n&&b.i===i)):[...bms,{n,i}];store.set("quranBm",bms)};
    const saveLast=(n,i)=>{last={n,i};store.set("quranLast",last)};

    /* ---- ডাটা আনা ---- */
    async function jget(u){const r=await fetch(u);if(!r.ok)throw 0;return(await r.json()).data}
    async function surahs(){
        if(SL)return SL;
        const c=store.get("quranSL",null);
        if(c&&c.length===114){SL=c;return SL}
        SL=await jget(API+"/surah");store.set("quranSL",SL);return SL;
    }
    async function load(n){
        if(cache[n])return cache[n];
        const d=await jget(`${API}/surah/${n}/editions/quran-uthmani,bn.bengali,en.sahih,en.transliteration`);
        const[ar,bn,en,tr]=d.map(e=>e.ayahs);
        const rows=ar.map((a,i)=>{
            let A=a.text,T=tr[i].text;
            /* কিছু উৎসে প্রথম আয়াতের আগে বিসমিল্লাহ জুড়ে থাকে, সেটা আলাদা দেখানো হয় */
            if(i===0&&n!==1&&n!==9){
                const w=A.split(" ");if(dia(w[0])==="بسم"&&w.length>4)A=w.slice(4).join(" ");
                const x=T.split(" ");if(/^bismi$/i.test(x[0])&&x.length>4)T=x.slice(4).join(" ");
            }
            return{g:a.number,i:a.numberInSurah,ar:A,bn:bn[i].text,en:en[i].text,tr:T};
        });
        cache[n]=rows;return rows;
    }

    /* ---- সূরা তালিকা ---- */
    function renderList(){
        if(!SL)return;
        const q=qs.trim().toLowerCase().replace(/[০-৯]/g,d=>"০১২৩৪৫৬৭৮৯".indexOf(d));
        $("qQ").placeholder=t().qSearch;
        $("qTabs").innerHTML=[["all","qAll"],["bm","qBm"]].map(([k,x])=>`<button class="dtab ${k===qt?"on":""}" data-q="${k}">${t()[x]}${k==="bm"&&bms.length?" ("+num(bms.length)+")":""}</button>`).join("");
        $("qLast").innerHTML=last?`<button class="qlast box" data-n="${last.n}" data-a="${last.i}">📖 ${t().qLast}: ${sname(last.n)} · ${t().qAy} ${num(last.i)}</button>`:"";
        let h="";
        if(qt==="bm"){
            const L=[...bms].sort((a,b)=>a.n-b.n||a.i-b.i);
            h=L.length?L.map(b=>`<button class="qs box" data-n="${b.n}" data-a="${b.i}"><span class="qno">${num(b.n)}</span><span class="qi"><b>${sname(b.n)}</b><small>${t().qAy} ${num(b.i)}</small></span></button>`).join(""):`<p class="note">${t().qNoBm}</p>`;
        }else{
            const L=SL.filter(s=>!q||(/^\d+$/.test(q)?s.number===+q:[s.englishName,s.englishNameTranslation,SBN[s.number-1],dia(s.name)].join(" ").toLowerCase().includes(q)));
            h=L.length?L.map(s=>`<button class="qs box" data-n="${s.number}"><span class="qno">${num(s.number)}</span><span class="qi"><b>${sname(s.number)}</b><small>${num(s.numberOfAyahs)} ${t().qAy} · ${s.revelationType==="Meccan"?t().qMec:t().qMed}</small></span><span class="qa-ar">${arName(s)}</span></button>`).join(""):`<p class="note">${t().qNone}</p>`;
        }
        $("qGrid").innerHTML=h;
    }
    $("qQ").oninput=e=>{qs=e.target.value;renderList()};
    $("qTabs").onclick=e=>{const b=e.target.closest("button");if(b){qt=b.dataset.q;renderList()}};
    const openFrom=e=>{const b=e.target.closest("[data-n]");if(b)openSurah(+b.dataset.n,b.dataset.a?+b.dataset.a:0)};
    $("qGrid").onclick=openFrom;$("qLast").onclick=openFrom;

    /* ---- সূরা পড়া ---- */
    function head(){
        const s=SL[curS.n-1];
        $("qName").textContent=sname(curS.n);
        $("qMeta").textContent=`${arName(s)} · ${num(s.numberOfAyahs)} ${t().qAy} · ${s.revelationType==="Meccan"?t().qMec:t().qMed}`;
        $("qBis").hidden=curS.n===1||curS.n===9;
        $("qSrc").textContent=t().qSrc+" "+t().qTrNote;
        $("qTrT").checked=qp.tr;
    }
    function drawAyahs(){
        const L=lang==="bn"?"bn":"en",box=$("qAy");
        box.style.setProperty("--qfs",qp.fs+"rem");
        box.className="qays"+(qp.tr?"":" notr");
        box.innerHTML=curS.rows.map((r,k)=>`<article class="qa box" id="ay${r.i}" data-k="${k}">
    <div class="qh"><span class="qn">${num(r.i)}</span><span class="qbt"><button data-act="play" aria-label="Play">▶</button><button data-act="bm" class="${isBm(curS.n,r.i)?"on":""}" aria-label="Bookmark">🔖</button></span></div>
    <p class="qar" lang="ar" dir="rtl">${esc(r.ar)}</p>
    <p class="qtr">${esc(r.tr)}</p>
    <p class="qmn">${esc(r[L])}</p></article>`).join("");
        ui();
    }
    async function openSurah(n,ay){
        stop();
        $("qList").hidden=true;$("qRead").hidden=false;
        curS={n,rows:[]};head();
        $("qAy").innerHTML=`<p class="note">${t().qLoad}</p>`;
        try{
            const rows=await load(n);
            if(!curS||curS.n!==n)return;
            curS.rows=rows;drawAyahs();
            const el=ay&&$("ay"+ay);
            if(el)setTimeout(()=>el.scrollIntoView({block:"center"}),60);else scrollTo(0,0);
        }catch{$("qAy").innerHTML=`<p class="note">${t().qErr}</p>`}
    }
    $("qBack").onclick=()=>{stop();curS=null;$("qRead").hidden=true;$("qList").hidden=false;renderList();scrollTo(0,0)};
    $("qAy").addEventListener("click",e=>{
        const a=e.target.closest(".qa");if(!a||!curS)return;
        const k=+a.dataset.k,r=curS.rows[k],b=e.target.closest("button");
        if(b&&b.dataset.act==="play")playK(k,false);
        else if(b&&b.dataset.act==="bm"){toggleBm(curS.n,r.i);b.classList.toggle("on",isBm(curS.n,r.i))}
        saveLast(curS.n,r.i);
    });
    $("qFm").onclick=()=>{qp.fs=Math.max(1.4,+(qp.fs-.3).toFixed(1));store.set("quranPrefs",qp);if(curS)drawAyahs()};
    $("qFp").onclick=()=>{qp.fs=Math.min(4,+(qp.fs+.3).toFixed(1));store.set("quranPrefs",qp);if(curS)drawAyahs()};
    $("qTrT").onchange=e=>{qp.tr=e.target.checked;store.set("quranPrefs",qp);$("qAy").classList.toggle("notr",!qp.tr)};

    /* শেষ পড়া জায়গা মনে রাখা */
    let st;
    addEventListener("scroll",()=>{
        if(!curS||$("qRead").hidden||document.body.dataset.page!=="quran")return;
        clearTimeout(st);
        st=setTimeout(()=>{
            const e=[...document.querySelectorAll(".qa")].find(x=>x.getBoundingClientRect().bottom>140);
            if(e&&curS)saveLast(curS.n,+e.id.slice(2));
        },400);
    },{passive:true});

    /* ---- অডিও ---- */
    const srcOf=k=>CDN+curS.rows[k].g+".mp3";
    function playK(k,c){
        if(!curS||k<0||k>=curS.rows.length){stop();return}
        pk=k;cont=c;aud.src=srcOf(k);aud.play().catch(()=>{});
        saveLast(curS.n,curS.rows[k].i);ui();
        const el=$("ay"+curS.rows[k].i);if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
        if(k+1<curS.rows.length){const p=new Audio();p.preload="auto";p.src=srcOf(k+1)}
    }
    function stop(){aud.pause();pk=-1;cont=false;ui()}
    function ui(){
        document.querySelectorAll(".qa").forEach(a=>a.classList.toggle("playing",+a.dataset.k===pk));
        const on=pk>=0&&cont&&!aud.paused;
        $("qPlayAll").textContent=on?"⏸ "+t().qPause:"▶ "+t().qPlay;
        const show=pk>=0&&!!curS&&curS.rows.length>pk;
        $("qPlayer").hidden=!show;
        if(show){$("qpT").textContent=`${sname(curS.n)} · ${t().qAy} ${num(curS.rows[pk].i)}`;$("qpTog").textContent=aud.paused?"▶":"⏸"}
    }
    aud.onended=()=>{if(cont&&curS&&pk+1<curS.rows.length)playK(pk+1,true);else stop()};
    aud.onplay=ui;aud.onpause=ui;
    aud.onerror=()=>{if(pk>=0)$("qpT").textContent=t().qAerr};
    $("qPlayAll").onclick=()=>{if(pk>=0&&cont)aud.paused?aud.play():aud.pause();else playK(0,true)};
    $("qpTog").onclick=()=>aud.paused?aud.play():aud.pause();
    $("qpPrev").onclick=()=>playK(pk-1,cont);
    $("qpNext").onclick=()=>playK(pk+1,cont);
    $("qpX").onclick=stop;

    /* ---- শুরু ও ভাষা বদল ---- */
    let inited=false;
    async function init(){
        if(inited){renderList();return}
        inited=true;$("qGrid").innerHTML=`<p class="note">${t().qLoad}</p>`;
        try{await surahs();renderList()}catch{inited=false;$("qGrid").innerHTML=`<p class="note">${t().qErr}</p>`}
    }
    addEventListener("hashchange",()=>{if(location.hash==="#quran")init()});
    if(location.hash==="#quran")init();

    const _a3=applyLang;
    applyLang=()=>{_a3();if(SL){renderList();if(curS&&curS.rows.length){head();drawAyahs()}}ui()};
    applyLang();
})();