(()=>{
    const TX={
        bn:{nQuran:"কুরআন শরীফ",qSearch:"সূরার নাম বা নম্বর লিখুন...",qAy:"আয়াত",qMec:"মাক্কী",qMed:"মাদানী",qAll:"সব সূরা",qBm:"বুকমার্ক",qLast:"শেষ পড়া",
            qBack:"‹ সূরা তালিকা",qPlay:"পুরো সূরা শুনুন",qPause:"থামান",qLoad:"লোড হচ্ছে...",
            qErr:"কুরআন লোড হয়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",qNoBm:"কোনো বুকমার্ক নেই। আয়াতের পাশের 🔖 চাপুন।",qNone:"কিছু পাওয়া যায়নি",
            qAerr:"অডিও চালানো যায়নি। ইন্টারনেট দেখুন।",
            qNote:"১১৪টি সূরা আরবি, বাংলা উচ্চারণ ও অনুবাদসহ। তিলাওয়াত শুনতে ইন্টারনেট লাগবে।",
            qSrc:"আরবি পাঠ ও অনুবাদ (মুহিউদ্দীন খান): Al-Quran Cloud। তিলাওয়াত: মিশারী আল-আফাসী।",
            qTrBn:"বাংলা উচ্চারণ",qTrEn:"English উচ্চারণ",qTrOff:"উচ্চারণ বন্ধ",
            qTrNote:"বাংলা উচ্চারণ আরবি হরফ থেকে কম্পিউটার দিয়ে স্বয়ংক্রিয়ভাবে তৈরি, তাই এটি আনুমানিক সহায়তা মাত্র। “-” চিহ্ন দীর্ঘ টান (মাদ্দ) বোঝায়। সঠিক তিলাওয়াত ক্বারী বা উস্তাদের কাছে শিখুন।"},
        en:{nQuran:"Holy Quran",qSearch:"Type a surah name or number...",qAy:"Ayah",qMec:"Meccan",qMed:"Medinan",qAll:"All surahs",qBm:"Bookmarks",qLast:"Last read",
            qBack:"‹ Surah list",qPlay:"Play whole surah",qPause:"Pause",qLoad:"Loading...",
            qErr:"Could not load the Quran. Check your connection and try again.",qNoBm:"No bookmarks yet. Tap 🔖 next to an ayah.",qNone:"Nothing found",
            qAerr:"Could not play audio. Check your connection.",
            qNote:"All 114 surahs with Arabic, Bangla pronunciation and translation. Listening needs an internet connection.",
            qSrc:"Arabic text & translation (Sahih International): Al-Quran Cloud. Recitation: Mishary Alafasy.",
            qTrBn:"Bangla pronunciation",qTrEn:"English transliteration",qTrOff:"Hide pronunciation",
            qTrNote:"Bangla pronunciation is generated automatically from the Arabic text, so it is only an approximate aid. A “-” marks a long vowel (madd). Learn correct recitation from a qari or teacher."}};
    Object.assign(I18N.bn,TX.bn);Object.assign(I18N.en,TX.en);

    /* ===== আরবি → বাংলা উচ্চারণ ===== */
    const MAP={"ب":"ব","ت":"ত","ث":"স","ج":"জ","ح":"হ","خ":"খ","د":"দ","ذ":"য","ر":"র","ز":"য","س":"স","ش":"শ","ص":"স","ض":"দ্ব","ط":"ত্ব","ظ":"য","غ":"গ","ف":"ফ","ق":"ক্ব","ك":"ক","ل":"ল","م":"ম","ن":"ন","ه":"হ","ة":"ত"};
    const HEAD={"ক্ব":"ক","ত্ব":"ত","দ্ব":"দ","ওয়":"ও"},GEM2={"য়":"য"},NOJ=new Set(["র","ও"]);
    const SGN={a:"া",i:"ি",u:"ু"},LSGN={a:"া-",i:"ী",u:"ূ"},IND={a:"আ",i:"ই",u:"উ"},LIND={a:"আ-",i:"ঈ",u:"ঊ"};
    const MQ={"ا":"আলিফ","ل":"লা-ম","م":"মী-ম","ر":"রা","ك":"কা-ফ","ه":"হা","ي":"ইয়া","ع":"‘আইন","ص":"সোয়া-দ","ط":"ত্বা","س":"সী-ন","ح":"হা","ق":"ক্বা-ফ","ن":"নূ-ন"};
    const MQS=new Set([2,3,7,10,11,12,13,14,15,19,20,26,27,28,29,30,31,32,36,38,40,41,42,43,44,45,46,50,68]);
    const BASE=cp=>(cp>=0x621&&cp<=0x64A)||cp===0x671||cp===0x640||cp===0x6CC;
    const vw=t=>t.a?"a":t.u?"u":t.i?"i":null, tw=t=>t.fa?"a":t.dt?"u":t.kt?"i":null;
    function lex(w){
        const T=[];
        for(const ch of w){
            const cp=ch.codePointAt(0);
            if(BASE(cp))T.push({c:cp===0x6CC?"ي":ch});
            else if(T.length){const t=T[T.length-1];
                switch(cp){
                    case 0x64E:t.a=1;break;case 0x64F:t.u=1;break;case 0x650:t.i=1;break;case 0x651:t.sh=1;break;
                    case 0x652:case 0x6E1:t.su=1;break;case 0x64B:case 0x657:t.fa=1;break;case 0x64C:case 0x65E:t.dt=1;break;
                    case 0x64D:case 0x656:t.kt=1;break;case 0x670:t.dg=1;break;case 0x6DF:case 0x6E0:t.rz=1;break;
                    case 0x6E2:case 0x6ED:t.iq=1;break;case 0x6E5:t.sw=1;break;case 0x6E6:case 0x6E7:t.sy=1;break;
                    case 0x654:case 0x655:t.hz=1;break;case 0x653:t.md=1;break;}
            }
        }
        return T;
    }
    const isH=t=>"ءأؤئإ".includes(t.c)||(t.hz&&"اويى\u0640".includes(t.c));
    function conv(T,first,idg){
        const S=[];let lead=[],merge=false,noGem=-1;
        if(idg){const b0=MAP[T[0].c];lead.push({t:"C",b:HEAD[b0]||b0,v:null});noGem=0}
        const sk=T.map(t=>t.c==="\u0671"?"ا":t.c).join("");
        const allah=/^[وفبتك]?(ال|ل)لهم?$/.test(sk);
        const last=()=>S[S.length-1];
        const C=(b,v,x)=>{const s=Object.assign({t:"C",b,v:v||null},x);S.push(s);return s};
        const V=(v,l)=>{const s={t:"V",v,l:!!l};S.push(s);return s};
        const L=(s,x)=>{const o=Object.assign({t:"L",s},x);S.push(o);return o};
        const longen=()=>{const s=last();if(s&&(s.t==="C"||s.t==="V")&&s.v)s.l=true};
        const vOf=t=>t.dg?"a":vw(t)||tw(t);
        function cons(b,t,j){
            const gem=t.sh&&j!==noGem,v=vOf(t);
            if(gem){const h=HEAD[b]||b;C(h,null,{j:!NOJ.has(h)});b=GEM2[b]||b}
            const s=C(b,v,{l:!!t.dg});
            if(t.sy&&s.v==="i")s.l=true;if(t.sw&&s.v==="u")s.l=true;
            const tn=tw(t);if(tn)L(t.iq?"ম":"ন",{tn});
            return s;
        }
        for(let j=0;j<T.length;j++){
            const t=T[j],c=t.c,p=T[j-1];
            if(c==="\u0671"){
                const n1=T[j+1],n2=T[j+2];let kind=null,gi=0,head=null;
                if(n1&&n1.c==="ل"){
                    if(n1.sh){kind="gem";gi=j+1}
                    else if(!vw(n1)&&!n1.su&&n2&&n2.sh){if(n2.c==="ل"){kind="gem";gi=j+2}else{kind="shams";head=n2.c;gi=j+2}}
                    else if(!vw(n1)){kind="qamar"}
                }
                const lone=j===0&&!first;
                if(!kind){
                    if(j===0&&first){const c3=T[j+2];V(c3&&c3.u&&!c3.su?"u":"i")}
                    else if(j===0&&n1&&n1.sh&&MAP[n1.c]){const b1=MAP[n1.c];lead.push({t:"C",b:HEAD[b1]||b1,v:null});noGem=1}
                    continue;
                }
                if(j===0&&first)V("a");
                if(kind==="qamar"){if(lone)lead.push({t:"C",b:"ল",v:null});else{C("ল");L(" ")}j+=1;continue}
                if(kind==="shams"){const b=MAP[head]||head;if(lone)lead.push({t:"C",b,v:null});else{C(b);L(" ")}noGem=gi;j+=1;continue}
                /* gem */
                if(lone){lead.push({t:"C",b:"ল",v:null,j:true});merge=true}else C("ল",null,{j:true});
                noGem=gi;j=gi-1;continue;
            }
            if(c==="\u0640"&&!t.hz){const ps=last();if(ps&&ps.t==="C"){if((t.sy&&ps.v==="i")||(t.sw&&ps.v==="u")||(t.dg&&ps.v==="a"))ps.l=true}continue}
            if(c==="آ"){const ps=last();if(ps&&ps.t==="C"&&ps.v==="a"&&!ps.l)ps.l=true;else V("a",true);continue}
            if(isH(t)){
                if(j===1&&"وف".includes(T[0].c)&&vw(T[0])==="a"&&!T[0].sh)L(" ");
                let v=vOf(t);if(!v&&c==="إ")v="i";if(!v&&c==="أ"&&!t.su)v="a";
                if(v)V(v,t.dg);else L("’",{hs:1});
                const tn=tw(t);if(tn)L("ন",{tn});
                continue;
            }
            if(c==="ا"){
                if(t.rz)continue;if(p&&p.fa)continue;
                if(j===T.length-1&&p&&p.c==="و"&&!vw(p)&&!p.sh&&!p.dg)continue;
                if(S.length)longen();else V("a");continue;
            }
            if(c==="ع"){const v=vOf(t);L("‘");if(v)V(v,t.dg);const tn=tw(t);if(tn)L("ন",{tn});continue}
            if(c==="و"){
                if(t.dg&&!vw(t)&&!t.sh){longen();continue}
                if(vOf(t)||t.sh){cons("ওয়",t,j);continue}
                const ps=last();if(ps&&ps.v==="u")longen();else L("ও");continue;
            }
            if(c==="ي"||c==="ى"){
                if(vOf(t)&&!(c==="ى"&&t.dg)||t.sh){
                    if(j===1&&"وف".includes(T[0].c)&&vw(T[0])==="a"&&!T[0].sh)L(" ");
                    const ps=last(),pre=!(ps&&((ps.t==="C"&&ps.v)||(ps.t==="V"&&ps.v==="i")));
                    if(pre)L("ই");cons("য়",t,j);continue;
                }
                if(p&&p.fa)continue;
                const ps=last();
                if(!ps){L("ই");continue}
                if(c==="ى"){if(ps.v==="i")longen();else longen()}
                else if(ps.v==="i")longen();else L("ই");
                continue;
            }
            const b=MAP[c];
            if(!b){L(c);continue}
            if(c==="ل"&&j>0&&T[j-1].c==="\u0671"&&!vw(t)&&!t.su&&!t.sh)continue;
            const s=cons(c==="ن"&&t.iq?"ম":b,t,j);
            if(c==="ة")s.ta=true;
        }
        if(allah){S.forEach(s=>{if(s.t==="C"&&s.b==="ল"&&s.v==="a"&&!s.j)s.l=true})}
        return{S,lead,merge};
    }
    function waqf(S){
        let s=S[S.length-1];if(!s)return;
        if(s.t==="L"&&s.tn){
            const tn=s.tn;S.pop();s=S[S.length-1];if(!s)return;
            if(s.ta){s.b="হ";s.v=null;s.l=false;return}
            if(tn==="a")s.l=true;else{s.v=null;s.l=false}
            return;
        }
        if(s.t==="L"&&s.hs){S.pop();return}
        if(s.t==="C"){if(s.ta){s.b="হ";s.v=null;s.l=false;return}if(s.v&&!s.l)s.v=null;return}
        if(s.t==="V"&&!s.l)S.pop();
    }
    const rw=S=>S.map(s=>s.t==="C"?s.b+(s.v?(s.l?LSGN:SGN)[s.v]:"")+(s.j?"্":""):s.t==="V"?(s.l?LIND:IND)[s.v]:s.s).join("");
    function arToBn(text,n,i){
        const words=text.split(/\s+/).map(lex).filter(w=>w.some(t=>t.c!=="\u0640"||t.hz));
        if(!words.length)return"";
        if(MQS.has(n)&&(i===1||(n===42&&i===2))){
            const k=words.map(w=>w.map(t=>t.c).join("")).join("");
            if([...k].every(ch=>MQ[ch]))return[...k].map(ch=>MQ[ch]).join(" ");
        }
        const out=[];
        words.forEach((T,k)=>{
            let idg=false;
            if(k>0&&out.length&&T[0].sh&&T[0].c!=="\u0671"&&MAP[T[0].c]&&!"يو".includes(T[0].c)){
                const pk=words[k-1];let pt=pk[pk.length-1];
                if(pk.length>1&&!tw(pt)&&"اى".includes(pt.c)&&pk[pk.length-2].fa)pt=pk[pk.length-2];
                const pw=out[out.length-1],ls=pw[pw.length-1];
                if(ls&&!pt.iq){
                    if(tw(pt)&&ls.t==="L"&&ls.tn&&"رلمن".includes(T[0].c)){pw.pop();idg=true}
                    else if(ls.t==="C"&&!ls.v&&!ls.j&&!tw(pt)&&!pt.sh&&!vw(pt)){pw.pop();idg=true}
                }
            }
            const r=conv(T,k===0,idg);
            if(k>0&&out.length){const pw=out[out.length-1];pw.push(...r.lead);if(r.merge){pw.push(...r.S);return}}
            out.push(r.S);
        });
        waqf(out[out.length-1]);
        return out.map(rw).join(" ").replace(/\s+/g," ").trim();
    }

    /* ===== কুরআন পেজ ===== */
    const API="https://api.alquran.cloud/v1",CDN="https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
    const SBN="আল-ফাতিহা|আল-বাকারা|আলে ইমরান|আন-নিসা|আল-মায়িদা|আল-আনআম|আল-আরাফ|আল-আনফাল|আত-তাওবা|ইউনুস|হুদ|ইউসুফ|আর-রা'দ|ইবরাহীম|আল-হিজর|আন-নাহল|আল-ইসরা|আল-কাহফ|মারইয়াম|ত্বহা|আল-আম্বিয়া|আল-হাজ্জ|আল-মু'মিনূন|আন-নূর|আল-ফুরকান|আশ-শুআরা|আন-নামল|আল-কাসাস|আল-আনকাবূত|আর-রূম|লুকমান|আস-সাজদা|আল-আহযাব|সাবা|ফাতির|ইয়াসীন|আস-সাফফাত|সোয়াদ|আয-যুমার|গাফির|ফুসসিলাত|আশ-শূরা|আয-যুখরুফ|আদ-দুখান|আল-জাসিয়া|আল-আহকাফ|মুহাম্মাদ|আল-ফাতহ|আল-হুজুরাত|ক্বাফ|আয-যারিয়াত|আত-তূর|আন-নাজম|আল-কামার|আর-রহমান|আল-ওয়াকিয়া|আল-হাদীদ|আল-মুজাদালা|আল-হাশর|আল-মুমতাহিনা|আস-সাফ|আল-জুমুআ|আল-মুনাফিকূন|আত-তাগাবুন|আত-তালাক|আত-তাহরীম|আল-মুলক|আল-কলম|আল-হাক্কাহ|আল-মা'আরিজ|নূহ|আল-জিন|আল-মুযযাম্মিল|আল-মুদ্দাসসির|আল-কিয়ামাহ|আদ-দাহর|আল-মুরসালাত|আন-নাবা|আন-নাযিআত|আবাসা|আত-তাকভীর|আল-ইনফিতার|আল-মুতাফফিফীন|আল-ইনশিকাক|আল-বুরূজ|আত-তারিক|আল-আ'লা|আল-গাশিয়া|আল-ফাজর|আল-বালাদ|আশ-শামস|আল-লাইল|আদ-দুহা|আল-ইনশিরাহ|আত-তীন|আল-আলাক|আল-কদর|আল-বাইয়্যিনাহ|আয-যিলযাল|আল-আদিয়াত|আল-কারিয়াহ|আত-তাকাসুর|আল-আসর|আল-হুমাযাহ|আল-ফীল|কুরাইশ|আল-মাউন|আল-কাউসার|আল-কাফিরূন|আন-নাসর|আল-লাহাব|আল-ইখলাস|আল-ফালাক|আন-নাস".split("|");
    const BIS="بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
    const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
    const dia=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"");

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
        <label class="qtg"><select id="qTrS" aria-label="Pronunciation"><option value="bn"></option><option value="en"></option><option value="off"></option></select></label>
      </div>
    </div>
    <p id="qBis" class="qbis">${BIS}</p>
    <div id="qAy" class="qays"></div>
    <p id="qSrc" class="note"></p>
    <p id="qTrN" class="note"></p>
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

    let SL=null,curS=null,qs="",qt="all",pk=-1,cont=false;
    let qp=store.get("quranPrefs",{fs:2.2}),bms=store.get("quranBm",[]),last=store.get("quranLast",null);
    if(!qp.tm)qp.tm=qp.tr===false?"off":"bn";
    const aud=new Audio();aud.preload="auto";
    const cache={};
    const sname=n=>lang==="bn"?SBN[n-1]:SL[n-1].englishName;
    const arName=s=>s.name.replace(/^\S+\s+/,"");
    const isBm=(n,i)=>bms.some(b=>b.n===n&&b.i===i);
    const toggleBm=(n,i)=>{bms=isBm(n,i)?bms.filter(b=>!(b.n===n&&b.i===i)):[...bms,{n,i}];store.set("quranBm",bms)};
    const saveLast=(n,i)=>{last={n,i};store.set("quranLast",last)};
    const savePrefs=()=>store.set("quranPrefs",qp);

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
            if(i===0&&n!==1&&n!==9){
                const w=A.split(" ");if(dia(w[0])==="بسم"&&w.length>4)A=w.slice(4).join(" ");
                const x=T.split(" ");if(/^bismi$/i.test(x[0])&&x.length>4)T=x.slice(4).join(" ");
            }
            let bnu="";try{bnu=arToBn(A,n,a.numberInSurah)}catch{}
            return{g:a.number,i:a.numberInSurah,ar:A,bn:bn[i].text,en:en[i].text,tr:T,bnu};
        });
        cache[n]=rows;return rows;
    }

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

    function head(){
        const s=SL[curS.n-1];
        $("qName").textContent=sname(curS.n);
        $("qMeta").textContent=`${arName(s)} · ${num(s.numberOfAyahs)} ${t().qAy} · ${s.revelationType==="Meccan"?t().qMec:t().qMed}`;
        $("qBis").hidden=curS.n===1||curS.n===9;
        $("qSrc").textContent=t().qSrc;$("qTrN").textContent=t().qTrNote;
        const o=$("qTrS").options;o[0].textContent=t().qTrBn;o[1].textContent=t().qTrEn;o[2].textContent=t().qTrOff;
        $("qTrS").value=qp.tm;
    }
    function drawAyahs(){
        const L=lang==="bn"?"bn":"en",box=$("qAy");
        box.style.setProperty("--qfs",qp.fs+"rem");
        box.className="qays"+(qp.tm==="off"?" notr":"");
        box.innerHTML=curS.rows.map((r,k)=>`<article class="qa box" id="ay${r.i}" data-k="${k}">
    <div class="qh"><span class="qn">${num(r.i)}</span><span class="qbt"><button data-act="play" aria-label="Play">▶</button><button data-act="bm" class="${isBm(curS.n,r.i)?"on":""}" aria-label="Bookmark">🔖</button></span></div>
    <p class="qar" lang="ar" dir="rtl">${esc(r.ar)}</p>
    <p class="qtr">${esc(qp.tm==="en"?r.tr:(r.bnu||r.tr))}</p>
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
    $("qFm").onclick=()=>{qp.fs=Math.max(1.4,+(qp.fs-.3).toFixed(1));savePrefs();if(curS)drawAyahs()};
    $("qFp").onclick=()=>{qp.fs=Math.min(4,+(qp.fs+.3).toFixed(1));savePrefs();if(curS)drawAyahs()};
    $("qTrS").onchange=e=>{qp.tm=e.target.value;savePrefs();if(curS&&curS.rows.length)drawAyahs()};

    let st;
    addEventListener("scroll",()=>{
        if(!curS||$("qRead").hidden||document.body.dataset.page!=="quran")return;
        clearTimeout(st);
        st=setTimeout(()=>{
            const e=[...document.querySelectorAll(".qa")].find(x=>x.getBoundingClientRect().bottom>140);
            if(e&&curS)saveLast(curS.n,+e.id.slice(2));
        },400);
    },{passive:true});

    const srcOf=k=>CDN+curS.rows[k].g+".mp3";
    function playK(k,c){
        if(!curS||k<0||k>=curS.rows.length){stop();return}
        pk=k;cont=c;aud.src=srcOf(k);const p=aud.play();if(p&&p.catch)p.catch(()=>{});
        saveLast(curS.n,curS.rows[k].i);ui();
        const el=$("ay"+curS.rows[k].i);if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
        if(k+1<curS.rows.length){const pre=new Audio();pre.preload="auto";pre.src=srcOf(k+1)}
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

    let inited=false;
    async function init(){
        if(inited){renderList();return}
        inited=true;$("qGrid").innerHTML=`<p class="note">${t().qLoad}</p>`;
        try{await surahs();renderList()}catch{inited=false;$("qGrid").innerHTML=`<p class="note">${t().qErr}</p>`}
    }
    addEventListener("hashchange",()=>{if(location.hash==="#quran")init()});
    if(location.hash==="#quran")init();

    const _a3=applyLang;
    applyLang=()=>{_a3();if(SL){renderList();if(curS){head();if(curS.rows.length)drawAyahs()}}ui()};
    applyLang();
})();