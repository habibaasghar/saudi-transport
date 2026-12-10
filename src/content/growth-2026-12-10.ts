import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Premium long-route pass, 10 Dec 2026. Five routes that were missing from the sitemap and that suit higher-value
 * travellers (tourism and long-distance family or business trips, where a private SUV beats a coach or a flight chain):
 *
 *  - Jeddah to Tabuk: the Red Sea / north-west gateway; no direct page existed.
 *  - Taif to Abha: mountain to mountain through Al Baha, the scenic route; fills the gap between the Taif and Abha pages.
 *  - Abha to Jazan: Asir highlands down to the coast; Farasan Islands and Fifa mountains traffic.
 *  - Madinah to Hail: pilgrims and tourists heading north to Hail and Jubbah; complements Hail to AlUla.
 *  - Riyadh to Najran: the longest south-bound road; Najran has a city page but no route page.
 *
 * Demand is NOT verified by Search Console (these routes have no impressions yet): they are chosen for geography and
 * low competition, and they stay on the review list until Search Console shows impressions.
 * Every distance and time: OpenStreetMap road routing (OSRM), city centre to city centre, driving, no stops, read
 * 10 Dec 2026. The driver confirms the exact road on the day. No prices and no vehicle capacities beyond what the
 * fleet pages already state.
 */
const U = "2026-12-10";
const S = "services";
const I = `${S}/intercity-transfers`;
const C = `${S}/city-transport`;
const T = `${S}/tourism-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
const TAHOE = "fleet/chevrolet-tahoe-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";
const SEDAN = "fleet/sedan-with-driver";

export const JEDDAH_TABUK = `${I}/jeddah-to-tabuk`;
export const TAIF_ABHA = `${I}/taif-to-abha`;
export const ABHA_JAZAN = `${I}/abha-to-jazan`;
export const MADINAH_HAIL = `${I}/madinah-to-hail`;
export const RIYADH_NAJRAN = `${I}/riyadh-to-najran`;

type L<T> = Record<Locale, T>;
const src: L<string> = {
  en: "OpenStreetMap road routing, city centre to city centre, usual driving, no stops, checked 10 Dec 2026",
  ar: "توجيه الطرق من خرائط أوبن ستريت ماب، من وسط المدينة إلى وسطها، قيادة معتادة دون توقف، تحقق في 10 ديسمبر 2026",
};

export const growth1210Pages: ServicePage[] = [
  // ---------------------------------------------------------------- Jeddah to Tabuk
  {
    path: JEDDAH_TABUK,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${I}/madinah-to-tabuk`, `${I}/riyadh-to-tabuk`, `${I}/tabuk-to-alula`, `${I}/jeddah-to-yanbu`, `${C}/tabuk`, `${C}/jeddah`, SUBURBAN, GMC, STARIA],
    updated: U,
    copy: {
      en: {
        nav: "Jeddah to Tabuk",
        title: "Jeddah to Tabuk Private Car with Driver: 986 km",
        description: "Private SUV with driver from Jeddah or its airport to Tabuk: about 986 km, 11 hours before stops. One vehicle, door to door, or split over two days. Quote on WhatsApp.",
        h1: "Jeddah to Tabuk by private car: the full north-west run in one vehicle",
        eyebrow: "Intercity · Jeddah → Tabuk",
        answer: "Jeddah to Tabuk is about 986 km by road, roughly 11 hours 20 minutes of driving before stops (OpenStreetMap routing, December 2026). It is a full day in the car, so most travellers either leave at dawn or split it with a night on the way. A private car keeps the same vehicle and driver the whole way. The quotation is per vehicle and confirms the car, the driver plan and the departure time.",
        summary: "The long run from Jeddah to Tabuk, about 986 km, by private SUV with a driver and a two-day option.",
        sections: [
          {
            h: "Who books a private car from Jeddah to Tabuk?",
            p: [
              "Tabuk is the gateway to the north-west: Wadi Disah and the Red Sea coast beyond it, the road on to AlUla, and the border area towards Jordan. Jeddah travellers go there for a family visit, for work with the companies and projects of the region, or as the first leg of a tour that ends in AlUla or Aqaba. Domestic flights serve Tabuk, but a family with luggage, a group with a shared schedule or a guest who wants to stop on the way often prefers one vehicle from the door in Jeddah to the door in Tabuk.",
              "It also suits visitors landing at Jeddah airport who do not want a connecting flight: the car meets you at arrivals and the whole journey runs without airport changes.",
            ],
          },
          {
            h: "The road north: what to expect",
            p: [
              "The routing service returns a main line of about 986 km north of Jeddah; an alternative runs inland through Madinah, and Madinah to Tabuk is covered on its own page ([Madinah to Tabuk](services/intercity-transfers/madinah-to-tabuk)). The driver confirms the road on the day based on traffic, weather and any works. Fuel and rest stops are spaced out in the north, so we plan them before departure rather than on the road.",
              "If you want the Red Sea first, break the trip at Yanbu: [Jeddah to Yanbu](services/intercity-transfers/jeddah-to-yanbu) is the first leg, and you carry on north the next morning.",
            ],
          },
          {
            h: "One long day or two shorter ones",
            p: [
              "Eleven hours of driving is possible in a day, but with prayer stops and meals the door-to-door time is closer to 13 hours. A night in Madinah or Yanbu turns it into two comfortable days and lets you arrive in Tabuk in daylight. Tell us which you prefer; for a single long day the quotation states how the driver's rest is handled. The same car and driver stay with you over both days.",
            ],
          },
          {
            h: "Which vehicle for a 986 km journey?",
            p: [
              "Space and ride comfort matter more here than on a city transfer. A [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) or a [GMC Yukon](fleet/gmc-yukon-with-driver) suits a family or a small business party with luggage; a [Hyundai Staria](fleet/hyundai-staria-with-driver) seats up to 7 passengers and suits a larger group. A [sedan](fleet/sedan-with-driver) is enough for one or two travellers with light bags. The quotation confirms the vehicle available on your date.",
            ],
          },
          {
            h: "Continuing from Tabuk",
            p: [
              "Many Jeddah to Tabuk trips are one leg of a longer plan. From Tabuk the road continues to AlUla ([Tabuk to AlUla](services/intercity-transfers/tabuk-to-alula)), to the Gulf of Aqaba border area, or on to Jordan; see [Tabuk to Aqaba](services/intercity-transfers/tabuk-to-aqaba). Send the whole plan in one enquiry and it is quoted as one booking, with the same driver if you wish.",
            ],
          },
        ],
        table: {
          h: "Jeddah to Tabuk: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Jeddah city centre", "Tabuk city centre", "About 986 km, about 11 h 21 min before stops"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Jeddah to Tabuk enquiry",
          items: [
            "Pickup address in Jeddah or the airport terminal",
            "Travel date, and whether you want one long day or a night on the way",
            "Number of adults and children, and any passenger who needs extra help",
            "Large suitcases and cabin bags",
            "Drop-off address or hotel in Tabuk",
            "Whether you continue to AlUla, Aqaba or return to Jeddah",
          ],
        },
        faqs: [
          { q: "How far is Tabuk from Jeddah by road?", a: "About 986 km city centre to city centre, around 11 hours 20 minutes of driving before stops (OpenStreetMap routing, December 2026). The driver confirms the exact road on the day." },
          { q: "Can the Jeddah to Tabuk trip be split over two days?", a: "Yes. Many travellers stay a night in Madinah or Yanbu. Say so in the enquiry and the quotation covers both days with the same car and driver." },
          { q: "Can I be picked up at Jeddah airport for Tabuk?", a: "Yes. Give your flight number and the driver meets you at arrivals. The quotation confirms the arrangement." },
          { q: "Is the Jeddah to Tabuk price per person?", a: "No, it is per vehicle. The quotation covers the whole private car for your party, and passengers and luggage decide which vehicle fits." },
          { q: "Can we continue from Tabuk to AlUla or Aqaba with the same driver?", a: "Yes. Send the full plan as one enquiry and the onward legs are quoted together." },
        ],
      },
      ar: {
        nav: "جدة إلى تبوك",
        title: "من جدة إلى تبوك بسيارة خاصة مع سائق: 986 كم",
        description: "سيارة دفع رباعي خاصة مع سائق من جدة أو مطارها إلى تبوك: نحو 986 كم وقرابة 11 ساعة قبل التوقفات، ويمكن تقسيمها على يومين. عرض السعر على واتساب.",
        h1: "من جدة إلى تبوك بسيارة خاصة: رحلة الشمال الغربي كاملة في سيارة واحدة",
        eyebrow: "بين المدن · جدة ← تبوك",
        answer: "المسافة من جدة إلى تبوك نحو 986 كم بالطريق، وقرابة 11 ساعة و20 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026). هي يوم كامل في السيارة، لذلك ينطلق أكثر المسافرين عند الفجر أو يقسمونها بليلة في الطريق. وتبقى معك السيارة والسائق نفسهما طوال الرحلة. وعرض السعر للسيارة كاملة ويؤكد السيارة وترتيب السائق وموعد الانطلاق.",
        summary: "الرحلة الطويلة من جدة إلى تبوك، نحو 986 كم، بسيارة دفع رباعي خاصة مع سائق وخيار الرحلة على يومين.",
        sections: [
          {
            h: "من يحجز سيارة خاصة من جدة إلى تبوك؟",
            p: [
              "تبوك بوابة الشمال الغربي: وادي الديسة وساحل البحر الأحمر بعدها، والطريق إلى العلا، ومنطقة الحدود نحو الأردن. ويسافر إليها أهل جدة لزيارة الأقارب، أو للعمل مع شركات المنطقة ومشاريعها، أو كمحطة أولى في جولة تنتهي في العلا أو العقبة. تخدم الطائرات تبوك، لكن العائلة بحقائبها أو مجموعة بجدول واحد أو ضيف يريد التوقف في الطريق يفضّل غالبًا سيارة واحدة من باب جدة إلى باب تبوك.",
              "وتناسب أيضًا من يهبط في مطار جدة ولا يريد رحلة ربط: تستقبلك السيارة في صالة الوصول وتسير الرحلة كاملة دون تبديل مطارات.",
            ],
          },
          {
            h: "الطريق شمالًا: ماذا تتوقع",
            p: [
              "تعطي خدمة التوجيه خطًا رئيسيًا نحو 986 كم شمال جدة، وهناك بديل داخلي عبر المدينة المنورة، وطريق المدينة إلى تبوك له صفحته ([من المدينة إلى تبوك](services/intercity-transfers/madinah-to-tabuk)). ويؤكد السائق الطريق يوم الرحلة حسب الحركة والطقس وأعمال الطرق. وتتباعد محطات الوقود والاستراحة في الشمال، لذلك نخطط لها قبل الانطلاق لا على الطريق.",
              "وإن أردت البحر الأحمر أولًا فاقطع الرحلة في ينبع: [من جدة إلى ينبع](services/intercity-transfers/jeddah-to-yanbu) هو المرحلة الأولى وتكمل شمالًا صباح اليوم التالي.",
            ],
          },
          {
            h: "يوم واحد طويل أم يومان أقصر",
            p: [
              "إحدى عشرة ساعة قيادة ممكنة في يوم، لكن مع توقف الصلاة والطعام يقترب الوقت من الباب إلى الباب من 13 ساعة. وليلة في المدينة أو ينبع تجعلها يومين مريحين وتصل تبوك في النهار. أخبرنا بما تفضل، وفي اليوم الواحد الطويل يوضح عرض السعر كيف تُرتَّب راحة السائق. وتبقى معك السيارة والسائق نفسهما طوال اليومين.",
            ],
          },
          {
            h: "أي سيارة لمسافة 986 كم؟",
            p: [
              "المساحة وراحة القيادة أهم هنا من أي توصيل داخل المدينة. [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) تناسب عائلة أو وفد عمل صغيرًا بحقائبه، و[هيونداي ستاريا](fleet/hyundai-staria-with-driver) تتسع لسبعة ركاب فتناسب المجموعة الأكبر. و[السيدان](fleet/sedan-with-driver) تكفي لراكب أو اثنين بحقائب خفيفة. ويؤكد عرض السعر السيارة المتاحة في موعدك.",
            ],
          },
          {
            h: "الإكمال من تبوك",
            p: [
              "كثير من رحلات جدة إلى تبوك هي مرحلة من خطة أطول. من تبوك يكمل الطريق إلى العلا ([من تبوك إلى العلا](services/intercity-transfers/tabuk-to-alula))، أو إلى منطقة حدود خليج العقبة، أو إلى الأردن؛ راجع [من تبوك إلى العقبة](services/intercity-transfers/tabuk-to-aqaba). أرسل الخطة كاملة في طلب واحد وتُسعَّر حجزًا واحدًا، مع السائق نفسه إن أردت.",
            ],
          },
        ],
        table: {
          h: "من جدة إلى تبوك: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["وسط جدة", "وسط تبوك", "نحو 986 كم، قرابة 11 س 21 د قبل التوقفات"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من جدة إلى تبوك",
          items: [
            "عنوان الاستلام في جدة أو صالة المطار",
            "تاريخ السفر، وهل تريد يومًا طويلًا واحدًا أم ليلة في الطريق",
            "عدد البالغين والأطفال، ومن يحتاج مساعدة إضافية",
            "عدد الحقائب الكبيرة وحقائب اليد",
            "عنوان الوصول أو الفندق في تبوك",
            "هل تكمل إلى العلا أو العقبة أم تعود إلى جدة",
          ],
        },
        faqs: [
          { q: "كم تبعد تبوك عن جدة بالطريق؟", a: "نحو 986 كم من وسط المدينة إلى وسطها، وقرابة 11 ساعة و20 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026). ويؤكد السائق الطريق الفعلي يوم الرحلة." },
          { q: "هل يمكن تقسيم رحلة جدة إلى تبوك على يومين؟", a: "نعم. يبيت كثير من المسافرين ليلة في المدينة المنورة أو ينبع. اذكر ذلك في الطلب ويشمل عرض السعر اليومين بالسيارة والسائق نفسيهما." },
          { q: "هل يمكن الاستلام من مطار جدة إلى تبوك؟", a: "نعم. أرسل رقم رحلتك ويستقبلك السائق في صالة الوصول، ويؤكد عرض السعر الترتيب." },
          { q: "هل سعر جدة إلى تبوك للشخص؟", a: "لا، للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك، وعدد الركاب والحقائب هو ما يحدد السيارة المناسبة." },
          { q: "هل نكمل من تبوك إلى العلا أو العقبة مع السائق نفسه؟", a: "نعم. أرسل الخطة كاملة في طلب واحد وتُسعَّر المراحل التالية معًا." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Taif to Abha
  {
    path: TAIF_ABHA,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${I}/jeddah-to-abha`, `${I}/makkah-to-taif`, `${I}/jeddah-to-al-baha`, `${I}/abha-to-riyadh`, `${C}/abha`, `${T}/taif`, `${C}/al-baha`, TAHOE, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Taif to Abha",
        title: "Taif to Abha Private Car with Driver: 547 km",
        description: "Private SUV with driver from Taif to Abha through the Sarawat mountains: about 547 km, 6 hours 20 minutes before stops, with an easy break in Al Baha. Quote on WhatsApp.",
        h1: "Taif to Abha by private car: from one mountain city to the next, without changing vehicle",
        eyebrow: "Intercity · Taif → Abha",
        answer: "Taif to Abha is about 547 km by road, around 6 hours 25 minutes of driving before stops (OpenStreetMap routing, December 2026). The road follows the Sarawat highlands south, so it is cooler and more scenic than the desert routes, and Al Baha makes a natural break halfway. A private car carries your family and luggage door to door; the quotation is per vehicle.",
        summary: "Taif to Abha through the Sarawat mountains, about 547 km, with a natural break in Al Baha.",
        sections: [
          {
            h: "Who travels from Taif to Abha by private car?",
            p: [
              "Summer visitors moving between the two best-known mountain destinations of the south-west, families who base themselves in Taif and want to see Asir, and guests of the region's hotels and resorts who prefer one vehicle with a driver over changing buses. It also suits people arriving at Taif airport who are heading straight for Abha and want a direct road trip instead of a flight through another city.",
            ],
          },
          {
            h: "The road: the Sarawat highlands, with Al Baha halfway",
            p: [
              "The route climbs and descends along the mountain spine, with views over the escarpment and the Tihama plain below. Al Baha is roughly halfway, a green stop with forest parks and a chance to rest and eat; see [Al Baha city transfers](services/city-transport/al-baha) and [Jeddah to Al Baha](services/intercity-transfers/jeddah-to-al-baha). Mountain driving is slower than the distance suggests, and in the rainy months mist and showers can reduce visibility, so the driver sets the pace and any extra stops. Do not expect the same speeds as on the desert highways.",
            ],
          },
          {
            h: "Plan a half-day or a full day",
            p: [
              "Six and a half hours of driving, plus prayers, a meal and a viewpoint, makes a long day, and many families prefer a morning start so they arrive in Abha before dark. Others break the trip with a night in Al Baha. Tell us your plan: a late-afternoon arrival, a rest day, or a stop at a particular village or viewpoint can all be arranged in the quotation.",
            ],
          },
          {
            h: "Vehicles for the mountain road",
            p: [
              "An SUV is the comfortable choice on a road with many bends. A [GMC Yukon](fleet/gmc-yukon-with-driver) or [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) gives a family room and ride comfort; a [sedan](fleet/sedan-with-driver) is fine for one or two travellers. Tell us about passengers and bags and the quotation confirms the vehicle available on your date.",
            ],
          },
          {
            h: "Beyond Abha",
            p: [
              "Abha is the base for the Asir highlands and for trips down to the coast: see [Abha to Jazan](services/intercity-transfers/abha-to-jazan). If you came from the coast or Makkah, [Jeddah to Abha](services/intercity-transfers/jeddah-to-abha) is the other common approach, and [Abha to Riyadh](services/intercity-transfers/abha-to-riyadh) is the way back to the capital.",
            ],
          },
        ],
        table: {
          h: "Taif to Abha: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Taif city centre", "Abha city centre", "About 547 km, about 6 h 23 min before stops"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Taif to Abha enquiry",
          items: [
            "Pickup hotel, address or Taif airport",
            "Travel date and whether you want a stop in Al Baha",
            "Adults, children and any elderly passengers",
            "Number of suitcases",
            "Drop-off hotel or address in Abha",
            "One way, return, or continuing to Jazan",
          ],
        },
        faqs: [
          { q: "How far is Abha from Taif by road?", a: "About 547 km city centre to city centre, around 6 hours 25 minutes of driving before stops (OpenStreetMap routing, December 2026)." },
          { q: "Does the Taif to Abha road pass through Al Baha?", a: "The mountain road runs through the Al Baha region roughly halfway, and it is the natural place to rest. The driver confirms the exact line on the day." },
          { q: "Is it safe to drive the Sarawat road in rain or mist?", a: "Visibility can drop on the mountain sections in the rainy months. Your driver sets the speed and stops as needed, and can change the plan if conditions are poor." },
          { q: "Can I be picked up at Taif airport for Abha?", a: "Yes. Give the flight number and the driver meets you at arrivals. The quotation confirms the arrangement." },
          { q: "Is the Taif to Abha price per person?", a: "No, it is per vehicle for the whole private car, and passengers and luggage decide which vehicle fits." },
        ],
      },
      ar: {
        nav: "الطائف إلى أبها",
        title: "من الطائف إلى أبها بسيارة خاصة مع سائق: 547 كم",
        description: "سيارة دفع رباعي خاصة مع سائق من الطائف إلى أبها عبر جبال السروات: نحو 547 كم وقرابة 6 ساعات و20 دقيقة قبل التوقفات، مع استراحة سهلة في الباحة. عرض السعر على واتساب.",
        h1: "من الطائف إلى أبها بسيارة خاصة: من مدينة جبلية إلى أخرى دون تبديل السيارة",
        eyebrow: "بين المدن · الطائف ← أبها",
        answer: "المسافة من الطائف إلى أبها نحو 547 كم بالطريق، وقرابة 6 ساعات و25 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026). يسير الطريق جنوبًا على مرتفعات السروات فهو أبرد وأجمل من طرق الصحراء، وتشكّل الباحة استراحة طبيعية في منتصفه. والسيارة الخاصة تحمل عائلتك وحقائبك من الباب إلى الباب، وعرض السعر للسيارة كاملة.",
        summary: "من الطائف إلى أبها عبر جبال السروات، نحو 547 كم، مع استراحة طبيعية في الباحة.",
        sections: [
          {
            h: "من يسافر من الطائف إلى أبها بسيارة خاصة؟",
            p: [
              "زوار الصيف المتنقلون بين أشهر وجهتين جبليتين في الجنوب الغربي، والعائلات التي تقيم في الطائف وتريد رؤية عسير، وضيوف فنادق المنطقة ومنتجعاتها الذين يفضلون سيارة واحدة مع سائق على تبديل الحافلات. وتناسب أيضًا من يصل مطار الطائف متجهًا إلى أبها مباشرة ويريد رحلة برية بدل الطيران عبر مدينة أخرى.",
            ],
          },
          {
            h: "الطريق: مرتفعات السروات والباحة في المنتصف",
            p: [
              "يصعد الطريق وينزل على عمود الجبال مع إطلالات على الحافة الجبلية وسهل تهامة أسفلها. والباحة في المنتصف تقريبًا، محطة خضراء فيها متنزهات غابات وفرصة للراحة والطعام؛ راجع [التوصيل داخل الباحة](services/city-transport/al-baha) و[من جدة إلى الباحة](services/intercity-transfers/jeddah-to-al-baha). والقيادة الجبلية أبطأ مما توحي به المسافة، وفي الأشهر الماطرة قد يقل الضباب والمطر الرؤية، لذلك يحدد السائق السرعة وأي توقفات إضافية. ولا تتوقع سرعات طرق الصحراء.",
            ],
          },
          {
            h: "نصف يوم أم يوم كامل",
            p: [
              "ست ساعات ونصف قيادة مع الصلاة ووجبة وموقع للإطلالة تصنع يومًا طويلًا، وتفضل عائلات كثيرة الانطلاق صباحًا لتصل أبها قبل الظلام. وآخرون يقطعون الرحلة بليلة في الباحة. أخبرنا بخطتك: وصول عصرًا أو يوم راحة أو توقف عند قرية أو موقع إطلالة معين، ويمكن ترتيبها في عرض السعر.",
            ],
          },
          {
            h: "السيارات للطريق الجبلي",
            p: [
              "سيارة الدفع الرباعي هي الأريح في طريق كثير المنعطفات. [جمس يوكن](fleet/gmc-yukon-with-driver) أو [شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) تمنح العائلة مساحة وراحة، و[السيدان](fleet/sedan-with-driver) كافية لراكب أو اثنين. أخبرنا بالركاب والحقائب ويؤكد عرض السعر السيارة المتاحة في موعدك.",
            ],
          },
          {
            h: "بعد أبها",
            p: [
              "أبها قاعدة لمرتفعات عسير ولرحلات النزول إلى الساحل: راجع [من أبها إلى جازان](services/intercity-transfers/abha-to-jazan). وإن كنت قادمًا من الساحل أو مكة فـ[من جدة إلى أبها](services/intercity-transfers/jeddah-to-abha) هو الطريق الشائع الآخر، و[من أبها إلى الرياض](services/intercity-transfers/abha-to-riyadh) هو طريق العودة إلى العاصمة.",
            ],
          },
        ],
        table: {
          h: "من الطائف إلى أبها: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["وسط الطائف", "وسط أبها", "نحو 547 كم، قرابة 6 س 23 د قبل التوقفات"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من الطائف إلى أبها",
          items: [
            "فندق الاستلام أو العنوان أو مطار الطائف",
            "تاريخ السفر وهل تريد التوقف في الباحة",
            "عدد البالغين والأطفال وكبار السن",
            "عدد الحقائب",
            "فندق الوصول أو العنوان في أبها",
            "ذهاب فقط أو ذهاب وعودة أو الإكمال إلى جازان",
          ],
        },
        faqs: [
          { q: "كم تبعد أبها عن الطائف بالطريق؟", a: "نحو 547 كم من وسط المدينة إلى وسطها، وقرابة 6 ساعات و25 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026)." },
          { q: "هل يمر طريق الطائف أبها بالباحة؟", a: "يمر الطريق الجبلي بمنطقة الباحة في منتصفه تقريبًا، وهي مكان الراحة الطبيعي. ويؤكد السائق الخط الفعلي يوم الرحلة." },
          { q: "هل الطريق آمن في المطر أو الضباب؟", a: "قد تقل الرؤية في المقاطع الجبلية في الأشهر الماطرة. يحدد السائق السرعة والتوقفات، ويغير الخطة إن كانت الظروف سيئة." },
          { q: "هل يمكن الاستلام من مطار الطائف إلى أبها؟", a: "نعم. أرسل رقم الرحلة ويستقبلك السائق في صالة الوصول، ويؤكد عرض السعر الترتيب." },
          { q: "هل سعر الطائف إلى أبها للشخص؟", a: "لا، للسيارة الخاصة كاملة، وعدد الركاب والحقائب هو ما يحدد السيارة المناسبة." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Abha to Jazan
  {
    path: ABHA_JAZAN,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${I}/jeddah-to-jazan`, `${I}/jazan-to-jeddah`, `${I}/jeddah-to-abha`, `${I}/abha-to-jeddah`, `${C}/abha`, GMC, SEDAN],
    updated: U,
    copy: {
      en: {
        nav: "Abha to Jazan",
        title: "Abha to Jazan Private Car with Driver: 200 km",
        description: "Private car with driver from Abha to Jazan, down from the Asir highlands to the coast: about 200 km, 2 h 25 min. Farasan ferry planning. Quote on WhatsApp.",
        h1: "Abha to Jazan by private car: down from the Asir mountains to the coast",
        eyebrow: "Intercity · Abha → Jazan",
        answer: "Abha to Jazan is about 200 km by road, roughly 2 hours 25 minutes of driving before stops (OpenStreetMap routing, December 2026). The road drops from the Asir highlands to the Tihama coastal plain, so the weather changes from cool and misty to hot and humid. A private car makes the descent in one vehicle; the quotation is per vehicle and can include a ferry-day plan for the Farasan Islands.",
        summary: "A short mountain-to-coast run, about 200 km, with Farasan ferry and Fifa mountain planning.",
        sections: [
          {
            h: "Who books Abha to Jazan?",
            p: [
              "Visitors combining the Asir mountains with the Red Sea coast, families going to the Farasan Islands from Jazan port, business travellers between the two regional centres, and guests flying into Jazan who are staying in Abha or the reverse. At two and a half hours it is an easy transfer, short enough for a same-day return.",
            ],
          },
          {
            h: "The descent: highlands to the Tihama plain",
            p: [
              "The road leaves the Abha plateau and winds down through the escarpment, with the Fifa mountains in the region; the temperature climbs as you descend, and in summer the coast can be 15 degrees or more warmer than Abha. Mist and rain on the upper sections can slow the start. The driver paces the descent and, if you wish, stops at a viewpoint. For the wider region see [Abha city transfers](services/city-transport/abha).",
            ],
          },
          {
            h: "Planning the Farasan Islands day",
            p: [
              "If you are going to the Farasan Islands, the usual plan is to reach Jazan the day before or leave Abha early and go straight to the ferry port. Ferry timetables are set by the operator and change with the season, so we do not quote them here; tell us your ferry booking or ask us to coordinate the pickup around it. We can also arrange a pickup at Jazan port on your return.",
            ],
          },
          {
            h: "Vehicles",
            p: [
              "A [GMC Yukon](fleet/gmc-yukon-with-driver) suits a family or a small group with luggage on the winding descent; a [sedan](fleet/sedan-with-driver) is enough for one or two travellers. The quotation confirms the vehicle available for your date.",
            ],
          },
          {
            h: "Longer trips from either end",
            p: [
              "For the long road to the coast from the west see [Jeddah to Jazan](services/intercity-transfers/jeddah-to-jazan), and to reach Abha see [Jeddah to Abha](services/intercity-transfers/jeddah-to-abha). From Taif, the mountain road is [Taif to Abha](services/intercity-transfers/taif-to-abha).",
            ],
          },
        ],
        table: {
          h: "Abha to Jazan: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Abha city centre", "Jazan city centre", "About 200 km, about 2 h 25 min before stops"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Abha to Jazan enquiry",
          items: [
            "Pickup hotel or address in Abha, or Abha airport",
            "Travel date and whether you are catching a Farasan ferry",
            "Adults, children and number of bags",
            "Drop-off in Jazan: hotel, port or airport",
            "One way or return the same day",
          ],
        },
        faqs: [
          { q: "How far is Jazan from Abha by road?", a: "About 200 km city centre to city centre, around 2 hours 25 minutes of driving before stops (OpenStreetMap routing, December 2026)." },
          { q: "Why is Jazan so much hotter than Abha?", a: "Abha sits on the Asir plateau, while Jazan is on the low Tihama coastal plain. The drop in altitude brings a large rise in temperature, especially in summer." },
          { q: "Can the driver take us to the Farasan ferry?", a: "Yes. Send your ferry details and we plan the pickup time around them. Ferry timetables are set by the operator and change, so confirm them with the operator." },
          { q: "Can I do Abha to Jazan and back in one day?", a: "Yes, it is short enough, and the quotation can include waiting time or a return the same day." },
          { q: "Is the Abha to Jazan price per person?", a: "No, per vehicle. The quotation covers the whole private car for your party." },
        ],
      },
      ar: {
        nav: "أبها إلى جازان",
        title: "من أبها إلى جازان بسيارة خاصة مع سائق: 200 كم",
        description: "سيارة خاصة مع سائق من أبها إلى جازان، نزولًا من مرتفعات عسير إلى ساحل البحر الأحمر: نحو 200 كم وساعتان و25 دقيقة. وتخطيط لجبال فيفا وعبّارة جزر فرسان. عرض السعر على واتساب.",
        h1: "من أبها إلى جازان بسيارة خاصة: نزولًا من جبال عسير إلى الساحل",
        eyebrow: "بين المدن · أبها ← جازان",
        answer: "المسافة من أبها إلى جازان نحو 200 كم بالطريق، وقرابة ساعتين و25 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026). ينحدر الطريق من مرتفعات عسير إلى سهل تهامة الساحلي، فينتقل الطقس من البارد الضبابي إلى الحار الرطب. والسيارة الخاصة تقطع النزول في مركبة واحدة، وعرض السعر للسيارة كاملة ويمكن أن يشمل خطة يوم لجزر فرسان.",
        summary: "رحلة قصيرة من الجبل إلى الساحل، نحو 200 كم، مع تخطيط لجبال فيفا وعبّارة فرسان.",
        sections: [
          {
            h: "من يحجز من أبها إلى جازان؟",
            p: [
              "زوار يجمعون بين جبال عسير وساحل البحر الأحمر، وعائلات متجهة إلى جزر فرسان من ميناء جازان، ورجال أعمال بين المركزين الإقليميين، وضيوف يهبطون في مطار جازان ويقيمون في أبها أو العكس. وبساعتين ونصف هي مشوار سهل، قصير بما يكفي للعودة في اليوم نفسه.",
            ],
          },
          {
            h: "النزول: من المرتفعات إلى سهل تهامة",
            p: [
              "يغادر الطريق هضبة أبها وينحدر بين المنحدرات الجبلية، وتقع جبال فيفا في المنطقة؛ وترتفع الحرارة كلما نزلت، وفي الصيف قد يكون الساحل أدفأ من أبها بخمس عشرة درجة أو أكثر. وقد يبطئ الضباب والمطر في المقاطع العليا بداية الرحلة. يضبط السائق وتيرة النزول ويتوقف عند موقع إطلالة إن أردت. وللمنطقة الأوسع راجع [التوصيل داخل أبها](services/city-transport/abha).",
            ],
          },
          {
            h: "تخطيط يوم جزر فرسان",
            p: [
              "إن كنت ذاهبًا إلى جزر فرسان فالخطة المعتادة أن تصل جازان في اليوم السابق أو تغادر أبها مبكرًا وتتجه مباشرة إلى ميناء العبّارات. وجداول العبّارات يحددها المشغل وتتغير بتغير الموسم، لذلك لا نذكرها هنا؛ أخبرنا بحجزك أو اطلب منا ضبط الاستلام حوله. ويمكن ترتيب الاستلام من ميناء جازان عند عودتك.",
            ],
          },
          {
            h: "السيارات",
            p: [
              "[جمس يوكن](fleet/gmc-yukon-with-driver) تناسب عائلة أو مجموعة صغيرة بحقائبها في النزول المتعرج، و[السيدان](fleet/sedan-with-driver) كافية لراكب أو اثنين. ويؤكد عرض السعر السيارة المتاحة في موعدك.",
            ],
          },
          {
            h: "رحلات أطول من أي طرف",
            p: [
              "للطريق الطويل من الغرب إلى الساحل راجع [من جدة إلى جازان](services/intercity-transfers/jeddah-to-jazan)، وللوصول إلى أبها راجع [من جدة إلى أبها](services/intercity-transfers/jeddah-to-abha). ومن الطائف الطريق الجبلي هو [من الطائف إلى أبها](services/intercity-transfers/taif-to-abha).",
            ],
          },
        ],
        table: {
          h: "من أبها إلى جازان: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["وسط أبها", "وسط جازان", "نحو 200 كم، قرابة 2 س 25 د قبل التوقفات"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من أبها إلى جازان",
          items: [
            "فندق الاستلام أو العنوان في أبها أو مطار أبها",
            "تاريخ السفر وهل ستركب عبّارة فرسان",
            "عدد البالغين والأطفال والحقائب",
            "الوصول في جازان: فندق أو ميناء أو مطار",
            "ذهاب فقط أو ذهاب وعودة في اليوم نفسه",
          ],
        },
        faqs: [
          { q: "كم تبعد جازان عن أبها بالطريق؟", a: "نحو 200 كم من وسط المدينة إلى وسطها، وقرابة ساعتين و25 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026)." },
          { q: "لماذا جازان أحر بكثير من أبها؟", a: "أبها على هضبة عسير، وجازان على سهل تهامة الساحلي المنخفض. والفرق في الارتفاع يرفع الحرارة كثيرًا، خاصة في الصيف." },
          { q: "هل يوصلنا السائق إلى عبّارة فرسان؟", a: "نعم. أرسل تفاصيل العبّارة ونرتب وقت الاستلام حولها. وجداول العبّارات يحددها المشغل وتتغير، فتأكد منها لديه." },
          { q: "هل أذهب من أبها إلى جازان وأعود في يوم واحد؟", a: "نعم، المسافة قصيرة بما يكفي، ويمكن أن يشمل عرض السعر وقت انتظار أو عودة في اليوم نفسه." },
          { q: "هل سعر أبها إلى جازان للشخص؟", a: "لا، للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Madinah to Hail
  {
    path: MADINAH_HAIL,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${I}/riyadh-to-hail`, `${I}/hail-to-alula`, `${I}/madinah-to-alula`, `${I}/madinah-to-riyadh`, `${C}/madinah`, `${C}/hail`, SUBURBAN, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Madinah to Hail",
        title: "Madinah to Hail Private Car with Driver: 427 km",
        description: "Private SUV with driver from Madinah or its airport to Hail: about 427 km, 4 h 40 min before stops, for Jubbah, Aja mountain and family visits. Quote on WhatsApp.",
        h1: "Madinah to Hail by private car: the northern road, without a connecting journey",
        eyebrow: "Intercity · Madinah → Hail",
        answer: "Madinah to Hail is about 427 km by road, roughly 4 hours 40 minutes of driving before stops (OpenStreetMap routing, December 2026). It is a straightforward day's drive, and a private car avoids the awkward link between Madinah and Hail, which are not joined by a fast train. The quotation is per vehicle and confirms the car, the driver plan and the departure time.",
        summary: "Madinah to Hail, about 427 km, for family visits, Jubbah and Aja, and onward to AlUla.",
        sections: [
          {
            h: "Who travels from Madinah to Hail?",
            p: [
              "Families who finish their ziyarah in Madinah and continue to relatives in Hail, travellers heading north for the Hail region's heritage and mountain scenery, and guests combining Madinah with the Hail and AlUla part of the north in a single tour. A private car also suits groups who do not want to rely on a small number of connecting buses or flights.",
            ],
          },
          {
            h: "The road: Madinah to the Hail plateau",
            p: [
              "The road leaves Madinah and heads north-east across open country towards Hail. It is a quieter road than the main Riyadh corridor, with long stretches between towns, so the plan for fuel and rest stops is set before you leave. The driver confirms the line on the day. For the capital, see [Madinah to Riyadh](services/intercity-transfers/madinah-to-riyadh).",
            ],
          },
          {
            h: "What there is to see around Hail",
            p: [
              "Hail's well-known sights include the Jubbah rock art area, a UNESCO World Heritage listing, and the Aja mountain range around the city. If you plan a visit, tell us which places you want and we plan the day around them; local opening hours and site rules are set by the authorities, so confirm them before you go. From Hail the road continues to AlUla: see [Hail to AlUla](services/intercity-transfers/hail-to-alula), about 428 km.",
            ],
          },
          {
            h: "Vehicles and timing",
            p: [
              "A [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver) suits a family with luggage. Leaving in the morning gets you to Hail by mid-afternoon, with time for prayers and a meal on the way. The quotation confirms the vehicle available on your date.",
            ],
          },
          {
            h: "Combining Madinah, Hail and AlUla",
            p: [
              "Some travellers go Madinah to Hail, then Hail to AlUla, instead of the direct [Madinah to AlUla](services/intercity-transfers/madinah-to-alula) road: it is longer but adds Hail to the itinerary. Send the whole plan in one enquiry and it is quoted as one booking, with the same driver if you wish.",
            ],
          },
        ],
        table: {
          h: "Madinah to Hail: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Madinah city centre", "Hail city centre", "About 427 km, about 4 h 40 min before stops"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Madinah to Hail enquiry",
          items: [
            "Pickup hotel, address or Madinah airport",
            "Travel date and departure time you prefer",
            "Adults, children and number of suitcases",
            "Drop-off address or hotel in Hail",
            "Sites you want to visit in the Hail area",
            "One way, return, or continuing to AlUla",
          ],
        },
        faqs: [
          { q: "How far is Hail from Madinah by road?", a: "About 427 km city centre to city centre, around 4 hours 40 minutes of driving before stops (OpenStreetMap routing, December 2026)." },
          { q: "Is there a direct train from Madinah to Hail?", a: "Not that we know of, so most travellers drive or fly. Check the current transport operators for any change." },
          { q: "Can I go from Madinah to Hail and then to AlUla?", a: "Yes. Send the whole plan and the legs are quoted together; Hail to AlUla is about 428 km." },
          { q: "Can the driver take us to Jubbah or Aja mountain?", a: "Yes, as a day plan from Hail. Tell us the places and we build the timing around them. Confirm site opening hours with the authorities." },
          { q: "Is the Madinah to Hail price per person?", a: "No, per vehicle. The quotation covers the whole private car for your party." },
        ],
      },
      ar: {
        nav: "المدينة إلى حائل",
        title: "من المدينة إلى حائل بسيارة خاصة: 427 كم",
        description: "سيارة دفع رباعي خاصة مع سائق من المدينة المنورة أو مطارها إلى حائل: نحو 427 كم وقرابة 4 ساعات و40 دقيقة قبل التوقفات، لجبّة وجبل أجا وزيارة الأهل. عرض السعر على واتساب.",
        h1: "من المدينة المنورة إلى حائل بسيارة خاصة: طريق الشمال دون رحلة ربط",
        eyebrow: "بين المدن · المدينة ← حائل",
        answer: "المسافة من المدينة المنورة إلى حائل نحو 427 كم بالطريق، وقرابة 4 ساعات و40 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026). هي قيادة يوم واضحة، والسيارة الخاصة تغنيك عن الربط المرهق بين المدينة وحائل اللتين لا يربطهما قطار سريع. وعرض السعر للسيارة كاملة ويؤكد السيارة وترتيب السائق وموعد الانطلاق.",
        summary: "من المدينة إلى حائل، نحو 427 كم، لزيارة الأهل وجبّة وأجا والمتابعة إلى العلا.",
        sections: [
          {
            h: "من يسافر من المدينة إلى حائل؟",
            p: [
              "عائلات تنهي زيارتها في المدينة وتكمل إلى أقاربها في حائل، ومسافرون إلى الشمال لتراث منطقة حائل ومناظرها الجبلية، وضيوف يجمعون المدينة وحائل والعلا في جولة واحدة. وتناسب السيارة الخاصة المجموعات التي لا تريد الاعتماد على عدد قليل من الحافلات أو رحلات الربط.",
            ],
          },
          {
            h: "الطريق: من المدينة إلى هضبة حائل",
            p: [
              "يغادر الطريق المدينة متجهًا شمال شرق عبر أرض مفتوحة نحو حائل. وهو أهدأ من ممر الرياض الرئيسي، وفيه امتدادات طويلة بين البلدات، لذلك تُحدَّد خطة الوقود والاستراحات قبل الانطلاق. ويؤكد السائق الخط يوم الرحلة. وللعاصمة راجع [من المدينة إلى الرياض](services/intercity-transfers/madinah-to-riyadh).",
            ],
          },
          {
            h: "ماذا ترى حول حائل",
            p: [
              "من معالم حائل المعروفة منطقة جبّة للنقوش الصخرية المسجلة في قائمة التراث العالمي لليونسكو، وسلسلة جبال أجا حول المدينة. وإن كنت تخطط للزيارة فأخبرنا بالأماكن ونبني اليوم حولها؛ وساعات العمل وقواعد المواقع تحددها الجهات المختصة فتأكد منها قبل الذهاب. ومن حائل يكمل الطريق إلى العلا: راجع [من حائل إلى العلا](services/intercity-transfers/hail-to-alula)، نحو 428 كم.",
            ],
          },
          {
            h: "السيارات والتوقيت",
            p: [
              "[شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) تناسب عائلة بحقائبها. والانطلاق صباحًا يوصلك حائل في منتصف العصر مع وقت للصلاة ووجبة في الطريق. ويؤكد عرض السعر السيارة المتاحة في موعدك.",
            ],
          },
          {
            h: "الجمع بين المدينة وحائل والعلا",
            p: [
              "بعض المسافرين يذهبون من المدينة إلى حائل ثم من حائل إلى العلا بدل الطريق المباشر [من المدينة إلى العلا](services/intercity-transfers/madinah-to-alula): فهو أطول لكنه يضيف حائل إلى الرحلة. أرسل الخطة كاملة في طلب واحد وتُسعَّر حجزًا واحدًا، مع السائق نفسه إن أردت.",
            ],
          },
        ],
        table: {
          h: "من المدينة إلى حائل: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["وسط المدينة المنورة", "وسط حائل", "نحو 427 كم، قرابة 4 س 40 د قبل التوقفات"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من المدينة إلى حائل",
          items: [
            "فندق الاستلام أو العنوان أو مطار المدينة",
            "تاريخ السفر ووقت الانطلاق المفضل",
            "عدد البالغين والأطفال والحقائب",
            "عنوان الوصول أو الفندق في حائل",
            "المواقع التي تريد زيارتها حول حائل",
            "ذهاب فقط أو ذهاب وعودة أو الإكمال إلى العلا",
          ],
        },
        faqs: [
          { q: "كم تبعد حائل عن المدينة المنورة بالطريق؟", a: "نحو 427 كم من وسط المدينة إلى وسطها، وقرابة 4 ساعات و40 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026)." },
          { q: "هل يوجد قطار مباشر من المدينة إلى حائل؟", a: "حسب علمنا لا، لذلك يقود أكثر المسافرين أو يطيرون. تحقق من المشغلين الحاليين لأي تغيير." },
          { q: "هل أذهب من المدينة إلى حائل ثم إلى العلا؟", a: "نعم. أرسل الخطة كاملة وتُسعَّر المراحل معًا؛ ومن حائل إلى العلا نحو 428 كم." },
          { q: "هل يوصلنا السائق إلى جبّة أو جبل أجا؟", a: "نعم، كخطة يوم من حائل. أخبرنا بالأماكن ونبني التوقيت حولها. وتأكد من ساعات عمل المواقع لدى الجهات المختصة." },
          { q: "هل سعر المدينة إلى حائل للشخص؟", a: "لا، للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Riyadh to Najran
  {
    path: RIYADH_NAJRAN,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${I}/riyadh-to-abha`, `${I}/abha-to-riyadh`, `${C}/najran`, `${C}/riyadh`, `${I}/riyadh-to-jeddah`, GMC, SUBURBAN],
    updated: U,
    copy: {
      en: {
        nav: "Riyadh to Najran",
        title: "Riyadh to Najran Private Car with Driver: 950 km",
        description: "Private SUV with driver from Riyadh to Najran: about 950 km, 11 h 20 min before stops. Corporate and family travel south, with an overnight option. Quote on WhatsApp.",
        h1: "Riyadh to Najran by private car: the long southern road, planned before you leave",
        eyebrow: "Intercity · Riyadh → Najran",
        answer: "Riyadh to Najran is about 950 km by road, roughly 11 hours 20 minutes of driving before stops (OpenStreetMap routing, December 2026). It is one of the longest domestic road trips from the capital, so most travellers either leave before dawn or split it with a night. A private car keeps one vehicle and driver the whole way; the quotation is per vehicle.",
        summary: "The long southern road from Riyadh to Najran, about 950 km, with an overnight option.",
        sections: [
          {
            h: "Who books Riyadh to Najran by private car?",
            p: [
              "Families visiting relatives in Najran, business and project travellers moving between the capital and the south, and visitors combining Najran with Abha and the Asir region. Flights to Najran exist, but road travel suits people who need a vehicle at the destination, are carrying a lot of luggage or equipment, or are travelling as a group.",
            ],
          },
          {
            h: "The road south: what to plan",
            p: [
              "The route runs south from Riyadh through long open stretches with fuel and rest stops spaced out, so we plan them before departure. The driver confirms the exact road on the day based on traffic and any works. Najran is also reached from Abha, which is the usual base for the Asir mountains: see [Riyadh to Abha](services/intercity-transfers/riyadh-to-abha) and [Abha to Riyadh](services/intercity-transfers/abha-to-riyadh).",
            ],
          },
          {
            h: "One day or an overnight stop",
            p: [
              "Eleven hours of driving is possible in a day, but with prayers and meals the door-to-door time is nearer 13 hours, and arriving after dark on an unfamiliar road is a reason many people prefer a night on the way and an early second day. Tell us your preference. For a single long day the quotation states how the driver's rest is handled, and the same car and driver stay with you on a two-day trip.",
            ],
          },
          {
            h: "Vehicles for 950 km",
            p: [
              "Comfort and luggage space matter most. A [GMC Yukon](fleet/gmc-yukon-with-driver) or [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) suits a family or a small business party. The quotation confirms the vehicle available on your date, and for corporate travel we can quote a return the same week.",
            ],
          },
          {
            h: "In Najran",
            p: [
              "Najran is known for its mud-brick architecture and the archaeological area at Al Ukhdood. For travel inside the city see [Najran city transfers](services/city-transport/najran). If you are heading on into the mountains, ask for the full plan in one enquiry.",
            ],
          },
        ],
        table: {
          h: "Riyadh to Najran: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Riyadh city centre", "Najran city centre", "About 950 km, about 11 h 18 min before stops"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Riyadh to Najran enquiry",
          items: [
            "Pickup address in Riyadh or the airport terminal",
            "Travel date, and one long day or a night on the way",
            "Adults, children and number of suitcases or equipment boxes",
            "Drop-off hotel or address in Najran",
            "One way or return, and the date of return",
          ],
        },
        faqs: [
          { q: "How far is Najran from Riyadh by road?", a: "About 950 km city centre to city centre, around 11 hours 20 minutes of driving before stops (OpenStreetMap routing, December 2026)." },
          { q: "Can the Riyadh to Najran trip be split over two days?", a: "Yes. Many travellers take a night on the way. Say so in the enquiry and the quotation covers both days with the same car and driver." },
          { q: "Is a private car better than flying to Najran?", a: "A flight is quicker for one traveller. A private car suits families, groups and anyone who needs a vehicle at the destination or is carrying a lot." },
          { q: "Can you arrange a corporate booking Riyadh to Najran?", a: "Yes. Send the traveller details and dates and the quotation covers the outward and return legs." },
          { q: "Is the Riyadh to Najran price per person?", a: "No, per vehicle. The quotation covers the whole private car for your party." },
        ],
      },
      ar: {
        nav: "الرياض إلى نجران",
        title: "من الرياض إلى نجران بسيارة خاصة مع سائق: 950 كم",
        description: "سيارة دفع رباعي خاصة مع سائق من الرياض إلى نجران: نحو 950 كم وقرابة 11 ساعة قبل التوقفات، لسفر الشركات والعائلات مع خيار المبيت. عرض السعر على واتساب.",
        h1: "من الرياض إلى نجران بسيارة خاصة: طريق الجنوب الطويل مُخطَّطًا قبل أن تنطلق",
        eyebrow: "بين المدن · الرياض ← نجران",
        answer: "المسافة من الرياض إلى نجران نحو 950 كم بالطريق، وقرابة 11 ساعة و20 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026). هي من أطول الرحلات البرية الداخلية من العاصمة، لذلك ينطلق أكثر المسافرين قبل الفجر أو يقسمونها بليلة. وتبقى سيارة واحدة وسائق واحد طوال الرحلة، وعرض السعر للسيارة كاملة.",
        summary: "طريق الجنوب الطويل من الرياض إلى نجران، نحو 950 كم، مع خيار المبيت.",
        sections: [
          {
            h: "من يحجز سيارة خاصة من الرياض إلى نجران؟",
            p: [
              "عائلات تزور أقاربها في نجران، ومسافرو الأعمال والمشاريع بين العاصمة والجنوب، وزوار يجمعون نجران وأبها ومنطقة عسير. تتوفر رحلات جوية إلى نجران، لكن السفر البري يناسب من يحتاج سيارة في الوجهة أو يحمل حقائب أو معدات كثيرة أو يسافر ضمن مجموعة.",
            ],
          },
          {
            h: "الطريق جنوبًا: ما الذي تخطط له",
            p: [
              "يسير الطريق جنوبًا من الرياض عبر امتدادات مفتوحة طويلة تتباعد فيها محطات الوقود والاستراحة، لذلك نخطط لها قبل الانطلاق. ويؤكد السائق الطريق الفعلي يوم الرحلة حسب الحركة وأعمال الطرق. ويمكن بلوغ نجران أيضًا من أبها، القاعدة المعتادة لجبال عسير: راجع [من الرياض إلى أبها](services/intercity-transfers/riyadh-to-abha) و[من أبها إلى الرياض](services/intercity-transfers/abha-to-riyadh).",
            ],
          },
          {
            h: "يوم واحد أم مبيت في الطريق",
            p: [
              "إحدى عشرة ساعة قيادة ممكنة في يوم، لكن مع الصلاة والوجبات يقترب الوقت من الباب إلى الباب من 13 ساعة، والوصول بعد المغرب في طريق غير مألوف سبب يجعل كثيرين يفضلون ليلة في الطريق ويومًا ثانيًا مبكرًا. أخبرنا بما تفضل. وفي اليوم الواحد الطويل يوضح عرض السعر كيف تُرتَّب راحة السائق، وتبقى معك السيارة والسائق نفسهما في الرحلة على يومين.",
            ],
          },
          {
            h: "السيارات لمسافة 950 كم",
            p: [
              "الراحة ومساحة الحقائب هما الأهم. [جمس يوكن](fleet/gmc-yukon-with-driver) أو [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) تناسب عائلة أو وفد أعمال صغيرًا. ويؤكد عرض السعر السيارة المتاحة في موعدك، وللسفر المؤسسي نسعّر العودة في الأسبوع نفسه.",
            ],
          },
          {
            h: "في نجران",
            p: [
              "تشتهر نجران بعمارتها الطينية وبالموقع الأثري في الأخدود. وللتنقل داخل المدينة راجع [التوصيل داخل نجران](services/city-transport/najran). وإن كنت متجهًا بعدها إلى الجبال فاطلب الخطة كاملة في طلب واحد.",
            ],
          },
        ],
        table: {
          h: "من الرياض إلى نجران: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["وسط الرياض", "وسط نجران", "نحو 950 كم، قرابة 11 س 18 د قبل التوقفات"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من الرياض إلى نجران",
          items: [
            "عنوان الاستلام في الرياض أو صالة المطار",
            "تاريخ السفر، ويوم واحد طويل أم ليلة في الطريق",
            "عدد البالغين والأطفال والحقائب أو صناديق المعدات",
            "فندق الوصول أو العنوان في نجران",
            "ذهاب فقط أو ذهاب وعودة وتاريخ العودة",
          ],
        },
        faqs: [
          { q: "كم تبعد نجران عن الرياض بالطريق؟", a: "نحو 950 كم من وسط المدينة إلى وسطها، وقرابة 11 ساعة و20 دقيقة قيادة قبل التوقفات (توجيه خرائط أوبن ستريت ماب، ديسمبر 2026)." },
          { q: "هل يمكن تقسيم رحلة الرياض إلى نجران على يومين؟", a: "نعم. يبيت كثير من المسافرين ليلة في الطريق. اذكر ذلك في الطلب ويشمل عرض السعر اليومين بالسيارة والسائق نفسيهما." },
          { q: "هل السيارة الخاصة أفضل من الطيران إلى نجران؟", a: "الطيران أسرع لمسافر واحد. والسيارة الخاصة تناسب العائلات والمجموعات ومن يحتاج سيارة في الوجهة أو يحمل أمتعة كثيرة." },
          { q: "هل يمكن ترتيب حجز شركات من الرياض إلى نجران؟", a: "نعم. أرسل بيانات المسافرين والتواريخ ويشمل عرض السعر الذهاب والعودة." },
          { q: "هل سعر الرياض إلى نجران للشخص؟", a: "لا، للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك." },
        ],
      },
    },
  },
];

/**
 * Inbound contextual links (SEO-RULES.md 7A: 3+ contextual internal links per page): one sentence appended to the last
 * paragraph of a section on existing pages that a buyer of the new route would read first.
 */
const links: { path: string; section: number; to: string; text: L<string> }[] = [
  { path: `${C}/tabuk`, section: 0, to: JEDDAH_TABUK, text: { en: "Coming from the Red Sea coast? See [Jeddah to Tabuk](services/intercity-transfers/jeddah-to-tabuk), about 986 km by private car.", ar: "قادم من ساحل البحر الأحمر؟ راجع [من جدة إلى تبوك](services/intercity-transfers/jeddah-to-tabuk)، نحو 986 كم بسيارة خاصة." } },
  { path: `${I}/madinah-to-tabuk`, section: 0, to: JEDDAH_TABUK, text: { en: "Starting in Jeddah instead? [Jeddah to Tabuk](services/intercity-transfers/jeddah-to-tabuk) is about 986 km.", ar: "تبدأ من جدة؟ [من جدة إلى تبوك](services/intercity-transfers/jeddah-to-tabuk) نحو 986 كم." } },
  { path: `${I}/jeddah-to-yanbu`, section: 0, to: JEDDAH_TABUK, text: { en: "Going further north? [Jeddah to Tabuk](services/intercity-transfers/jeddah-to-tabuk) can be split with a night in Yanbu.", ar: "متجه شمالًا أكثر؟ يمكن تقسيم [جدة إلى تبوك](services/intercity-transfers/jeddah-to-tabuk) بليلة في ينبع." } },
  { path: `${I}/jeddah-to-abha`, section: 0, to: TAIF_ABHA, text: { en: "Starting in the hills? [Taif to Abha](services/intercity-transfers/taif-to-abha) is about 547 km through the Sarawat mountains.", ar: "تبدأ من المصايف؟ [من الطائف إلى أبها](services/intercity-transfers/taif-to-abha) نحو 547 كم عبر جبال السروات." } },
  { path: `${T}/taif`, section: 0, to: TAIF_ABHA, text: { en: "Going on south to Asir? See [Taif to Abha](services/intercity-transfers/taif-to-abha).", ar: "ستكمل جنوبًا إلى عسير؟ راجع [من الطائف إلى أبها](services/intercity-transfers/taif-to-abha)." } },
  { path: `${C}/abha`, section: 0, to: TAIF_ABHA, text: { en: "Arriving from the north by road? [Taif to Abha](services/intercity-transfers/taif-to-abha) is about 547 km, and [Abha to Jazan](services/intercity-transfers/abha-to-jazan) takes you down to the coast.", ar: "قادم من الشمال برًّا؟ [من الطائف إلى أبها](services/intercity-transfers/taif-to-abha) نحو 547 كم، و[من أبها إلى جازان](services/intercity-transfers/abha-to-jazan) ينزل بك إلى الساحل." } },
  { path: `${I}/jeddah-to-jazan`, section: 0, to: ABHA_JAZAN, text: { en: "Already in the highlands? [Abha to Jazan](services/intercity-transfers/abha-to-jazan) is about 200 km down to the coast.", ar: "موجود في المرتفعات؟ [من أبها إلى جازان](services/intercity-transfers/abha-to-jazan) نحو 200 كم نزولًا إلى الساحل." } },
  { path: `${I}/riyadh-to-hail`, section: 0, to: MADINAH_HAIL, text: { en: "Coming from the Holy City? See [Madinah to Hail](services/intercity-transfers/madinah-to-hail), about 427 km.", ar: "قادم من المدينة المنورة؟ راجع [من المدينة إلى حائل](services/intercity-transfers/madinah-to-hail)، نحو 427 كم." } },
  { path: `${I}/hail-to-alula`, section: 0, to: MADINAH_HAIL, text: { en: "Starting from Madinah? [Madinah to Hail](services/intercity-transfers/madinah-to-hail) is the first leg, about 427 km.", ar: "تبدأ من المدينة؟ [من المدينة إلى حائل](services/intercity-transfers/madinah-to-hail) هو المرحلة الأولى، نحو 427 كم." } },
  { path: `${C}/madinah`, section: 0, to: MADINAH_HAIL, text: { en: "Heading north after your visit? See [Madinah to Hail](services/intercity-transfers/madinah-to-hail).", ar: "متجه شمالًا بعد زيارتك؟ راجع [من المدينة إلى حائل](services/intercity-transfers/madinah-to-hail)." } },
  { path: `${C}/najran`, section: 0, to: RIYADH_NAJRAN, text: { en: "Coming from the capital? See [Riyadh to Najran](services/intercity-transfers/riyadh-to-najran), about 950 km by private car.", ar: "قادم من العاصمة؟ راجع [من الرياض إلى نجران](services/intercity-transfers/riyadh-to-najran)، نحو 950 كم بسيارة خاصة." } },
  { path: `${I}/riyadh-to-abha`, section: 0, to: RIYADH_NAJRAN, text: { en: "Going further south? [Riyadh to Najran](services/intercity-transfers/riyadh-to-najran) is about 950 km.", ar: "ستكمل جنوبًا؟ [من الرياض إلى نجران](services/intercity-transfers/riyadh-to-najran) نحو 950 كم." } },
  { path: `${I}/abha-to-riyadh`, section: 0, to: RIYADH_NAJRAN, text: { en: "Visiting Najran too? See [Riyadh to Najran](services/intercity-transfers/riyadh-to-najran).", ar: "ستزور نجران أيضًا؟ راجع [من الرياض إلى نجران](services/intercity-transfers/riyadh-to-najran)." } },
  { path: `${I}/hail-to-alula`, section: 1, to: "blog/how-far-is-alula-from-saudi-cities", text: { en: "Comparing cities? The [AlUla distance guide](blog/how-far-is-alula-from-saudi-cities) lists the road distance from Hail, Yanbu, Tabuk, Madinah, Jeddah and Riyadh.", ar: "تقارن بين المدن؟ يعرض [دليل مسافات العلا](blog/how-far-is-alula-from-saudi-cities) مسافة الطريق من حائل وينبع وتبوك والمدينة وجدة والرياض." } },
  { path: `${I}/yanbu-to-alula`, section: 1, to: "blog/how-far-is-alula-from-saudi-cities", text: { en: "For the other cities, see the [AlUla distance guide](blog/how-far-is-alula-from-saudi-cities).", ar: "وللمدن الأخرى راجع [دليل مسافات العلا](blog/how-far-is-alula-from-saudi-cities)." } },
  { path: `${I}/tabuk-to-alula`, section: 1, to: "blog/how-far-is-alula-from-saudi-cities", text: { en: "Tabuk is the closest city by road; the [AlUla distance guide](blog/how-far-is-alula-from-saudi-cities) compares all six.", ar: "تبوك هي الأقرب بالطريق؛ ويقارن [دليل مسافات العلا](blog/how-far-is-alula-from-saudi-cities) بين المدن الست كلها." } },
  { path: `${I}/jeddah-to-alula`, section: 1, to: "blog/how-far-is-alula-from-saudi-cities", text: { en: "See also the [AlUla distance guide](blog/how-far-is-alula-from-saudi-cities) for the other starting cities.", ar: "وراجع أيضًا [دليل مسافات العلا](blog/how-far-is-alula-from-saudi-cities) لمدن الانطلاق الأخرى." } },
  { path: `${I}/riyadh-to-alula`, section: 1, to: "blog/how-far-is-alula-from-saudi-cities", text: { en: "Other starting cities are compared in the [AlUla distance guide](blog/how-far-is-alula-from-saudi-cities).", ar: "وتُقارن مدن الانطلاق الأخرى في [دليل مسافات العلا](blog/how-far-is-alula-from-saudi-cities)." } },
  { path: `${T}/alula`, section: 1, to: "blog/how-far-is-alula-from-saudi-cities", text: { en: "Wondering how far AlUla is from your city? See the [AlUla distance guide](blog/how-far-is-alula-from-saudi-cities).", ar: "تتساءل كم تبعد العلا عن مدينتك؟ راجع [دليل مسافات العلا](blog/how-far-is-alula-from-saudi-cities)." } },
];

export function applyGrowth20261210(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`growth-2026-12-10: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`growth-2026-12-10: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!a.to.startsWith("blog/") && !p.related.includes(a.to)) p.related.push(a.to);
  }
}
