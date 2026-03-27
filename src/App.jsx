import { useState, useEffect, useCallback, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   DATA — 99 Names from mawdoo3.com
═══════════════════════════════════════════════════════════════ */
const NAMES = [
  { id:1,  name:"الرَّحْمَن",    meaning:"الاسم الذي يدلّ على شمول رحمته كافّة خَلقه؛ بأن خلقهم ورزقهم، وهو اسم يختص به الله -تعالى- ولا يجوز أن يُطلَق على أحد غيره" },
  { id:2,  name:"الرَّحِيم",    meaning:"الاسم الذي يدلّ على رحمة الله الخاصة بعباده المؤمنين، وهي رحمة يَختصّ بها المؤمنين في الآخرة" },
  { id:3,  name:"الْمَلِك",     meaning:"المالك لجميع الأشياء، القاهر لكل شيء، الغنيّ عن كل شيء، المفتقَر إليه كلّ شيء" },
  { id:4,  name:"الْقُدُّوس",   meaning:"المنزَّه عن كلّ نقص وعيب، المُقدَّس الذي تُقدِّسه الملائكة" },
  { id:5,  name:"السَّلَام",    meaning:"السالم من كل نقص وآفة وعيب، الذي سَلِم خلقه من ظلمه" },
  { id:6,  name:"الْمُؤْمِن",   meaning:"الذي أمَّن أولياءه من عذابه، وصدَّق عباده المؤمنين في إيمانهم، وشهد لهم بالتوحيد" },
  { id:7,  name:"الْمُهَيْمِن", meaning:"الرقيب الحافظ لكل شيء، المُطَّلع على كل شيء" },
  { id:8,  name:"الْعَزِيز",    meaning:"الغالب الذي لا يُغلَب، القويّ الشديد الذي لا يُوجَد مثله" },
  { id:9,  name:"الْجَبَّار",   meaning:"الذي جبَر خَلقه على ما أراد من أمره ونهيه، العالي على خَلقه، القاهر لهم" },
  { id:10, name:"الْمُتَكَبِّر",meaning:"المتعالي عن صفات الخَلق، الذي يرى كل ما عداه حقيراً" },
  { id:11, name:"الْخَالِق",    meaning:"المُوجِد للأشياء من العدم، المُقدِّر لها، والمُبدِع لها على غير مثال سابق" },
  { id:12, name:"الْبَارِئ",    meaning:"الذي خلَق الخَلق بريئاً من التفاوت والاختلال ومُطابِقاً للحكمة" },
  { id:13, name:"الْمُصَوِّر",  meaning:"الذي يُصوِّر الأشياء كيف يشاء، فيُعطي كلّ خَلق صورته التي تميّزه" },
  { id:14, name:"الْغَفَّار",   meaning:"الذي يَغفر ذنوب عباده مرةً بعد مرة، لا يَنقطع مَدَدُه بالمغفرة" },
  { id:15, name:"الْقَهَّار",   meaning:"الغالب الذي قَهَر الجبابرة وقهر كلّ شيء، وخضع له كلّ شيء" },
  { id:16, name:"الْوَهَّاب",   meaning:"الذي يَهَب عطاياه لعباده من غير استحقاق منهم، الكثير العطاء والمواهب" },
  { id:17, name:"الرَّزَّاق",   meaning:"الذي يَرزق الخَلق كلَّهم بما يُقيم أبدانهم ويُصلح معايشهم ويُديم حياتهم" },
  { id:18, name:"الْفَتَّاح",   meaning:"الذي يَفتح أبواب الرحمة والرزق لعباده، الحاكم بين عباده بالحقّ" },
  { id:19, name:"الْعَلِيم",    meaning:"الذي أحاط علمه بجميع الأشياء ظاهرها وباطنها، دقيقها وجليلها" },
  { id:20, name:"الْقَابِض",    meaning:"الذي يَقبض الأرواح عند الوفاة، ويَقبض الرزق عن العباد بحكمته" },
  { id:21, name:"الْبَاسِط",    meaning:"الذي يَبسط الرزق لمن يشاء من عباده، ويَبسط الرحمة لمن يستحقّها" },
  { id:22, name:"الْخَافِض",    meaning:"الذي يَخفض الجبّارين والمتكبّرين والطغاة بالإذلال والعقوبة" },
  { id:23, name:"الرَّافِع",    meaning:"الذي يَرفع أولياءه بالطاعة والإيمان، ويَرفع درجاتهم في الجنة" },
  { id:24, name:"الْمُعِز",     meaning:"الذي يُعزّ من يشاء من عباده بطاعته، الذي يُعطي العزّة لمن يشاء" },
  { id:25, name:"الْمُذِل",     meaning:"الذي يُذلّ من يشاء ممن كفر به وعصاه" },
  { id:26, name:"السَّمِيع",    meaning:"الذي يَسمع جميع الأصوات خَفيَّها وجليَّها، سرَّها وعلنَها" },
  { id:27, name:"الْبَصِير",    meaning:"الذي يَرى ويُبصر كل شيء، لا تَخفى عليه خافية" },
  { id:28, name:"الْحَكَم",     meaning:"الذي يَحكم بين عباده بعدله وقسطه، الفاصل بين الحقّ والباطل" },
  { id:29, name:"الْعَدْل",     meaning:"الذي يَعدل في حُكمه بين عباده، المُنزَّه عن الظلم والجَور" },
  { id:30, name:"اللَّطِيف",    meaning:"العالم بدقائق الأمور وخفاياها، الذي يُوصل البرّ والرزق والخير للعباد بطرق خَفيّة" },
  { id:31, name:"الْخَبِير",    meaning:"العالم بخفايا الأمور وبواطنها، الذي لا تَخفى عليه خافية في الأرض ولا في السماء" },
  { id:32, name:"الْحَلِيم",    meaning:"الذي لا يَعجَل بالعقوبة على العصاة، يُمهل ولا يُهمل، يَعفو ويَصفح" },
  { id:33, name:"الْعَظِيم",    meaning:"الذي له العظمة الكاملة في ذاته وصفاته وأفعاله، الذي تَخضع له الرقاب" },
  { id:34, name:"الْغَفُور",    meaning:"الذي يَغفر الذنوب والسيئات لمن يشاء من عباده التائبين" },
  { id:35, name:"الشَّكُور",    meaning:"الذي يَشكر لعباده قليل أعمالهم فيُضاعف لهم الأجر والثواب" },
  { id:36, name:"الْعَلِي",     meaning:"المتعالي على خَلقه بذاته وقدرته وقهره، العالي فوق كل شيء" },
  { id:37, name:"الْكَبِير",    meaning:"الذي له الكبرياء في ذاته وصفاته، المتعالي عن مشابهة المخلوقين" },
  { id:38, name:"الْحَفِيظ",    meaning:"الذي يَحفظ كل شيء بعلمه وقدرته، ويَحفظ أولياءه من المهالك" },
  { id:39, name:"الْمُقِيت",    meaning:"الذي يُقيت المخلوقات ويَرزقها ويَحفظها، المُقتدر على كل شيء" },
  { id:40, name:"الْحَسِيب",    meaning:"الذي يُحاسب عباده على جميع أعمالهم ولا يُفرِّط منها شيئاً" },
  { id:41, name:"الْجَلِيل",    meaning:"العظيم في صفاته، المتصف بصفات الجلال والعظمة والكبرياء" },
  { id:42, name:"الْكَرِيم",    meaning:"الكثير الخير والعطاء، الذي يَجود بنعمه على عباده من غير استحقاق" },
  { id:43, name:"الرَّقِيب",    meaning:"المُطَّلع على أعمال العباد وأقوالهم وأفعالهم ونيّاتهم في جميع الأوقات" },
  { id:44, name:"الْمُجِيب",    meaning:"الذي يُجيب دعاء من يَدعوه ويَستجيب لمن يَسأله" },
  { id:45, name:"الْوَاسِع",    meaning:"الذي وَسِع علمه وغناه ورحمته وكرمه وعطاؤه كل شيء" },
  { id:46, name:"الْحَكِيم",    meaning:"الذي يَضع الأشياء في مواضعها اللائقة بها، الحاكم بالعدل والحقّ" },
  { id:47, name:"الْوَدُود",    meaning:"الذي يُحبّ أولياءه ويَودّهم، الذي يَتحبَّب إلى عباده بإسباغ النعم" },
  { id:48, name:"الْمَجِيد",    meaning:"العظيم الشأن، الرفيع القدر، الواسع الكرم والإحسان" },
  { id:49, name:"الْبَاعِث",    meaning:"الذي يَبعث الخَلق يوم القيامة للحساب والجزاء" },
  { id:50, name:"الشَّهِيد",    meaning:"الذي يَشهد على أعمال عباده ويَطَّلع على جميع أحوالهم" },
  { id:51, name:"الْحَق",       meaning:"الثابت بذاته المُثبِت لغيره، الموجود بالفعل وجوداً حقيقياً" },
  { id:52, name:"الْوَكِيل",    meaning:"الذي تُفوَّض إليه الأمور ويَتولّى الكفاية، الكافي لمن تَوكَّل عليه" },
  { id:53, name:"الْقَوِي",     meaning:"الذي له القوة الكاملة التامة، الذي لا تَصدر عنه ضعف ولا عجز" },
  { id:54, name:"الْمَتِين",    meaning:"الشديد القوة الذي لا يَلحقه وَهَن ولا تَعب ولا ضعف" },
  { id:55, name:"الْوَلِي",     meaning:"الناصر لأوليائه، المتولّي لأمور الخَلق، المُحبّ للمؤمنين" },
  { id:56, name:"الْحَمِيد",    meaning:"المحمود في ذاته وصفاته وأفعاله، المستحقّ للحمد والثناء" },
  { id:57, name:"الْمُحْصِي",   meaning:"الذي أحصى كل شيء بعلمه، المُحيط بجميع المعلومات" },
  { id:58, name:"الْمُبْدِئ",   meaning:"الذي أبدع الخَلق وأوجده على غير مثال سابق" },
  { id:59, name:"الْمُعِيد",    meaning:"الذي يُعيد الخَلق بعد فنائه يوم القيامة" },
  { id:60, name:"الْمُحْيِي",   meaning:"الذي يُحيي الخَلق ويَمنحهم الحياة بعد الموت" },
  { id:61, name:"الْمُمِيت",    meaning:"الذي يَقبض الأرواح ويُوجِد الموت في من يشاء من خَلقه" },
  { id:62, name:"الْحَي",       meaning:"الدائم الحياة الذي لا يَموت أبداً، الحياة الكاملة التي لا تَشوبها آفة" },
  { id:63, name:"الْقَيُّوم",   meaning:"القائم بنفسه الذي لا يَحتاج إلى غيره، الذي يَقوم به كل شيء" },
  { id:64, name:"الْوَاجِد",    meaning:"الغنيّ الذي لا يَفتقر إلى شيء، الذي يَجد ما يشاء متى يشاء" },
  { id:65, name:"الْمَاجِد",    meaning:"العظيم الشأن، الكثير الخير والإحسان، الواسع الكرم والجود" },
  { id:66, name:"الْوَاحِد",    meaning:"المنفرد بالإلهية، المتوحّد في ذاته وصفاته" },
  { id:67, name:"الْأَحَد",     meaning:"المنفرد بالإلهية الذي لا شريك له ولا نظير ولا مثيل" },
  { id:68, name:"الصَّمَد",     meaning:"الذي يُصمَد إليه في الحوائج والملمّات، الكامل في سؤدده" },
  { id:69, name:"الْقَادِر",    meaning:"الذي يَقدر على ما يشاء ولا يَعجز عن شيء أراده" },
  { id:70, name:"الْمُقْتَدِر", meaning:"البالغ كمال القدرة، الذي قدرته شاملة لجميع المخلوقات" },
  { id:71, name:"الْمُقَدِّم",  meaning:"الذي يُقدِّم من يشاء من خَلقه ويَرفع مَن يشاء" },
  { id:72, name:"الْمُؤَخِّر",  meaning:"الذي يُؤخِّر من يشاء ويُخِّر المستحقّ للتأخير في منازل الآخرة" },
  { id:73, name:"الْأَوَّل",    meaning:"الذي ليس قبله شيء، السابق لكل شيء، الأزليّ الذي لا بداية له" },
  { id:74, name:"الْآخِر",      meaning:"الذي ليس بعده شيء، الباقي بعد فناء خَلقه، الأبديّ الذي لا نهاية له" },
  { id:75, name:"الظَّاهِر",    meaning:"الذي ظَهَر وعَلا على كل شيء فوقَه، الغالب القاهر فوق كل شيء" },
  { id:76, name:"الْبَاطِن",    meaning:"الذي بَطَن واحتَجَب عن الأبصار وأدراك العقول كُنهَ ذاته وحقيقته" },
  { id:77, name:"الْوَالِي",    meaning:"المالك المتصرّف في ملكه، المُدبِّر لشؤون خَلقه" },
  { id:78, name:"الْمُتَعَالِ", meaning:"المتنزّه عن صفات النقص، المتعالي على خَلقه بذاته وصفاته" },
  { id:79, name:"الْبَر",       meaning:"الكثير الإحسان والعطاء، المُحسِن إلى عباده بوجوه لا تُحصى" },
  { id:80, name:"التَّوَّاب",   meaning:"الذي يَتوب على عباده ويَقبل توبتهم مرةً بعد مرة" },
  { id:81, name:"الْمُنْتَقِم", meaning:"الذي يَنتقم من أعدائه ويُعاقب من عصاه بالعقوبة اللائقة" },
  { id:82, name:"الْعَفُو",     meaning:"الذي يَعفو عن ذنوب عباده ويَمحو سيئاتهم" },
  { id:83, name:"الرَّؤُوف",    meaning:"البالغ الرحمة الذي تَبلغ رحمته غاية اللطف والشفقة بعباده" },
  { id:84, name:"مَالِكُ الْمُلْك", meaning:"المالك الحقيقي للملك كله، المتصرّف في ملكه كيف يشاء" },
  { id:85, name:"ذُو الْجَلَالِ وَالْإِكْرَام", meaning:"صاحب العظمة والكبرياء والإكرام، الذي يستحقّ أن يُجَلَّ ويُكرَّم" },
  { id:86, name:"الْمُقْسِط",   meaning:"العادل في حُكمه، الذي يُقسط في أحكامه بين عباده" },
  { id:87, name:"الْجَامِع",    meaning:"الذي يَجمع الخَلق ليوم الحساب، الجامع للخير والإحسان" },
  { id:88, name:"الْغَنِي",     meaning:"المُستغني بذاته عن سائر خَلقه، الذي لا يَحتاج إلى شيء" },
  { id:89, name:"الْمُغْنِي",   meaning:"الذي يُغني عباده، يَرفع الفقر والحاجة عمَّن يشاء" },
  { id:90, name:"الْمَانِع",    meaning:"الذي يَمنع من يشاء من عباده مما يضرّه أو يَمنع عنه الرزق بحكمة" },
  { id:91, name:"الضَّار",      meaning:"الذي يَضرّ من يشاء من عباده بعدله وحكمته ويبتليهم" },
  { id:92, name:"النَّافِع",    meaning:"الذي يَنفع من يشاء من خَلقه بفضله وكرمه" },
  { id:93, name:"النُّور",      meaning:"الذي نوَّر السموات والأرض وهَدى الخَلق إلى الحقّ بنوره" },
  { id:94, name:"الْهَادِي",    meaning:"الذي يَهدي الخَلق إلى ما يَنفعهم في دينهم ودنياهم" },
  { id:95, name:"الْبَدِيع",    meaning:"الذي ابتَدَع الخَلق وأوجده على غير مثال سابق بقدرته" },
  { id:96, name:"الْبَاقِي",    meaning:"الدائم الوجود الذي لا يَنتهي وجوده ولا يَفنى" },
  { id:97, name:"الْوَارِث",    meaning:"الذي يَرث الأرض ومن عليها بعد فناء الخَلق" },
  { id:98, name:"الرَّشِيد",    meaning:"الذي أرشَد الخَلق إلى مصالحهم وهَداهم إلى سُبُل الخير" },
  { id:99, name:"الصَّبُور",    meaning:"الذي لا يَعجَل بعقوبة العصاة بل يُمهلهم ليتوبوا" },
];

/* ═══════════════════════════════════════════════════════════════
   STORAGE
═══════════════════════════════════════════════════════════════ */
const SK = "asma99_v3";
const DEFAULT = {
  started: false, current_day: 0, streak_count: 0,
  last_active_date: null, created_at: null,
  dhikr_count: 0, total_dhikr_sessions: 0,
  quiz_results: [], longest_streak: 0,
};
const load = () => { try { const r = localStorage.getItem(SK); return r ? {...DEFAULT,...JSON.parse(r)} : {...DEFAULT}; } catch { return {...DEFAULT}; }};
const save = s => { try { localStorage.setItem(SK, JSON.stringify(s)); } catch {} };
const todayStr = () => new Date().toISOString().slice(0,10);
const daysDiff = d => { if(!d) return Infinity; return Math.round((new Date(todayStr()) - new Date(d)) / 86400000); };
const toAr = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

/* ═══════════════════════════════════════════════════════════════
   QUIZ GENERATOR
═══════════════════════════════════════════════════════════════ */
function genQuiz(upTo) {
  const pool = NAMES.slice(0, upTo);
  const picks = [...pool].sort(() => Math.random()-.5).slice(0,5);
  return picks.map(item => {
    const isMeaning = Math.random() > .5;
    const wrongs = pool.filter(n=>n.id!==item.id).sort(()=>Math.random()-.5).slice(0,3);
    const opts = [item,...wrongs].sort(()=>Math.random()-.5);
    return {
      question: isMeaning ? `ما معنى اسم "${item.name}"؟` : `أيّ اسم يدلّ على: "${item.meaning.slice(0,65)}..."؟`,
      options: opts.map(o => ({ id:o.id, text: isMeaning ? o.meaning.slice(0,75)+"…" : o.name })),
      answer: item.id,
    };
  });
}

/* ═══════════════════════════════════════════════════════════════
   INJECT GLOBAL STYLES
═══════════════════════════════════════════════════════════════ */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Tajawal:wght@300;400;500;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
html,body{width:100%;min-height:100%;-webkit-tap-highlight-color:transparent;}

:root{
  --bg:#f0ebe0;
  --bg2:#e8e1d4;
  --bg-grad:linear-gradient(170deg,#f5f0e6 0%,#ede5d4 60%,#e6ddd0 100%);
  --bg-screen:linear-gradient(160deg,#f0ebe0,#e4dece);
  --card:#fffdf7;
  --card2:#faf6ee;
  --header-bg:rgba(245,240,230,.92);
  --nav-bg:rgba(255,253,247,.95);
  --border:rgba(196,151,58,.12);
  --sage:#6b9e78;
  --sage-l:#d4e8d8;
  --sage-d:#3d6b48;
  --pink:#e8a4b0;
  --pink-l:#fce8ec;
  --blue:#7eb3cc;
  --blue-l:#ddeef6;
  --gold:#c4973a;
  --gold-l:#f5e4b8;
  --text:#2a2018;
  --text2:#5a4e38;
  --text3:#9a8c72;
  --white:#ffffff;
  --shadow:0 4px 24px rgba(60,40,10,.09);
  --shadow-sm:0 2px 10px rgba(60,40,10,.07);
  --r:20px;
  --r-sm:12px;
  --font-name:'Amiri',serif;
  --font-ui:'Tajawal',sans-serif;
}

[data-theme="dark"]{
  --bg:#0f1117;
  --bg2:#161920;
  --bg-grad:linear-gradient(170deg,#0f1117 0%,#141720 60%,#111420 100%);
  --bg-screen:linear-gradient(160deg,#0f1117,#111420);
  --card:#1a1e28;
  --card2:#1e2230;
  --header-bg:rgba(15,17,23,.94);
  --nav-bg:rgba(20,23,32,.96);
  --border:rgba(196,151,58,.18);
  --sage:#7ec48c;
  --sage-l:rgba(107,158,120,.18);
  --sage-d:#a8ddb5;
  --pink:#e8a4b0;
  --pink-l:rgba(232,164,176,.15);
  --blue:#7eb3cc;
  --blue-l:rgba(126,179,204,.15);
  --gold:#d4a84a;
  --gold-l:rgba(212,168,74,.15);
  --text:#f0e8d8;
  --text2:#b8aa90;
  --text3:#7a6e58;
  --white:#ffffff;
  --shadow:0 4px 28px rgba(0,0,0,.45);
  --shadow-sm:0 2px 12px rgba(0,0,0,.3);
}

*, *::before, *::after {
  transition: background-color .35s ease, border-color .35s ease, color .25s ease, box-shadow .35s ease;
}

@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ripple{0%{transform:scale(0);opacity:.6}100%{transform:scale(3);opacity:0}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes bloom{0%{transform:scale(0) rotate(-20deg);opacity:0}60%{transform:scale(1.2) rotate(4deg);opacity:1}100%{transform:scale(1) rotate(0deg);opacity:1}}
@keyframes shimmer{0%{background-position:200% center}100%{background-position:-200% center}}
@keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
@keyframes streakPop{0%{transform:scale(1)}40%{transform:scale(1.3)}100%{transform:scale(1)}}
.page-enter{animation:fadeUp .45s cubic-bezier(.22,1,.36,1) both}
.card-hover{transition:transform .2s,box-shadow .2s !important}
.card-hover:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,.22)}
button{font-family:var(--font-ui);cursor:pointer;border:none;outline:none;}
button:active{transform:scale(.97)!important}
`;
if(!document.getElementById("asma-styles")){
  const el = document.createElement("style");
  el.id="asma-styles"; el.textContent=css;
  document.head.appendChild(el);
}

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [st, setSt]   = useState(load);
  const [page, setPage] = useState("boot");
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [quizDone, setQD] = useState(false);
  const [quizScore, setQS] = useState(0);
  const [dhikrPop, setDhikrPop] = useState(false);
  const [pageKey, setPageKey] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem("asma99_dark") === "1"; } catch { return false; }
  });

  // Apply theme to <html> element so CSS vars cascade everywhere
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    try { localStorage.setItem("asma99_dark", darkMode ? "1" : "0"); } catch {}
  }, [darkMode]);

  const update = useCallback(patch => {
    setSt(prev => { const next = {...prev,...patch}; save(next); return next; });
  }, []);

  const go = useCallback(p => {
    setPage(p);
    setPageKey(k => k+1);
  }, []);

  /* Boot logic */
  useEffect(() => {
    setTimeout(() => {
      const s = load();
      if (!s.started) { setPage("landing"); return; }
      const diff = daysDiff(s.last_active_date);
      if (diff === 0) { boot(s); return; }
      if (diff <= 2) {
        const nd = Math.min(s.current_day + 1, 99);
        const ns = s.streak_count + 1;
        const ls = Math.max(s.longest_streak||0, ns);
        const updated = {...s, current_day:nd, streak_count:ns, longest_streak:ls, last_active_date:todayStr(), dhikr_count:0};
        save(updated); setSt(updated); boot(updated);
      } else {
        const reset = {...DEFAULT, started:true, last_active_date:todayStr(), quiz_results:s.quiz_results, longest_streak:s.longest_streak||0};
        save(reset); setSt(reset); setPage("reset_notice");
      }
    }, 900);
  // eslint-disable-next-line
  }, []);

  function boot(s) {
    if (s.current_day % 7 === 0 && s.current_day > 0) {
      const done = s.quiz_results.some(r => r.quiz_day === s.current_day);
      if (!done) { const q = genQuiz(s.current_day); setQuiz(q); setAnswers({}); setQD(false); setPage("quiz"); return; }
    }
    setPage("home");
  }

  function handleStart() {
    const s = {...DEFAULT, started:true, current_day:1, streak_count:1, longest_streak:1, last_active_date:todayStr(), created_at:todayStr()};
    save(s); setSt(s); go("home");
  }

  function handleAnswer(qi, id) { if(!quizDone) setAnswers(p=>({...p,[qi]:id})); }

  function handleSubmitQuiz() {
    let score = 0;
    quiz.forEach((q,i)=>{ if(answers[i]===q.answer) score++; });
    setQS(score); setQD(true);
    const passed = score >= 3;
    const results = [...st.quiz_results, {quiz_day:st.current_day, score, date:todayStr()}];
    if (passed) {
      update({quiz_results:results});
      setTimeout(() => setPage("quiz_pass"), 400);
    } else {
      const ls = Math.max(st.longest_streak||0, st.streak_count);
      const reset = {...DEFAULT, started:true, last_active_date:todayStr(), quiz_results:results, longest_streak:ls};
      save(reset); setSt(reset); setTimeout(() => setPage("quiz_fail"), 400);
    }
  }

  function handleDhikr() {
    if (st.dhikr_count >= 33) return;
    setDhikrPop(true); setTimeout(()=>setDhikrPop(false),300);
    const newCount = st.dhikr_count + 1;
    const ts = newCount === 33 ? st.total_dhikr_sessions + 1 : st.total_dhikr_sessions;
    update({dhikr_count:newCount, total_dhikr_sessions:ts});
  }

  const name = NAMES[Math.max(0, st.current_day - 1)];

  /* ── Route ── */
  const shared = {st, name, go, update, pageKey, darkMode, setDarkMode};

  if (page==="boot")         return <BootScreen />;
  if (page==="landing")      return <LandingPage onStart={handleStart} />;
  if (page==="reset_notice") return <ResetNotice onOk={()=>setPage("home")} />;
  if (page==="quiz")         return <QuizPage quiz={quiz} answers={answers} quizDone={quizDone} quizScore={quizScore} day={st.current_day} onAnswer={handleAnswer} onSubmit={handleSubmitQuiz} />;
  if (page==="quiz_pass")    return <QuizResult pass score={quizScore} onContinue={()=>go("home")} />;
  if (page==="quiz_fail")    return <QuizResult pass={false} score={quizScore} onContinue={()=>go("home")} />;
  if (page==="home")         return <HomePage {...shared} dhikrPop={dhikrPop} onDhikr={handleDhikr} />;
  if (page==="garden")       return <GardenPage {...shared} />;
  if (page==="names")        return <NamesPage {...shared} />;
  if (page==="stats")        return <StatsPage {...shared} />;
  if (page==="settings")     return <SettingsPage {...shared} onReset={()=>{save({...DEFAULT});setSt({...DEFAULT});go("landing");}} darkMode={darkMode} setDarkMode={setDarkMode} />;
  return null;
}

/* ═══════════════════════════════════════════════════════════════
   BOOT SCREEN
═══════════════════════════════════════════════════════════════ */
function BootScreen() {
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-screen)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:20,fontFamily:"var(--font-name)"}}>
      <div style={{fontSize:64,color:"var(--gold)",animation:"float 3s ease-in-out infinite"}}>☽</div>
      <div style={{display:"flex",gap:8}}>
        {[0,1,2].map(i=><span key={i} style={{width:8,height:8,borderRadius:"50%",background:"var(--gold)",display:"block",animation:`pulse 1.4s ease-in-out ${i*.2}s infinite`}}/>)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   LANDING PAGE
═══════════════════════════════════════════════════════════════ */
function LandingPage({ onStart }) {
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-grad)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 24px",textAlign:"center",direction:"rtl",position:"relative",overflow:"hidden",fontFamily:"var(--font-ui)"}}>
      {/* Bg geometry */}
      <svg style={{position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:.06,pointerEvents:"none"}} viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <pattern id="hex" width="60" height="52" patternUnits="userSpaceOnUse">
          <polygon points="30,2 58,16 58,44 30,58 2,44 2,16" fill="none" stroke="#c4973a" strokeWidth="1"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#hex)"/>
      </svg>

      <div style={{animation:"fadeUp .8s ease both",maxWidth:400,zIndex:1}}>
        <div style={{fontSize:72,marginBottom:8,fontFamily:"var(--font-name)",color:"var(--gold)",animation:"float 4s ease-in-out infinite",lineHeight:1}}>﷽</div>
        <h1 style={{fontFamily:"var(--font-name)",fontSize:36,fontWeight:700,color:"var(--text)",marginBottom:6,lineHeight:1.3}}>أسماء الله الحسنى</h1>
        <p style={{fontSize:18,color:"var(--sage-d)",fontWeight:500,marginBottom:12}}>رحلة روحانية هادئة</p>
        <p style={{fontSize:15,color:"var(--text2)",lineHeight:2,marginBottom:32,maxWidth:320,margin:"0 auto 32px"}}>
          تعرَّف كلّ يوم على اسم من أسماء الله الحسنى ومعناه، وتذوَّق جمال العبودية لله
        </p>
        <button onClick={onStart} style={{...btnStyle("var(--sage)","var(--white)"),fontSize:18,padding:"16px 48px",borderRadius:50,boxShadow:"0 8px 28px rgba(107,158,120,.4)",animation:"fadeUp 1s .2s ease both"}}>
          ابدأ الرحلة ←
        </button>
        <div style={{display:"flex",gap:24,justifyContent:"center",marginTop:32,color:"var(--text3)",fontSize:13,animation:"fadeUp 1s .4s ease both"}}>
          {["٩٩ يوماً","اختبار أسبوعي","ذكر يومي"].map(t=><span key={t} style={{display:"flex",alignItems:"center",gap:4}}>✦ {t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SHELL — nav + layout wrapper
═══════════════════════════════════════════════════════════════ */
function Shell({ children, go, activePage, st, darkMode, setDarkMode }) {
  const navItems = [
    {id:"home",  label:"الرئيسية",       icon:"🏠"},
    {id:"garden",label:"حديقة التقدم",   icon:"🌿"},
    {id:"names", label:"الأسماء السابقة",icon:"📖"},
    {id:"stats", label:"إحصائياتي",      icon:"📊"},
    {id:"settings",label:"الإعدادات",    icon:"⚙️"},
  ];
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-grad)",direction:"rtl",fontFamily:"var(--font-ui)",position:"relative"}}>
      {/* Subtle bg pattern */}
      <svg style={{position:"fixed",top:0,left:0,width:"100%",height:"100%",opacity:.04,pointerEvents:"none",zIndex:0}} viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <pattern id="geo" width="80" height="80" patternUnits="userSpaceOnUse">
          <polygon points="40,4 76,20 76,60 40,76 4,60 4,20" fill="none" stroke="#c4973a" strokeWidth=".8"/>
          <circle cx="40" cy="40" r="12" fill="none" stroke="#c4973a" strokeWidth=".5"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#geo)"/>
      </svg>

      {/* Top bar */}
      <header style={{position:"sticky",top:0,zIndex:100,background:"var(--header-bg)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",borderBottom:"1px solid var(--border)",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{display:"flex",alignItems:"center",gap:5,background:"var(--gold-l)",borderRadius:50,padding:"5px 12px"}}>
            <span style={{fontSize:16}}>🔥</span>
            <span style={{fontWeight:700,color:"var(--gold)",fontSize:14}}>{toAr(st.streak_count)}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:6,background:"var(--sage-l)",borderRadius:50,padding:"5px 12px"}}>
            <span style={{fontSize:12,color:"var(--sage-d)",fontWeight:600}}>{toAr(st.current_day)} / ٩٩</span>
          </div>
        </div>
        <div style={{fontFamily:"var(--font-name)",fontSize:20,color:"var(--gold)",letterSpacing:1}}>أسماء الله</div>
        {/* Dark mode toggle */}
        <button
          onClick={()=>setDarkMode(d=>!d)}
          title={darkMode?"وضع النهار":"الوضع الليلي"}
          style={{width:44,height:26,borderRadius:50,background:darkMode?"var(--gold)":"rgba(0,0,0,.12)",position:"relative",border:"none",cursor:"pointer",flexShrink:0,transition:"background .35s"}}
        >
          <span style={{position:"absolute",top:3,width:20,height:20,borderRadius:"50%",background:"var(--white)",boxShadow:"0 1px 4px rgba(0,0,0,.25)",transition:"left .3s cubic-bezier(.34,1.56,.64,1)",left:darkMode?21:3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11}}>
            {darkMode?"🌙":"☀️"}
          </span>
        </button>
      </header>

      {/* Bottom nav (mobile) */}
      <nav style={{position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:"var(--nav-bg)",backdropFilter:"blur(16px)",borderTop:"1px solid var(--border)",display:"flex",justifyContent:"space-around",padding:"8px 0 max(8px,env(safe-area-inset-bottom))"}}>
        {navItems.slice(0,5).map(item=>(
          <button key={item.id} onClick={()=>go(item.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:"transparent",padding:"4px 8px",flex:1,opacity:activePage===item.id?1:.45,transition:"opacity .2s"}}>
            <span style={{fontSize:20}}>{item.icon}</span>
            <span style={{fontSize:10,color:activePage===item.id?"var(--sage-d)":"var(--text3)",fontWeight:activePage===item.id?700:400}}>{item.label.split(" ")[0]}</span>
          </button>
        ))}
      </nav>

      {/* Content */}
      <main style={{width:"100%",padding:"20px 16px 100px",position:"relative",zIndex:1,boxSizing:"border-box"}}>
        {children}
      </main>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════════ */
function HomePage({ st, name, go, update, pageKey, dhikrPop, onDhikr, darkMode, setDarkMode }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(()=>{ const t=setTimeout(()=>setRevealed(true),100); return()=>clearTimeout(t); },[pageKey]);
  const done33 = st.dhikr_count >= 33;
  const pct = (st.current_day/99*100).toFixed(1);
  const nextQuiz = 7 - ((st.current_day % 7) || 7);

  return (
    <Shell go={go} activePage="home" st={st} darkMode={darkMode} setDarkMode={setDarkMode}>
      {/* Day label */}
      <div style={{textAlign:"center",marginBottom:4,opacity:revealed?1:0,transform:revealed?"translateY(0)":"translateY(16px)",transition:"all .5s ease"}}>
        <span style={{fontSize:13,color:"var(--text3)",letterSpacing:2,fontWeight:500}}>— اليوم {toAr(st.current_day)} —</span>
      </div>

      {/* ── MAIN NAME CARD ── */}
      <div style={{...card,padding:"44px 28px 36px",marginBottom:18,textAlign:"center",position:"relative",overflow:"hidden",opacity:revealed?1:0,transform:revealed?"scale(1)":"scale(.93)",transition:"all .65s cubic-bezier(.34,1.56,.64,1) .05s"}}>
        {/* Decorative radial glow */}
        <div style={{position:"absolute",top:-40,right:-40,width:180,height:180,borderRadius:"50%",background:"radial-gradient(circle, rgba(196,151,58,.12) 0%, transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",bottom:-30,left:-30,width:120,height:120,borderRadius:"50%",background:"radial-gradient(circle, rgba(107,158,120,.1) 0%, transparent 70%)",pointerEvents:"none"}}/>

        <div style={{fontSize:12,color:"var(--gold)",letterSpacing:3,marginBottom:20,fontWeight:600,textTransform:"uppercase"}}>اسم الله</div>
        <div style={{fontFamily:"var(--font-name)",fontSize:58,fontWeight:700,color:"var(--text)",lineHeight:1.2,marginBottom:24,background:"linear-gradient(135deg, var(--text) 30%, var(--gold))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
          {name?.name}
        </div>
        <div style={{width:50,height:2,background:"linear-gradient(90deg,transparent,var(--gold),transparent)",margin:"0 auto 22px",borderRadius:2}}/>
        <p style={{fontSize:15,color:"var(--text2)",lineHeight:2.1,fontFamily:"var(--font-name)",fontStyle:"italic",fontWeight:400}}>
          {name?.meaning}
        </p>
      </div>

      {/* ── DHIKR CARD ── */}
      <div style={{...card,padding:"26px 22px",marginBottom:18,opacity:revealed?1:0,transition:"all .6s ease .18s",transform:revealed?"translateY(0)":"translateY(20px)"}}>
        <div style={{textAlign:"center",fontSize:14,color:"var(--text2)",marginBottom:18,fontWeight:500}}>
          ردِّد اسم <span style={{fontFamily:"var(--font-name)",color:"var(--text)",fontSize:17,fontWeight:700}}>{name?.name}</span> ثلاثاً وثلاثين مرة
        </div>
        {/* Dot grid */}
        <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",marginBottom:20}}>
          {Array.from({length:33}).map((_,i)=>(
            <div key={i} style={{
              width:13,height:13,borderRadius:"50%",
              background:i<st.dhikr_count?"var(--sage)":"rgba(107,158,120,.18)",
              transition:"background .3s, transform .2s",
              transform:i===st.dhikr_count-1&&dhikrPop?"scale(1.5)":"scale(1)",
              boxShadow:i<st.dhikr_count?"0 0 6px rgba(107,158,120,.4)":"none",
            }}/>
          ))}
        </div>
        {/* Count display */}
        <div style={{textAlign:"center",marginBottom:20}}>
          <span style={{fontFamily:"var(--font-name)",fontSize:40,fontWeight:700,color:done33?"var(--sage)":"var(--text)"}}>{toAr(st.dhikr_count)}</span>
          <span style={{fontSize:20,color:"var(--text3)",fontWeight:300}}> / ٣٣</span>
        </div>
        {/* Tap button */}
        {!done33 ? (
          <div style={{display:"flex",justifyContent:"center"}}>
            <button onClick={onDhikr} style={{width:76,height:76,borderRadius:"50%",background:"linear-gradient(135deg,var(--sage),var(--sage-d))",color:"var(--white)",fontSize:30,boxShadow:"0 8px 24px rgba(107,158,120,.45)",transition:"transform .15s",position:"relative",overflow:"hidden",transform:dhikrPop?"scale(.92)":"scale(1)"}}>
              ◉
            </button>
          </div>
        ) : (
          <div style={{textAlign:"center",padding:"12px",background:"var(--sage-l)",borderRadius:12,color:"var(--sage-d)",fontWeight:700,fontSize:15,animation:"bloom .5s ease"}}>
            ✓ أحسنت! أتممت الذكر
          </div>
        )}
      </div>

      {/* ── PROGRESS CARD ── */}
      <div style={{...card,padding:"22px 22px",marginBottom:18,opacity:revealed?1:0,transition:"all .6s ease .28s",transform:revealed?"translateY(0)":"translateY(20px)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <span style={{fontSize:14,color:"var(--text2)",fontWeight:600}}>تقدّمك في الرحلة</span>
          <span style={{fontSize:13,color:"var(--text3)"}}>{toAr(st.current_day)} / ٩٩</span>
        </div>
        <div style={{height:10,background:"rgba(196,151,58,.15)",borderRadius:10,overflow:"hidden",marginBottom:10}}>
          <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,var(--sage),var(--gold))",borderRadius:10,transition:"width 1s cubic-bezier(.34,1.56,.64,1)"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"var(--text3)"}}>
          <span>الاستمرار: {toAr(st.streak_count)} يوم 🔥</span>
          {nextQuiz > 0 && nextQuiz < 7 && <span>اختبار بعد {toAr(nextQuiz)} أيام 📝</span>}
        </div>
      </div>

      {/* Quick nav row */}
      <div style={{display:"flex",gap:10,opacity:revealed?1:0,transition:"all .6s ease .36s"}}>
        {[{id:"garden",icon:"🌿",label:"الحديقة"},{id:"names",icon:"📖",label:"الأسماء"},{id:"stats",icon:"📊",label:"إحصائياتي"}].map(item=>(
          <button key={item.id} onClick={()=>go(item.id)} style={{flex:1,...card,padding:"14px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:6,fontSize:12,color:"var(--text2)",fontWeight:500,transition:"transform .2s, box-shadow .2s"}} className="card-hover">
            <span style={{fontSize:22}}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════════════
   GARDEN PAGE
═══════════════════════════════════════════════════════════════ */
function GardenPage({ st, go, darkMode, setDarkMode }) {
  const d = st.current_day;
  const pct = d / 99;

  // Garden layers visible at different milestones
  const layers = [
    // Sky gradient changes
    { milestone: 0,  label: "البداية",   emoji: "🌱" },
    { milestone: 5,  label: "بزوغ أول",  emoji: "🌸" },
    { milestone: 10, label: "شجرة صغيرة",emoji: "🌳" },
    { milestone: 20, label: "ازدهار",    emoji: "🌺" },
    { milestone: 33, label: "فانوس النور",emoji: "🪔" },
    { milestone: 50, label: "منتصف الرحلة", emoji: "⭐" },
    { milestone: 66, label: "اقتراب",    emoji: "🌙" },
    { milestone: 99, label: "الاكتمال",  emoji: "✨" },
  ];

  const achieved = layers.filter(l => d >= l.milestone);
  const skyColor = d < 10 ? "#e8f4f8" : d < 33 ? "#d4ecd4" : d < 66 ? "#dde8f4" : "#f0e8d8";

  // Place garden elements
  const plantCount = Math.floor(d / 3);
  const flowerCount = Math.floor(d / 7);
  const treeCount = Math.floor(d / 15);
  const starCount = Math.floor(d / 11);

  const elements = [
    ...Array.from({length:Math.min(plantCount,12)}).map((_,i)=>({type:"🌿",x:5+i*8,y:70+((i%3)*6)})),
    ...Array.from({length:Math.min(flowerCount,8)}).map((_,i)=>({type:i%2?"🌸":"🌺",x:10+i*12,y:55+((i%2)*8)})),
    ...Array.from({length:Math.min(treeCount,4)}).map((_,i)=>({type:"🌳",x:15+i*25,y:40+((i%2)*5)})),
    ...Array.from({length:Math.min(starCount,10)}).map((_,i)=>({type:"⭐",x:8+i*9,y:10+((i%4)*8)})),
    ...(d>=33?[{type:"🪔",x:50,y:55}]:[]),
    ...(d>=50?[{type:"🌙",x:80,y:15}]:[]),
    ...(d>=99?[{type:"✨",x:40,y:5},{type:"✨",x:60,y:8}]:[]),
  ];

  return (
    <Shell go={go} activePage="garden" st={st} darkMode={darkMode} setDarkMode={setDarkMode}>
      <div style={{textAlign:"center",marginBottom:20}} className="page-enter">
        <h2 style={{fontFamily:"var(--font-name)",fontSize:28,color:"var(--text)",marginBottom:4}}>حديقة التقدم</h2>
        <p style={{fontSize:14,color:"var(--text3)"}}>{d > 0 ? `رحلتك تزهر يوماً بعد يوم` : "ابدأ رحلتك لتزهر الحديقة"}</p>
      </div>

      {/* Garden canvas */}
      <div style={{...card,padding:0,overflow:"hidden",marginBottom:20,height:260,position:"relative",background:`linear-gradient(180deg, ${skyColor} 0%, #f0ece0 70%, #d8c8a8 100%)`}} className="page-enter">
        {/* Ground */}
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:60,background:"linear-gradient(180deg,transparent,rgba(150,120,70,.25))",borderRadius:"0 0 20px 20px"}}/>
        {/* Sun/Moon */}
        <div style={{position:"absolute",top:16,right:20,fontSize:d>=50?32:28,animation:"float 5s ease-in-out infinite"}}>{d>=66?"🌙":"☀️"}</div>

        {/* Placed elements */}
        {elements.map((el,i)=>(
          <div key={i} style={{position:"absolute",left:`${el.x}%`,top:`${el.y}%`,fontSize:el.type==="🌳"?36:el.type==="⭐"||el.type==="✨"?16:22,animation:`bloom .6s ${i*.05}s ease both, float ${3+i*.3}s ${i*.2}s ease-in-out infinite`,lineHeight:1}}>
            {el.type}
          </div>
        ))}

        {d === 0 && (
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8}}>
            <div style={{fontSize:40,opacity:.3}}>🌱</div>
            <div style={{fontSize:13,color:"var(--text3)",opacity:.6}}>ابدأ رحلتك لتزهر الحديقة</div>
          </div>
        )}
      </div>

      {/* Milestones */}
      <div style={{...card,padding:"20px 18px",marginBottom:16}} className="page-enter">
        <div style={{fontSize:14,color:"var(--text2)",fontWeight:600,marginBottom:14}}>معالم الرحلة</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {layers.map((l,i)=>{
            const done = d >= l.milestone;
            const active = i === achieved.length - 1;
            return (
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",borderRadius:12,background:done?"var(--sage-l)":"rgba(0,0,0,.03)",border:`1px solid ${done?"rgba(107,158,120,.2)":"transparent"}`,transition:"all .3s"}}>
                <span style={{fontSize:22,filter:done?"none":"grayscale(1)",opacity:done?1:.4}}>{l.emoji}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:done?"var(--sage-d)":"var(--text3)"}}>{l.label}</div>
                  <div style={{fontSize:11,color:"var(--text3)"}}>اليوم {toAr(l.milestone)}</div>
                </div>
                {done && <span style={{fontSize:14,color:"var(--sage)"}}>✓</span>}
                {active && !done && <span style={{fontSize:11,color:"var(--gold)",fontWeight:600}}>جارٍ...</span>}
              </div>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAST NAMES PAGE
═══════════════════════════════════════════════════════════════ */
function NamesPage({ st, go, darkMode, setDarkMode }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const unlocked = st.current_day;

  return (
    <Shell go={go} activePage="names" st={st} darkMode={darkMode} setDarkMode={setDarkMode}>
      <div style={{textAlign:"center",marginBottom:20}} className="page-enter">
        <h2 style={{fontFamily:"var(--font-name)",fontSize:28,color:"var(--text)",marginBottom:4}}>الأسماء السابقة</h2>
        <p style={{fontSize:14,color:"var(--text3)"}}>تعلّمت {toAr(unlocked)} اسماً حتى الآن</p>
      </div>

      {/* Search */}
      {unlocked > 3 && (
        <div style={{marginBottom:16,position:"relative"}} className="page-enter">
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن اسم أو معنى..." style={{width:"100%",padding:"12px 16px",borderRadius:50,border:"1px solid rgba(196,151,58,.2)",background:"var(--card)",fontSize:14,fontFamily:"var(--font-ui)",color:"var(--text)",outline:"none",direction:"rtl",boxShadow:"var(--shadow-sm)"}}/>
          {search && <button onClick={()=>setSearch("")} style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",background:"transparent",color:"var(--text3)",fontSize:16}}>✕</button>}
        </div>
      )}

      {/* Grid */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {NAMES.map((n,i)=>{
          const isUnlocked = n.id <= unlocked;
          const isFiltered = search && !(n.name.includes(search)||n.meaning.includes(search));
          if(isFiltered) return null;
          return (
            <div key={n.id} onClick={()=>isUnlocked&&setSelected(n)} style={{...card,padding:"18px 14px",textAlign:"center",opacity:isUnlocked?1:0.45,transition:"opacity .3s, transform .2s, box-shadow .2s",animation:`bloom .4s ${i*.02}s ease both`,cursor:isUnlocked?"pointer":"not-allowed"}} className={isUnlocked?"card-hover":""}>
              <div style={{fontSize:11,color:"var(--text3)",marginBottom:6}}>#{toAr(n.id)}</div>
              {isUnlocked ? (
                <>
                  <div style={{fontFamily:"var(--font-name)",fontSize:22,fontWeight:700,color:"var(--text)",marginBottom:8,lineHeight:1.3}}>{n.name}</div>
                  <div style={{fontSize:11,color:"var(--text3)",lineHeight:1.7}}>{n.meaning.slice(0,60)}…</div>
                </>
              ) : (
                <>
                  <div style={{fontSize:22,marginBottom:8,filter:"blur(4px)",userSelect:"none",fontFamily:"var(--font-name)",color:"var(--text3)"}}>اسم مخفي</div>
                  <div style={{fontSize:18,color:"var(--text3)",opacity:.4}}>🔒</div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Detail modal */}
      {selected && (
        <div onClick={()=>setSelected(null)} style={{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",padding:24,backdropFilter:"blur(4px)"}}>
          <div onClick={e=>e.stopPropagation()} style={{...card,padding:"36px 28px",maxWidth:420,width:"100%",textAlign:"center",position:"relative",animation:"scaleIn .3s ease"}}>
            <button onClick={()=>setSelected(null)} style={{position:"absolute",top:14,left:14,background:"transparent",fontSize:18,color:"var(--text3)",padding:4}}>✕</button>
            <div style={{fontSize:12,color:"var(--text3)",marginBottom:12,letterSpacing:2}}>#{toAr(selected.id)}</div>
            <div style={{fontFamily:"var(--font-name)",fontSize:48,fontWeight:700,color:"var(--text)",lineHeight:1.2,marginBottom:20,background:"linear-gradient(135deg, var(--text) 30%, var(--gold))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
              {selected.name}
            </div>
            <div style={{width:40,height:2,background:"linear-gradient(90deg,transparent,var(--gold),transparent)",margin:"0 auto 20px",borderRadius:2}}/>
            <p style={{fontSize:15,color:"var(--text2)",lineHeight:2.1,fontFamily:"var(--font-name)",fontStyle:"italic"}}>
              {selected.meaning}
            </p>
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STATS PAGE
═══════════════════════════════════════════════════════════════ */
function StatsPage({ st, go, darkMode, setDarkMode }) {
  const quizPassed = st.quiz_results.filter(r=>r.score>=3).length;
  const quizTotal  = st.quiz_results.length;
  const avgScore   = quizTotal > 0 ? (st.quiz_results.reduce((a,r)=>a+r.score,0)/quizTotal).toFixed(1) : 0;

  const stats = [
    { label:"أيام مكتملة",        value:toAr(st.current_day),        icon:"📅", color:"var(--blue-l)",  accent:"var(--blue)" },
    { label:"الأسماء المتعلَّمة",  value:toAr(st.current_day),        icon:"📖", color:"var(--sage-l)",  accent:"var(--sage)" },
    { label:"جلسات ذكر مكتملة",   value:toAr(st.total_dhikr_sessions||0), icon:"🤲", color:"var(--pink-l)",  accent:"var(--pink)" },
    { label:"أطول سلسلة استمرار", value:`${toAr(st.longest_streak||0)} يوم`, icon:"🔥", color:"var(--gold-l)",  accent:"var(--gold)" },
    { label:"اختبارات اجتزتها",   value:`${toAr(quizPassed)} / ${toAr(quizTotal)}`, icon:"✅", color:"var(--sage-l)",  accent:"var(--sage-d)" },
    { label:"متوسط درجات الاختبار",value:toAr(avgScore),             icon:"⭐", color:"var(--gold-l)",  accent:"var(--gold)" },
  ];

  // Mini circular progress
  const r = 38, circ = 2*Math.PI*r;
  const pct = st.current_day/99;

  return (
    <Shell go={go} activePage="stats" st={st} darkMode={darkMode} setDarkMode={setDarkMode}>
      <div style={{textAlign:"center",marginBottom:20}} className="page-enter">
        <h2 style={{fontFamily:"var(--font-name)",fontSize:28,color:"var(--text)",marginBottom:4}}>إحصائياتي</h2>
        <p style={{fontSize:14,color:"var(--text3)"}}>مسيرتك مع أسماء الله الحسنى</p>
      </div>

      {/* Ring progress */}
      <div style={{...card,padding:"28px",textAlign:"center",marginBottom:18,display:"flex",flexDirection:"column",alignItems:"center"}} className="page-enter">
        <svg width={100} height={100} viewBox="0 0 100 100" style={{transform:"rotate(-90deg)"}}>
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(196,151,58,.15)" strokeWidth="9"/>
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--gold)" strokeWidth="9"
            strokeDasharray={circ} strokeDashoffset={circ*(1-pct)} strokeLinecap="round"
            style={{transition:"stroke-dashoffset 1.5s cubic-bezier(.34,1.56,.64,1)"}}/>
        </svg>
        <div style={{marginTop:8,fontFamily:"var(--font-name)",fontSize:32,fontWeight:700,color:"var(--text)"}}>{toAr(st.current_day)}<span style={{fontSize:18,color:"var(--text3)"}}>/٩٩</span></div>
        <div style={{fontSize:13,color:"var(--text3)"}}>من رحلة الأسماء الحسنى</div>
      </div>

      {/* Stat grid */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}} className="page-enter">
        {stats.map((s,i)=>(
          <div key={i} style={{...card,padding:"18px 14px",background:s.color,textAlign:"center",animation:`fadeUp .4s ${i*.06}s ease both`}}>
            <div style={{fontSize:26,marginBottom:6}}>{s.icon}</div>
            <div style={{fontFamily:"var(--font-name)",fontSize:26,fontWeight:700,color:s.accent,lineHeight:1.1}}>{s.value}</div>
            <div style={{fontSize:11,color:"var(--text2)",marginTop:4,lineHeight:1.4}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quiz history */}
      {st.quiz_results.length > 0 && (
        <div style={{...card,padding:"18px 18px"}} className="page-enter">
          <div style={{fontSize:14,color:"var(--text2)",fontWeight:600,marginBottom:12}}>سجل الاختبارات</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {st.quiz_results.slice(-6).reverse().map((r,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",borderRadius:10,background:r.score>=3?"var(--sage-l)":"var(--pink-l)"}}>
                <span style={{fontSize:12,color:"var(--text2)"}}>اليوم {toAr(r.quiz_day)}</span>
                <div style={{display:"flex",gap:4,alignItems:"center"}}>
                  {[0,1,2,3,4].map(j=><span key={j} style={{fontSize:11}}>{j<r.score?"⭐":"☆"}</span>)}
                </div>
                <span style={{fontSize:12,fontWeight:700,color:r.score>=3?"var(--sage-d)":"#c06060"}}>{toAr(r.score)}/٥</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SETTINGS PAGE
═══════════════════════════════════════════════════════════════ */
function SettingsPage({ st, go, onReset, darkMode, setDarkMode }) {
  const [confirm, setConfirm] = useState(false);
  return (
    <Shell go={go} activePage="settings" st={st} darkMode={darkMode} setDarkMode={setDarkMode}>
      <div style={{textAlign:"center",marginBottom:24}} className="page-enter">
        <h2 style={{fontFamily:"var(--font-name)",fontSize:28,color:"var(--text)",marginBottom:4}}>الإعدادات</h2>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:12}} className="page-enter">
        {[
          {icon:"📅",title:"تاريخ البدء",   val: st.created_at ? new Date(st.created_at).toLocaleDateString("ar-SA") : "—"},
          {icon:"🔥",title:"أيام الاستمرار",val: `${toAr(st.streak_count)} يوم`},
          {icon:"📈",title:"أطول سلسلة",    val: `${toAr(st.longest_streak||0)} يوم`},
          {icon:"📖",title:"أسماء مكتملة",  val: toAr(st.current_day)},
        ].map((item,i)=>(
          <div key={i} style={{...card,padding:"16px 18px",display:"flex",alignItems:"center",gap:14}}>
            <span style={{fontSize:22}}>{item.icon}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:13,color:"var(--text3)"}}>{item.title}</div>
              <div style={{fontSize:16,fontWeight:600,color:"var(--text)",fontFamily:"var(--font-name)"}}>{item.val}</div>
            </div>
          </div>
        ))}

        {/* Dark mode toggle row */}
        <div style={{...card,padding:"16px 18px",display:"flex",alignItems:"center",gap:14}}>
          <span style={{fontSize:22}}>{darkMode ? "🌙" : "☀️"}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:13,color:"var(--text3)"}}>المظهر</div>
            <div style={{fontSize:15,fontWeight:600,color:"var(--text)"}}>{darkMode ? "الوضع الليلي" : "الوضع النهاري"}</div>
          </div>
          <button
            onClick={()=>setDarkMode(d=>!d)}
            style={{width:52,height:30,borderRadius:50,background:darkMode?"var(--gold)":"rgba(0,0,0,.15)",position:"relative",border:"none",cursor:"pointer",flexShrink:0,transition:"background .35s"}}
          >
            <span style={{position:"absolute",top:4,width:22,height:22,borderRadius:"50%",background:"white",boxShadow:"0 1px 5px rgba(0,0,0,.3)",transition:"left .3s cubic-bezier(.34,1.56,.64,1)",left:darkMode?26:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>
              {darkMode?"🌙":"☀️"}
            </span>
          </button>
        </div>

        <div style={{...card,padding:"18px",marginTop:8}}>
          <div style={{fontSize:14,color:"var(--text2)",marginBottom:12,fontWeight:500}}>خيارات البيانات</div>
          {!confirm ? (
            <button onClick={()=>setConfirm(true)} style={{...btnStyle("rgba(192,96,96,.12)","#c06060"),width:"100%",padding:"13px",border:"1px solid rgba(192,96,96,.25)"}}>
              🔄 إعادة تعيين التقدم
            </button>
          ) : (
            <div style={{textAlign:"center"}}>
              <p style={{fontSize:13,color:"#c06060",marginBottom:12}}>هل أنت متأكد؟ سيتم حذف كل تقدمك</p>
              <div style={{display:"flex",gap:10}}>
                <button onClick={onReset} style={{...btnStyle("#c06060","white"),flex:1,padding:"11px"}}>نعم، إعادة تعيين</button>
                <button onClick={()=>setConfirm(false)} style={{...btnStyle("var(--sage-l)","var(--sage-d)"),flex:1,padding:"11px"}}>إلغاء</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}

/* ═══════════════════════════════════════════════════════════════
   QUIZ PAGE
═══════════════════════════════════════════════════════════════ */
function QuizPage({ quiz, answers, quizDone, quizScore, day, onAnswer, onSubmit }) {
  const allDone = quiz && Object.keys(answers).length === quiz.length;
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-screen)",direction:"rtl",fontFamily:"var(--font-ui)"}}>
      <div style={{maxWidth:520,margin:"0 auto",padding:"24px 16px 60px"}}>
        {/* Header */}
        <div style={{textAlign:"center",marginBottom:28}} className="page-enter">
          <div style={{display:"inline-block",background:"linear-gradient(135deg,var(--gold),#a8762a)",color:"white",borderRadius:50,padding:"8px 24px",fontSize:13,fontWeight:700,marginBottom:10,letterSpacing:.5}}>
            اختبار اليوم {toAr(day)}
          </div>
          <h2 style={{fontFamily:"var(--font-name)",fontSize:26,color:"var(--text)",marginBottom:4}}>اختبر معلوماتك</h2>
          <p style={{fontSize:13,color:"var(--text3)"}}>أجب عن ٥ أسئلة للمتابعة — تحتاج إلى ٣ إجابات صحيحة على الأقل</p>
        </div>

        {quiz && quiz.map((q,qi)=>(
          <div key={qi} style={{...card,padding:"20px 18px",marginBottom:14,animation:`fadeUp .4s ${qi*.08}s ease both`}}>
            <div style={{fontSize:11,color:"var(--gold)",fontWeight:700,letterSpacing:1,marginBottom:8}}>السؤال {toAr(qi+1)}</div>
            <div style={{fontSize:15,color:"var(--text)",lineHeight:1.8,marginBottom:14,fontFamily:"var(--font-name)"}}>{q.question}</div>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {q.options.map(opt=>{
                const sel = answers[qi]===opt.id;
                const corr = quizDone && opt.id===q.answer;
                const wrong = quizDone && sel && opt.id!==q.answer;
                return (
                  <button key={opt.id} onClick={()=>onAnswer(qi,opt.id)} disabled={quizDone} style={{padding:"12px 14px",borderRadius:12,textAlign:"right",fontSize:13,fontFamily:"var(--font-ui)",lineHeight:1.6,transition:"all .2s",
                    background:corr?"rgba(107,158,120,.2)":wrong?"rgba(192,96,96,.12)":sel?"rgba(196,151,58,.15)":"rgba(0,0,0,.04)",
                    border:`1.5px solid ${corr?"var(--sage)":wrong?"#c06060":sel?"var(--gold)":"rgba(0,0,0,.08)"}`,
                    color:corr?"var(--sage-d)":wrong?"#c06060":sel?"var(--text)":"var(--text2)",
                    fontWeight:sel||corr?600:400,
                  }}>
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {!quizDone && (
          <button onClick={onSubmit} disabled={!allDone} style={{...btnStyle("var(--sage)","white"),width:"100%",padding:"15px",fontSize:16,opacity:allDone?1:.5,marginTop:8}}>
            تحقق من إجاباتي ←
          </button>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   QUIZ RESULT
═══════════════════════════════════════════════════════════════ */
function QuizResult({ pass, score, onContinue }) {
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-screen)",display:"flex",alignItems:"center",justifyContent:"center",direction:"rtl",fontFamily:"var(--font-ui)",padding:24}}>
      <div style={{textAlign:"center",maxWidth:380,animation:"scaleIn .5s ease"}}>
        <div style={{fontSize:80,marginBottom:16,animation:"bloom .6s ease"}}>{pass?"🌟":"🌱"}</div>
        <h2 style={{fontFamily:"var(--font-name)",fontSize:32,fontWeight:700,color:"var(--text)",marginBottom:8}}>
          {pass ? "أحسنت!" : "لا بأس"}
        </h2>
        <div style={{fontSize:20,color:pass?"var(--sage-d)":"var(--text2)",marginBottom:12,fontWeight:600}}>
          {toAr(score)} / ٥ إجابات صحيحة
        </div>
        <p style={{fontSize:15,color:"var(--text2)",lineHeight:2,marginBottom:28,background:"var(--card)",padding:"16px 20px",borderRadius:16,boxShadow:"var(--shadow-sm)"}}>
          {pass ? "اجتزت الاختبار بنجاح! واصل رحلتك المباركة" : "لنبدأ من جديد لتثبيت الأسماء بشكل أفضل"}
        </p>
        <button onClick={onContinue} style={{...btnStyle(pass?"var(--sage)":"var(--gold)","white"),padding:"14px 40px",fontSize:16}}>
          {pass ? "متابعة الرحلة ←" : "ابدأ من جديد ←"}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   RESET NOTICE
═══════════════════════════════════════════════════════════════ */
function ResetNotice({ onOk }) {
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-screen)",display:"flex",alignItems:"center",justifyContent:"center",direction:"rtl",fontFamily:"var(--font-ui)",padding:24}}>
      <div style={{textAlign:"center",maxWidth:340,animation:"scaleIn .5s ease"}}>
        <div style={{fontSize:64,marginBottom:16}}>🌙</div>
        <h2 style={{fontFamily:"var(--font-name)",fontSize:28,color:"var(--text)",marginBottom:8}}>اشتقنا إليك</h2>
        <p style={{fontSize:15,color:"var(--text2)",lineHeight:2,marginBottom:24,background:"var(--card)",padding:"16px",borderRadius:16}}>
          مرّت أكثر من ٤٨ ساعة، سنبدأ رحلة جديدة من أول الأسماء لتثبيتها في قلبك
        </p>
        <button onClick={onOk} style={{...btnStyle("var(--sage)","white"),padding:"14px 36px",fontSize:16}}>
          حسناً، لنبدأ ←
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SHARED HELPERS
═══════════════════════════════════════════════════════════════ */
const card = {
  background:"var(--card)",
  borderRadius:"var(--r)",
  boxShadow:"var(--shadow)",
  border:"1px solid rgba(196,151,58,.09)",
};

function btnStyle(bg, color) {
  return {
    background:bg, color, borderRadius:50,
    fontFamily:"var(--font-ui)", fontWeight:600,
    fontSize:15, cursor:"pointer", border:"none",
    transition:"filter .15s, transform .15s",
    letterSpacing:.3,
  };
}
