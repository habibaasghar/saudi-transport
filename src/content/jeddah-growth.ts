import type { Locale } from "@/i18n/routing";
import type { ServicePage, Section } from "./types";

/**
 * Jeddah authority pass 1 (2026-12-02). Competitor check (umrahtaxionline.com, taxisaudiarabia.com, easytaxiksa.com):
 * every rival Umrah site has a "Jeddah airport to Madinah" page; ours folded that intent into jeddah-to-madinah. Our
 * Jeddah-airport-to-Makkah page had no distance or terminal facts at all, and the KAEC page quoted only "about 100 km
 * from public sources".
 *
 * - New: services/umrah-transport/jeddah-airport-to-madinah (landing at JED and driving straight to Madinah).
 * - Upgraded: jeddah-airport-to-makkah (terminal table, ihram, airport train), king-abdullah-economic-city (verified
 *   distances, Jeddah-to-KAEC title).
 * No Jeddah-to-KAEC route page: the KAEC location page already owns that intent, so a second page would compete with it.
 *
 * Every distance and time: Google Maps, driving, usual traffic, no stops, read 2 Dec 2026, start and end named per row.
 * No prices, train journey times or airline-terminal assignments are stated as facts.
 */
const U = "2026-12-02";
const S = "services";
const UM = `${S}/umrah-transport`;
const I = `${S}/intercity-transfers`;
const A = `${S}/airport-transfers`;
const C = `${S}/city-transport`;

export const JED_MADINAH = `${UM}/jeddah-airport-to-madinah`;
const JED_MAKKAH = `${UM}/jeddah-airport-to-makkah`;
const KAEC = `${C}/king-abdullah-economic-city`;

type L<T> = Record<Locale, T>;
const src: L<string> = { en: "Google Maps, usual traffic, no stops, checked 2 Dec 2026", ar: "خرائط جوجل، حركة سير معتادة، دون توقف، تحقق في 2 ديسمبر 2026" };

export const jeddahAirportToMadinah: ServicePage = {
  path: JED_MADINAH,
  parent: UM,
  variant: "umrah",
  service: "umrah",
  related: [`${A}/jeddah-airport`, `${I}/jeddah-to-madinah`, `${I}/madinah-to-makkah`, `${C}/madinah`, `${UM}/madinah-ziyarat`, JED_MAKKAH, "fleet/hyundai-staria-with-driver", "fleet/gmc-yukon-with-driver"],
  updated: U,
  copy: {
    en: {
      nav: "Jeddah Airport to Madinah",
      title: "Jeddah Airport to Madinah Private Car: 395 km",
      description: "Land at Jeddah (JED) and go straight to your Madinah hotel by private car: about 395 km, under 4 hours on Route 15. GMC, Staria or sedan. Quote on WhatsApp.",
      h1: "Jeddah airport to Madinah by private car, straight from arrivals to your hotel",
      eyebrow: "Umrah Transport · JED to Madinah",
      answer: "A private car from Jeddah's King Abdulaziz Airport to Madinah covers about 395 km from Terminal 1 to the Prophet's Mosque, around 3 hours 49 minutes on Route 15 before stops (Google Maps, December 2026). The driver meets you after baggage and takes your party, and only your party, to the hotel door or the nearest permitted drop-off.",
      summary: "Landing at Jeddah and going to Madinah first: about 395 km by private car, under four hours before stops.",
      sections: [
        {
          h: "Madinah first, Makkah later",
          p: [
            "Many pilgrims who land in Jeddah do not go to Makkah first. They spend their first days in Madinah, then travel down to Makkah for Umrah at the end of the trip. This order has a practical advantage: travellers going to Madinah first do not need to be in ihram on the plane, because they will enter ihram later at Dhul Hulaifah (Abyar Ali), the miqat on the Madinah side, on the way to Makkah. Follow the guidance of your own scholar or group leader on the ruling.",
            "For that later leg, see Madinah to Makkah, where the stop at the miqat is planned into the journey.",
          ],
        },
        {
          h: "Which terminal you land at changes the start, not the road",
          p: [
            "King Abdulaziz International Airport has more than one passenger terminal. Terminal 1 handles most flights today; some foreign airlines use the North Terminal, and the Hajj Terminal is used mainly for pilgrim flights in season. From Terminal 1 the drive is about 395 km; from the North Terminal about 388 km. Both join Route 15 north towards Madinah. Your ticket names the terminal; send it with the flight number so the driver waits at the right arrivals hall.",
          ],
        },
        {
          h: "Four hours after a long flight",
          p: [
            "The road is a straight, well-made motorway, but it comes on top of a flight, immigration and baggage. Families with children or elderly parents usually ask for one rest and prayer stop on the way; there are service stations along Route 15. Say in your enquiry if you want a stop, and whether anyone needs help with walking or a wheelchair, so the time and the vehicle are planned for it.",
            "Night arrivals are common on flights from South Asia, the UK and Europe. Give the scheduled landing time; we follow the flight, so a delay moves the pickup rather than cancelling it.",
          ],
        },
        {
          h: "Car or Haramain train from the airport?",
          p: [
            "The Haramain high-speed railway has a station at the airport, next to Terminal 1, with services to Madinah. The train is quick between stations, but it fixes your departure to the timetable, limits luggage, and ends at Madinah's station in Knowledge Economic City, about 12 km from the Prophet's Mosque, where you need another car. A private car suits families with many bags, groups who want to stay together, late arrivals after the last convenient train, and anyone who wants to be dropped at the hotel without changing. Check current train timetables with the railway before you compare.",
          ],
        },
        {
          h: "Which vehicle to request",
          p: [
            "Arrival day is when luggage is at its peak, so count every suitcase, cabin bag and Zamzam carton you expect on the way home too. A sedan suits one or two travellers with light bags. A GMC Yukon gives a family more room on a four-hour road. A Hyundai Staria takes up to 7 passengers with 10 or more bags, so a large family or a small group stays in one vehicle. The quotation confirms which vehicle is available for your landing time.",
          ],
        },
      ],
      table: {
        h: "Jeddah airport to Madinah: distance and time",
        head: ["From", "To", "Road distance and time"],
        rows: [
          ["King Abdulaziz Airport, Terminal 1", "Prophet's Mosque area, Madinah", "About 395 km, about 3 h 49 min via Route 15"],
          ["King Abdulaziz Airport, North Terminal", "Prophet's Mosque area, Madinah", "About 388 km, about 3 h 46 min via Route 15"],
          ["King Abdulaziz Airport, North Terminal", "Prophet's Mosque area, Madinah (coast road)", "About 404 km, about 4 h 21 min via Route 5 and Route 60"],
          ["Train alternative", "Haramain station at Terminal 1 to Madinah station", "Madinah station is about 12 km from the Prophet's Mosque; check the railway's timetable"],
          ["Source", src.en, ""],
        ],
      },
      checklist: {
        h: "Include this in your Jeddah airport to Madinah enquiry",
        items: [
          "Airline, flight number, landing date and time",
          "Terminal shown on your ticket (Terminal 1, North or Hajj)",
          "Madinah hotel name and the gate you use",
          "Adults and children, and anyone who needs walking help or a wheelchair",
          "Large suitcases, cabin bags and any extra boxes",
          "Rest or prayer stop wanted, and any later legs: Madinah to Makkah, ziyarat or the airport",
        ],
      },
      faqs: [
        { q: "How far is Jeddah airport from Madinah by road?", a: "About 395 km from Terminal 1 to the Prophet's Mosque area, around 3 hours 49 minutes on Route 15 in usual traffic, before stops (Google Maps, December 2026). From the North Terminal it is about 388 km." },
        { q: "Can I go from Jeddah airport straight to Madinah and do Umrah later?", a: "Yes. Many pilgrims spend their first days in Madinah and travel to Makkah at the end of the trip, entering ihram at Dhul Hulaifah (Abyar Ali) on the way. Ask your scholar or group leader about the ruling for your own case." },
        { q: "Do I need to be in ihram for the drive from Jeddah airport to Madinah?", a: "Travellers who go to Madinah first usually enter ihram later, at Dhul Hulaifah, when they leave Madinah for Makkah. If you are unsure about your own situation, follow the guidance of your scholar or Umrah group." },
        { q: "Can we stop for prayer or rest between Jeddah airport and Madinah?", a: "Yes. Ask for it in your enquiry and the stop is planned into the timing. Route 15 has service stations with prayer areas along the way." },
        { q: "Is the price for Jeddah airport to Madinah per person or per car?", a: "Per vehicle. The quotation is for the whole private car for your party, and the number of passengers and bags decides which vehicle fits." },
        { q: "What if my flight into Jeddah is delayed?", a: "Send the flight number with your enquiry. The pickup follows the actual landing time, and you can message the new time on WhatsApp if anything changes." },
        { q: "Is the train from Jeddah airport to Madinah better than a private car?", a: "The Haramain train runs from the airport station at Terminal 1, but you travel to the timetable with limited luggage and still need a car from Madinah station, about 12 km from the Prophet's Mosque. A private car goes door to door with all your bags." },
      ],
    },
    ar: {
      nav: "من مطار جدة إلى المدينة",
      title: "من مطار جدة إلى المدينة بسيارة خاصة: 395 كم",
      description: "من مطار الملك عبدالعزيز بجدة إلى فندقك في المدينة المنورة مباشرة بسيارة خاصة: نحو 395 كم وأقل من 4 ساعات على طريق 15. جمس أو ستاريا أو سيدان، وعرض السعر على واتساب.",
      h1: "من مطار جدة إلى المدينة المنورة بسيارة خاصة، من صالة الوصول إلى باب الفندق",
      eyebrow: "نقل المعتمرين · من مطار جدة إلى المدينة",
      answer: "السيارة الخاصة من مطار الملك عبدالعزيز الدولي بجدة إلى المدينة المنورة تقطع نحو 395 كم من الصالة 1 إلى منطقة المسجد النبوي، قرابة 3 ساعات و49 دقيقة على طريق 15 قبل التوقفات (خرائط جوجل، ديسمبر 2026). يستقبلك السائق بعد استلام الحقائب ويوصل مجموعتك وحدها إلى باب الفندق أو أقرب نقطة نزول مسموح بها.",
      summary: "تهبط في جدة وتبدأ بالمدينة: نحو 395 كم بسيارة خاصة، أقل من أربع ساعات قبل التوقفات.",
      sections: [
        {
          h: "المدينة أولًا ثم مكة",
          p: [
            "كثير من المعتمرين الذين يهبطون في جدة لا يبدؤون بمكة، بل يقضون أيامهم الأولى في المدينة المنورة ثم ينزلون إلى مكة لأداء العمرة في آخر الرحلة. ولهذا الترتيب فائدة عملية: من يتجه إلى المدينة أولًا لا يحتاج إلى الإحرام في الطائرة، لأنه يحرم لاحقًا من ذي الحليفة (أبيار علي)، ميقات أهل المدينة، في طريقه إلى مكة. واتبع في الحكم توجيه من تثق بعلمه أو مرشد مجموعتك.",
            "وللمشوار اللاحق راجع صفحة من المدينة إلى مكة، حيث يُخطَّط التوقف عند الميقات ضمن الرحلة.",
          ],
        },
        {
          h: "صالة الوصول تغيّر نقطة البداية لا الطريق",
          p: [
            "في مطار الملك عبدالعزيز الدولي أكثر من صالة ركاب: الصالة 1 تخدم معظم الرحلات اليوم، وتستخدم بعض شركات الطيران الأجنبية الصالة الشمالية، أما صالة الحجاج فتُستعمل غالبًا لرحلات الحجاج والمعتمرين في المواسم. من الصالة 1 المسافة نحو 395 كم، ومن الصالة الشمالية نحو 388 كم، وكلاهما يلتقي بطريق 15 شمالًا نحو المدينة. اسم الصالة مكتوب في تذكرتك، فأرسله مع رقم الرحلة لينتظرك السائق في صالة الوصول الصحيحة.",
          ],
        },
        {
          h: "أربع ساعات بعد رحلة طويلة",
          p: [
            "الطريق سريع ومستقيم ومعبّد جيدًا، لكنه يأتي بعد الطيران والجوازات والحقائب. العائلات التي معها أطفال أو كبار سن تطلب عادة توقفًا واحدًا للراحة والصلاة، وعلى طريق 15 محطات خدمة. اذكر في طلبك إن أردت التوقف، وهل يحتاج أحد إلى مساعدة في المشي أو إلى كرسي متحرك، ليُخطَّط الوقت والسيارة على ذلك.",
            "الوصول ليلًا شائع في الرحلات القادمة من جنوب آسيا وبريطانيا وأوروبا. أرسل موعد الهبوط المجدول، فنحن نتابع الرحلة، والتأخير يؤجل الاستقبال ولا يلغيه.",
          ],
        },
        {
          h: "السيارة أم قطار الحرمين من المطار؟",
          p: [
            "لقطار الحرمين السريع محطة في المطار بجوار الصالة 1 وفيها رحلات إلى المدينة. القطار سريع بين المحطتين، لكنه يربطك بجدول الرحلات ويحد من الأمتعة، وينتهي في محطة المدينة بمدينة المعرفة الاقتصادية على بعد نحو 12 كم من المسجد النبوي، فتحتاج سيارة أخرى. أما السيارة الخاصة فتناسب العائلة كثيرة الحقائب والمجموعة التي تريد البقاء معًا ومن يصل متأخرًا بعد آخر قطار مناسب ومن يريد النزول عند الفندق دون تبديل. راجع جداول القطار الحالية لدى الخطوط قبل المقارنة.",
          ],
        },
        {
          h: "أي سيارة تطلب؟",
          p: [
            "يوم الوصول هو يوم أكثر الحقائب، فاحسب كل حقيبة كبيرة وحقيبة يد وكرتون زمزم تتوقع حمله في العودة أيضًا. السيدان تناسب شخصًا أو اثنين بحقائب خفيفة، وجمس يوكن يمنح العائلة مساحة أكبر في طريق أربع ساعات، أما هيونداي ستاريا فتتسع لسبعة ركاب مع عشر حقائب أو أكثر فتبقى العائلة الكبيرة أو المجموعة الصغيرة في سيارة واحدة. ويؤكد عرض السعر السيارة المتاحة لموعد وصولك.",
          ],
        },
      ],
      table: {
        h: "من مطار جدة إلى المدينة: المسافة والوقت",
        head: ["من", "إلى", "المسافة والوقت بالطريق"],
        rows: [
          ["مطار الملك عبدالعزيز، الصالة 1", "منطقة المسجد النبوي، المدينة المنورة", "نحو 395 كم، قرابة 3 ساعات و49 دقيقة عبر طريق 15"],
          ["مطار الملك عبدالعزيز، الصالة الشمالية", "منطقة المسجد النبوي، المدينة المنورة", "نحو 388 كم، قرابة 3 ساعات و46 دقيقة عبر طريق 15"],
          ["مطار الملك عبدالعزيز، الصالة الشمالية", "منطقة المسجد النبوي (الطريق الساحلي)", "نحو 404 كم، قرابة 4 ساعات و21 دقيقة عبر طريق 5 وطريق 60"],
          ["بديل القطار", "محطة الحرمين عند الصالة 1 إلى محطة المدينة", "محطة المدينة على بعد نحو 12 كم من المسجد النبوي؛ راجع جدول الخطوط"],
          ["المصدر", src.ar, ""],
        ],
      },
      checklist: {
        h: "ماذا تذكر في طلب التوصيل من مطار جدة إلى المدينة",
        items: [
          "شركة الطيران ورقم الرحلة وتاريخ ووقت الهبوط",
          "الصالة المذكورة في التذكرة (الصالة 1 أو الشمالية أو صالة الحجاج)",
          "اسم الفندق في المدينة والباب الذي تستخدمه",
          "عدد البالغين والأطفال، ومن يحتاج مساعدة في المشي أو كرسيًا متحركًا",
          "عدد الحقائب الكبيرة وحقائب اليد وأي كراتين إضافية",
          "هل تريد توقفًا للراحة أو الصلاة، وأي مشاوير لاحقة: من المدينة إلى مكة أو الزيارات أو المطار",
        ],
      },
      faqs: [
        { q: "كم المسافة من مطار جدة إلى المدينة المنورة بالسيارة؟", a: "نحو 395 كم من الصالة 1 إلى منطقة المسجد النبوي، قرابة 3 ساعات و49 دقيقة على طريق 15 في حركة السير المعتادة قبل التوقفات (خرائط جوجل، ديسمبر 2026). ومن الصالة الشمالية نحو 388 كم." },
        { q: "هل أذهب من مطار جدة إلى المدينة مباشرة وأؤدي العمرة لاحقًا؟", a: "نعم. كثير من المعتمرين يقضون أيامهم الأولى في المدينة ثم يسافرون إلى مكة آخر الرحلة ويحرمون من ذي الحليفة (أبيار علي) في الطريق. واسأل من تثق بعلمه أو مرشد مجموعتك عن حكم حالتك." },
        { q: "هل أحتاج إلى الإحرام في الطريق من مطار جدة إلى المدينة؟", a: "من يبدأ بالمدينة يحرم عادة لاحقًا من ذي الحليفة عند خروجه من المدينة إلى مكة. وإن لم تكن متأكدًا من حالتك فاتبع توجيه من تثق بعلمه أو مجموعة العمرة." },
        { q: "هل نتوقف للصلاة أو الراحة بين مطار جدة والمدينة؟", a: "نعم. اطلب ذلك في الطلب ويُخطَّط التوقف ضمن التوقيت. وعلى طريق 15 محطات خدمة فيها مصليات." },
        { q: "هل سعر التوصيل من مطار جدة إلى المدينة للشخص أم للسيارة؟", a: "للسيارة. عرض السعر للسيارة الخاصة كاملة لمجموعتك، وعدد الركاب والحقائب يحدد السيارة المناسبة." },
        { q: "ماذا لو تأخرت رحلتي إلى جدة؟", a: "أرسل رقم الرحلة مع طلبك، فيتبع الاستقبال وقت الهبوط الفعلي، ويمكنك إرسال الموعد الجديد على واتساب إذا تغير شيء." },
        { q: "هل القطار من مطار جدة إلى المدينة أفضل من السيارة الخاصة؟", a: "يعمل قطار الحرمين من محطة المطار عند الصالة 1، لكنك تسافر وفق الجدول بأمتعة محدودة، وتحتاج سيارة من محطة المدينة التي تبعد نحو 12 كم عن المسجد النبوي. أما السيارة الخاصة فتوصلك من الباب إلى الباب مع كل حقائبك." },
      ],
    },
  },
};

type Patch = {
  title?: L<string>;
  description?: L<string>;
  answer?: L<string>;
  /** Exact text replacements inside existing sections/FAQs (each must match once per locale). */
  replace?: L<[string, string][]>;
  table?: L<{ h: string; head: string[]; rows: string[][] }>;
  sections?: L<Section[]>;
  faqs?: L<{ q: string; a: string }[]>;
  related?: string[];
};

const patches: Record<string, Patch> = {
  [JED_MAKKAH]: {
    title: { en: "Jeddah Airport to Makkah Private Transfer: 94 km", ar: "من مطار جدة إلى مكة بسيارة خاصة: 94 كم وساعة" },
    description: {
      en: "Private car from Jeddah airport (JED) to your Makkah hotel: about 94 km from Terminal 1, around 1 h 10 min. GMC, Staria or sedan for your party only. Quote on WhatsApp.",
      ar: "سيارة خاصة من مطار جدة إلى فندقك في مكة: نحو 94 كم من الصالة 1، قرابة ساعة و10 دقائق. جمس أو ستاريا أو سيدان لمجموعتك وحدها، وعرض السعر على واتساب.",
    },
    answer: {
      en: "A private car from Jeddah's King Abdulaziz Airport to Makkah covers about 94 km from Terminal 1 to the Masjid al-Haram area, around 1 hour 10 minutes on Route 15, or about 113 km from the North Terminal (Google Maps, December 2026). Makkah has no commercial airport, so this road leg is how most Umrah travellers arrive. Send your flight and hotel for a quotation.",
      ar: "السيارة الخاصة من مطار الملك عبدالعزيز بجدة إلى مكة تقطع نحو 94 كم من الصالة 1 إلى منطقة المسجد الحرام، قرابة ساعة و10 دقائق على طريق 15، أو نحو 113 كم من الصالة الشمالية (خرائط جوجل، ديسمبر 2026). لا يوجد مطار تجاري في مكة، فهذا الطريق هو وصول أغلب المعتمرين. أرسل رحلتك وفندقك لعرض السعر.",
    },
    table: {
      en: {
        h: "Jeddah airport to the Haram: distance by terminal",
        head: ["From", "To", "Road distance and time"],
        rows: [
          ["King Abdulaziz Airport, Terminal 1", "Masjid al-Haram area, Makkah", "About 94 km, about 1 h 09 min via Route 15"],
          ["King Abdulaziz Airport, Hajj Terminal", "Masjid al-Haram area, Makkah", "About 110 km, about 1 h 25 min via Route 15"],
          ["King Abdulaziz Airport, North Terminal", "Masjid al-Haram area, Makkah", "About 113 km, about 1 h 32 min via Route 15"],
          ["Train alternative", "Haramain station at Terminal 1 to Makkah station", "Makkah station is about 7.4 km from the Haram by road; check the railway's timetable"],
          ["Source", src.en, ""],
        ],
      },
      ar: {
        h: "من مطار جدة إلى الحرم: المسافة حسب الصالة",
        head: ["من", "إلى", "المسافة والوقت بالطريق"],
        rows: [
          ["مطار الملك عبدالعزيز، الصالة 1", "منطقة المسجد الحرام، مكة المكرمة", "نحو 94 كم، قرابة ساعة و9 دقائق عبر طريق 15"],
          ["مطار الملك عبدالعزيز، صالة الحجاج", "منطقة المسجد الحرام، مكة المكرمة", "نحو 110 كم، قرابة ساعة و25 دقيقة عبر طريق 15"],
          ["مطار الملك عبدالعزيز، الصالة الشمالية", "منطقة المسجد الحرام، مكة المكرمة", "نحو 113 كم، قرابة ساعة و32 دقيقة عبر طريق 15"],
          ["بديل القطار", "محطة الحرمين عند الصالة 1 إلى محطة مكة", "محطة مكة على بعد نحو 7.4 كم من الحرم بالطريق؛ راجع جدول الخطوط"],
          ["المصدر", src.ar, ""],
        ],
      },
    },
    sections: {
      en: [
        {
          h: "Ihram before you land",
          p: [
            "If you are flying in to perform Umrah straight away, the miqat is crossed in the air before Jeddah, so pilgrims normally enter ihram on the plane or before boarding; airlines usually announce when the miqat is near. You then arrive at the airport already in ihram and the drive takes you directly to the Haram. If you are going to Madinah first instead, see Jeddah airport to Madinah. Follow the guidance of your own scholar or Umrah group on the ruling for your case.",
          ],
        },
        {
          h: "Terminal 1, North Terminal or Hajj Terminal",
          p: [
            "The terminal decides where the driver waits and adds up to about 20 km. Terminal 1 handles most flights and is closest to the Makkah road; the North Terminal is used by some foreign airlines; the Hajj Terminal serves mainly pilgrim flights in season. Your ticket shows the terminal. Send it with the flight number and the driver waits at that arrivals hall after baggage.",
          ],
        },
        {
          h: "Car or Haramain train from the airport?",
          p: [
            "The Haramain railway's airport station is next to Terminal 1, with trains to Makkah. The train ends at Makkah station in al-Rusaifa, about 7.4 km from the Haram by road, so you still need a car to the hotel, and you travel to the timetable with the luggage you can carry. A private car takes the whole party and every bag from arrivals to the nearest permitted drop-off for the hotel.",
          ],
        },
      ],
      ar: [
        {
          h: "الإحرام قبل الهبوط",
          p: [
            "إذا كنت قادمًا لأداء العمرة مباشرة، فالميقات يُعبَر في الجو قبل جدة، ولذلك يحرم المعتمرون عادة في الطائرة أو قبل الصعود إليها، وتعلن شركات الطيران غالبًا اقتراب الميقات. فتصل المطار محرمًا وتتجه السيارة بك إلى الحرم مباشرة. أما إن كنت ستبدأ بالمدينة فراجع صفحة من مطار جدة إلى المدينة. واتبع في الحكم توجيه من تثق بعلمه أو مجموعة العمرة.",
          ],
        },
        {
          h: "الصالة 1 أم الشمالية أم صالة الحجاج",
          p: [
            "الصالة تحدد مكان انتظار السائق وقد تضيف نحو 20 كم. الصالة 1 تخدم معظم الرحلات وهي الأقرب إلى طريق مكة، والصالة الشمالية تستخدمها بعض الشركات الأجنبية، وصالة الحجاج لرحلات الحجاج والمعتمرين غالبًا في المواسم. اسم الصالة في تذكرتك، فأرسله مع رقم الرحلة لينتظرك السائق في صالة الوصول نفسها بعد استلام الحقائب.",
          ],
        },
        {
          h: "السيارة أم قطار الحرمين من المطار؟",
          p: [
            "محطة قطار الحرمين في المطار بجوار الصالة 1 وفيها رحلات إلى مكة. ينتهي القطار في محطة مكة بالرصيفة على بعد نحو 7.4 كم من الحرم بالطريق، فتحتاج سيارة إلى الفندق، وتسافر وفق الجدول بما تستطيع حمله من أمتعة. أما السيارة الخاصة فتنقل المجموعة كلها بكل حقائبها من صالة الوصول إلى أقرب نقطة نزول مسموح بها للفندق.",
          ],
        },
      ],
    },
    faqs: {
      en: [
        { q: "How far is Jeddah airport from the Haram in Makkah?", a: "About 94 km from Terminal 1 to the Masjid al-Haram area, around 1 hour 10 minutes on Route 15 in usual traffic (Google Maps, December 2026). From the North Terminal it is about 113 km, and from the Hajj Terminal about 110 km." },
        { q: "Should I be in ihram when I land at Jeddah for Umrah?", a: "Pilgrims flying in to perform Umrah straight away normally enter ihram on the plane before it crosses the miqat. If you are going to Madinah first, you enter ihram later at Dhul Hulaifah. Follow your scholar's or group's guidance." },
      ],
      ar: [
        { q: "كم تبعد مطار جدة عن الحرم في مكة؟", a: "نحو 94 كم من الصالة 1 إلى منطقة المسجد الحرام، قرابة ساعة و10 دقائق على طريق 15 في حركة السير المعتادة (خرائط جوجل، ديسمبر 2026). ومن الصالة الشمالية نحو 113 كم، ومن صالة الحجاج نحو 110 كم." },
        { q: "هل أكون محرمًا عند الهبوط في جدة للعمرة؟", a: "من يأتي لأداء العمرة مباشرة يحرم عادة في الطائرة قبل محاذاة الميقات. ومن يبدأ بالمدينة يحرم لاحقًا من ذي الحليفة. واتبع توجيه من تثق بعلمه أو مجموعتك." },
      ],
    },
    related: [JED_MADINAH, `${UM}/makkah-train-station-transfer`, "fleet/hyundai-staria-with-driver"],
  },
  [KAEC]: {
    title: { en: "Jeddah to KAEC Private Car: 108 km from JED", ar: "من جدة إلى المدينة الاقتصادية KAEC بسيارة خاصة" },
    description: {
      en: "Private car with a driver between Jeddah airport and King Abdullah Economic City: about 108 km, around 1 h 11 min. Executive sedan, GMC Yukon or Staria. Quote on WhatsApp.",
      ar: "سيارة خاصة مع سائق بين مطار جدة ومدينة الملك عبدالله الاقتصادية: نحو 108 كم، قرابة ساعة و11 دقيقة. سيدان تنفيذي أو جمس يوكن أو ستاريا، وعرض السعر على واتساب.",
    },
    answer: {
      en: "A private car from Jeddah's King Abdulaziz Airport to King Abdullah Economic City (KAEC) covers about 108 km, around 1 hour 11 minutes on Route 5, and from historic Jeddah about 129 km (Google Maps, December 2026). RideSaudi arranges pre-booked transfers between KAEC, Jeddah, the airport, King Abdullah Port and Makkah, quoted per trip.",
      ar: "السيارة الخاصة من مطار الملك عبدالعزيز بجدة إلى مدينة الملك عبدالله الاقتصادية تقطع نحو 108 كم، قرابة ساعة و11 دقيقة عبر طريق 5، ومن جدة التاريخية نحو 129 كم (خرائط جوجل، ديسمبر 2026). ترتب RideSaudi توصيلًا محجوزًا مسبقًا بين المدينة الاقتصادية وجدة والمطار وميناء الملك عبدالله ومكة، بسعر لكل رحلة.",
    },
    replace: {
      en: [
        ["in the Rabigh area about 100 km north of Jeddah according to public sources", "in the Rabigh area, about 108 km by road from Jeddah airport"],
        ["Public sources put KAEC about 100 km north of Jeddah, in the Rabigh area. Check a live map for your route.", "About 108 km from Jeddah airport (Terminal 1), around 1 hour 11 minutes on Route 5, and about 129 km from historic Jeddah (Google Maps, December 2026)."],
      ],
      ar: [
        ["على بعد نحو 100 كم شمال جدة بحسب مصادر عامة", "على بعد نحو 108 كم بالطريق من مطار جدة"],
        ["تضعها مصادر عامة على بعد نحو 100 كم شمال جدة في منطقة رابغ. راجع خريطة حية لمسارك.", "نحو 108 كم من مطار جدة (الصالة 1)، قرابة ساعة و11 دقيقة عبر طريق 5، ونحو 129 كم من جدة التاريخية (خرائط جوجل، ديسمبر 2026)."],
      ],
    },
    table: {
      en: {
        h: "KAEC distances: Jeddah, the airport, the port and Makkah",
        head: ["From", "To", "Road distance and time"],
        rows: [
          ["King Abdulaziz Airport, Terminal 1", "King Abdullah Economic City", "About 108 km, about 1 h 11 min via Route 5"],
          ["Historic Jeddah (Al Balad)", "King Abdullah Economic City", "About 129 km, about 2 h 06 min via Route 5 in city traffic"],
          ["King Abdullah Port", "King Abdulaziz Airport, Terminal 1", "About 112 km, about 1 h 27 min"],
          ["King Abdullah Economic City", "Masjid al-Haram area, Makkah", "About 177 km, about 1 h 56 min via Route 15"],
          ["King Abdullah Economic City", "Prophet's Mosque area, Madinah", "About 333 km, about 3 h 22 min via Route 15"],
          ["Source", src.en, ""],
        ],
      },
      ar: {
        h: "مسافات المدينة الاقتصادية: جدة والمطار والميناء ومكة",
        head: ["من", "إلى", "المسافة والوقت بالطريق"],
        rows: [
          ["مطار الملك عبدالعزيز، الصالة 1", "مدينة الملك عبدالله الاقتصادية", "نحو 108 كم، قرابة ساعة و11 دقيقة عبر طريق 5"],
          ["جدة التاريخية (البلد)", "مدينة الملك عبدالله الاقتصادية", "نحو 129 كم، قرابة ساعتين و6 دقائق عبر طريق 5 مع زحام المدينة"],
          ["ميناء الملك عبدالله", "مطار الملك عبدالعزيز، الصالة 1", "نحو 112 كم، قرابة ساعة و27 دقيقة"],
          ["مدينة الملك عبدالله الاقتصادية", "منطقة المسجد الحرام، مكة المكرمة", "نحو 177 كم، قرابة ساعة و56 دقيقة عبر طريق 15"],
          ["مدينة الملك عبدالله الاقتصادية", "منطقة المسجد النبوي، المدينة المنورة", "نحو 333 كم، قرابة 3 ساعات و22 دقيقة عبر طريق 15"],
          ["المصدر", src.ar, ""],
        ],
      },
    },
    faqs: {
      en: [{ q: "How long does the drive from KAEC to Makkah take?", a: "About 177 km to the Masjid al-Haram area, around 1 hour 56 minutes on Route 15 in usual traffic (Google Maps, December 2026). It can be booked as one trip with a pickup at your KAEC hotel or office." }],
      ar: [{ q: "كم تستغرق الرحلة من المدينة الاقتصادية إلى مكة؟", a: "نحو 177 كم إلى منطقة المسجد الحرام، قرابة ساعة و56 دقيقة على طريق 15 في حركة السير المعتادة (خرائط جوجل، ديسمبر 2026). ويمكن حجزها رحلة واحدة من فندقك أو مكتبك في المدينة الاقتصادية." }],
    },
  },
};

/** One linking sentence appended to the last paragraph of a section on an existing page (EN and AR). */
const addLinks: { path: string; section: number; text: L<string> }[] = [
  {
    path: `${A}/jeddah-airport`, section: 0,
    text: { en: "Going to Madinah first? See [Jeddah airport to Madinah](services/umrah-transport/jeddah-airport-to-madinah), about 395 km from Terminal 1.", ar: "ستبدأ بالمدينة؟ راجع [من مطار جدة إلى المدينة](services/umrah-transport/jeddah-airport-to-madinah)، نحو 395 كم من الصالة 1." },
  },
  {
    path: `${I}/jeddah-to-madinah`, section: 0,
    text: { en: "Landing at the airport and driving straight up? [Jeddah airport to Madinah](services/umrah-transport/jeddah-airport-to-madinah) covers the terminals, ihram and the airport train.", ar: "تهبط في المطار وتتجه مباشرة إلى المدينة؟ صفحة [من مطار جدة إلى المدينة](services/umrah-transport/jeddah-airport-to-madinah) تشرح الصالات والإحرام وقطار المطار." },
  },
  {
    path: `${C}/madinah`, section: 0,
    text: { en: "Flying into Jeddah? A [Jeddah airport to Madinah](services/umrah-transport/jeddah-airport-to-madinah) transfer brings you straight to your hotel.", ar: "تصل جوًا إلى جدة؟ [التوصيل من مطار جدة إلى المدينة](services/umrah-transport/jeddah-airport-to-madinah) يوصلك مباشرة إلى فندقك." },
  },
];

export function applyJeddahGrowth(pages: ServicePage[]) {
  for (const [path, patch] of Object.entries(patches)) {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`jeddah-growth: unknown page ${path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const c = p.copy[l];
      if (patch.title) c.title = patch.title[l];
      if (patch.description) c.description = patch.description[l];
      if (patch.answer) c.answer = patch.answer[l];
      for (const [from, to] of patch.replace?.[l] ?? []) {
        let hits = 0;
        c.sections = c.sections.map((s) => ({ ...s, p: s.p.map((x) => (x.includes(from) ? (hits++, x.replace(from, to)) : x)) }));
        c.faqs = c.faqs.map((f) => (f.a.includes(from) ? (hits++, { ...f, a: f.a.replace(from, to) }) : f));
        if (hits !== 1) throw new Error(`jeddah-growth: "${from.slice(0, 40)}" matched ${hits} times on ${path}/${l}`);
      }
      const added = patch.sections?.[l] ?? [];
      if (patch.table) {
        if (!c.table) c.table = patch.table[l];
        else c.tables = [...(c.tables ?? []), { after: Math.max(0, c.sections.length - 1), ...patch.table[l] }];
      }
      c.sections = [...c.sections, ...added];
      c.faqs = [...c.faqs, ...(patch.faqs?.[l] ?? [])];
    }
    for (const r of patch.related ?? []) if (!p.related.includes(r)) p.related.push(r);
    p.updated = U;
  }
  for (const a of addLinks) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`jeddah-growth: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`jeddah-growth: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!p.related.includes(JED_MADINAH)) p.related.push(JED_MADINAH);
  }
}
