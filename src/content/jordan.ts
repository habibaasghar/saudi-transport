import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Saudi Arabia ⇄ Jordan cross-border cluster, stage 1 (2026-11-30). Research and decisions: docs/jordan-*.md.
 *
 * Why these five pages and no others:
 *  - First-party demand (sister-site CRM export, 2026-11-21, aggregate counts only): 19 of 515 leads were Jordan-related,
 *    all cross-border and all in four corridors: Tabuk ⇄ Aqaba, NEOM/Haql ⇄ Aqaba, Tabuk ⇄ Amman, Riyadh ⇄ Amman/Jordan.
 *    Zero leads asked for trips inside Jordan only, so no Jordan-domestic pages are built (no verified operator in Jordan).
 *  - Google Autocomplete (EN + AR, 2026-11-30) shows "by car / by road / بالسيارة / بر / توصيل" demand on the same corridors.
 *  - One page per corridor covers both directions (as the Riyadh-to-Doha page does): searches in both directions share
 *    the same road, crossing and documents, so two pages per corridor would be near-duplicates.
 *
 * Facts (checked 2026-11-30; approximate, never promised):
 *  - Visit Jordan, "Jordan Border Crossings 2026": three crossings with Saudi Arabia. Umari 155 km from Amman, Mudawara
 *    322 km, Durra 349 km; all listed "open 24/7" with visa on arrival "available" for eligible nationalities; "All crossing
 *    hours and visa rules are subject to change."
 *  - Wikipedia, "Durra Border Crossing" (rev. 4 June 2026): about 30 km from both Aqaba and Haql, about 280 km from Tabuk.
 *  - Saudipedia, "Al-Haditha Border Port": in Al-Qurayyat Governorate, about 36 km from Al-Qurayyat; opposite Al-Omari.
 *  - Rome2Rio: Tabuk to Amman about 451 km, about 5 h 40 min driving; Riyadh to Amman about 1,441 km, about 14 h 30 min.
 *  - Owner-confirmed: vehicles sedan, GMC Yukon, Hyundai Staria (Staria 7 passengers, 10+ bags); WhatsApp replies within
 *    15 minutes, 8am to 12am KSA.
 * NOT claimed (owner must confirm, see docs/jordan-implementation-report.md): that a Saudi vehicle and driver cross into
 * Jordan (or a Jordanian one into Saudi Arabia), handover arrangements at the border, prices, border waiting times,
 * 24/7 service, licences, and any trip that starts and ends inside Jordan.
 */
const U = "2026-11-30";
const S = "services";
const I = `${S}/intercity-transfers`;
const X = `${S}/cross-border-transfers`;
const C = `${S}/city-transport`;
const A = `${S}/airport-transfers`;

export const JORDAN = `${X}/jordan`;
export const TABUK_AMMAN = `${I}/tabuk-to-amman`;
export const TABUK_AQABA = `${I}/tabuk-to-aqaba`;
export const NEOM_AQABA = `${I}/neom-to-aqaba`;
export const RIYADH_AMMAN = `${I}/riyadh-to-amman`;
/** Stage 2 (2026-11-30): routes with supplier pricing (internal rate card: src/server/pricing/rate-card.ts). */
export const DUBA_AQABA = `${I}/duba-to-aqaba`;
export const UMLUJ_AQABA = `${I}/umluj-to-aqaba`;
const U2 = "2026-11-30";

const GMC = "fleet/gmc-yukon-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

export const jordanPages: ServicePage[] = [
  /* ───────── Country page ───────── */
  {
    path: JORDAN,
    parent: X,
    variant: "default",
    service: "crossborder",
    related: [TABUK_AMMAN, TABUK_AQABA, NEOM_AQABA, RIYADH_AMMAN, `${C}/tabuk`, `${A}/tabuk-airport`, X, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Saudi Arabia to Jordan",
        title: "Saudi Arabia to Jordan Private Transfer by Road",
        description: "Private car with a driver between Saudi Arabia and Jordan via Al-Haditha, Halat Ammar or Al-Durra. See which crossing fits your route and request a quotation.",
        h1: "Saudi Arabia to Jordan by private car: which crossing, which road",
        eyebrow: "Cross-Border · Jordan",
        answer: "A private transfer between Saudi Arabia and Jordan is a pre-booked car with a driver for your party only, by road through one of three land crossings: Al-Haditha opposite Al-Omari, Halat Ammar opposite Al-Mudawwara, or the Haql area opposite Al-Durra. The right crossing depends on where you start and finish. RideSaudi quotes each journey individually and confirms the arrangement before you commit.",
        summary: "Private road transfers between Saudi Arabia and Jordan through the Al-Haditha, Halat Ammar and Al-Durra crossings.",
        sections: [
          {
            h: "Three crossings, three different journeys",
            p: [
              "Saudi Arabia and Jordan share three land crossings, and each one serves a different part of the map. Al-Haditha, in the Al-Qurayyat governorate, faces Jordan's Al-Omari crossing and is the shortest way into Amman from the Saudi interior. Halat Ammar, in the Tabuk region, faces Al-Mudawwara in Jordan's Ma'an governorate and sits on the road between Tabuk and Amman. The third crossing is on the Gulf of Aqaba coast, where the Haql area on the Saudi side faces Jordan's Al-Durra post, roughly 30 km from both Haql and Aqaba.",
              "Choosing the crossing is the first planning decision, not a detail. A trip from Riyadh to Amman and a trip from NEOM to Aqaba have almost nothing in common apart from the border itself.",
            ],
          },
          {
            h: "Which crossing suits which trip",
            p: ["As a rule of thumb, and always confirmed in your quotation:"],
            list: [
              "Riyadh, Hail, Sakaka, Al-Qurayyat or the Eastern Province to Amman: usually Al-Haditha / Al-Omari, about 155 km from Amman",
              "Tabuk to Amman, Ma'an or Petra (Wadi Musa): usually Halat Ammar / Al-Mudawwara, about 322 km from Amman",
              "Haql, the NEOM area or the Saudi Red Sea coast to Aqaba: Al-Durra, about 30 km from Aqaba",
              "Tabuk to Aqaba: Al-Durra by the coast or Al-Mudawwara inland; the choice depends on your pickup and the time of day",
            ],
          },
          {
            h: "Saudi Arabia to Jordan: what travellers usually book",
            p: [
              "Most requests that reach us start in Tabuk, in the NEOM area or in Riyadh, and end at a hotel or home in Amman or Aqaba. Families visiting relatives in Jordan, residents taking a holiday in Aqaba, and project staff in the north-west going home for leave are the most common reasons. For the road from Tabuk, see Tabuk to Amman and Tabuk to Aqaba; from the coast, see NEOM to Aqaba; from the capital, see Riyadh to Amman.",
            ],
          },
          {
            h: "Jordan to Saudi Arabia: the return direction",
            p: [
              "The reverse journey starts at an Amman or Aqaba address, or at Queen Alia International Airport or Aqaba's King Hussein International Airport, and ends in Saudi Arabia. Each passenger needs to qualify to enter Saudi Arabia, for example with a valid residency, a visit or tourist visa, or GCC citizenship, so check the official Saudi visa portal before booking. The return can be added to the same enquiry or requested on its own.",
            ],
          },
          {
            h: "Documents and border time stay outside our control",
            p: [
              "Visit Jordan, the Jordan Tourism Board's site, lists all three crossings as open around the clock and says visas on arrival are available there for eligible nationalities, while noting that hours and visa rules are subject to change. RideSaudi does not issue visas or permits. Check the current rules for every passenger, including children, with the Jordanian and Saudi authorities before you travel. Processing time at the border varies with the day, holidays and inspections, so we never quote a crossing time and we plan the day with margin.",
            ],
          },
          {
            h: "Does the same car cross the border?",
            p: [
              "Not necessarily, and we do not assume it. Whether a particular vehicle and driver can enter Jordan, or whether the journey is arranged with a change of vehicle at the crossing, depends on the transport partner and on current permissions. Your quotation states exactly how the crossing is handled, so you know what happens at the border before you pay anything.",
            ],
          },
          {
            h: "Choosing a vehicle for a long border day",
            p: [
              "Border days are long days, so space matters more than on a city ride. A sedan suits one to three travellers with normal luggage. A GMC Yukon gives a family more room on long desert stretches. The Hyundai Staria takes up to 7 passengers and 10 or more pieces of luggage, which suits larger families moving for a holiday. Tell us exactly what you are carrying and we will confirm what is available.",
            ],
          },
        ],
        table: {
          h: "Saudi–Jordan land crossings at a glance",
          head: ["Saudi side", "Jordan side", "Where it is", "Usually used for", "Distance from Amman (Visit Jordan)"],
          rows: [
            ["Al-Haditha", "Al-Omari", "Al-Qurayyat governorate, northern border", "Riyadh, Al-Jawf, Al-Qurayyat to Amman", "About 155 km"],
            ["Halat Ammar", "Al-Mudawwara", "Tabuk region, opposite Ma'an governorate", "Tabuk to Amman, Ma'an and Petra", "About 322 km"],
            ["Haql area", "Al-Durra", "Gulf of Aqaba coast, about 30 km from Aqaba", "NEOM area, Haql and coastal Tabuk region to Aqaba", "About 349 km"],
          ],
        },
        checklist: {
          h: "Include this in a Saudi–Jordan enquiry",
          items: [
            "Direction, date and the time you want to leave",
            "Exact pickup and drop-off, such as a hotel, home, airport or project site",
            "Each passenger's nationality and residency or visa status",
            "Passengers, children and luggage, including bulky items",
            "Vehicle preference: sedan, GMC Yukon or Hyundai Staria",
            "Any flight, check-in or appointment you must reach at the other end",
          ],
        },
        faqs: [
          { q: "Which border crossing is used between Saudi Arabia and Jordan by car?", a: "There are three: Al-Haditha / Al-Omari for the interior and Riyadh, Halat Ammar / Al-Mudawwara for Tabuk to Amman, and the Haql area / Al-Durra for the Aqaba coast. The quotation names the crossing for your trip." },
          { q: "Can I book a private car from Saudi Arabia to Jordan?", a: "You can request one for your party only. Each journey is quoted individually, and the vehicle, route and border arrangement are confirmed before you commit." },
          { q: "Does RideSaudi arrange Jordan visas?", a: "No. Visit Jordan says visas on arrival are available at the Saudi crossings for eligible nationalities, but rules change. Check every passenger's eligibility with the official authorities." },
          { q: "How long does the Saudi–Jordan border take?", a: "It varies by day, season and inspection, so we do not publish a figure. Plan margin, especially before a flight." },
          { q: "Can you collect us in Amman or Aqaba and bring us to Saudi Arabia?", a: "You can request the Jordan to Saudi Arabia direction from an Amman or Aqaba address or airport. Availability and the border arrangement are confirmed in the quotation." },
          { q: "Do you run trips inside Jordan only, such as Amman to Petra?", a: "Not at the moment. RideSaudi quotes journeys that start or end in Saudi Arabia. A stop in Jordan, such as Petra on the way to Amman, can be requested as part of a cross-border trip." },
        ],
      },
      ar: {
        nav: "السعودية إلى الأردن",
        title: "توصيل خاص من السعودية إلى الأردن برًّا",
        description: "سيارة خاصة بسائق بين السعودية والأردن عبر منفذ الحديثة أو حالة عمار أو الدرة. اعرف المنفذ المناسب لمسارك واطلب عرض سعر.",
        h1: "من السعودية إلى الأردن بسيارة خاصة: أي منفذ وأي طريق",
        eyebrow: "عبر الحدود · الأردن",
        answer: "التوصيل الخاص بين السعودية والأردن سيارة بسائق محجوزة مسبقًا لك ولمرافقيك فقط، برًّا عبر أحد ثلاثة منافذ: الحديثة ويقابله العمري، وحالة عمار ويقابله المدورة، ومنطقة حقل ويقابلها منفذ الدرة. ويتحدد المنفذ المناسب بحسب نقطة الانطلاق والوصول. تُسعِّر RideSaudi كل رحلة على حدة وتؤكد الترتيب قبل أن تلتزم.",
        summary: "توصيل بري خاص بين السعودية والأردن عبر منافذ الحديثة وحالة عمار والدرة.",
        sections: [
          {
            h: "ثلاثة منافذ وثلاث رحلات مختلفة",
            p: [
              "بين السعودية والأردن ثلاثة منافذ برية، ولكل منها جزء مختلف من الخريطة. منفذ الحديثة في محافظة القريات يقابله منفذ العمري الأردني، وهو أقصر طريق إلى عمّان من وسط المملكة. ومنفذ حالة عمار في منطقة تبوك يقابله منفذ المدورة في محافظة معان، ويقع على الطريق بين تبوك وعمّان. أما المنفذ الثالث فعلى ساحل خليج العقبة، حيث تقابل منطقةُ حقل منفذَ الدرة الأردني، على بعد نحو 30 كم من حقل ومن العقبة.",
              "اختيار المنفذ أول قرار في التخطيط وليس تفصيلًا. فالرحلة من الرياض إلى عمّان والرحلة من نيوم إلى العقبة لا يجمعهما تقريبًا إلا الحدود نفسها.",
            ],
          },
          {
            h: "أي منفذ يناسب أي رحلة",
            p: ["قاعدة عامة، ويُؤكَّد المنفذ دائمًا في عرض السعر:"],
            list: [
              "من الرياض أو حائل أو سكاكا أو القريات أو المنطقة الشرقية إلى عمّان: غالبًا الحديثة / العمري، على بعد نحو 155 كم من عمّان",
              "من تبوك إلى عمّان أو معان أو البتراء (وادي موسى): غالبًا حالة عمار / المدورة، على بعد نحو 322 كم من عمّان",
              "من حقل أو منطقة نيوم أو ساحل البحر الأحمر إلى العقبة: منفذ الدرة، على بعد نحو 30 كم من العقبة",
              "من تبوك إلى العقبة: الدرة عبر الساحل أو المدورة من الداخل، بحسب مكان الانطلاق ووقت الرحلة",
            ],
          },
          {
            h: "من السعودية إلى الأردن: ما الذي يُطلب عادةً",
            p: [
              "معظم الطلبات التي تصلنا تبدأ من تبوك أو من منطقة نيوم أو من الرياض، وتنتهي في فندق أو منزل في عمّان أو العقبة. وأكثر الأسباب زيارة الأقارب في الأردن، وإجازة المقيمين في العقبة، وعودة العاملين في مشاريع الشمال الغربي في إجازاتهم. ولطريق تبوك راجع صفحتي من تبوك إلى عمّان ومن تبوك إلى العقبة، وللساحل صفحة من نيوم إلى العقبة، وللعاصمة صفحة من الرياض إلى عمّان.",
            ],
          },
          {
            h: "من الأردن إلى السعودية: اتجاه العودة",
            p: [
              "تبدأ رحلة العودة من عنوان في عمّان أو العقبة، أو من مطار الملكة علياء الدولي أو مطار الملك الحسين الدولي في العقبة، وتنتهي في السعودية. ويحتاج كل راكب إلى ما يخوّله دخول المملكة، مثل إقامة سارية أو تأشيرة زيارة أو سياحة أو جنسية خليجية، فتحقق من منصة التأشيرات السعودية الرسمية قبل الحجز. ويمكن إضافة العودة إلى الطلب نفسه أو طلبها وحدها.",
            ],
          },
          {
            h: "الوثائق ووقت المنفذ خارج سيطرتنا",
            p: [
              "يذكر موقع هيئة تنشيط السياحة الأردنية أن المنافذ الثلاثة تعمل على مدار الساعة وأن تأشيرة الدخول عند الوصول متاحة فيها للجنسيات المؤهلة، مع التنبيه إلى أن ساعات العمل وقواعد التأشيرة قابلة للتغيير. لا تُصدر RideSaudi تأشيرات أو تصاريح. تحقق من القواعد الحالية لكل راكب، ومنهم الأطفال، لدى الجهات الأردنية والسعودية قبل السفر. ويتفاوت وقت الإجراءات بحسب اليوم والإجازات والتفتيش، لذلك لا نذكر مدة للعبور ونخطط اليوم بهامش كافٍ.",
            ],
          },
          {
            h: "هل تعبر السيارة نفسها الحدود؟",
            p: [
              "ليس بالضرورة، ولا نفترض ذلك. فدخول سيارة وسائق بعينهما إلى الأردن، أو ترتيب الرحلة بتبديل السيارة عند المنفذ، يتوقف على شريك النقل والتصاريح السارية. ويوضح عرض السعر طريقة العبور بالتفصيل، فتعرف ما سيحدث عند الحدود قبل أن تدفع شيئًا.",
            ],
          },
          {
            h: "اختيار السيارة ليوم طويل على الحدود",
            p: [
              "يوم الحدود يوم طويل، والمساحة فيه أهم من مشوار داخل المدينة. السيدان تناسب من راكب إلى ثلاثة بحقائب عادية. والجمس يوكن تعطي العائلة مساحة أوسع على الطرق الصحراوية الطويلة. أما هيونداي ستاريا فتتسع لسبعة ركاب وعشر حقائب أو أكثر، وتناسب العائلات الكبيرة المسافرة في إجازة. أخبرنا بما تحمله بالضبط ونؤكد لك المتاح.",
            ],
          },
        ],
        table: {
          h: "المنافذ البرية بين السعودية والأردن باختصار",
          head: ["الجانب السعودي", "الجانب الأردني", "الموقع", "يُستخدم غالبًا لـ", "البعد عن عمّان (هيئة السياحة الأردنية)"],
          rows: [
            ["الحديثة", "العمري", "محافظة القريات على الحدود الشمالية", "الرياض والجوف والقريات إلى عمّان", "نحو 155 كم"],
            ["حالة عمار", "المدورة", "منطقة تبوك مقابل محافظة معان", "تبوك إلى عمّان ومعان والبتراء", "نحو 322 كم"],
            ["منطقة حقل", "الدرة", "ساحل خليج العقبة على بعد نحو 30 كم من العقبة", "منطقة نيوم وحقل وساحل تبوك إلى العقبة", "نحو 349 كم"],
          ],
        },
        checklist: {
          h: "ما تضيفه إلى طلب التوصيل بين السعودية والأردن",
          items: [
            "الاتجاه والتاريخ ووقت الانطلاق المفضل",
            "نقطة الانطلاق والوصول بدقة: فندق أو منزل أو مطار أو موقع مشروع",
            "جنسية كل راكب وحالة إقامته أو تأشيرته",
            "عدد الركاب والأطفال والحقائب، ومنها الأغراض الكبيرة",
            "السيارة المفضلة: سيدان أو جمس يوكن أو هيونداي ستاريا",
            "أي رحلة طيران أو موعد يجب أن تلحقه في الطرف الآخر",
          ],
        },
        faqs: [
          { q: "ما المنفذ المستخدم بين السعودية والأردن بالسيارة؟", a: "ثلاثة منافذ: الحديثة / العمري لوسط المملكة والرياض، وحالة عمار / المدورة لطريق تبوك وعمّان، ومنطقة حقل / الدرة لساحل العقبة. ويحدد عرض السعر المنفذ المناسب لرحلتك." },
          { q: "هل يمكنني حجز سيارة خاصة من السعودية إلى الأردن؟", a: "يمكنك طلبها لك ولمرافقيك فقط. تُسعَّر كل رحلة على حدة، وتُؤكَّد السيارة والطريق وترتيب العبور قبل أن تلتزم." },
          { q: "هل تستخرج RideSaudi تأشيرة الأردن؟", a: "لا. يذكر موقع السياحة الأردنية أن التأشيرة عند الوصول متاحة في منافذ السعودية للجنسيات المؤهلة، لكن القواعد تتغير. تحقق من أهلية كل راكب لدى الجهات الرسمية." },
          { q: "كم يستغرق العبور في المنفذ بين السعودية والأردن؟", a: "يتفاوت بحسب اليوم والموسم والتفتيش، لذلك لا ننشر رقمًا. اترك هامشًا، خصوصًا قبل رحلة طيران." },
          { q: "هل يمكنكم استقبالنا في عمّان أو العقبة وإيصالنا إلى السعودية؟", a: "يمكنك طلب الاتجاه من الأردن إلى السعودية من عنوان أو مطار في عمّان أو العقبة. وتُؤكَّد الإتاحة وترتيب العبور في عرض السعر." },
          { q: "هل توفرون مشاوير داخل الأردن فقط مثل عمّان إلى البتراء؟", a: "ليس حاليًا. تُسعِّر RideSaudi الرحلات التي تبدأ أو تنتهي في السعودية. ويمكن طلب توقف داخل الأردن، مثل البتراء في الطريق إلى عمّان، ضمن رحلة عبر الحدود." },
        ],
      },
    },
  },

  /* ───────── Tabuk ⇄ Amman ───────── */
  {
    path: TABUK_AMMAN,
    parent: JORDAN,
    variant: "default",
    service: "crossborder",
    related: [JORDAN, TABUK_AQABA, `${C}/tabuk`, `${A}/tabuk-airport`, `${I}/madinah-to-tabuk`, GMC, STARIA],
    updated: U,
    copy: {
      en: {
        nav: "Tabuk to Amman",
        title: "Tabuk to Amman Private Car via Halat Ammar",
        description: "Private car with a driver from Tabuk to Amman, Jordan, or Amman to Tabuk, through Halat Ammar and Al-Mudawwara. About 450 km. Request a quotation.",
        h1: "Tabuk to Amman by private car, through Halat Ammar",
        eyebrow: "Cross-border · Tabuk ⇄ Amman",
        answer: "A private Tabuk to Amman transfer is a pre-booked car with a driver from Tabuk to Amman, Jordan, and the same in reverse, normally crossing at Halat Ammar on the Saudi side and Al-Mudawwara on the Jordanian side. Rome2Rio puts the road at about 450 km and roughly 5 hours 40 minutes of driving before border time. RideSaudi quotes each journey and confirms it before you commit.",
        summary: "A private road journey between Tabuk and Amman through the Halat Ammar / Al-Mudawwara crossing.",
        sections: [
          {
            h: "The road in outline",
            p: [
              "From Tabuk the road runs north through open desert to the Halat Ammar border post. On the Jordanian side, at Al-Mudawwara in Ma'an governorate, the journey joins the long north–south road towards Ma'an and continues up the Desert Highway to Amman. Visit Jordan gives Al-Mudawwara as about 322 km from Amman, so most of the driving is on the Jordanian side. Rome2Rio estimates about 451 km in total and about 5 hours 40 minutes at the wheel; queues, prayer and meal stops and the border itself come on top of that.",
            ],
          },
          {
            h: "Tabuk to Amman: leaving Tabuk",
            p: [
              "Most travellers start from a home or hotel in Tabuk city, or land at Tabuk airport and drive on instead of connecting by air. Project staff are sometimes collected from sites further out in the region; give the exact location so the first leg is quoted correctly. In Amman, give the area or hotel, for example Abdoun, Sweifieh, Jabal Amman or a hotel near the 7th Circle, so the last stretch through the city is planned.",
            ],
          },
          {
            h: "Amman to Tabuk: the journey home",
            p: [
              "Southbound trips usually start at an Amman address or at Queen Alia International Airport, which lies south of the city and on the way out towards the Desert Highway. Every passenger needs permission to enter Saudi Arabia, such as residency or a valid visa, so check before travelling. If you land at Queen Alia in the evening, tell us your flight time; a late departure means crossing the border at night, and some families prefer to stay over in Amman and leave in the morning.",
            ],
          },
          {
            h: "Adding Petra on the way",
            p: [
              "Petra, at Wadi Musa, lies west of the Desert Highway near Ma'an, so it sits close to the line of this journey. Some travellers ask to stop there or to finish the first day at Wadi Musa. A stop like that changes the length of the day and the driver's time, so request it in the enquiry rather than on the road; it is quoted as part of the trip.",
            ],
          },
          {
            h: "Car, bus or flight?",
            p: [
              "Search suggestions show people also look for buses and flights between Tabuk and Amman. A scheduled bus or flight can be the cheaper choice for one traveller with a small bag. A private car makes more sense for a family with luggage, for door-to-door travel from a home or project site, or when you want to choose the departure time. Compare honestly with your own plans; check bus and airline schedules with the operators directly.",
            ],
          },
        ],
        checklist: {
          h: "Include this in your Tabuk–Amman enquiry",
          items: [
            "Direction, date and preferred departure time",
            "Tabuk pickup (city address, airport or site) and Amman destination area",
            "Passengers' nationalities and Jordanian or Saudi entry status",
            "Luggage, children and child seats",
            "Any stop at Petra or overnight on the way",
            "Return date if you already know it",
          ],
        },
        faqs: [
          { q: "How far is Tabuk from Amman by road?", a: "Rome2Rio gives about 451 km and about 5 hours 40 minutes of driving, before border processing. Treat it as an estimate; your quotation includes the planned timing." },
          { q: "Which border do you cross between Tabuk and Amman?", a: "Normally Halat Ammar on the Saudi side and Al-Mudawwara on the Jordanian side. Your quotation confirms the crossing." },
          { q: "Can I go from Amman to Tabuk by private car?", a: "Yes, you can request the southbound direction from an Amman address or Queen Alia International Airport. It is quoted and confirmed before you commit." },
          { q: "Can we stop at Petra between Tabuk and Amman?", a: "You can ask for it in the enquiry. Petra is near Ma'an, close to the route, and the stop is quoted as part of the trip." },
          { q: "Is a GMC Yukon available for Tabuk to Amman?", a: "You can request a GMC Yukon, a sedan or a Hyundai Staria. Availability, and how the vehicle is handled at the border, are confirmed in the quotation." },
        ],
      },
      ar: {
        nav: "تبوك إلى عمّان",
        title: "من تبوك إلى عمّان بسيارة خاصة عبر حالة عمار",
        description: "سيارة خاصة بسائق من تبوك إلى عمّان في الأردن أو من عمّان إلى تبوك، عبر منفذ حالة عمار والمدورة. نحو 450 كم. اطلب عرض سعر.",
        h1: "من تبوك إلى عمّان الأردن بسيارة خاصة عبر منفذ حالة عمار",
        eyebrow: "عبر الحدود · تبوك ⇄ عمّان",
        answer: "التوصيل الخاص من تبوك إلى عمّان سيارة بسائق محجوزة مسبقًا من تبوك إلى عمّان في الأردن، والعكس، ويكون العبور عادةً من منفذ حالة عمار في الجانب السعودي ومنفذ المدورة في الجانب الأردني. ويقدّر موقع روم تو ريو الطريق بنحو 450 كم وقرابة 5 ساعات و40 دقيقة قيادة قبل وقت المنفذ. تُسعِّر RideSaudi كل رحلة وتؤكدها قبل أن تلتزم.",
        summary: "رحلة برية خاصة بين تبوك وعمّان عبر منفذ حالة عمار والمدورة.",
        sections: [
          {
            h: "الطريق باختصار",
            p: [
              "من تبوك يتجه الطريق شمالًا عبر الصحراء المفتوحة إلى منفذ حالة عمار. وفي الجانب الأردني، عند المدورة في محافظة معان، تتابع الرحلة على الطريق المتجه شمالًا نحو معان ثم على الطريق الصحراوي حتى عمّان. ويذكر موقع السياحة الأردنية أن المدورة تبعد نحو 322 كم عن عمّان، أي أن معظم القيادة داخل الأردن. ويقدّر روم تو ريو المسافة الكاملة بنحو 451 كم وقرابة 5 ساعات و40 دقيقة قيادة، يضاف إليها الانتظار والتوقف للصلاة والطعام ووقت المنفذ نفسه.",
            ],
          },
          {
            h: "من تبوك إلى عمّان: الانطلاق من تبوك",
            p: [
              "ينطلق معظم المسافرين من منزل أو فندق في مدينة تبوك، أو يصلون إلى مطار تبوك ويكملون برًّا بدل رحلة طيران ثانية. وقد يُستقبل العاملون في المشاريع من مواقع أبعد في المنطقة، فاذكر الموقع بدقة ليُسعَّر الجزء الأول صحيحًا. وفي عمّان حدد المنطقة أو الفندق، مثل عبدون أو الصويفية أو جبل عمّان أو فندق قرب الدوار السابع، ليُخطط للجزء الأخير داخل المدينة.",
            ],
          },
          {
            h: "من عمّان إلى تبوك: رحلة العودة",
            p: [
              "تبدأ رحلات العودة جنوبًا عادةً من عنوان في عمّان أو من مطار الملكة علياء الدولي الواقع جنوب المدينة وعلى طريق الخروج نحو الطريق الصحراوي. ويحتاج كل راكب إلى ما يخوّله دخول السعودية، مثل الإقامة أو تأشيرة سارية، فتحقق قبل السفر. وإن كان وصولك إلى مطار الملكة علياء مساءً فأخبرنا بموعد الرحلة؛ فالانطلاق المتأخر يعني عبور المنفذ ليلًا، وبعض العائلات تفضّل المبيت في عمّان والانطلاق صباحًا.",
            ],
          },
          {
            h: "إضافة البتراء في الطريق",
            p: [
              "تقع البتراء في وادي موسى غرب الطريق الصحراوي قرب معان، أي قريبًا من خط هذه الرحلة. ويطلب بعض المسافرين التوقف فيها أو إنهاء اليوم الأول في وادي موسى. وتوقف كهذا يغيّر طول اليوم ووقت السائق، لذا اطلبه في الطلب وليس أثناء الطريق، ويُسعَّر جزءًا من الرحلة.",
            ],
          },
          {
            h: "سيارة أم باص أم طيران؟",
            p: [
              "تُظهر اقتراحات البحث أن الناس يبحثون أيضًا عن باصات ورحلات طيران بين تبوك وعمّان. وقد يكون الباص أو الطيران أوفر لمسافر واحد بحقيبة صغيرة. أما السيارة الخاصة فأنسب للعائلة مع الحقائب، وللتوصيل من باب المنزل أو موقع المشروع، أو حين تريد اختيار وقت الانطلاق. قارن بحسب خطتك، وتحقق من مواعيد الباصات والطيران لدى الشركات مباشرة.",
            ],
          },
        ],
        checklist: {
          h: "ما تضيفه إلى طلب تبوك – عمّان",
          items: [
            "الاتجاه والتاريخ ووقت الانطلاق المفضل",
            "مكان الاستقبال في تبوك (عنوان أو مطار أو موقع) ومنطقة الوصول في عمّان",
            "جنسيات الركاب ووضع دخولهم إلى الأردن أو السعودية",
            "الحقائب والأطفال ومقاعد الأطفال",
            "أي توقف في البتراء أو مبيت في الطريق",
            "تاريخ العودة إن كان معروفًا",
          ],
        },
        faqs: [
          { q: "كم كيلو من تبوك إلى عمّان الأردن بالسيارة؟", a: "يذكر روم تو ريو نحو 451 كم وقرابة 5 ساعات و40 دقيقة قيادة قبل إجراءات المنفذ. اعتبره تقديرًا، ويتضمن عرض السعر التوقيت المخطط." },
          { q: "ما المنفذ بين تبوك وعمّان؟", a: "عادةً منفذ حالة عمار في الجانب السعودي ومنفذ المدورة في الجانب الأردني، ويؤكد عرض السعر المنفذ." },
          { q: "هل يمكنني السفر من عمّان إلى تبوك بسيارة خاصة؟", a: "نعم، يمكنك طلب الاتجاه جنوبًا من عنوان في عمّان أو من مطار الملكة علياء الدولي، ويُسعَّر ويُؤكَّد قبل أن تلتزم." },
          { q: "هل يمكن التوقف في البتراء بين تبوك وعمّان؟", a: "اطلب ذلك في الطلب. البتراء قرب معان وقريبة من الطريق، ويُسعَّر التوقف ضمن الرحلة." },
          { q: "هل تتوفر جمس يوكن من تبوك إلى عمّان؟", a: "يمكنك طلب جمس يوكن أو سيدان أو هيونداي ستاريا، وتُؤكَّد الإتاحة وطريقة العبور بالسيارة في عرض السعر." },
        ],
      },
    },
  },

  /* ───────── Tabuk ⇄ Aqaba ───────── */
  {
    path: TABUK_AQABA,
    parent: JORDAN,
    variant: "default",
    service: "crossborder",
    related: [JORDAN, NEOM_AQABA, TABUK_AMMAN, `${C}/tabuk`, `${A}/tabuk-airport`, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Tabuk to Aqaba",
        title: "Tabuk to Aqaba Private Car Transfer by Road",
        description: "Private car with a driver between Tabuk and Aqaba, Jordan, in either direction, via the Al-Durra coast crossing or Al-Mudawwara. Request a quotation.",
        h1: "Tabuk to Aqaba by private car: coast road or inland crossing",
        eyebrow: "Cross-border · Tabuk ⇄ Aqaba",
        answer: "A private Tabuk to Aqaba transfer is a pre-booked car with a driver between Tabuk and Aqaba, Jordan's Red Sea city, in either direction. Two crossings can serve it: Al-Durra on the Gulf of Aqaba coast, about 280 km from Tabuk and 30 km from Aqaba, or Al-Mudawwara inland. RideSaudi recommends the crossing in your quotation and confirms everything before you commit.",
        summary: "A private road journey between Tabuk and Aqaba via the Al-Durra or Al-Mudawwara crossing.",
        sections: [
          {
            h: "Two ways to reach Aqaba from Tabuk",
            p: [
              "Tabuk to Aqaba is the one Saudi–Jordan trip with a real choice of crossing. The coastal option heads west and north towards Haql and crosses at Al-Durra; Wikipedia puts that post about 280 km from Tabuk and about 30 km from Aqaba, so once you are through the border you are almost there. The inland option follows the Amman road north to Halat Ammar and Al-Mudawwara and then turns south-west for Aqaba. Which one is better on the day depends on where in Tabuk you start, the time of day and how the crossings are running, and the quotation states which is planned.",
            ],
          },
          {
            h: "Tabuk to Aqaba: who books it",
            p: [
              "Residents of Tabuk and families from across the north-west use Aqaba for beach breaks and short holidays, and some travellers continue from Aqaba to Wadi Rum or Petra. If you are flying into Tabuk airport first, give your flight so pickup is planned from the terminal. In Aqaba, name the hotel or area, such as the city centre, the south beach hotels or Ayla, because the last kilometres differ.",
            ],
          },
          {
            h: "Aqaba to Tabuk: coming back into Saudi Arabia",
            p: [
              "Return trips start at an Aqaba hotel or at King Hussein International Airport and end at a Tabuk home, hotel or the airport. Each passenger must be allowed to enter Saudi Arabia, through residency, a visit or tourist visa or GCC citizenship, so check before you travel. If you have an onward flight from Tabuk, tell us the departure time; border processing is never predictable, and the plan should leave margin.",
            ],
          },
          {
            h: "A short trip that still needs planning",
            p: [
              "Compared with Riyadh to Amman this is a short drive, but it still involves leaving one country and entering another, with two sets of formalities. Keep passports and residency documents in the car, not in the boot, and travel with children's documents ready. A day trip there and back is possible on paper, but border time is the uncertain part, so most travellers stay at least one night in Aqaba.",
            ],
          },
          {
            h: "Wadi Rum and Petra after Aqaba",
            p: [
              "Aqaba is often the first stop of a longer Jordan holiday rather than the destination. Wadi Rum's desert camps lie inland to the north-east, and Petra further north near Ma'an. If you want the car to take you on from Aqaba to a Wadi Rum camp or a Wadi Musa hotel as part of the same cross-border trip, say so in the enquiry and it is quoted with the rest; we do not quote separate rides that start and end inside Jordan. Winter nights in Wadi Rum are cold, so families with small children usually plan to arrive in daylight.",
            ],
          },
        ],
        checklist: {
          h: "Include this in your Tabuk–Aqaba enquiry",
          items: [
            "Direction, date and the time you want to leave",
            "Tabuk pickup and Aqaba hotel or area",
            "Passengers' nationalities and residency or visa status",
            "Luggage, beach or diving gear, and children",
            "Whether you are continuing to Wadi Rum or Petra",
            "Return date, or whether you need a one-way trip",
          ],
        },
        faqs: [
          { q: "How far is Aqaba from Tabuk by road?", a: "On the coastal route, Wikipedia places the Al-Durra crossing about 280 km from Tabuk and about 30 km from Aqaba. Border time is extra and varies." },
          { q: "Which crossing is used from Tabuk to Aqaba?", a: "Either Al-Durra on the coast or Al-Mudawwara inland. Your quotation names the crossing planned for your trip." },
          { q: "Can I get a private car from Aqaba to Tabuk?", a: "Yes, you can request the trip from an Aqaba hotel or King Hussein International Airport to Tabuk. It is quoted and confirmed before you commit." },
          { q: "Can I do Tabuk to Aqaba and back in one day?", a: "It can be requested, but border time is unpredictable, so we plan it with margin and many travellers stay overnight." },
        ],
      },
      ar: {
        nav: "تبوك إلى العقبة",
        title: "توصيل خاص من تبوك إلى العقبة بالسيارة",
        description: "سيارة خاصة بسائق بين تبوك والعقبة في الأردن بالاتجاهين، عبر منفذ الدرة الساحلي أو منفذ المدورة. اطلب عرض سعر.",
        h1: "من تبوك إلى العقبة بسيارة خاصة: طريق الساحل أو منفذ الداخل",
        eyebrow: "عبر الحدود · تبوك ⇄ العقبة",
        answer: "التوصيل الخاص من تبوك إلى العقبة سيارة بسائق محجوزة مسبقًا بين تبوك والعقبة، مدينة الأردن على البحر الأحمر، بالاتجاهين. ويخدمها منفذان: الدرة على ساحل خليج العقبة، على بعد نحو 280 كم من تبوك و30 كم من العقبة، أو المدورة من الداخل. تقترح RideSaudi المنفذ في عرض السعر وتؤكد كل شيء قبل أن تلتزم.",
        summary: "رحلة برية خاصة بين تبوك والعقبة عبر منفذ الدرة أو منفذ المدورة.",
        sections: [
          {
            h: "طريقان إلى العقبة من تبوك",
            p: [
              "رحلة تبوك إلى العقبة هي الرحلة الوحيدة بين السعودية والأردن التي فيها خيار حقيقي للمنفذ. فالخيار الساحلي يتجه غربًا ثم شمالًا نحو حقل ويعبر من منفذ الدرة، وتذكر ويكيبيديا أنه يبعد نحو 280 كم عن تبوك ونحو 30 كم عن العقبة، أي أنك تكاد تصل بعد العبور. والخيار الداخلي يسلك طريق عمّان شمالًا إلى حالة عمار والمدورة ثم ينعطف جنوبًا غربًا نحو العقبة. ويتوقف الأنسب يومها على مكان انطلاقك في تبوك ووقت الرحلة وحال المنافذ، ويحدد عرض السعر الطريق المخطط.",
            ],
          },
          {
            h: "من تبوك إلى العقبة: من يحجزها",
            p: [
              "يقصد سكان تبوك وعائلات الشمال الغربي العقبة للبحر والإجازات القصيرة، ويكمل بعضهم من العقبة إلى وادي رم أو البتراء. وإن كنت ستصل أولًا إلى مطار تبوك فاذكر رحلتك ليُخطط الاستقبال من الصالة. وفي العقبة حدد الفندق أو المنطقة، مثل وسط المدينة أو فنادق الشاطئ الجنوبي أو أيلة، لأن الكيلومترات الأخيرة تختلف.",
            ],
          },
          {
            h: "من العقبة إلى تبوك: العودة إلى السعودية",
            p: [
              "تبدأ رحلات العودة من فندق في العقبة أو من مطار الملك الحسين الدولي وتنتهي في منزل أو فندق في تبوك أو في المطار. ويجب أن يكون لكل راكب ما يخوّله دخول السعودية، كالإقامة أو تأشيرة الزيارة أو السياحة أو الجنسية الخليجية، فتحقق قبل السفر. وإن كانت لديك رحلة طيران من تبوك فأخبرنا بموعدها؛ فإجراءات المنفذ لا يمكن التنبؤ بها، ويجب أن يترك التخطيط هامشًا.",
            ],
          },
          {
            h: "رحلة قصيرة لكنها تحتاج تخطيطًا",
            p: [
              "مقارنة بالرياض إلى عمّان فهذه مسافة قصيرة، لكنها تبقى خروجًا من دولة ودخولًا إلى أخرى بإجراءات في الجانبين. احتفظ بالجوازات ووثائق الإقامة داخل السيارة لا في صندوقها، وجهّز وثائق الأطفال. والذهاب والعودة في يوم واحد ممكن نظريًا، لكن وقت المنفذ هو الجزء غير المضمون، ولذلك يبيت معظم المسافرين ليلة على الأقل في العقبة.",
            ],
          },
          {
            h: "وادي رم والبتراء بعد العقبة",
            p: [
              "كثيرًا ما تكون العقبة المحطة الأولى في إجازة أطول في الأردن لا الوجهة الأخيرة. فمخيمات وادي رم الصحراوية تقع في الداخل إلى الشمال الشرقي، والبتراء أبعد شمالًا قرب معان. وإن أردت أن تكمل بك السيارة من العقبة إلى مخيم في وادي رم أو فندق في وادي موسى ضمن الرحلة نفسها عبر الحدود فاذكر ذلك في الطلب ويُسعَّر مع بقية الرحلة؛ ولا نسعّر مشاوير منفصلة تبدأ وتنتهي داخل الأردن. وليالي الشتاء في وادي رم باردة، فتخطط العائلات مع الأطفال الصغار للوصول في النهار عادةً.",
            ],
          },
        ],
        checklist: {
          h: "ما تضيفه إلى طلب تبوك – العقبة",
          items: [
            "الاتجاه والتاريخ ووقت الانطلاق",
            "مكان الاستقبال في تبوك والفندق أو المنطقة في العقبة",
            "جنسيات الركاب وحالة الإقامة أو التأشيرة",
            "الحقائب وأدوات البحر أو الغوص والأطفال",
            "هل ستكمل إلى وادي رم أو البتراء",
            "تاريخ العودة، أو هل الرحلة ذهاب فقط",
          ],
        },
        faqs: [
          { q: "كم كيلو من تبوك إلى العقبة؟", a: "على الطريق الساحلي تضع ويكيبيديا منفذ الدرة على بعد نحو 280 كم من تبوك ونحو 30 كم من العقبة. ووقت المنفذ إضافي ويتفاوت." },
          { q: "ما المنفذ المستخدم من تبوك إلى العقبة؟", a: "إما الدرة على الساحل أو المدورة من الداخل، ويحدد عرض السعر المنفذ المخطط لرحلتك." },
          { q: "هل يمكنني طلب سيارة خاصة من العقبة إلى تبوك؟", a: "نعم، يمكنك طلب الرحلة من فندق في العقبة أو من مطار الملك الحسين الدولي إلى تبوك، وتُسعَّر وتُؤكَّد قبل أن تلتزم." },
          { q: "هل يمكن الذهاب من تبوك إلى العقبة والعودة في اليوم نفسه؟", a: "يمكن طلب ذلك، لكن وقت المنفذ غير مضمون، فنخطط بهامش كافٍ ويبيت كثير من المسافرين ليلة." },
        ],
      },
    },
  },

  /* ───────── NEOM / Haql ⇄ Aqaba ───────── */
  {
    path: NEOM_AQABA,
    parent: JORDAN,
    variant: "default",
    service: "crossborder",
    related: [JORDAN, TABUK_AQABA, `${A}/tabuk-airport`, `${C}/tabuk`, "services/chauffeur-services/business-chauffeur"],
    updated: U,
    copy: {
      en: {
        nav: "NEOM to Aqaba",
        title: "NEOM and Haql to Aqaba Private Transfer",
        description: "Private car with a driver from NEOM sites or Haql to Aqaba, Jordan, and back, via the Al-Durra crossing about 30 km from Aqaba. Request a quotation.",
        h1: "NEOM and Haql to Aqaba by private car, via Al-Durra",
        eyebrow: "Cross-border · NEOM ⇄ Aqaba",
        answer: "A private NEOM to Aqaba transfer is a pre-booked car with a driver from a site or town in the NEOM area, or from Haql, to Aqaba in Jordan, and back. The usual crossing is Al-Durra on the Gulf of Aqaba coast, which Wikipedia places about 30 km from both Haql and Aqaba. RideSaudi quotes each trip from your exact pickup point and confirms it before you commit.",
        summary: "A private road transfer from the NEOM area and Haql to Aqaba via the Al-Durra crossing.",
        sections: [
          {
            h: "NEOM is a region, so start with the exact pickup",
            p: [
              "NEOM covers a large area of the Tabuk region along the Gulf of Aqaba and the Red Sea, and the distance to Aqaba depends entirely on where you are. Pickups are requested from places such as Sharma and NEOM Bay Airport, Gayal, Magna, Oxagon and the town of Haql. Send the site name or a map pin, and the gate or accommodation if you are staying in a project camp, so the quotation reflects the real first leg.",
            ],
          },
          {
            h: "Haql to Aqaba: the shortest Saudi–Jordan road",
            p: [
              "From Haql the road follows the coast north to the border. Wikipedia places the Al-Durra crossing about 30 km from Haql and about 30 km from Aqaba, which makes Haql to Aqaba the shortest cross-border drive between the two countries. The driving is short; the border is the part to plan for, so leave margin before any flight from Aqaba's King Hussein International Airport.",
            ],
          },
          {
            h: "Aqaba to NEOM: travelling in",
            p: [
              "Many requests run the other way: engineers, consultants and visitors who fly into Aqaba, or come down from Amman, and need to reach a NEOM site. A site access letter or invitation may be needed at the destination; arrange it with your host before the trip. Give your arrival flight, the site, and the name of the person meeting you, and we plan the pickup from the airport or hotel.",
            ],
          },
          {
            h: "Business travel and regular trips",
            p: [
              "Project staff often travel at the start and end of a rotation, or need the same trip repeated for several colleagues. Tell us if this is a recurring journey or a group, and whether receipts must show a company name. For longer days with meetings on both sides, a business chauffeur booked by the day may suit better than a one-way transfer.",
            ],
          },
        ],
        checklist: {
          h: "Include this in your NEOM–Aqaba enquiry",
          items: [
            "Direction, date and time",
            "Exact NEOM site, gate or accommodation, or Haql address",
            "Aqaba hotel, address or flight details",
            "Passengers' nationalities and residency or visa status",
            "Site access arrangements, if the pickup is inside a project area",
            "Company name for receipts, and whether the trip repeats",
          ],
        },
        faqs: [
          { q: "How far is Haql from Aqaba?", a: "Wikipedia places the Al-Durra crossing about 30 km from Haql and about 30 km from Aqaba. Border processing adds time that varies." },
          { q: "Which crossing do you use from NEOM to Aqaba?", a: "Normally Al-Durra on the Gulf of Aqaba coast, opposite the Haql area. The quotation confirms it." },
          { q: "Can you pick me up at Aqaba airport and take me to a NEOM site?", a: "You can request it from King Hussein International Airport. Site access is arranged with your host; the trip is quoted and confirmed before you commit." },
          { q: "Do you arrange regular transfers for NEOM project staff?", a: "You can request repeat or group trips. Give dates, numbers and the company name, and each trip is quoted and confirmed." },
        ],
      },
      ar: {
        nav: "نيوم إلى العقبة",
        title: "توصيل خاص من نيوم وحقل إلى العقبة",
        description: "سيارة خاصة بسائق من مواقع نيوم أو حقل إلى العقبة في الأردن والعودة، عبر منفذ الدرة على بعد نحو 30 كم من العقبة. اطلب عرض سعر.",
        h1: "من نيوم وحقل إلى العقبة بسيارة خاصة عبر منفذ الدرة",
        eyebrow: "عبر الحدود · نيوم ⇄ العقبة",
        answer: "التوصيل الخاص من نيوم إلى العقبة سيارة بسائق محجوزة مسبقًا من موقع أو بلدة في منطقة نيوم، أو من حقل، إلى العقبة في الأردن، والعكس. والمنفذ المعتاد هو الدرة على ساحل خليج العقبة، وتضعه ويكيبيديا على بعد نحو 30 كم من حقل ومن العقبة. تُسعِّر RideSaudi كل رحلة من نقطة استقبالك بالضبط وتؤكدها قبل أن تلتزم.",
        summary: "توصيل بري خاص من منطقة نيوم وحقل إلى العقبة عبر منفذ الدرة.",
        sections: [
          {
            h: "نيوم منطقة واسعة، فابدأ بنقطة الاستقبال",
            p: [
              "تمتد نيوم على مساحة كبيرة من منطقة تبوك على خليج العقبة والبحر الأحمر، والمسافة إلى العقبة تتوقف كليًّا على مكانك. وتُطلب الرحلات من أماكن مثل شرما ومطار خليج نيوم وقيال ومقنا وأوكساجون وبلدة حقل. أرسل اسم الموقع أو موقعًا على الخريطة، والبوابة أو السكن إن كنت تقيم في سكن مشروع، ليعكس عرض السعر الجزء الأول الحقيقي من الرحلة.",
            ],
          },
          {
            h: "من حقل إلى العقبة: أقصر طريق بين السعودية والأردن",
            p: [
              "من حقل يتبع الطريق الساحل شمالًا إلى الحدود. وتضع ويكيبيديا منفذ الدرة على بعد نحو 30 كم من حقل ونحو 30 كم من العقبة، فتكون رحلة حقل إلى العقبة أقصر رحلة برية بين البلدين. القيادة قصيرة، والمنفذ هو ما يحتاج تخطيطًا، فاترك هامشًا قبل أي رحلة طيران من مطار الملك الحسين الدولي في العقبة.",
            ],
          },
          {
            h: "من العقبة إلى نيوم: الدخول إلى المشاريع",
            p: [
              "كثير من الطلبات في الاتجاه المعاكس: مهندسون واستشاريون وزوار يصلون جوًّا إلى العقبة، أو ينزلون من عمّان، ويحتاجون الوصول إلى موقع في نيوم. وقد يلزم خطاب دخول أو دعوة عند الوجهة، فرتّبه مع الجهة المستضيفة قبل الرحلة. أعطنا رقم رحلتك والموقع واسم من سيستقبلك، ونخطط الاستقبال من المطار أو الفندق.",
            ],
          },
          {
            h: "سفر الأعمال والرحلات المتكررة",
            p: [
              "يسافر العاملون في المشاريع غالبًا في بداية فترة العمل ونهايتها، أو يحتاجون الرحلة نفسها لعدة زملاء. أخبرنا إن كانت الرحلة متكررة أو لمجموعة، وهل يجب أن يظهر اسم الشركة على الإيصالات. ولأيام أطول فيها اجتماعات على الجانبين قد يناسبك سائق أعمال بالحجز اليومي أكثر من توصيل باتجاه واحد.",
            ],
          },
        ],
        checklist: {
          h: "ما تضيفه إلى طلب نيوم – العقبة",
          items: [
            "الاتجاه والتاريخ والوقت",
            "موقع نيوم أو البوابة أو السكن بدقة، أو العنوان في حقل",
            "الفندق أو العنوان في العقبة أو بيانات الرحلة",
            "جنسيات الركاب وحالة الإقامة أو التأشيرة",
            "ترتيبات دخول الموقع إن كان الاستقبال داخل منطقة مشروع",
            "اسم الشركة للإيصالات، وهل تتكرر الرحلة",
          ],
        },
        faqs: [
          { q: "كم المسافة من حقل إلى العقبة؟", a: "تضع ويكيبيديا منفذ الدرة على بعد نحو 30 كم من حقل ونحو 30 كم من العقبة، وتضيف إجراءات المنفذ وقتًا يتفاوت." },
          { q: "ما المنفذ المستخدم من نيوم إلى العقبة؟", a: "عادةً منفذ الدرة على ساحل خليج العقبة مقابل منطقة حقل، ويؤكده عرض السعر." },
          { q: "هل يمكنكم استقبالي في مطار العقبة وإيصالي إلى موقع في نيوم؟", a: "يمكنك طلب ذلك من مطار الملك الحسين الدولي. يُرتَّب دخول الموقع مع الجهة المستضيفة، وتُسعَّر الرحلة وتُؤكَّد قبل أن تلتزم." },
          { q: "هل توفرون توصيلًا متكررًا لموظفي مشاريع نيوم؟", a: "يمكنك طلب رحلات متكررة أو جماعية. أرسل التواريخ والأعداد واسم الشركة، وتُسعَّر كل رحلة وتُؤكَّد." },
        ],
      },
    },
  },

  /* ───────── Riyadh ⇄ Amman ───────── */
  {
    path: RIYADH_AMMAN,
    parent: JORDAN,
    variant: "default",
    service: "crossborder",
    related: [JORDAN, `${C}/riyadh`, `${A}/riyadh-airport`, `${I}/riyadh-to-tabuk`, GMC, STARIA, "services/group-transportation/family-transport"],
    updated: U,
    copy: {
      en: {
        nav: "Riyadh to Amman",
        title: "Riyadh to Amman Private Car via Al-Haditha",
        description: "Private car with a driver from Riyadh to Amman, Jordan, or Amman to Riyadh, via Al-Haditha and Al-Omari. A full day on the road; request a quotation.",
        h1: "Riyadh to Amman by private car, via Al-Haditha",
        eyebrow: "Cross-border · Riyadh ⇄ Amman",
        answer: "A private Riyadh to Amman transfer is a pre-booked car with a driver from Riyadh to Amman, Jordan, and the reverse, normally crossing at Al-Haditha, near Al-Qurayyat, and Jordan's Al-Omari post. Rome2Rio estimates about 1,440 km and some 14 hours 30 minutes of driving before border time, so it is a very long day or a two-day trip. RideSaudi quotes each journey and confirms it before you commit.",
        summary: "A long private road journey between Riyadh and Amman via the Al-Haditha / Al-Omari crossing.",
        sections: [
          {
            h: "One of the longest private road trips we quote",
            p: [
              "Rome2Rio puts Riyadh to Amman at about 1,441 km and around 14 hours 30 minutes of driving. The road leaves Riyadh to the north-west, crosses the interior towards Al-Jawf and reaches the border at Al-Haditha, which Saudipedia places about 36 km from Al-Qurayyat. On the Jordanian side, Al-Omari is about 155 km from Amman according to Visit Jordan. Add rest stops, prayer and meals, and the border itself, and the journey easily fills a whole day.",
            ],
          },
          {
            h: "Plan it as a day and a half, not a drive",
            p: [
              "Because of the distance, many families split the trip with an overnight stop, for example near Al-Jawf or Al-Qurayyat, and cross the border fresh in the morning. Tell us whether you want to do it in one long day or two, and we quote the plan you choose. Safety comes first on a road this long; we do not plan it around a fixed arrival time.",
            ],
          },
          {
            h: "Riyadh to Amman: leaving the capital",
            p: [
              "Outbound trips usually start at a home in the northern districts, a hotel or King Khalid International Airport. Starting early avoids Riyadh traffic and leaves daylight for the border. Pickups further north on the same road, such as Hail, Sakaka or Al-Qurayyat, can be quoted as their own, shorter journey; mention the town in your enquiry.",
            ],
          },
          {
            h: "Amman to Riyadh: driving back",
            p: [
              "Return trips start in Amman or at Queen Alia International Airport and end in Riyadh. Every passenger needs the right to enter Saudi Arabia, so check residency or visa status before travelling. If you are returning to Riyadh for work on a set date, build in a spare day; a delay at the border should not cost you a shift.",
            ],
          },
          {
            h: "Car, flight or bus?",
            p: [
              "Several airlines fly between Riyadh and Amman, and for one or two people with little luggage a flight is quicker. Buses also run on the corridor. Families choose the road when they are moving a lot of luggage, travelling with elderly relatives or many children, or want to keep their own schedule. A GMC Yukon or a Hyundai Staria, which takes up to 7 passengers and 10 or more bags, are the usual requests for this trip.",
            ],
          },
        ],
        checklist: {
          h: "Include this in your Riyadh–Amman enquiry",
          items: [
            "Direction, date and preferred start time",
            "One long day or an overnight stop on the way",
            "Riyadh pickup area and Amman destination",
            "Passengers' nationalities, residency and visa status",
            "Passengers, children, elderly travellers and luggage",
            "Vehicle preference: sedan, GMC Yukon or Hyundai Staria",
          ],
        },
        faqs: [
          { q: "How many hours is Riyadh to Amman by car?", a: "Rome2Rio estimates about 14 hours 30 minutes of driving for roughly 1,441 km, before stops and border processing. Many travellers split it over two days." },
          { q: "Which border is used from Riyadh to Jordan?", a: "Normally Al-Haditha on the Saudi side, near Al-Qurayyat, and Al-Omari on the Jordanian side, about 155 km from Amman." },
          { q: "Can I book a private car from Amman to Riyadh?", a: "You can request the reverse journey from an Amman address or Queen Alia International Airport. It is quoted and confirmed before you commit." },
          { q: "Can we stop overnight between Riyadh and Amman?", a: "Yes, ask for an overnight stop in the enquiry. The two-day plan is quoted as one trip." },
          { q: "Can you collect us in Al-Qurayyat or Sakaka for Amman?", a: "You can request a pickup in a northern town on the same road. It is quoted as its own journey." },
        ],
      },
      ar: {
        nav: "الرياض إلى عمّان",
        title: "من الرياض إلى عمّان بسيارة خاصة عبر الحديثة",
        description: "سيارة خاصة بسائق من الرياض إلى عمّان في الأردن أو من عمّان إلى الرياض، عبر منفذ الحديثة والعمري. يوم كامل على الطريق؛ اطلب عرض سعر.",
        h1: "من الرياض إلى عمّان الأردن برًّا بسيارة خاصة عبر منفذ الحديثة",
        eyebrow: "عبر الحدود · الرياض ⇄ عمّان",
        answer: "التوصيل الخاص من الرياض إلى عمّان سيارة بسائق محجوزة مسبقًا من الرياض إلى عمّان في الأردن، والعكس، ويكون العبور عادةً من منفذ الحديثة قرب القريات ومنفذ العمري الأردني. ويقدّر روم تو ريو المسافة بنحو 1440 كم وقرابة 14 ساعة ونصف قيادة قبل وقت المنفذ، فهي يوم طويل جدًّا أو رحلة يومين. تُسعِّر RideSaudi كل رحلة وتؤكدها قبل أن تلتزم.",
        summary: "رحلة برية خاصة طويلة بين الرياض وعمّان عبر منفذ الحديثة والعمري.",
        sections: [
          {
            h: "من أطول الرحلات البرية الخاصة التي نسعّرها",
            p: [
              "يقدّر روم تو ريو المسافة من الرياض إلى عمّان بنحو 1441 كم وقرابة 14 ساعة ونصف قيادة. يخرج الطريق من الرياض نحو الشمال الغربي ويعبر وسط المملكة باتجاه الجوف ويصل إلى الحدود عند منفذ الحديثة، الذي تضعه سعوديبيديا على بعد نحو 36 كم من القريات. وفي الجانب الأردني يبعد منفذ العمري نحو 155 كم عن عمّان بحسب موقع السياحة الأردنية. ومع التوقف للراحة والصلاة والطعام ووقت المنفذ تملأ الرحلة يومًا كاملًا بسهولة.",
            ],
          },
          {
            h: "خطط لها يومًا ونصفًا لا مشوارًا",
            p: [
              "بسبب المسافة تقسم عائلات كثيرة الرحلة بمبيت في الطريق، مثلًا قرب الجوف أو القريات، وتعبر الحدود صباحًا بنشاط. أخبرنا هل تريدها يومًا طويلًا واحدًا أم يومين، ونسعّر الخطة التي تختارها. فالسلامة أولًا على طريق بهذا الطول، ولا نخطط الرحلة حول وقت وصول ثابت.",
            ],
          },
          {
            h: "من الرياض إلى عمّان: الخروج من العاصمة",
            p: [
              "تبدأ رحلات الذهاب عادةً من منزل في الأحياء الشمالية أو من فندق أو من مطار الملك خالد الدولي. والانطلاق المبكر يتجنب زحام الرياض ويترك ضوء النهار لعبور الحدود. ويمكن تسعير الاستقبال من مدن أبعد شمالًا على الطريق نفسه، مثل حائل أو سكاكا أو القريات، رحلةً مستقلة أقصر، فاذكر المدينة في طلبك.",
            ],
          },
          {
            h: "من عمّان إلى الرياض: طريق العودة",
            p: [
              "تبدأ رحلات العودة من عمّان أو من مطار الملكة علياء الدولي وتنتهي في الرياض. ويحتاج كل راكب إلى ما يخوّله دخول السعودية، فتحقق من الإقامة أو التأشيرة قبل السفر. وإن كنت عائدًا إلى الرياض لعمل في تاريخ محدد فاترك يومًا احتياطيًا؛ فالتأخر في المنفذ لا ينبغي أن يكلفك دوامك.",
            ],
          },
          {
            h: "سيارة أم طيران أم باص؟",
            p: [
              "تسيّر عدة شركات طيران رحلات بين الرياض وعمّان، والطيران أسرع لشخص أو اثنين بأمتعة قليلة. وتعمل الباصات أيضًا على هذا الطريق. أما العائلات فتختار البر حين تنقل أمتعة كثيرة أو تسافر مع كبار السن أو أطفال كثيرين أو تريد التحكم في مواعيدها. وأكثر ما يُطلب لهذه الرحلة جمس يوكن أو هيونداي ستاريا التي تتسع لسبعة ركاب وعشر حقائب أو أكثر.",
            ],
          },
        ],
        checklist: {
          h: "ما تضيفه إلى طلب الرياض – عمّان",
          items: [
            "الاتجاه والتاريخ ووقت الانطلاق المفضل",
            "يوم واحد طويل أم مبيت في الطريق",
            "منطقة الاستقبال في الرياض والوجهة في عمّان",
            "جنسيات الركاب والإقامة والتأشيرة",
            "عدد الركاب والأطفال وكبار السن والحقائب",
            "السيارة المفضلة: سيدان أو جمس يوكن أو هيونداي ستاريا",
          ],
        },
        faqs: [
          { q: "كم ساعة من الرياض إلى عمّان الأردن بالسيارة؟", a: "يقدّر روم تو ريو نحو 14 ساعة ونصف قيادة لمسافة تقارب 1441 كم، قبل التوقفات وإجراءات المنفذ. ويقسمها كثير من المسافرين على يومين." },
          { q: "ما المنفذ المستخدم من الرياض إلى الأردن؟", a: "عادةً منفذ الحديثة في الجانب السعودي قرب القريات، ومنفذ العمري في الجانب الأردني على بعد نحو 155 كم من عمّان." },
          { q: "هل يمكنني حجز سيارة خاصة من عمّان إلى الرياض؟", a: "يمكنك طلب رحلة العودة من عنوان في عمّان أو من مطار الملكة علياء الدولي، وتُسعَّر وتُؤكَّد قبل أن تلتزم." },
          { q: "هل يمكن المبيت في الطريق بين الرياض وعمّان؟", a: "نعم، اطلب المبيت في طلبك، وتُسعَّر خطة اليومين رحلةً واحدة." },
          { q: "هل يمكنكم استقبالنا من القريات أو سكاكا إلى عمّان؟", a: "يمكنك طلب الاستقبال من مدينة شمالية على الطريق نفسه، وتُسعَّر رحلةً مستقلة." },
        ],
      },
    },
  },
  /* ───────── Duba ⇄ Aqaba (stage 2, supplier-priced route) ───────── */
  {
    path: DUBA_AQABA,
    parent: JORDAN,
    variant: "default",
    service: "crossborder",
    related: [JORDAN, NEOM_AQABA, TABUK_AQABA, UMLUJ_AQABA, `${A}/tabuk-airport`, GMC],
    updated: U2,
    copy: {
      en: {
        nav: "Duba to Aqaba",
        title: "Duba to Aqaba Private Car Transfer",
        description: "Private car with a driver between Duba on the Red Sea and Aqaba, Jordan, either way, via the coast road and the Al-Durra crossing. About 308 km. Get a quote.",
        h1: "Duba to Aqaba by private car, up the Red Sea coast",
        eyebrow: "Cross-border · Duba ⇄ Aqaba",
        answer: "A private Duba to Aqaba transfer is a pre-booked car with a driver, for your party only, from Duba on Saudi Arabia's Red Sea coast to Aqaba in Jordan, or back. The road runs north along the coast through the NEOM area to Haql and crosses at Al-Durra. Rome2Rio puts it at about 308 km and 4 hours 20 minutes of driving, before border time. Each trip is quoted in writing before you commit.",
        summary: "A private road transfer between Duba and Aqaba along the Red Sea coast and through the Al-Durra crossing.",
        sections: [
          {
            h: "The coast road from Duba to the border",
            p: [
              "From Duba the road heads north with the Red Sea on the left, past Sharma and the NEOM coast, to the town of Haql at the top of the Gulf of Aqaba. Rome2Rio gives Duba to Haql as about 274 km. The Al-Durra crossing is roughly 30 km beyond Haql, and Aqaba about 30 km beyond the border, so almost all of the driving is on the Saudi side. Rome2Rio estimates about 308 km and 4 hours 20 minutes in total, before queues, stops and border processing.",
            ],
          },
          {
            h: "Duba to Aqaba: who starts here",
            p: [
              "Requests come from residents of Duba and the coast, from people working on projects in the area, and from travellers arriving by sea. Duba's port has ferry links across the Red Sea with Safaga in Egypt; if you are coming off a ferry, send the ship and the expected arrival time, because sailings can arrive late and the pickup is planned around the port exit rather than a fixed clock time. If you are flying in instead, Duba is about 86 km from NEOM Bay Airport near Sharma.",
            ],
          },
          {
            h: "Aqaba to Duba: heading south",
            p: [
              "The southbound trip starts at an Aqaba hotel, the port area or King Hussein International Airport and follows the same coast road back into Saudi Arabia. Every passenger needs the right to enter Saudi Arabia, such as residency, a visa or GCC citizenship, so check before you travel. If you are catching a ferry from Duba, tell us the sailing time; the border is the part of the day nobody can time exactly, so the plan leaves a margin before the port.",
            ],
          },
          {
            h: "Round trip or one way",
            p: [
              "Duba to Aqaba is far enough that most people stay at least one night, so the question is whether the same booking should bring you back. Tell us both dates if you know them; a return arranged in the same enquiry is quoted together and is usually simpler than two separate requests. If your return date may change, say so, and the quotation states how a date change is handled before you accept it.",
            ],
          },
        ],
        checklist: {
          h: "Include this in your Duba–Aqaba enquiry",
          items: [
            "Direction, date and time, or the ferry and its expected arrival",
            "Pickup point in Duba (home, hotel, port or project site) and Aqaba hotel or area",
            "One way or round trip, with the return date if known",
            "Passengers, children and luggage",
            "Each passenger's nationality and residency or visa status",
            "Vehicle preference: sedan, GMC Yukon or Hyundai Staria",
          ],
        },
        faqs: [
          { q: "How far is Duba from Aqaba by road?", a: "Rome2Rio gives about 308 km and about 4 hours 20 minutes of driving, along the coast via Haql and the Al-Durra crossing. Border time is extra and varies." },
          { q: "Which border do you cross between Duba and Aqaba?", a: "The usual crossing is Al-Durra, just north of Haql on the Gulf of Aqaba. Your quotation confirms the crossing and how it is handled." },
          { q: "Can you collect me from the ferry at Duba port?", a: "You can request a pickup at Duba port. Send the ship and expected arrival time; the pickup is planned around when you clear the port." },
          { q: "Is a round trip from Duba to Aqaba possible?", a: "Yes, ask for both dates in one enquiry. The round trip is quoted together, and the quotation says how a change of return date is handled." },
        ],
      },
      ar: {
        nav: "ضباء إلى العقبة",
        title: "توصيل خاص من ضباء إلى العقبة بالسيارة",
        description: "سيارة خاصة بسائق بين ضباء على البحر الأحمر والعقبة في الأردن بالاتجاهين، عبر الطريق الساحلي ومنفذ الدرة. نحو 308 كم. اطلب عرض سعر.",
        h1: "من ضباء إلى العقبة بسيارة خاصة على ساحل البحر الأحمر",
        eyebrow: "عبر الحدود · ضباء ⇄ العقبة",
        answer: "التوصيل الخاص من ضباء إلى العقبة سيارة بسائق محجوزة مسبقًا لك ولمرافقيك فقط، من ضباء على ساحل البحر الأحمر إلى العقبة في الأردن أو العكس. يتجه الطريق شمالًا على الساحل عبر منطقة نيوم إلى حقل ثم يعبر من منفذ الدرة. ويقدّره روم تو ريو بنحو 308 كم وقرابة 4 ساعات و20 دقيقة قيادة قبل وقت المنفذ. وتُسعَّر كل رحلة كتابيًا قبل أن تلتزم.",
        summary: "توصيل بري خاص بين ضباء والعقبة على ساحل البحر الأحمر عبر منفذ الدرة.",
        sections: [
          {
            h: "الطريق الساحلي من ضباء إلى الحدود",
            p: [
              "من ضباء يتجه الطريق شمالًا والبحر الأحمر على يسارك، مرورًا بشرما وساحل نيوم، حتى بلدة حقل في رأس خليج العقبة. ويذكر روم تو ريو أن المسافة من ضباء إلى حقل نحو 274 كم. ويقع منفذ الدرة على بعد نحو 30 كم بعد حقل، والعقبة على بعد نحو 30 كم بعد المنفذ، فمعظم القيادة داخل السعودية. ويقدّر روم تو ريو الرحلة كاملة بنحو 308 كم و4 ساعات و20 دقيقة، قبل الانتظار والتوقفات وإجراءات المنفذ.",
            ],
          },
          {
            h: "من ضباء إلى العقبة: من يبدأ من هنا",
            p: [
              "تصلنا الطلبات من سكان ضباء والساحل، ومن العاملين في مشاريع المنطقة، ومن القادمين بحرًا. فلميناء ضباء خطوط عبّارات عبر البحر الأحمر مع سفاجا في مصر؛ فإن كنت قادمًا على عبّارة فأرسل اسمها وموعد وصولها المتوقع، لأن الرحلات البحرية قد تتأخر، ويُخطط الاستقبال حول خروجك من الميناء لا حول ساعة ثابتة. وإن كنت قادمًا جوًّا فضباء على بعد نحو 86 كم من مطار خليج نيوم قرب شرما.",
            ],
          },
          {
            h: "من العقبة إلى ضباء: الاتجاه جنوبًا",
            p: [
              "تبدأ رحلة الجنوب من فندق في العقبة أو منطقة الميناء أو مطار الملك الحسين الدولي، وتسلك الطريق الساحلي نفسه عائدة إلى السعودية. ويحتاج كل راكب إلى ما يخوّله دخول المملكة، كالإقامة أو التأشيرة أو الجنسية الخليجية، فتحقق قبل السفر. وإن كنت ستلحق عبّارة من ضباء فأخبرنا بموعد إبحارها؛ فالمنفذ هو الجزء الذي لا يمكن توقيته بدقة، ولذلك يترك التخطيط هامشًا قبل الميناء.",
            ],
          },
          {
            h: "ذهاب فقط أم ذهاب وعودة",
            p: [
              "المسافة بين ضباء والعقبة تجعل معظم المسافرين يبيتون ليلة على الأقل، فيبقى السؤال: هل يشمل الحجز نفسه العودة؟ أرسل التاريخين إن كنت تعرفهما؛ فالعودة المطلوبة في الطلب نفسه تُسعَّر معًا وهي غالبًا أسهل من طلبين منفصلين. وإن كان تاريخ العودة قد يتغير فاذكر ذلك، ويوضح عرض السعر طريقة التعامل مع تغيير التاريخ قبل أن توافق.",
            ],
          },
        ],
        checklist: {
          h: "ما تضيفه إلى طلب ضباء – العقبة",
          items: [
            "الاتجاه والتاريخ والوقت، أو العبّارة وموعد وصولها المتوقع",
            "مكان الاستقبال في ضباء (منزل أو فندق أو ميناء أو موقع مشروع) والفندق أو المنطقة في العقبة",
            "ذهاب فقط أو ذهاب وعودة، مع تاريخ العودة إن كان معروفًا",
            "عدد الركاب والأطفال والحقائب",
            "جنسية كل راكب وحالة إقامته أو تأشيرته",
            "السيارة المفضلة: سيدان أو جمس يوكن أو هيونداي ستاريا",
          ],
        },
        faqs: [
          { q: "كم المسافة من ضباء إلى العقبة بالسيارة؟", a: "يذكر روم تو ريو نحو 308 كم وقرابة 4 ساعات و20 دقيقة قيادة على الساحل عبر حقل ومنفذ الدرة، ووقت المنفذ إضافي ويتفاوت." },
          { q: "ما المنفذ بين ضباء والعقبة؟", a: "المنفذ المعتاد هو الدرة شمال حقل على خليج العقبة، ويؤكد عرض السعر المنفذ وطريقة العبور." },
          { q: "هل يمكنكم استقبالي من العبّارة في ميناء ضباء؟", a: "يمكنك طلب الاستقبال من ميناء ضباء. أرسل اسم العبّارة وموعد وصولها المتوقع، ويُخطط الاستقبال حول خروجك من الميناء." },
          { q: "هل يمكن حجز ذهاب وعودة بين ضباء والعقبة؟", a: "نعم، اذكر التاريخين في طلب واحد. تُسعَّر الرحلتان معًا، ويوضح عرض السعر طريقة التعامل مع تغيير تاريخ العودة." },
        ],
      },
    },
  },

  /* ───────── Umluj ⇄ Aqaba (stage 2, supplier-priced route) ───────── */
  {
    path: UMLUJ_AQABA,
    parent: JORDAN,
    variant: "default",
    service: "crossborder",
    related: [JORDAN, DUBA_AQABA, NEOM_AQABA, `${A}/yanbu-airport`, GMC, STARIA],
    updated: U2,
    copy: {
      en: {
        nav: "Umluj to Aqaba",
        title: "Umluj to Aqaba Private Car, Red Sea to Jordan",
        description: "Private car with a driver from Umluj and the Red Sea resorts to Aqaba, Jordan, or back. About 618 km up the coast via Al-Durra: a full day. Request a quote.",
        h1: "Umluj to Aqaba by private car: a full day up the Red Sea coast",
        eyebrow: "Cross-border · Umluj ⇄ Aqaba",
        answer: "Umluj to Aqaba is a full-day road journey of about 618 km (Rome2Rio: close to 9 hours at the wheel, border time extra) from Umluj or the Red Sea resorts to Aqaba in Jordan. RideSaudi arranges it as a private car with a driver that carries only your group, in either direction, up the coast through Al Wajh, Duba and NEOM to Haql and the Al-Durra crossing. You get a written quotation first.",
        summary: "A long private road transfer between Umluj, the Red Sea resorts and Aqaba via the coast and the Al-Durra crossing.",
        sections: [
          {
            h: "Nearly the whole Saudi Red Sea coast north of Umluj",
            p: [
              "This is the longest of the Aqaba routes we quote. From Umluj the road runs north along the coast through Al Wajh and Duba, then past Sharma and the NEOM coast to Haql, where the Al-Durra crossing leads into Jordan about 30 km from Aqaba. Rome2Rio puts the trip at about 618 km and around 8 hours 50 minutes at the wheel. With prayer and meal stops and the border, plan for a full day, and start early so the crossing happens in daylight.",
            ],
          },
          {
            h: "From the Red Sea resorts to Jordan",
            p: [
              "Many travellers on this route are combining two holidays: a stay at the Red Sea resorts around Umluj and Al Wajh, then Aqaba, Wadi Rum or Petra in Jordan. Pickups can be requested from a resort, from Umluj town, or from an airport: Yanbu airport is about 145 km south of Umluj. Name the resort and the time you check out; resort access roads and gate procedures add time to the first part of the day.",
            ],
          },
          {
            h: "Aqaba to Umluj: coming back to the Red Sea",
            p: [
              "Southbound, the day starts at an Aqaba hotel or King Hussein International Airport and ends at your resort or address in Umluj. Re-entry to the Kingdom is checked at Al-Durra early in the day, so make sure every visa or residency permit in the group is valid for it. Resorts often have set check-in times and arrival procedures; tell us the latest time you can arrive, and we plan the start around it rather than promising an arrival time across a border.",
            ],
          },
          {
            h: "Should you split the drive?",
            p: [
              "Nine hours of driving plus a border is a lot for small children or elderly passengers. Some travellers stop overnight halfway, for example around Duba or the NEOM coast, and finish the trip the next morning. Tell us whether you want one long day or two shorter ones; each plan is quoted as one trip. For a group with a lot of luggage, the Hyundai Staria takes up to 7 passengers and 10 or more bags.",
            ],
          },
        ],
        checklist: {
          h: "Include this in your Umluj–Aqaba enquiry",
          items: [
            "Travel date and the resort check-out (northbound) or latest check-in (southbound)",
            "Resort name or Umluj address, plus your Aqaba hotel or next stop in Jordan",
            "Whether you want to break the drive with a night on the way",
            "Whether the same booking should bring you back, and when",
            "Group make-up: adults, small children, older travellers, suitcases and dive or beach gear",
            "Nationalities in the group, with visa or residency details for both countries",
          ],
        },
        faqs: [
          { q: "How long is the drive from Umluj to Aqaba?", a: "Rome2Rio gives about 618 km and about 8 hours 50 minutes of driving up the coast, before stops and the Al-Durra border. Plan for a full day." },
          { q: "Can you pick us up from a Red Sea resort near Umluj for Aqaba?", a: "You can request a pickup from the resort. Name it and your check-out time, and the trip is quoted and confirmed before you commit." },
          { q: "Can we stop overnight between Umluj and Aqaba?", a: "Yes, ask for an overnight stop, for example around Duba or the NEOM coast. The two-day plan is quoted as one trip." },
          { q: "Do you drive the Umluj to Aqaba route through the NEOM coast?", a: "Yes, the usual road runs up the coast past Duba and the NEOM area to Haql, then into Jordan at Al-Durra. The quotation states the route and crossing." },
        ],
      },
      ar: {
        nav: "أملج إلى العقبة",
        title: "من أملج إلى العقبة بسيارة خاصة",
        description: "سيارة خاصة بسائق من أملج ومنتجعات البحر الأحمر إلى العقبة في الأردن أو العكس. نحو 618 كم على الساحل عبر منفذ الدرة: يوم كامل. اطلب عرض سعر.",
        h1: "من أملج إلى العقبة بسيارة خاصة: يوم كامل على ساحل البحر الأحمر",
        eyebrow: "عبر الحدود · أملج ⇄ العقبة",
        answer: "رحلة أملج إلى العقبة يوم كامل على الطريق لمسافة نحو 618 كم (يقدّرها روم تو ريو بقرابة 9 ساعات قيادة، ووقت المنفذ إضافي) من أملج أو منتجعات البحر الأحمر إلى العقبة في الأردن. وترتّبها RideSaudi سيارةً خاصة بسائق لمجموعتك وحدها، بالاتجاهين، صعودًا مع الساحل عبر الوجه وضباء ونيوم إلى حقل ومنفذ الدرة. ويصلك عرض سعر مكتوب أولًا.",
        summary: "توصيل بري خاص طويل بين أملج ومنتجعات البحر الأحمر والعقبة عبر الساحل ومنفذ الدرة.",
        sections: [
          {
            h: "معظم ساحل البحر الأحمر السعودي شمال أملج",
            p: [
              "هذا أطول مسارات العقبة التي نسعّرها. فمن أملج يتجه الطريق شمالًا على الساحل عبر الوجه وضباء، ثم يمر بشرما وساحل نيوم حتى حقل، حيث يدخل منفذ الدرة إلى الأردن على بعد نحو 30 كم من العقبة. ويقدّر روم تو ريو الرحلة بنحو 618 كم وقرابة 8 ساعات و50 دقيقة قيادة. ومع التوقف للصلاة والطعام ووقت المنفذ خطط ليوم كامل، وانطلق مبكرًا ليكون العبور في النهار.",
            ],
          },
          {
            h: "من منتجعات البحر الأحمر إلى الأردن",
            p: [
              "كثير من المسافرين على هذا الطريق يجمعون بين إجازتين: إقامة في منتجعات البحر الأحمر حول أملج والوجه، ثم العقبة أو وادي رم أو البتراء في الأردن. ويمكن طلب الاستقبال من المنتجع أو من بلدة أملج أو من مطار: فمطار ينبع على بعد نحو 145 كم جنوب أملج. اذكر اسم المنتجع ووقت المغادرة؛ فطرق الوصول إلى المنتجعات وإجراءات البوابات تضيف وقتًا إلى أول اليوم.",
            ],
          },
          {
            h: "من العقبة إلى أملج: العودة إلى البحر الأحمر",
            p: [
              "في الاتجاه جنوبًا يبدأ اليوم من فندق في العقبة أو مطار الملك الحسين الدولي وينتهي في منتجعك أو عنوانك في أملج. ويُفحص الدخول إلى المملكة في منفذ الدرة في أول اليوم، فتأكد أن تأشيرة كل فرد في المجموعة أو إقامته صالحة لذلك. وللمنتجعات غالبًا أوقات وصول وإجراءات محددة؛ أخبرنا بآخر وقت يمكنك الوصول فيه، ونخطط الانطلاق حوله بدل أن نَعِد بوقت وصول عبر الحدود.",
            ],
          },
          {
            h: "هل تقسم الرحلة على يومين؟",
            p: [
              "تسع ساعات قيادة مع منفذ حدودي يوم طويل على الأطفال الصغار وكبار السن. ولذلك يبيت بعض المسافرين في منتصف الطريق، مثلًا حول ضباء أو ساحل نيوم، ويكملون صباح اليوم التالي. أخبرنا هل تريد يومًا طويلًا واحدًا أم يومين أقصر، وتُسعَّر كل خطة رحلةً واحدة. وللمجموعات ذات الأمتعة الكثيرة تتسع هيونداي ستاريا لسبعة ركاب وعشر حقائب أو أكثر.",
            ],
          },
        ],
        checklist: {
          h: "ما تضيفه إلى طلب أملج – العقبة",
          items: [
            "تاريخ السفر ووقت المغادرة من المنتجع (شمالًا) أو آخر وقت للوصول إليه (جنوبًا)",
            "اسم المنتجع أو العنوان في أملج، مع الفندق في العقبة أو المحطة التالية في الأردن",
            "هل تريد كسر الرحلة بليلة في الطريق",
            "هل يعيدك الحجز نفسه، ومتى",
            "تكوين المجموعة: البالغون والأطفال الصغار وكبار السن والحقائب وأدوات الغوص أو البحر",
            "جنسيات أفراد المجموعة مع بيانات التأشيرة أو الإقامة للبلدين",
          ],
        },
        faqs: [
          { q: "كم تستغرق الرحلة من أملج إلى العقبة بالسيارة؟", a: "يذكر روم تو ريو نحو 618 كم وقرابة 8 ساعات و50 دقيقة قيادة على الساحل، قبل التوقفات ومنفذ الدرة. خطط ليوم كامل." },
          { q: "هل يمكنكم استقبالنا من منتجع على البحر الأحمر قرب أملج إلى العقبة؟", a: "يمكنك طلب الاستقبال من المنتجع. اذكر اسمه ووقت المغادرة، وتُسعَّر الرحلة وتُؤكَّد قبل أن تلتزم." },
          { q: "هل يمكن المبيت في الطريق بين أملج والعقبة؟", a: "نعم، اطلب المبيت مثلًا حول ضباء أو ساحل نيوم، وتُسعَّر خطة اليومين رحلةً واحدة." },
          { q: "هل يمر طريق أملج إلى العقبة بساحل نيوم؟", a: "نعم، يصعد الطريق المعتاد مع الساحل مرورًا بضباء ومنطقة نيوم إلى حقل، ثم يدخل الأردن من منفذ الدرة. ويحدد عرض السعر الطريق والمنفذ." },
        ],
      },
    },
  },
];

/** Links into the cluster from existing pages (SEO-RULES 7A: 3+ contextual links each). */
const addLinks: { path: string; section: number | string; related: string; text: Record<Locale, string> }[] = [
  {
    path: `${A}/tabuk-airport`,
    section: "Tabuk airport or NEOM Bay Airport (NUM)?",
    related: DUBA_AQABA,
    text: {
      en: "From Duba the coast road continues north into Jordan: see [Duba to Aqaba by private car](services/intercity-transfers/duba-to-aqaba).",
      ar: "ومن ضباء يكمل الطريق الساحلي شمالًا إلى الأردن: راجع [من ضباء إلى العقبة بسيارة خاصة](services/intercity-transfers/duba-to-aqaba).",
    },
  },
  {
    path: `${A}/yanbu-airport`,
    section: "North along the coast to Umluj",
    related: UMLUJ_AQABA,
    text: {
      en: "Some resort guests carry on to Jordan afterwards; the whole coast road is set out on [Umluj to Aqaba by private car](services/intercity-transfers/umluj-to-aqaba).",
      ar: "ويكمل بعض نزلاء المنتجعات بعد ذلك إلى الأردن، والطريق الساحلي كله موضح في صفحة [من أملج إلى العقبة بسيارة خاصة](services/intercity-transfers/umluj-to-aqaba).",
    },
  },
  {
    path: NEOM_AQABA,
    section: 0,
    related: DUBA_AQABA,
    text: {
      en: "Starting further south on the coast? See [Duba to Aqaba](services/intercity-transfers/duba-to-aqaba) or, from the Red Sea resorts, [Umluj to Aqaba](services/intercity-transfers/umluj-to-aqaba).",
      ar: "تبدأ من أبعد جنوبًا على الساحل؟ راجع [من ضباء إلى العقبة](services/intercity-transfers/duba-to-aqaba)، أو من منتجعات البحر الأحمر [من أملج إلى العقبة](services/intercity-transfers/umluj-to-aqaba).",
    },
  },
  {
    path: TABUK_AQABA,
    section: 0,
    related: DUBA_AQABA,
    text: {
      en: "The same coastal crossing also serves trips from [Duba to Aqaba](services/intercity-transfers/duba-to-aqaba).",
      ar: "ويخدم المنفذ الساحلي نفسه أيضًا رحلات [من ضباء إلى العقبة](services/intercity-transfers/duba-to-aqaba).",
    },
  },
  {
    path: JORDAN,
    section: 2,
    related: UMLUJ_AQABA,
    text: {
      en: "Further down the Red Sea coast, [Duba to Aqaba](services/intercity-transfers/duba-to-aqaba) and [Umluj to Aqaba](services/intercity-transfers/umluj-to-aqaba) use the same Al-Durra crossing at the end of the coast road.",
      ar: "وأبعد جنوبًا على ساحل البحر الأحمر تستخدم رحلات [من ضباء إلى العقبة](services/intercity-transfers/duba-to-aqaba) و[من أملج إلى العقبة](services/intercity-transfers/umluj-to-aqaba) منفذ الدرة نفسه في نهاية الطريق الساحلي.",
    },
  },
  {
    path: `${C}/tabuk`,
    section: 1,
    related: TABUK_AMMAN,
    text: {
      en: "Tabuk is also the starting point for road trips into Jordan: see [Tabuk to Amman by private car](services/intercity-transfers/tabuk-to-amman) and [Tabuk to Aqaba](services/intercity-transfers/tabuk-to-aqaba).",
      ar: "وتبوك أيضًا نقطة انطلاق للرحلات البرية إلى الأردن: راجع [من تبوك إلى عمّان بسيارة خاصة](services/intercity-transfers/tabuk-to-amman) و[من تبوك إلى العقبة](services/intercity-transfers/tabuk-to-aqaba).",
    },
  },
  {
    path: `${A}/tabuk-airport`,
    section: 1,
    related: NEOM_AQABA,
    text: {
      en: "Travellers heading on to Jordan by road can plan [NEOM and Haql to Aqaba](services/intercity-transfers/neom-to-aqaba) or the wider [Saudi Arabia to Jordan](services/cross-border-transfers/jordan) options.",
      ar: "ومن يكمل برًّا إلى الأردن يمكنه التخطيط عبر صفحة [من نيوم وحقل إلى العقبة](services/intercity-transfers/neom-to-aqaba) أو خيارات [التوصيل من السعودية إلى الأردن](services/cross-border-transfers/jordan).",
    },
  },
  {
    path: `${I}/riyadh-to-tabuk`,
    section: 0,
    related: RIYADH_AMMAN,
    text: {
      en: "Going on to Jordan rather than stopping in Tabuk? The direct road north is set out on [Riyadh to Amman by private car](services/intercity-transfers/riyadh-to-amman).",
      ar: "هل تكمل إلى الأردن بدل التوقف في تبوك؟ الطريق المباشر شمالًا موضح في صفحة [من الرياض إلى عمّان بسيارة خاصة](services/intercity-transfers/riyadh-to-amman).",
    },
  },
  {
    path: `${C}/riyadh`,
    section: 0,
    related: RIYADH_AMMAN,
    text: {
      en: "The longest road requests from Riyadh include [Riyadh to Amman in Jordan](services/intercity-transfers/riyadh-to-amman).",
      ar: "ومن أطول الرحلات البرية المطلوبة من الرياض [الرياض إلى عمّان في الأردن](services/intercity-transfers/riyadh-to-amman).",
    },
  },
];

export function applyJordan(pages: ServicePage[]) {
  for (const a of addLinks) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`jordan: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const idx = typeof a.section === "number" ? a.section : p.copy.en.sections.findIndex((x) => x.h === a.section);
      const s = p.copy[l].sections[idx];
      if (!s) throw new Error(`jordan: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!p.related.includes(a.related)) p.related.push(a.related);
  }
  // The cross-border hub (rewritten in ./cross-border.ts) lists routes by country and the crossing each country uses.
  const hub = pages.find((x) => x.path === X);
  if (!hub) throw new Error("jordan: cross-border hub missing");
  const add: Record<Locale, [string, string]> = {
    en: [
      "Jordan: [Tabuk to Amman](services/intercity-transfers/tabuk-to-amman), [Tabuk to Aqaba](services/intercity-transfers/tabuk-to-aqaba), [NEOM and Haql to Aqaba](services/intercity-transfers/neom-to-aqaba), [Riyadh to Amman](services/intercity-transfers/riyadh-to-amman)",
      "Jordan: three crossings, so the route decides: Al-Haditha / Al-Omari from the interior and Riyadh, Halat Ammar / Al-Mudawwara from Tabuk towards Amman, and the Haql area / Al-Durra on the Gulf of Aqaba coast. See [Saudi Arabia to Jordan](services/cross-border-transfers/jordan).",
    ],
    ar: [
      "الأردن: [من تبوك إلى عمّان](services/intercity-transfers/tabuk-to-amman)، [من تبوك إلى العقبة](services/intercity-transfers/tabuk-to-aqaba)، [من نيوم وحقل إلى العقبة](services/intercity-transfers/neom-to-aqaba)، [من الرياض إلى عمّان](services/intercity-transfers/riyadh-to-amman)",
      "الأردن: ثلاثة منافذ، فالمسار هو الذي يحدد: الحديثة / العمري من وسط المملكة والرياض، وحالة عمار / المدورة من تبوك نحو عمّان، ومنطقة حقل / الدرة على ساحل خليج العقبة. راجع [من السعودية إلى الأردن](services/cross-border-transfers/jordan).",
    ],
  };
  for (const l of ["en", "ar"] as Locale[]) {
    const lists = hub.copy[l].sections.filter((s) => s.list && s.list.length >= 4);
    if (lists.length < 2) throw new Error(`jordan: hub route/border lists missing (${l})`);
    lists[0].list!.push(add[l][0]);
    lists[1].list!.push(add[l][1]);
  }
  hub.copy.en.description = hub.copy.en.description.replace("Bahrain and Kuwait", "Bahrain, Kuwait and Jordan");
  hub.copy.ar.description = hub.copy.ar.description.replace("والبحرين والكويت", "والبحرين والكويت والأردن");
  if (!hub.related.includes(JORDAN)) hub.related.push(JORDAN);
}
