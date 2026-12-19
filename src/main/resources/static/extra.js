(()=>{
    const TX={
        bn:{nDua:"দোয়া ও আযকার",nHijri:"হিজরি ক্যালেন্ডার",xIsh:"ইশরাকের শুরু",xCha:"চাশতের শুরু",xTah:"তাহাজ্জুদের শুরু (শেষ তৃতীয়াংশ)",xMk:"মাকরুহ (নামাজ নিষিদ্ধ)",
            mkNow:"⚠ এখন মাকরুহ সময়, নফল নামাজ পড়বেন না",xNote:"ইশরাক, চাশত ও মাকরুহ সময় আনুমানিক হিসাব।",
            c_wudu:"উযূ",c_azan:"আজান ও ইকামত",c_namaz:"নামাজের দু‘আ",c_food:"খাবার",c_sleep:"ঘুম",c_wc:"বাথরুম",c_travel:"সফর",c_daily:"সকাল-সন্ধ্যা",c_roza:"রোজা",
            evNewYear:"হিজরি নববর্ষ",evAshura:"আশুরা",evMilad:"ঈদে মিলাদুন্নবী",evMiraj:"শবে মেরাজ",evBarat:"শবে বরাত",evRamadan:"রমজান শুরু",evQadr:"শবে কদর",evFitr:"ঈদুল ফিতর",evArafah:"আরাফার দিন",evAdha:"ঈদুল আযহা",
            pron:"উচ্চারণ",
            hYear:"হিজরি {y} সাল",hPrev:"‹ আগের বছর",hNext:"পরের বছর ›",wd:["রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র","শনি"],
            hNote:"বাংলাদেশে চাঁদ দেখার ওপর নির্ভর করে তারিখ ১ দিন এদিক-ওদিক হতে পারে। শবে বরাত, মেরাজ ও কদরের রাত আগের সন্ধ্যায় শুরু হয়।",
            custom:"নিজের জিকির",customPh:"এখানে আপনার নিজের জিকির বা দু‘আ লিখুন...",customHint:"উপরের বক্সে নিজের জিকির লিখুন, তারপর গণনা শুরু করুন।",
            total:"চক্র পূর্ণ হতে বাকি",resetAsk:"এই জিকিরের গণনা ০ থেকে শুরু করবেন?"},
        en:{nDua:"Duas & Azkar",nHijri:"Hijri Calendar",xIsh:"Ishraq begins",xCha:"Chasht (Duha) begins",xTah:"Tahajjud (last third of night)",xMk:"Makruh (no prayer)",
            mkNow:"⚠ Makruh time now, avoid voluntary prayer",xNote:"Ishraq, Chasht and Makruh times are approximate.",
            c_wudu:"Wudu",c_azan:"Adhan & Iqama",c_namaz:"Prayer duas",c_food:"Food",c_sleep:"Sleep",c_wc:"Bathroom",c_travel:"Travel",c_daily:"Morning & Evening",c_roza:"Fasting",
            evNewYear:"Islamic New Year",evAshura:"Ashura",evMilad:"Eid-e-Miladunnabi",evMiraj:"Shab-e-Miraj",evBarat:"Shab-e-Barat",evRamadan:"Ramadan begins",evQadr:"Shab-e-Qadr",evFitr:"Eid ul-Fitr",evArafah:"Day of Arafah",evAdha:"Eid ul-Adha",
            pron:"Pronunciation",
            hYear:"Hijri year {y} AH",hPrev:"‹ Previous year",hNext:"Next year ›",wd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
            hNote:"In Bangladesh dates may shift by a day depending on moon sighting. The nights of Barat, Miraj and Qadr begin the evening before.",
            custom:"My own dhikr",customPh:"Type your own dhikr or dua here...",customHint:"Type your own dhikr in the box above, then start counting.",
            total:"Left to finish this round",resetAsk:"Start counting this dhikr again from 0?"}};
    Object.assign(I18N.bn,TX.bn);Object.assign(I18N.en,TX.en);
    PAGES.push("dua","hcal");

    const CATS=["wudu","azan","namaz","food","sleep","wc","travel","daily","roza"];
    /* c=বিভাগ, a=আরবি, p=[বাংলা উচ্চারণ, ইংরেজি উচ্চারণ], b=[বাংলা শিরোনাম, বাংলা অর্থ], e=[English title, English meaning] */
    const D=[
        {c:"wudu",a:"بِسْمِ اللّٰهِ",
            p:["বিসমিল্লাহ","Bismillah"],
            b:["উযূর শুরুতে","আল্লাহর নামে (শুরু করছি)।"],e:["Before wudu","In the name of Allah."]},
        {c:"wudu",a:"أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
            p:["আশহাদু আল লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহু","Ash-hadu al la ilaha illallahu wahdahu la sharika lahu, wa ash-hadu anna Muhammadan abduhu wa rasuluhu"],
            b:["উযূর শেষে","আমি সাক্ষ্য দিচ্ছি আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একক, তাঁর কোনো শরীক নেই; আর সাক্ষ্য দিচ্ছি মুহাম্মাদ ﷺ তাঁর বান্দা ও রাসূল।"],
            e:["After wudu","I bear witness that there is no god but Allah alone, with no partner, and that Muhammad ﷺ is His servant and messenger."]},
        {c:"wudu",a:"اللّٰهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
            p:["আল্লাহুম্মাজ আলনী মিনাত তাওওয়াবীনা ওয়াজ আলনী মিনাল মুতাত্বাহহিরীন","Allahummaj-alni minat-tawwabina waj-alni minal-mutatahhirin"],
            b:["উযূর শেষে (আরেকটি)","হে আল্লাহ, আমাকে তাওবাকারী ও পবিত্রতা অর্জনকারীদের অন্তর্ভুক্ত করুন।"],
            e:["After wudu (another)","O Allah, make me among those who repent and those who purify themselves."]},
        {c:"azan",a:"اللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
            p:["আল্লাহুম্মা রাব্বা হাযিহিদ দা'ওয়াতিত তাম্মাতি ওয়াস সালাতিল কাইমাতি, আতি মুহাম্মাদানিল ওয়াসীলাতা ওয়াল ফাযীলাতা, ওয়াব'আছহু মাকামাম মাহমূদানিল্লাযী ওয়াআদতাহ","Allahumma rabba hadhihid-da'watit-tammati was-salatil-qa'imati, ati Muhammadanil-wasilata wal-fadilata, wab-ath-hu maqaman mahmudanil-ladhi wa'adtahu"],
            b:["আজানের পরের দু‘আ","হে আল্লাহ, এই পূর্ণ আহ্বান ও প্রতিষ্ঠিত নামাজের প্রভু! মুহাম্মাদ ﷺ কে ওসিলা ও মর্যাদা দিন এবং তাঁকে সেই প্রশংসিত স্থানে পৌঁছান যার ওয়াদা আপনি করেছেন।"],
            e:["Dua after the Adhan","O Allah, Lord of this perfect call and established prayer, grant Muhammad ﷺ the Wasilah and virtue, and raise him to the praised station You promised."]},
        {c:"azan",a:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ",
            p:["লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ","La hawla wa la quwwata illa billah"],
            b:["আজান ও ইকামতের জবাব","মুয়াজ্জিন যা বলে তা-ই বলুন। ‘হাইয়া ‘আলাস সালাহ’ ও ‘হাইয়া ‘আলাল ফালাহ’ এর জবাবে বলুন: আল্লাহর সাহায্য ছাড়া কোনো উপায় ও শক্তি নেই।"],
            e:["Replying to Adhan & Iqama","Repeat what the muadhin says. For “Hayya ‘alas-salah / alal-falah” say: There is no power or might except with Allah."]},
        {c:"namaz",a:"اللّٰهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ وَنَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ. اللّٰهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَىٰ وَنَحْفِدُ وَنَرْجُو رَحْمَتَكَ وَنَخْشَىٰ عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ",
            p:["আল্লা-হুম্মা ইন্না- নাসতা‘ঈনুকা, ওয়া নাসতাগফিরুকা, ওয়া নু’মিনু বিকা, ওয়া নাতাওয়াক্কালু ‘আলাইকা, ওয়া নুসনী ‘আলাইকাল খাইর, ওয়া নাশকুরুকা, ওয়া লা- নাকফুরুকা, ওয়া নাখলা‘উ ওয়া নাতরুকু মান ইয়াফজুরুক। আল্লা-হুম্মা ইয়্যা-কা না‘বুদু, ওয়া লাকা নুসাল্লী ওয়া নাসজুদু, ওয়া ইলাইকা নাস‘আ- ওয়া নাহফিদু, ওয়া নারজূ রাহমাতাকা, ওয়া নাখশা- ‘আযা-বাকা, ইন্না ‘আযা-বাকা বিল কুফ্ফা-রি মুলহিক্ব।","Allahumma inna nasta'inuka wa nastaghfiruka wa nu'minu bika wa natawakkalu 'alayka wa nuthni 'alaykal-khayr, wa nashkuruka wa la nakfuruka wa nakhla'u wa natruku man yafjuruk. Allahumma iyyaka na'budu wa laka nusalli wa nasjudu wa ilayka nas'a wa nahfidu wa narju rahmataka wa nakhsha 'adhabaka inna 'adhabaka bil-kuffari mulhiq."],
            b:["দু‘আ কুনূত (বিতর নামাজের তৃতীয় রাকাতে, হানাফি মতে)","হে আল্লাহ! আমরা আপনার কাছে সাহায্য চাই, আপনার কাছে ক্ষমা চাই, আপনার প্রতি ঈমান আনি, আপনার ওপর ভরসা করি এবং উত্তমভাবে আপনার প্রশংসা করি। আমরা আপনার শুকরিয়া আদায় করি, আপনার অকৃতজ্ঞ হই না। যে আপনার অবাধ্য হয় তাকে আমরা বর্জন ও পরিত্যাগ করি। হে আল্লাহ! আমরা আপনারই ইবাদত করি, আপনার জন্যই নামাজ পড়ি ও সিজদা করি, আপনার দিকেই ধাবিত হই ও দ্রুত অগ্রসর হই। আমরা আপনার রহমতের আশা করি এবং আপনার আযাবকে ভয় করি। নিশ্চয়ই আপনার আযাব কাফিরদের ওপর পতিত হবে।"],
            e:["Dua Qunut (3rd rakat of Witr, Hanafi)","O Allah, we seek Your help and Your forgiveness, we believe in You, rely on You and praise You with all good. We thank You and are not ungrateful, and we abandon and leave whoever disobeys You. O Allah, You alone we worship, for You we pray and prostrate, to You we hasten and strive; we hope for Your mercy and fear Your punishment. Indeed Your punishment will overtake the disbelievers."]},
        {c:"namaz",a:"اللّٰهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
            p:["আল্লা-হুম্মা ইন্নী যালামতু নাফসী যুলমান কাসীরান ওয়া লা- ইয়াগফিরুয যুনূবা ইল্লা- আনতা ফাগফির লী মাগফিরাতাম মিন ‘ইনদিকা ওয়ারহামনী ইন্নাকা আনতাল গাফূরুর রাহীম","Allahumma inni zalamtu nafsi zulman kathiran wa la yaghfirudh-dhunuba illa anta faghfir li maghfiratan min 'indika warhamni innaka antal-Ghafurur-Rahim"],
            b:["দু‘আ মাসূরা (শেষ বৈঠকে দুরূদের পর)","হে আল্লাহ! আমি নিজের ওপর অনেক জুলুম করেছি, আর আপনি ছাড়া কেউ গুনাহ ক্ষমা করতে পারে না। অতএব আপনার পক্ষ থেকে আমাকে ক্ষমা করুন এবং আমার প্রতি দয়া করুন। নিশ্চয়ই আপনি ক্ষমাশীল, পরম দয়ালু।"],
            e:["Dua Masura (final sitting, after Durood)","O Allah, I have wronged myself greatly, and none forgives sins except You. So forgive me with forgiveness from You and have mercy on me. Indeed You are the Forgiving, the Merciful."]},
        {c:"food",a:"بِسْمِ اللّٰهِ",
            p:["বিসমিল্লাহ","Bismillah"],
            b:["খাওয়ার শুরুতে","আল্লাহর নামে (শুরু করছি)।"],e:["Before eating","In the name of Allah."]},
        {c:"food",a:"اَلْحَمْدُ لِلّٰهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
            p:["আলহামদু লিল্লাহিল্লাযী আত'আমানা ওয়া সাকানা ওয়া জা'আলানা মুসলিমীন","Alhamdulillahil-ladhi at-amana wa saqana wa ja-alana muslimin"],
            b:["খাওয়ার শেষে","সব প্রশংসা আল্লাহর, যিনি আমাদের খাইয়েছেন, পান করিয়েছেন এবং মুসলিম বানিয়েছেন।"],
            e:["After eating","Praise be to Allah who fed us, gave us drink and made us Muslims."]},
        {c:"sleep",a:"اللّٰهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا",
            p:["আল্লাহুম্মা বিসমিকা আমূতু ওয়া আহইয়া","Allahumma bismika amutu wa ahya"],
            b:["ঘুমানোর দু‘আ","হে আল্লাহ, আপনার নামেই আমি মরি (ঘুমাই) ও বাঁচি (জাগি)।"],
            e:["Before sleeping","O Allah, in Your name I die and I live."]},
        {c:"sleep",a:"الْحَمْدُ لِلّٰهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
            p:["আলহামদু লিল্লাহিল্লাযী আহইয়ানা বা'দা মা আমাতানা ওয়া ইলাইহিন নুশূর","Alhamdulillahil-ladhi ahyana ba-da ma amatana wa ilayhin-nushur"],
            b:["ঘুম থেকে উঠে","সব প্রশংসা আল্লাহর, যিনি মৃত্যু (ঘুম) দেওয়ার পর আমাদের জীবিত করলেন; তাঁরই কাছে পুনরুত্থান।"],
            e:["On waking up","Praise be to Allah who gave us life after death, and to Him is the resurrection."]},
        {c:"wc",a:"اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
            p:["আল্লাহুম্মা ইন্নী আ'ঊযু বিকা মিনাল খুবুসি ওয়াল খাবা-ইস","Allahumma inni a-udhu bika minal-khubuthi wal-khaba-ith"],
            b:["বাথরুমে ঢোকার দু‘আ","(বিসমিল্লাহ বলে) হে আল্লাহ, আমি নোংরা ও অনিষ্টকারী (জিন) থেকে আপনার আশ্রয় চাই।"],
            e:["Entering the bathroom","(Say Bismillah) O Allah, I seek refuge in You from evil and evil beings."]},
        {c:"wc",a:"غُفْرَانَكَ",
            p:["গুফরানাকা","Ghufranaka"],
            b:["বাথরুম থেকে বের হওয়ার দু‘আ","হে আল্লাহ, আমি আপনার ক্ষমা চাই।"],
            e:["Leaving the bathroom","I seek Your forgiveness."]},
        {c:"travel",a:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
            p:["সুবহানাল্লাযী সাখখারা লানা হাযা ওয়া মা কুন্না লাহু মুকরিনীন, ওয়া ইন্না ইলা রাব্বিনা লামুনকালিবূন","Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun"],
            b:["সফরের দু‘আ (বাহনে উঠে)","পবিত্র তিনি, যিনি এটিকে আমাদের বশীভূত করেছেন, অথচ আমরা একে বশ করতে সক্ষম ছিলাম না; আর আমরা অবশ্যই আমাদের প্রভুর কাছে ফিরে যাব।"],
            e:["Travel dua","Glory to Him who subjected this to us, though we could not have done it ourselves; and to our Lord we shall return."]},
        {c:"daily",a:"بِسْمِ اللّٰهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
            p:["বিসমিল্লাহিল্লাযী লা ইয়াদুররু মা'আসমিহি শাইউন ফিল আরদি ওয়ালা ফিস সামা-ই ওয়া হুয়াস সামী'উল আলীম","Bismillahil-ladhi la yadurru ma-asmihi shay-un fil-ardi wa la fis-sama-i wa huwas-sami-ul-alim"],
            b:["সকাল-সন্ধ্যার জিকির (৩ বার)","আল্লাহর নামে, যাঁর নামের সাথে আসমান-জমিনের কোনো কিছুই ক্ষতি করতে পারে না; তিনি সর্বশ্রোতা, সর্বজ্ঞ।"],
            e:["Morning & evening (3 times)","In the name of Allah, with whose name nothing on earth or in heaven can harm; He is the All-Hearing, All-Knowing."]},
        {c:"daily",a:"اللّٰهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
            p:["আল্লাহুম্মা বিকা আসবাহনা ওয়া বিকা আমসাইনা ওয়া বিকা নাহইয়া ওয়া বিকা নামূতু ওয়া ইলাইকান নুশূর","Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilaykan-nushur"],
            b:["সকালের দু‘আ","হে আল্লাহ, আপনার দয়াতেই আমরা সকাল ও সন্ধ্যা করি, আপনার দয়াতেই বাঁচি ও মরি; আর আপনার কাছেই পুনরুত্থান। (সন্ধ্যায় ‘আমসাইনা’ আগে এবং শেষে ‘ইলাইকাল মাসীর’)"],
            e:["Morning dua","O Allah, by You we enter the morning and the evening, by You we live and die, and to You is the resurrection. (In the evening: “amsayna” first, ending “ilaykal-masir”)"]},
        {c:"roza",a:"وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ",
            p:["ওয়া বি সাওমি গাদিন নাওয়াইতু মিন শাহরি রামাদান","Wa bi-sawmi ghadin nawaytu min shahri Ramadan"],
            b:["রোজার নিয়ত (সেহরিতে)","আমি আগামীকাল রমজান মাসের রোজা রাখার নিয়ত করলাম। (মনের নিয়তই মূল, এই বাক্যটি প্রচলিত)"],
            e:["Intention for fasting","I intend to fast tomorrow in the month of Ramadan. (The intention in the heart is what counts; this wording is customary)"]},
        {c:"roza",a:"ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ",
            p:["যাহাবায যামাউ ওয়াবতাল্লাতিল উরূকু ওয়া সাবাতাল আজরু ইনশা-আল্লাহ","Dhahabaz-zama-u wabtallatil-uruqu wa thabatal-ajru in sha Allah"],
            b:["ইফতারের পরের দু‘আ","পিপাসা দূর হলো, শিরা-উপশিরা সিক্ত হলো এবং ইনশাআল্লাহ সওয়াব নির্ধারিত হলো।"],
            e:["After breaking the fast","The thirst is gone, the veins are moist and the reward is confirmed, if Allah wills."]},
        {c:"roza",a:"اللّٰهُمَّ لَكَ صُمْتُ وَعَلَىٰ رِزْقِكَ أَفْطَرْتُ",
            p:["আল্লাহুম্মা লাকা সুমতু ওয়া আলা রিযকিকা আফতারতু","Allahumma laka sumtu wa ala rizqika aftartu"],
            b:["ইফতারের সময় (প্রচলিত)","হে আল্লাহ, আপনার জন্যই রোজা রেখেছি এবং আপনার রিজিক দিয়েই ইফতার করছি। (সনদ দুর্বল, তবে বহুল প্রচলিত)"],
            e:["At iftar (popular)","O Allah, for You I fasted and with Your provision I break my fast. (Chain is weak, but widely recited)"]}];

    /* ইসলামিক দিবস: [হিজরি মাস, দিন, নামের কী, রঙের ক্লাস] */
    const EV=[[1,1,"evNewYear","k-new"],[1,10,"evAshura","k-day"],[3,12,"evMilad","k-new"],[7,27,"evMiraj","k-shab"],[8,15,"evBarat","k-shab"],
        [9,1,"evRamadan","k-ram"],[9,27,"evQadr","k-shab"],[10,1,"evFitr","k-eid"],[12,9,"evArafah","k-day"],[12,10,"evAdha","k-eid"]];
    const EVM=Object.fromEntries(EV.map(e=>[e[0]+"-"+e[1],[e[2],e[3]]]));

    /* পেজ ও মেনুতে নতুন অংশ যোগ */
    const main=document.querySelector("main");
    main.insertAdjacentHTML("beforeend",`
<section id="dua" class="page" hidden><h2 class="ph" data-i18n="nDua"></h2><div id="dChips" class="dtabs"></div><div id="dList" class="dlist"></div></section>
<section id="hcal" class="page" hidden>
  <h2 class="ph" data-i18n="nHijri"></h2>
  <div class="hnav"><button id="hPrev" class="ghost" data-i18n="hPrev"></button><b id="hTitle"></b><button id="hNext" class="ghost" data-i18n="hNext"></button></div>
  <div id="hLg" class="lg"></div>
  <p class="note" data-i18n="hNote"></p>
  <div id="hList" class="hmonths"></div>
</section>`);
    $("drawer").insertAdjacentHTML("beforeend",`<a href="#dua"><i>🤲</i><span data-i18n="nDua"></span></a><a href="#hcal"><i>🗓️</i><span data-i18n="nHijri"></span></a>`);
    document.querySelector("#home .cards").insertAdjacentHTML("beforeend",`<a class="fc" href="#dua"><i>🤲</i><span data-i18n="nDua"></span></a><a class="fc" href="#hcal"><i>🗓️</i><span data-i18n="nHijri"></span></a>`);
    document.querySelector("#home .next").after(Object.assign(document.createElement("p"),{className:"mk"}));
    $("times").before(Object.assign(document.createElement("p"),{className:"mk"}));
    $("times").insertAdjacentHTML("afterend",`<ul id="xt" class="times box"></ul><p class="note" data-i18n="xNote"></p>`);

    /* ডার্ক মোড */
    const dk=Object.assign(document.createElement("button"),{className:"lang",id:"dk"});
    $("langBtn").before(dk);
    const setDark=o=>{document.documentElement.classList.toggle("dark",o);dk.textContent=o?"☀️":"🌙";store.set("dark",o)};
    dk.onclick=()=>setDark(!document.documentElement.classList.contains("dark"));
    setDark(store.get("dark",false));

    /* ইশরাক, চাশত, তাহাজ্জুদ, মাকরুহ */
    const fd=d=>fmt12(d.toLocaleTimeString("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}));
    function X(){
        const m=data.timings,M=6e4,sr=at(m.Sunrise),dh=at(m.Dhuhr),mg=at(m.Maghrib),nf=+at(m.Fajr)+864e5;
        return{ish:new Date(+sr+15*M),cha:new Date(+sr+(dh-sr)/4),tah:new Date(+mg+(nf-mg)*2/3),
            mk:[[sr,new Date(+sr+15*M)],[new Date(+dh-10*M),dh],[new Date(+mg-20*M),mg]]};
    }
    function extras(){
        if(!data)return;const x=X();
        $("xt").innerHTML=[["xIsh",x.ish],["xCha",x.cha],["xTah",x.tah]].map(([k,v])=>`<li><span>${t()[k]}</span><b>${fd(v)}</b></li>`).join("")+
            x.mk.map(m=>`<li class="mkr"><span>${t().xMk}</span><b>${fd(m[0])} – ${fd(m[1])}</b></li>`).join("");
    }
    function mk(){
        if(!data)return;const n=new Date(),on=X().mk.some(m=>n>=m[0]&&n<m[1]);
        document.querySelectorAll(".mk").forEach(e=>{e.classList.toggle("on",on);e.textContent=t().mkNow});
    }

    /* দোয়া ও আযকার (আরবি + উচ্চারণ + অর্থ) */
    let dc="wudu";
    function dua(){
        $("dChips").innerHTML=CATS.map(c=>`<button class="dtab ${c===dc?"on":""}" data-c="${c}">${t()["c_"+c]}</button>`).join("");
        $("dList").innerHTML=D.filter(x=>x.c===dc).map(x=>{
            const l=x[lang==="bn"?"b":"e"],pr=x.p[lang==="bn"?0:1];
            return`<article class="dcard box"><h3>${l[0]}</h3><p class="ar">${x.a}</p><p class="pr"><b>${t().pron}:</b> ${pr}</p><p>${l[1]}</p></article>`;
        }).join("");
    }
    $("dChips").onclick=e=>{const b=e.target.closest("button");if(b){dc=b.dataset.c;dua()}};

    /* পুরো বছরের হিজরি ক্যালেন্ডার (মাস অনুযায়ী) */
    const HF=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"});
    const hp=ms=>{const o={};HF.formatToParts(new Date(ms)).forEach(x=>{if(x.type==="day"||x.type==="month"||x.type==="year")o[x.type]=+x.value});return o};
    const noon=s=>Date.parse(s+"T12:00:00Z");
    let hy=null,hoff=null;
    function offset(){
        if(!data)return 0;
        const h=data.date.hijri,b=noon(today());
        for(const k of [0,-1,1,-2,2]){const p=hp(b+k*864e5);if(p.day===+h.day&&p.month===+h.month.number)return k}
        return 0;
    }
    function hij(){
        const off=offset();hoff=off;
        if(hy===null)hy=hp(noon(today())+off*864e5).year;
        const g0=Math.floor(hy*0.970229+621.5708),start=Date.UTC(g0,0,1,12),M={};
        for(let i=0;i<800;i++){
            const ms=start+i*864e5,p=hp(ms+off*864e5);
            if(p.year===hy)(M[p.month]=M[p.month]||[]).push({ms,d:p.day});
        }
        const tdy=today(),my=ms=>new Date(ms).toLocaleDateString(loc(),{month:"short",year:"numeric",timeZone:"UTC"});
        $("hTitle").textContent=t().hYear.replace("{y}",num(hy));
        $("hLg").innerHTML=EV.map(e=>`<span class="lgi ${e[3]}">${t()[e[2]]}</span>`).join("");
        $("hList").innerHTML=Object.keys(M).map(Number).sort((a,b)=>a-b).map(m=>{
            const ds=M[m],f=new Date(ds[0].ms).getUTCDay();
            const a=my(ds[0].ms),z=my(ds[ds.length-1].ms);
            let cells=t().wd.map(w=>`<span class="hw">${w}</span>`).join("")+"<span></span>".repeat(f);
            ds.forEach(c=>{
                const dt=new Date(c.ms),g=dt.getUTCDate(),wd=dt.getUTCDay(),iso=dt.toISOString().slice(0,10),e=EVM[m+"-"+c.d];
                cells+=`<div class="hc${wd===5?" fri":""}${iso===tdy?" tod":""}${e?" "+e[1]:""}"${e?` title="${t()[e[0]]}"`:""}><b>${num(c.d)}</b><small>${num(g)}${g===1?" "+dt.toLocaleDateString(loc(),{month:"short",timeZone:"UTC"}):""}</small>${e?`<em>${t()[e[0]]}</em>`:""}</div>`;
            });
            return`<div class="hm box"><h3>${t().months[m-1]} ${num(hy)}</h3><p class="gs">${a===z?a:a+" – "+z}</p><div class="hg">${cells}</div></div>`;
        }).join("");
    }
    $("hPrev").onclick=()=>{if(hy!==null){hy--;hij()}};
    $("hNext").onclick=()=>{if(hy!==null){hy++;hij()}};

    /* ===== তাসবিহ: গণনা থামে না, ব্রাউজার বন্ধ করে খুললেও থাকে; শুধু রিসেট চাপলে ০ থেকে শুরু ===== */
    const CU=8;
    DH.push({ar:"",bn:"",en:""});
    {
        const saved=store.get("tasbih3",null);
        if(saved)tas={idx:saved.idx||0,c:saved.c,target:saved.target??33};
        else tas={idx:tas.idx||0,c:tas.c.map((x,i)=>x+((tas.r&&tas.r[i])||0)*tas.target),target:tas.target};
        while(tas.c.length<=CU)tas.c.push(0);
    }
    const saveT3=()=>store.set("tasbih3",{idx:tas.idx,c:tas.c,target:tas.target});
    saveT3();
    let cust=store.get("tasbihCustom","");
    $("chips").insertAdjacentHTML("afterend",`<div id="cBox" class="cbox" hidden><textarea id="cText" rows="2" maxlength="300"></textarea></div>`);
    renderTasbih=()=>{
        const i=tas.idx,c=tas.c[i],cu=i===CU,tg=tas.target;
        $("chips").innerHTML=DH.map((x,k)=>`<button class="${k===i?"on":""}" data-i="${k}">${k===CU?"✍️ "+t().custom:x[lang]}</button>`).join("");
        $("cBox").hidden=!cu;
        const ta=$("cText");ta.placeholder=t().customPh;if(document.activeElement!==ta)ta.value=cust;
        const da=$("dAr");da.classList.toggle("cu",cu);
        da.textContent=cu?cust:DH[i].ar;
        $("dName").textContent=cu?(cust?"":t().customHint):DH[i][lang];
        $("count").textContent=num(c);
        $("rounds").textContent=num(tg>0?Math.floor(c/tg):0);
        $("total").textContent=tg>0?num(c>0&&c%tg===0?0:tg-c%tg):"—";
        $("target").value=tg;
    };
    $("tap").onclick=()=>{
        const i=tas.idx;tas.c[i]++;
        const c=tas.c[i];
        navigator.vibrate?.(tas.target>0&&c%tas.target===0?[120,60,120]:15);
        saveT3();renderTasbih();
    };
    $("chips").onclick=e=>{const b=e.target.closest("button");if(b){tas.idx=+b.dataset.i;saveT3();renderTasbih()}};
    $("target").onchange=e=>{tas.target=+e.target.value;saveT3();renderTasbih()};
    $("reset").onclick=()=>{
        if(tas.c[tas.idx]>0&&!confirm(t().resetAsk))return;
        tas.c[tas.idx]=0;saveT3();renderTasbih();
    };
    $("cText").addEventListener("input",e=>{
        cust=e.target.value;store.set("tasbihCustom",cust);
        $("dAr").textContent=cust;$("dName").textContent=cust?"":t().customHint;
    });

    /* app.js এর সাথে সংযোগ */
    const _a=applyLang,_r=renderTimes,_k=tick;
    applyLang=()=>{_a();dua();hij();extras();mk()};
    renderTimes=()=>{_r();extras();if(offset()!==hoff)hij()};
    tick=()=>{_k();mk()};
})();