// بيانات الكلمات 60 كلمة لـ 60 يوم
const wordsDatabase = [
    {
        word: "Perseverance",
        meaning: "إصرار، مثابرة",
        type: "اسم",
        phonetic: "/ˌpɜː.sɪˈvɪə.rəns/",
        example: "Success comes with perseverance and hard work. (النجاح يأتي بالمثابرة والعمل الجاد.)"
    },
    {
        word: "Resilient",
        meaning: "مرن، قادر على التعافي",
        type: "صفة",
        phonetic: "/rɪˈzɪl.i.ənt/",
        example: "Children are often more resilient than adults. (الأطفال غالباً ما يكونون أكثر مرونة من البالغين.)"
    },
    {
        word: "Diligent",
        meaning: "مجتهد، دؤوب",
        type: "صفة",
        phonetic: "/ˈdɪl.ɪ.dʒənt/",
        example: "She is a diligent student who always completes her homework. (هي طالبة مجتهدة تكمل واجباتها دائماً.)"
    },
    {
        word: "Eloquent",
        meaning: "فصيح، بليغ",
        type: "صفة",
        phonetic: "/ˈel.ə.kwənt/",
        example: "His eloquent speech moved the audience. (خطابه البليغ أثار مشاعر الحضور.)"
    },
    {
        word: "Benevolent",
        meaning: "محب للخير، رحيم",
        type: "صفة",
        phonetic: "/bəˈnev.əl.ənt/",
        example: "The benevolent king was loved by all his subjects. (كان الملك المحب للخير محبوباً من جميع رعيته.)"
    },
    {
        word: "Pragmatic",
        meaning: "عملي، واقعي",
        type: "صفة",
        phonetic: "/præɡˈmæt.ɪk/",
        example: "We need a pragmatic approach to solve this problem. (نحتاج إلى نهج عملي لحل هذه المشكلة.)"
    },
    {
        word: "Amiable",
        meaning: "ودود، لطيف",
        type: "صفة",
        phonetic: "/ˈeɪ.mi.ə.bəl/",
        example: "He has an amiable personality that makes him many friends. (لديه شخصية ودودة تجعله يكتسب الكثير من الأصدقاء.)"
    },
    {
        word: "Meticulous",
        meaning: "دقيق، شديد العناية",
        type: "صفة",
        phonetic: "/məˈtɪk.jə.ləs/",
        example: "She is meticulous in her work, checking every detail. (هي دقيقة في عملها، تتحقق من كل تفصيل.)"
    },
    {
        word: "Ambiguous",
        meaning: "غامض، يحتمل أكثر من معنى",
        type: "صفة",
        phonetic: "/æmˈbɪɡ.ju.əs/",
        example: "The instructions were ambiguous and confused us. (كانت التعليمات غامضة وأربكتنا.)"
    },
    {
        word: "Clandestine",
        meaning: "سري، خفي",
        type: "صفة",
        phonetic: "/klænˈdes.tɪn/",
        example: "They held a clandestine meeting to discuss the plan. (عقدوا اجتماعًا سريًا لمناقشة الخطة.)"
    },
    {
        word: "Ephemeral",
        meaning: "عابر، زائل",
        type: "صفة",
        phonetic: "/ɪˈfem.ər.əl/",
        example: "The beauty of the cherry blossoms is ephemeral. (جمال أزهار الكرز عابر.)"
    },
    {
        word: "Frugal",
        meaning: "مقتصد، زاهد",
        type: "صفة",
        phonetic: "/ˈfruː.ɡəl/",
        example: "He leads a frugal life to save money for the future. (يعيش حياة مقتصدة ليدخر المال للمستقبل.)"
    },
    {
        word: "Gregarious",
        meaning: "اجتماعي، يحب الصحبة",
        type: "صفة",
        phonetic: "/ɡrɪˈɡeə.ri.əs/",
        example: "She is gregarious and enjoys parties. (هي اجتماعية وتستمتع بالحفلات.)"
    },
    {
        word: "Hypothetical",
        meaning: "افتراضي، نظري",
        type: "صفة",
        phonetic: "/ˌhaɪ.pəˈθet.ɪ.kəl/",
        example: "Let's consider a hypothetical situation. (لنفكر في وضع افتراضي.)"
    },
    {
        word: "Inevitable",
        meaning: "حتمي، لا مفر منه",
        type: "صفة",
        phonetic: "/ɪˈnev.ɪ.tə.bəl/",
        example: "Death is the inevitable end of life. (الموت هو النهاية الحتمية للحياة.)"
    },
    {
        word: "Juxtaposition",
        meaning: "مقارنة، وضع جنباً إلى جنب",
        type: "اسم",
        phonetic: "/ˌdʒʌk.stə.pəˈzɪʃ.ən/",
        example: "The juxtaposition of old and new architecture is fascinating. (مقارنة العمارة القديمة والجديدة رائعة.)"
    },
    {
        word: "Kaleidoscope",
        meaning: "مشهد متغير، متلون",
        type: "اسم",
        phonetic: "/kəˈlaɪ.də.skəʊp/",
        example: "The market was a kaleidoscope of colors and sounds. (كان السوق مشهدًا متلونًا من الألوان والأصوات.)"
    },
    {
        word: "Lucid",
        meaning: "واضح، مفهوم",
        type: "صفة",
        phonetic: "/ˈluː.sɪd/",
        example: "She gave a lucid explanation of the complex topic. (قدمت شرحًا واضحًا للموضوع المعقد.)"
    },
    {
        word: "Magnanimous",
        meaning: "كريم، نبيل",
        type: "صفة",
        phonetic: "/mæɡˈnæn.ɪ.məs/",
        example: "The magnanimous leader forgave his opponents. (الزعيم الكريم غفر لمنافسيه.)"
    },
    {
        word: "Nostalgia",
        meaning: "حنين إلى الماضي",
        type: "اسم",
        phonetic: "/nɒsˈtæl.dʒə/",
        example: "He felt nostalgia for his childhood home. (شعر بالحنين إلى منزل طفولته.)"
    },
    {
        word: "Obfuscate",
        meaning: "يحجب، يغطي",
        type: "فعل",
        phonetic: "/ˈɒb.fə.skeɪt/",
        example: "The politician tried to obfuscate the truth. (حاول السياسي حجب الحقيقة.)"
    },
    {
        word: "Perspicacious",
        meaning: "ثاقب البصيرة، ذكي",
        type: "صفة",
        phonetic: "/ˌpɜː.spɪˈkeɪ.ʃəs/",
        example: "The perspicacious detective solved the case quickly. (المحقق ثاقب البصيرة حل القضية بسرعة.)"
    },
    {
        word: "Quintessential",
        meaning: "مثالي، نموذجي",
        type: "صفة",
        phonetic: "/ˌkwɪn.tɪˈsen.ʃəl/",
        example: "He is the quintessential English gentleman. (هو النموذج المثالي للرجل الإنجليزي.)"
    },
    {
        word: "Resplendent",
        meaning: "مشرق، متألق",
        type: "صفة",
        phonetic: "/rɪˈsplen.dənt/",
        example: "The bride looked resplendent in her white gown. (بدت العروس متألقة في ثوبها الأبيض.)"
    },
    {
        word: "Serendipity",
        meaning: "صدفة سعيدة",
        type: "اسم",
        phonetic: "/ˌser.ənˈdɪp.ə.ti/",
        example: "Finding that old book was pure serendipity. (العثور على ذلك الكتاب القديم كان صدفة سعيدة.)"
    },
    {
        word: "Taciturn",
        meaning: "قليل الكلام، صامت",
        type: "صفة",
        phonetic: "/ˈtæs.ɪ.tɜːn/",
        example: "The taciturn man rarely spoke in meetings. (الرجل القليل الكلام نادراً ما تحدث في الاجتماعات.)"
    },
    {
        word: "Ubiquitous",
        meaning: "موجود في كل مكان",
        type: "صفة",
        phonetic: "/juːˈbɪk.wɪ.təs/",
        example: "Smartphones have become ubiquitous in modern society. (أصبحت الهواتف الذكية موجودة في كل مكان في المجتمع الحديث.)"
    },
    {
        word: "Vicarious",
        meaning: "بالنيابة، غير مباشر",
        type: "صفة",
        phonetic: "/vɪˈkeə.ri.əs/",
        example: "She lived vicariously through her daughter's adventures. (عاشت بشكل غير مباشر من خلال مغامرات ابنتها.)"
    },
    {
        word: "Whimsical",
        meaning: "غريب الأطوار، خيالي",
        type: "صفة",
        phonetic: "/ˈwɪm.zɪ.kəl/",
        example: "The author has a whimsical writing style. (الكاتب لديه أسلوب كتابة خيالي.)"
    },
    {
        word: "Xenial",
        meaning: "مضياف، ودود للغرباء",
        type: "صفة",
        phonetic: "/ˈziː.ni.əl/",
        example: "The xenial host made all guests feel welcome. (المضيف المضياف جعل جميع الضيوف يشعرون بالترحيب.)"
    },
    {
        word: "Yearn",
        meaning: "يتوق، يشتهي",
        type: "فعل",
        phonetic: "/jɜːn/",
        example: "She yearned for a peaceful life in the countryside. (توقت إلى حياة هادئة في الريف.)"
    },
    {
        word: "Zealous",
        meaning: "متحمس، غيور",
        type: "صفة",
        phonetic: "/ˈzel.əs/",
        example: "He is a zealous supporter of environmental causes. (هو مؤيد متحمس لقضايا البيئة.)"
    },
    {
        word: "Abundant",
        meaning: "وفير، غزير",
        type: "صفة",
        phonetic: "/əˈbʌn.dənt/",
        example: "The region has abundant natural resources. (المنطقة لديها موارد طبيعية وفيرة.)"
    },
    {
        word: "Belligerent",
        meaning: "عدواني، محارب",
        type: "صفة",
        phonetic: "/bəˈlɪdʒ.ər.ənt/",
        example: "The belligerent nation threatened its neighbors. (الدولة العدوانية هددت جيرانها.)"
    },
    {
        word: "Candid",
        meaning: "صريح، صادق",
        type: "صفة",
        phonetic: "/ˈkæn.dɪd/",
        example: "I appreciate your candid feedback. (أقدر ملاحظاتك الصريحة.)"
    },
    {
        word: "Dexterity",
        meaning: "براعة، مهارة يدوية",
        type: "اسم",
        phonetic: "/dekˈster.ə.ti/",
        example: "The surgeon's dexterity saved the patient's life. (براعة الجراح أنقذت حياة المريض.)"
    },
    {
        word: "Eclectic",
        meaning: "منتقى من مصادر متنوعة",
        type: "صفة",
        phonetic: "/ekˈlek.tɪk/",
        example: "She has an eclectic taste in music. (لديها ذوق انتقائي في الموسيقى.)"
    },
    {
        word: "Forthright",
        meaning: "صريح، مباشر",
        type: "صفة",
        phonetic: "/ˈfɔːθ.raɪt/",
        example: "His forthright manner sometimes offends people. (أسلوبه المباشر يزعج الناس أحيانًا.)"
    },
    {
        word: "Garrulous",
        meaning: "ثرثار، كثير الكلام",
        type: "صفة",
        phonetic: "/ˈɡær.əl.əs/",
        example: "The garrulous taxi driver talked throughout the journey. (سائق التاكسي الثرثار تحدث طوال الرحلة.)"
    },
    {
        word: "Humility",
        meaning: "تواضع",
        type: "اسم",
        phonetic: "/hjuːˈmɪl.ə.ti/",
        example: "Despite his success, he maintained his humility. (على الرغم من نجاحه، حافظ على تواضعه.)"
    },
    {
        word: "Inquisitive",
        meaning: "فضولي، محب للاستطلاع",
        type: "صفة",
        phonetic: "/ɪnˈkwɪz.ə.tɪv/",
        example: "The inquisitive child asked many questions. (الطفل الفضولي سأل العديد من الأسئلة.)"
    },
    {
        word: "Jubilant",
        meaning: "مبتهج، فرح",
        type: "صفة",
        phonetic: "/ˈdʒuː.bɪ.lənt/",
        example: "The team was jubilant after winning the championship. (كان الفريق مبتهجًا بعد الفوز بالبطولة.)"
    },
    {
        word: "Keen",
        meaning: "حاد، متحمس",
        type: "صفة",
        phonetic: "/kiːn/",
        example: "She has a keen interest in astronomy. (لديها اهتمام حاد بعلم الفلك.)"
    },
    {
        word: "Lethargic",
        meaning: "خامل، كسول",
        type: "صفة",
        phonetic: "/ləˈθɑː.dʒɪk/",
        example: "The hot weather made everyone feel lethargic. (جعل الطقس الحار الجميع يشعرون بالخمول.)"
    },
    {
        word: "Mundane",
        meaning: "عادي، ممل",
        type: "صفة",
        phonetic: "/mʌnˈdeɪn/",
        example: "He wanted to escape his mundane routine. (أراد الهروب من روتينه الممل.)"
    },
    {
        word: "Nimble",
        meaning: "خفيف الحركة، سريع",
        type: "صفة",
        phonetic: "/ˈnɪm.bəl/",
        example: "The nimble gymnast performed amazing flips. (نفذت لاعبة الجمباز الخفيفة الحركة تقلبات مذهلة.)"
    },
    {
        word: "Ostentatious",
        meaning: "متباه، متظاهر بالثروة",
        type: "صفة",
        phonetic: "/ˌɒs.tenˈteɪ.ʃəs/",
        example: "The ostentatious display of wealth made people uncomfortable. (العرض المتباهي للثروة جعل الناس غير مرتاحين.)"
    },
    {
        word: "Proficient",
        meaning: "ماهر، بارع",
        type: "صفة",
        phonetic: "/prəˈfɪʃ.ənt/",
        example: "She is proficient in three languages. (هي بارعة في ثلاث لغات.)"
    },
    {
        word: "Quandary",
        meaning: "حيرة، موقف صعب",
        type: "اسم",
        phonetic: "/ˈkwɒn.dər.i/",
        example: "He was in a quandary about which job offer to accept. (كان في حيرة بشأن أي عرض عمل يقبل.)"
    },
    {
        word: "Reticent",
        meaning: "متحفظ، متردد في الكلام",
        type: "صفة",
        phonetic: "/ˈret.ɪ.sənt/",
        example: "She is reticent about her personal life. (هي متحفظة بشأن حياتها الشخصية.)"
    },
    {
        word: "Sagacious",
        meaning: "حكيم، ذكي",
        type: "صفة",
        phonetic: "/səˈɡeɪ.ʃəs/",
        example: "The sagacious leader made wise decisions. (اتخذ القائد الحكيم قرارات حكيمة.)"
    },
    {
        word: "Tenacious",
        meaning: "عنيد، متمسك",
        type: "صفة",
        phonetic: "/təˈneɪ.ʃəs/",
        example: "Her tenacious attitude helped her overcome obstacles. (ساعدها موقفها العنيد في التغلب على العقبات.)"
    },
    {
        word: "Uncanny",
        meaning: "غريب، غير مألوف",
        type: "صفة",
        phonetic: "/ʌnˈkæn.i/",
        example: "The resemblance between the twins was uncanny. (كان التشابه بين التوأمين غريبًا.)"
    },
    {
        word: "Vindicate",
        meaning: "برر، دافع",
        type: "فعل",
        phonetic: "/ˈvɪn.dɪ.keɪt/",
        example: "The new evidence vindicated the accused man. (الدليل الجديد برر الرجل المتهم.)"
    },
    {
        word: "Wistful",
        meaning: "حزين، متأمل",
        type: "صفة",
        phonetic: "/ˈwɪst.fəl/",
        example: "She had a wistful look as she remembered her youth. (كان لديها نظرة حزينة وهي تتذكر شبابها.)"
    },
    {
        word: "Xenophobia",
        meaning: "كراهية الأجانب",
        type: "اسم",
        phonetic: "/ˌzen.əˈfəʊ.bi.ə/",
        example: "Xenophobia is a serious problem in some societies. (كراهية الأجانب مشكلة خطيرة في بعض المجتمعات.)"
    },
    {
        word: "Yield",
        meaning: "ينتج، يستسلم",
        type: "فعل",
        phonetic: "/jiːld/",
        example: "The farm yields a good harvest every year. (تنتج المزرعة حصادًا جيدًا كل عام.)"
    },
    {
        word: "Zest",
        meaning: "حماس، نكهة",
        type: "اسم",
        phonetic: "/zest/",
        example: "He approached every task with zest. (اقترب من كل مهمة بحماس.)"
    },
    {
        word: "Accolade",
        meaning: "تكريم، جائزة",
        type: "اسم",
        phonetic: "/ˈæk.ə.leɪd/",
        example: "She received many accolades for her charitable work. (تلقت العديد من التكريمات لعملها الخيري.)"
    },
    {
        word: "Benevolence",
        meaning: "إحسان، كرم",
        type: "اسم",
        phonetic: "/bəˈnev.əl.əns/",
        example: "The foundation was established through his benevolence. (تم تأسيس المؤسسة من خلال إحسانه.)"
    },
    {
        word: "Cacophony",
        meaning: "ضجيج، أصوات متنافرة",
        type: "اسم",
        phonetic: "/kəˈkɒf.ə.ni/",
        example: "The cacophony of the city streets was overwhelming. (كان ضجيج شوارع المدينة ساحقًا.)"
    },
    {
        word: "Dichotomy",
        meaning: "انقسام، ثنائية",
        type: "اسم",
        phonetic: "/daɪˈkɒt.ə.mi/",
        example: "There is a dichotomy between theory and practice. (هناك انقسام بين النظرية والتطبيق.)"
    },
    {
        word: "Epiphany",
        meaning: "استبصار، اكتشاف مفاجئ",
        type: "اسم",
        phonetic: "/ɪˈpɪf.ə.ni/",
        example: "He had an epiphany that changed his life. (كان لديه استبصار غير حياته.)"
    },
    {
        word: "Facetious",
        meaning: "مازح، غير جدي",
        type: "صفة",
        phonetic: "/fəˈsiː.ʃəs/",
        example: "He was being facetious when he said he could fly. (كان يمزح عندما قال أنه يستطيع الطيران.)"
    },
    {
        word: "Gratitude",
        meaning: "امتنان، شكر",
        type: "اسم",
        phonetic: "/ˈɡræt.ɪ.tjuːd/",
        example: "I express my gratitude for your help. (أعرب عن امتناني لمساعدتك.)"
    }
];

// البيانات المحفوظة
let userData = {
    learnedWords: 7,
    correctAnswers: 0,
    totalQuizzes: 0,
    streakDays: 1,
    savedSentences: [],
    calendar: {},
    challengeStartDate: null,
    challengeDay: 1
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تعيين التاريخ الحالي
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = now.toLocaleDateString('ar-AR', options);
    
    const monthOptions = { month: 'long', year: 'numeric' };
    document.getElementById('current-month').textContent = now.toLocaleDateString('ar-AR', monthOptions);
    
    // تحميل البيانات المحفوظة
    loadUserData();
    
    // عرض كلمة اليوم
    displayTodayWord();
    
    // إنشاء تقويم التحدي
    generateCalendar();
    
    // عرض الجمَل المحفوظة
    displaySavedSentences();
    
    // تحديث الإحصائيات
    updateStats();
    
    // إعداد الأحداث
    setupEventListeners();
});

// تحميل بيانات المستخدم
function loadUserData() {
    const savedData = localStorage.getItem('englishLearnerData');
    if (savedData) {
        userData = JSON.parse(savedData);
    } else {
        // بيانات أولية
        userData.savedSentences = [
            "Perseverance is the key to achieving your goals.",
            "We should always show perseverance in difficult situations."
        ];
        
        // تعيين تاريخ بداية التحدي
        userData.challengeStartDate = new Date().toISOString();
        userData.challengeDay = 1;
        
        saveUserData();
    }
}

// حفظ بيانات المستخدم
function saveUserData() {
    localStorage.setItem('englishLearnerData', JSON.stringify(userData));
}

// حساب اليوم الحالي من التحدي
function getChallengeDay() {
    if (!userData.challengeStartDate) {
        userData.challengeStartDate = new Date().toISOString();
        userData.challengeDay = 1;
        saveUserData();
        return 1;
    }
    
    const startDate = new Date(userData.challengeStartDate);
    const today = new Date();
    
    // حساب الفرق بالأيام
    const diffTime = today - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    // اليوم الحالي من التحدي (1 إلى 60)
    userData.challengeDay = Math.min(Math.max(diffDays, 1), 60);
    saveUserData();
    
    return userData.challengeDay;
}

// تحديث شريط تقدم التحدي
function updateChallengeProgress() {
    const challengeDay = getChallengeDay();
    const progressPercent = (challengeDay / 60) * 100;
    
    // تحديث شريط التقدم
    const progressFillEl = document.getElementById('challenge-progress-fill');
    if (progressFillEl) {
        progressFillEl.style.width = `${progressPercent}%`;
    }
    
    // تحديث نص التقدم
    const progressTextEl = document.getElementById('challenge-progress-text');
    if (progressTextEl) {
        progressTextEl.textContent = `اليوم ${challengeDay} من 60`;
    }
    
    // تحديث يوم التحدي الحالي
    const challengeDayEl = document.getElementById('current-challenge-day');
    if (challengeDayEl) {
        challengeDayEl.textContent = challengeDay;
    }
}

// عرض كلمة اليوم بناءً على يوم التحدي
function displayTodayWord() {
    const challengeDay = getChallengeDay();
    const wordIndex = (challengeDay - 1) % wordsDatabase.length;
    const todayWord = wordsDatabase[wordIndex];
    
    document.getElementById('today-word').textContent = todayWord.word;
    document.getElementById('word-meaning').textContent = todayWord.meaning;
    document.getElementById('word-type').textContent = todayWord.type;
    document.getElementById('word-example').textContent = todayWord.example;
    document.querySelector('.phonetic').textContent = todayWord.phonetic;
    document.getElementById('quiz-word').textContent = todayWord.word;
    
    // تحديث شريط تقدم التحدي
    updateChallengeProgress();
    
    // إنشاء خيارات عشوائية للاختبار
    createQuizOptions(todayWord);
}

// إنشاء خيارات الاختبار
function createQuizOptions(correctWord) {
    const optionsContainer = document.querySelector('.options');
    optionsContainer.innerHTML = '';
    
    // إنشاء مصفوفة من المعاني (الصحيح + 3 عشوائية)
    const allMeanings = wordsDatabase.map(word => word.meaning);
    const wrongMeanings = allMeanings.filter(meaning => meaning !== correctWord.meaning);
    
    // اختيار 3 معاني خاطئة عشوائياً
    const shuffledWrongMeanings = wrongMeanings.sort(() => 0.5 - Math.random()).slice(0, 3);
    
    // إضافة المعنى الصحيح
    const allOptions = [correctWord.meaning, ...shuffledWrongMeanings];
    
    // خلط الخيارات
    const shuffledOptions = allOptions.sort(() => 0.5 - Math.random());
    
    // إنشاء أزرار الخيارات
    shuffledOptions.forEach(meaning => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = meaning;
        button.dataset.correct = (meaning === correctWord.meaning).toString();
        optionsContainer.appendChild(button);
    });
    
    // إخفاء قسم التغذية الراجعة
    document.querySelector('.feedback').style.display = 'none';
    
    // إعادة تعيين تنسيق الخيارات
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.remove('correct', 'wrong');
        option.disabled = false;
    });
}

// إنشاء تقويم التحدي
function generateCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    const challengeDay = getChallengeDay();
    
    // إضافة 60 يومًا للتحدي
    for (let i = 1; i <= 60; i++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'day-cell';
        dayCell.textContent = i;
        
        if (i < challengeDay) {
            // الأيام المكتملة
            dayCell.classList.add('learned');
            dayCell.title = `اليوم ${i}: مكتمل`;
        } else if (i === challengeDay) {
            // اليوم الحالي
            dayCell.classList.add('practice');
            dayCell.innerHTML = `${i}<br><span class="today-indicator">اليوم</span>`;
            dayCell.title = `اليوم ${i}: جاري التعلم`;
        } else {
            // الأيام المستقبلية
            dayCell.classList.add('empty');
            dayCell.title = `اليوم ${i}: قادم`;
        }
        
        calendarGrid.appendChild(dayCell);
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // زر النطق
    document.getElementById('pronounce-btn').addEventListener('click', function() {
        const word = document.getElementById('today-word').textContent;
        speakWord(word);
    });
    
    // خيارات الاختبار
    document.querySelector('.options').addEventListener('click', function(e) {
        if (e.target.classList.contains('option')) {
            handleAnswerSelection(e.target);
        }
    });
    
    // زر السؤال التالي
    document.getElementById('next-quiz-btn').addEventListener('click', function() {
        // اختيار كلمة عشوائية للاختبار التالي
        const randomIndex = Math.floor(Math.random() * wordsDatabase.length);
        const nextWord = wordsDatabase[randomIndex];
        
        document.getElementById('quiz-word').textContent = nextWord.word;
        createQuizOptions(nextWord);
    });
    
    // إضافة جملة جديدة
    document.getElementById('submit-sentence').addEventListener('click', addNewSentence);
    document.getElementById('sentence-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addNewSentence();
        }
    });
}

// التعامل مع اختيار إجابة
function handleAnswerSelection(selectedOption) {
    const isCorrect = selectedOption.dataset.correct === 'true';
    const feedbackDiv = document.querySelector('.feedback');
    const feedbackText = document.getElementById('feedback-text');
    const allOptions = document.querySelectorAll('.option');
    
    // تعطيل جميع الخيارات
    allOptions.forEach(option => option.disabled = true);
    
    // تلوين الخيارات
    allOptions.forEach(option => {
        if (option.dataset.correct === 'true') {
            option.classList.add('correct');
        } else if (option === selectedOption && !isCorrect) {
            option.classList.add('wrong');
        }
    });
    
    // عرض التغذية الراجعة
    if (isCorrect) {
        feedbackText.textContent = "إجابة صحيحة! أحسنت!";
        feedbackText.style.color = "#27ae60";
        userData.correctAnswers++;
    } else {
        feedbackText.textContent = "إجابة خاطئة. حاول مرة أخرى في السؤال القادم!";
        feedbackText.style.color = "#e74c3c";
    }
    
    feedbackDiv.style.display = 'block';
    userData.totalQuizzes++;
    userData.learnedWords = Math.min(userData.learnedWords + 1, wordsDatabase.length);
    
    // تحديث الإحصائيات
    updateStats();
    saveUserData();
}

// نطق الكلمة
function speakWord(word) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
    } else {
        alert("عذراً، متصفحك لا يدعم ميزة النطق. حاول استخدام Chrome أو Edge.");
    }
}

// إضافة جملة جديدة
function addNewSentence() {
    const sentenceInput = document.getElementById('sentence-input');
    const sentence = sentenceInput.value.trim();
    
    if (sentence === '') {
        alert("الرجاء كتابة جملة قبل الإضافة");
        return;
    }
    
    // إضافة الجملة إلى القائمة
    userData.savedSentences.push(sentence);
    saveUserData();
    displaySavedSentences();
    
    // تفريغ حقل الإدخال
    sentenceInput.value = '';
    
    // تحديث الإحصائيات
    userData.streakDays++;
    updateStats();
    saveUserData();
}

// عرض الجمَل المحفوظة
function displaySavedSentences() {
    const sentencesList = document.getElementById('sentences-list');
    sentencesList.innerHTML = '';
    
    userData.savedSentences.forEach((sentence, index) => {
        const li = document.createElement('li');
        li.textContent = sentence;
        
        // زر حذف الجملة
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-sentence';
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.addEventListener('click', function() {
            userData.savedSentences.splice(index, 1);
            saveUserData();
            displaySavedSentences();
        });
        
        li.appendChild(deleteBtn);
        sentencesList.appendChild(li);
    });
}

// تحديث الإحصائيات
function updateStats() {
    document.getElementById('learned-words').textContent = userData.learnedWords;
    
    const correctPercentage = userData.totalQuizzes > 0 
        ? Math.round((userData.correctAnswers / userData.totalQuizzes) * 100) 
        : 0;
    document.getElementById('correct-answers').textContent = `${correctPercentage}%`;
    
    document.getElementById('streak-days').textContent = userData.streakDays;
    document.getElementById('score').textContent = userData.correctAnswers * 10;
}