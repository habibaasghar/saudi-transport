import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Competitor gap pass, 4 Dec 2026. Sitemaps read the same day: saudiacabs.com (104 URLs), taxiserviceksa.com (route,
 * location and fleet sitemaps), taxisaudiarabia.com (513 URLs). Routes every rival had and RideSaudi did not, kept only
 * when the intent is distinct from an existing page (no hotel, company or district doorway pages):
 *
 *  - Dammam to Makkah, Dammam to Madinah: Eastern Province pilgrims, long roads with few private providers.
 *  - Madinah airport to Makkah: landing at MED and going straight to Umrah (our Madinah-to-Makkah page starts in the city).
 *  - Madinah to Taif, Makkah to Yanbu: real gaps between existing city pages.
 *  - Hail to AlUla, Yanbu to AlUla: AlUla is where the site already earns impressions; both are routes where a private
 *    car is hard to find.
 *  - Miqat transfers: saudiacabs and umrahtaxionline both have a miqat service page; ours only mentioned miqat inside
 *    route pages.
 *
 * Every distance and time: Google Maps, driving, usual traffic, no stops, read 4 Dec 2026, start and end named per row.
 * No prices (src/content/prices.ts stays owner-only) and no vehicle capacities beyond the owner-confirmed Staria figure.
 */
const U = "2026-12-04";
const S = "services";
const I = `${S}/intercity-transfers`;
const UM = `${S}/umrah-transport`;
const A = `${S}/airport-transfers`;
const C = `${S}/city-transport`;
const T = `${S}/tourism-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";
export const SUBURBAN = "fleet/chevrolet-suburban-with-driver";
export const TAHOE = "fleet/chevrolet-tahoe-with-driver";
export const SEDAN = "fleet/sedan-with-driver";

export const DAMMAM_MAKKAH = `${I}/dammam-to-makkah`;
export const DAMMAM_MADINAH = `${I}/dammam-to-madinah`;
export const MED_MAKKAH = `${UM}/madinah-airport-to-makkah`;
export const MADINAH_TAIF = `${I}/madinah-to-taif`;
export const MAKKAH_YANBU = `${I}/makkah-to-yanbu`;
export const HAIL_ALULA = `${I}/hail-to-alula`;
export const YANBU_ALULA = `${I}/yanbu-to-alula`;
export const MIQAT = `${UM}/miqat-transfers`;

type L<T> = Record<Locale, T>;
const src: L<string> = { en: "Google Maps, usual traffic, no stops, checked 4 Dec 2026", ar: "خرائط جوجل، حركة سير معتادة، دون توقف، تحقق في 4 ديسمبر 2026" };

export const growthRoutePages: ServicePage[] = [
  // ---------------------------------------------------------------- Dammam to Makkah
  {
    path: DAMMAM_MAKKAH,
    parent: I,
    variant: "umrah",
    service: "intercity",
    related: [`${I}/dammam-to-riyadh`, `${I}/riyadh-to-makkah`, DAMMAM_MADINAH, `${C}/dammam`, `${C}/makkah`, `${UM}/family-umrah-transport`, MIQAT, SUBURBAN, GMC, STARIA],
    updated: U,
    copy: {
      en: {
        nav: "Dammam to Makkah",
        title: "Dammam to Makkah Private Car: 1,279 km",
        description: "Private car with driver from Dammam or Al Khobar to Makkah for Umrah: about 1,279 km via Riyadh, one vehicle for the family. GMC, Suburban, Staria. Quote on WhatsApp.",
        h1: "Dammam to Makkah by private car: the whole family, one vehicle, door to door",
        eyebrow: "Intercity · Dammam → Makkah",
        answer: "A private car from Dammam to Makkah covers about 1,279 km via Riyadh on Route 40, around 12 hours 47 minutes of driving before stops (Google Maps, December 2026). Most families leave early, stop for prayers and meals, and enter ihram at Qarn al-Manazil on the way. The quotation is per vehicle, and it confirms the car, the driver plan and the departure time.",
        summary: "Eastern Province to Makkah for Umrah: about 1,279 km by private car via Riyadh, with ihram at Qarn al-Manazil.",
        sections: [
          {
            h: "Who drives from Dammam to Makkah instead of flying?",
            p: [
              "Families from Dammam, Al Khobar, Dhahran and Jubail who want to travel together with all their luggage, Zamzam cartons on the way home included. A flight is quicker for one or two people, but a family of five pays five fares, waits at two airports and still needs a car from Jeddah. With a private car the trip starts at your door and ends at your Makkah hotel, and the children, grandparents and bags never change vehicle.",
              "The road also suits travellers who cannot or do not want to fly: elderly parents, someone recovering from an operation, or a family carrying a wheelchair and medical equipment.",
            ],
          },
          {
            h: "The road: Dammam, Riyadh, then west to Makkah",
            p: [
              "The fastest line runs west on Route 40 to Riyadh (see [Dammam to Riyadh](services/intercity-transfers/dammam-to-riyadh), about 410 km of it), then on through Riyadh and across the Najd plateau towards Taif and Makkah. Google Maps also offers a line through Route 522 (about 1,332 km) and a southern line on Route 30 (about 1,485 km); the driver chooses on the day based on traffic and road works. The second half of the drive is the same road as [Riyadh to Makkah](services/intercity-transfers/riyadh-to-makkah).",
            ],
          },
          {
            h: "Ihram on the way: Qarn al-Manazil",
            p: [
              "Travellers coming from the east and from Riyadh usually pass the miqat of Qarn al-Manazil at As-Sayl al-Kabir, about 80 km before the Haram. The mosque there has washrooms and space to change, so most families stop, put on ihram, pray, and continue. Tell us in the enquiry that you are travelling for Umrah, and the stop is built into the timing. For other miqat stops and later trips for a second Umrah, see [Miqat transfers](services/umrah-transport/miqat-transfers). Follow your own scholar on the rulings.",
            ],
          },
          {
            h: "One day or two?",
            p: [
              "Almost 13 hours of driving is a long day, and with stops for five prayers and meals the door-to-door time is usually 15 hours or more. Many families split it with a night in Riyadh, which also lets them leave Riyadh early and arrive in Makkah in daylight. Others prefer one long day starting before dawn. Say which you prefer; for a long single-day trip, the quotation states how the driver's rest is handled. The car can wait in Riyadh overnight, so you keep the same vehicle and driver for the whole journey.",
            ],
          },
          {
            h: "Which vehicle for 1,279 km?",
            p: [
              "On a road this long, space matters more than on any city transfer. A [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) or a [GMC Yukon](fleet/gmc-yukon-with-driver) gives a family room to rest, and the Suburban's longer body keeps more suitcases behind the last row. A [Hyundai Staria](fleet/hyundai-staria-with-driver) takes up to 7 passengers with 10 or more bags, which suits a large family. A sedan suits one to three travellers with light bags. The quotation confirms the vehicle available for your date.",
            ],
          },
          {
            h: "Return, Madinah and the whole Umrah trip",
            p: [
              "Most Eastern Province families do not only go to Makkah. A common plan is Dammam to Makkah, Umrah and a few days in Makkah, then [Makkah to Madinah](services/intercity-transfers/makkah-to-madinah), and home from Madinah. That last leg is our [Dammam to Madinah](services/intercity-transfers/dammam-to-madinah) route in reverse. Send the whole plan in one enquiry and it is quoted as one booking, with the same driver if you want.",
            ],
          },
        ],
        table: {
          h: "Dammam to Makkah: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Dammam", "Masjid al-Haram, Makkah", "About 1,279 km, about 12 h 47 min via Route 40 (Riyadh)"],
            ["Dammam", "Masjid al-Haram, Makkah", "About 1,332 km, about 13 h 38 min via Route 522 and Route 40"],
            ["Dammam", "Masjid al-Haram, Makkah", "About 1,485 km, about 14 h 42 min via Route 30"],
            ["Masjid al-Haram", "Qarn al-Manazil miqat, As-Sayl al-Kabir", "About 80 km, about 1 h 02 min via Route 40"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Dammam to Makkah enquiry",
          items: [
            "Pickup address in Dammam, Al Khobar, Dhahran or Jubail",
            "Travel date and whether you want one day or a night in Riyadh",
            "Adults, children and anyone who needs walking help or a wheelchair",
            "Large suitcases, cabin bags and any boxes",
            "Makkah hotel name, and whether you will stop at the miqat for ihram",
            "Return plans: back to Dammam, on to Madinah, or one way only",
          ],
        },
        faqs: [
          { q: "How far is Dammam from Makkah by road?", a: "About 1,279 km from Dammam to Masjid al-Haram via Riyadh on Route 40, around 12 hours 47 minutes of driving in usual traffic before stops (Google Maps, December 2026)." },
          { q: "Where do people from Dammam enter ihram on the way to Makkah?", a: "Travellers coming through Riyadh usually pass Qarn al-Manazil at As-Sayl al-Kabir, about 80 km before the Haram, and stop at the miqat mosque there. Follow your own scholar on the ruling for your case." },
          { q: "Can we stay a night in Riyadh on the way from Dammam to Makkah?", a: "Yes. Many families split the trip in Riyadh. Say so in the enquiry and the quotation covers both days with the same car and driver." },
          { q: "Is the Dammam to Makkah price per person or per car?", a: "Per vehicle. The quotation is for the whole private car for your party, and the number of passengers and bags decides which vehicle fits." },
          { q: "Can you also pick us up from Al Khobar or Jubail?", a: "Yes. Give the exact pickup address. Al Khobar and Dhahran are part of the same metro area; Jubail adds about an hour to the start of the trip." },
          { q: "Can we go from Dammam to Makkah and then to Madinah with the same car?", a: "Yes. Send the whole plan, Dammam to Makkah, the days in Makkah, Makkah to Madinah and the return, and it is quoted as one booking." },
        ],
      },
      ar: {
        nav: "الدمام إلى مكة",
        title: "من الدمام إلى مكة بسيارة خاصة: 1279 كم",
        description: "سيارة خاصة مع سائق من الدمام أو الخبر إلى مكة المكرمة للعمرة: نحو 1279 كم عبر الرياض، والعائلة كلها في سيارة واحدة. جمس أو سوبربان أو ستاريا، وعرض السعر على واتساب.",
        h1: "من الدمام إلى مكة المكرمة بسيارة خاصة: العائلة كلها في سيارة واحدة من الباب إلى الباب",
        eyebrow: "بين المدن · الدمام ← مكة",
        answer: "السيارة الخاصة من الدمام إلى مكة المكرمة تقطع نحو 1279 كم عبر الرياض على طريق 40، قرابة 12 ساعة و47 دقيقة من القيادة قبل التوقفات (خرائط جوجل، ديسمبر 2026). تخرج أكثر العائلات مبكرًا وتتوقف للصلاة والطعام وتحرم من قرن المنازل في الطريق. وعرض السعر للسيارة كاملة، ويؤكد السيارة وترتيب السائق وموعد الانطلاق.",
        summary: "من المنطقة الشرقية إلى مكة للعمرة: نحو 1279 كم بسيارة خاصة عبر الرياض، والإحرام من قرن المنازل.",
        sections: [
          {
            h: "من يسافر من الدمام إلى مكة بالسيارة بدل الطائرة؟",
            p: [
              "العائلات من الدمام والخبر والظهران والجبيل التي تريد السفر معًا بكل أمتعتها، ومنها كراتين زمزم في العودة. الطيران أسرع لشخص أو اثنين، لكن عائلة من خمسة أفراد تدفع خمس تذاكر وتنتظر في مطارين ثم تحتاج سيارة من جدة. أما بالسيارة الخاصة فتبدأ الرحلة من باب بيتك وتنتهي عند فندقك في مكة، ولا يبدّل الأطفال والكبار والحقائب السيارة أبدًا.",
              "ويناسب الطريق أيضًا من لا يستطيع الطيران أو لا يريده: كبار السن، ومن هو في فترة نقاهة بعد عملية، والعائلة التي تحمل كرسيًا متحركًا أو أجهزة طبية.",
            ],
          },
          {
            h: "الطريق: الدمام ثم الرياض ثم غربًا إلى مكة",
            p: [
              "أسرع خط يتجه غربًا على طريق 40 إلى الرياض (راجع [من الدمام إلى الرياض](services/intercity-transfers/dammam-to-riyadh)، ونحو 410 كم منه)، ثم يكمل عبر الرياض وهضبة نجد نحو الطائف ومكة. وتقترح خرائط جوجل خطًا عبر طريق 522 (نحو 1332 كم) وخطًا جنوبيًا عبر طريق 30 (نحو 1485 كم)، ويختار السائق يوم الرحلة حسب الحركة وأعمال الطرق. والنصف الثاني من الرحلة هو طريق [من الرياض إلى مكة](services/intercity-transfers/riyadh-to-makkah) نفسه.",
            ],
          },
          {
            h: "الإحرام في الطريق: قرن المنازل",
            p: [
              "القادمون من الشرق ومن الرياض يمرون عادة بميقات قرن المنازل في السيل الكبير، على بعد نحو 80 كم من الحرم. في المسجد هناك دورات مياه ومكان لتغيير الملابس، فتتوقف أكثر العائلات وتلبس الإحرام وتصلي ثم تكمل. اذكر في طلبك أنك مسافر للعمرة ويُحسب التوقف ضمن التوقيت. ولمواقيت أخرى ولمشاوير عمرة ثانية راجع [التوصيل إلى المواقيت](services/umrah-transport/miqat-transfers). واتبع في الأحكام من تثق بعلمه.",
            ],
          },
          {
            h: "يوم واحد أم يومان؟",
            p: [
              "قرابة 13 ساعة قيادة يوم طويل، ومع التوقف للصلوات الخمس والوجبات يصبح الوقت من الباب إلى الباب 15 ساعة أو أكثر عادة. كثير من العائلات تقسم الرحلة بليلة في الرياض، فتخرج من الرياض مبكرًا وتصل مكة في النهار. وآخرون يفضلون يومًا واحدًا طويلًا يبدأ قبل الفجر. أخبرنا بما تفضل؛ وفي الرحلة الطويلة في يوم واحد يوضح عرض السعر كيف تُرتَّب راحة السائق. ويمكن أن تبيت السيارة في الرياض فتبقى معك السيارة نفسها والسائق نفسه طوال الرحلة.",
            ],
          },
          {
            h: "أي سيارة لمسافة 1279 كم؟",
            p: [
              "في طريق بهذا الطول تهم المساحة أكثر من أي توصيل داخل المدينة. [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) تمنح العائلة مساحة للراحة، وجسم السوبربان الأطول يتسع لحقائب أكثر خلف الصف الأخير. أما [هيونداي ستاريا](fleet/hyundai-staria-with-driver) فتتسع لسبعة ركاب مع عشر حقائب أو أكثر، فتناسب العائلة الكبيرة. والسيدان تناسب من راكب إلى ثلاثة بحقائب خفيفة. ويؤكد عرض السعر السيارة المتاحة في موعدك.",
            ],
          },
          {
            h: "العودة والمدينة والرحلة كاملة",
            p: [
              "أكثر عائلات المنطقة الشرقية لا تذهب إلى مكة وحدها. الخطة الشائعة: من الدمام إلى مكة، ثم العمرة وأيام في مكة، ثم [من مكة إلى المدينة](services/intercity-transfers/makkah-to-madinah)، ثم العودة من المدينة. وهذا المشوار الأخير هو طريق [من الدمام إلى المدينة](services/intercity-transfers/dammam-to-madinah) بالعكس. أرسل الخطة كاملة في طلب واحد وتُسعَّر حجزًا واحدًا، مع السائق نفسه إن أردت.",
            ],
          },
        ],
        table: {
          h: "من الدمام إلى مكة: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["الدمام", "المسجد الحرام، مكة المكرمة", "نحو 1279 كم، قرابة 12 س 47 د عبر طريق 40 (الرياض)"],
            ["الدمام", "المسجد الحرام، مكة المكرمة", "نحو 1332 كم، قرابة 13 س 38 د عبر طريق 522 وطريق 40"],
            ["الدمام", "المسجد الحرام، مكة المكرمة", "نحو 1485 كم، قرابة 14 س 42 د عبر طريق 30"],
            ["المسجد الحرام", "ميقات قرن المنازل، السيل الكبير", "نحو 80 كم، قرابة ساعة ودقيقتين عبر طريق 40"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من الدمام إلى مكة",
          items: [
            "عنوان الاستلام في الدمام أو الخبر أو الظهران أو الجبيل",
            "تاريخ السفر، وهل تريد يومًا واحدًا أم ليلة في الرياض",
            "عدد البالغين والأطفال، ومن يحتاج مساعدة في المشي أو كرسيًا متحركًا",
            "عدد الحقائب الكبيرة وحقائب اليد وأي كراتين",
            "اسم الفندق في مكة، وهل ستتوقف عند الميقات للإحرام",
            "خطة العودة: إلى الدمام أو إلى المدينة أو ذهاب فقط",
          ],
        },
        faqs: [
          { q: "كم المسافة من الدمام إلى مكة بالسيارة؟", a: "نحو 1279 كم من الدمام إلى المسجد الحرام عبر الرياض على طريق 40، قرابة 12 ساعة و47 دقيقة من القيادة في الحركة المعتادة قبل التوقفات (خرائط جوجل، ديسمبر 2026)." },
          { q: "من أين يحرم القادم من الدمام إلى مكة؟", a: "القادم عبر الرياض يمر عادة بقرن المنازل في السيل الكبير، على بعد نحو 80 كم من الحرم، ويتوقف عند مسجد الميقات. واتبع من تثق بعلمه في حكم حالتك." },
          { q: "هل نبيت ليلة في الرياض في الطريق من الدمام إلى مكة؟", a: "نعم. كثير من العائلات تقسم الرحلة في الرياض. اذكر ذلك في الطلب ويشمل عرض السعر اليومين بالسيارة نفسها والسائق نفسه." },
          { q: "هل سعر التوصيل من الدمام إلى مكة للشخص أم للسيارة؟", a: "للسيارة. عرض السعر للسيارة الخاصة كاملة لمجموعتك، وعدد الركاب والحقائب يحدد السيارة المناسبة." },
          { q: "هل تستلموننا من الخبر أو الجبيل؟", a: "نعم. أرسل عنوان الاستلام بالتحديد. الخبر والظهران جزء من حاضرة الدمام نفسها، والجبيل تضيف نحو ساعة إلى بداية الرحلة." },
          { q: "هل نذهب من الدمام إلى مكة ثم إلى المدينة بالسيارة نفسها؟", a: "نعم. أرسل الخطة كاملة: من الدمام إلى مكة، والأيام في مكة، ومن مكة إلى المدينة، والعودة، وتُسعَّر حجزًا واحدًا." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Dammam to Madinah
  {
    path: DAMMAM_MADINAH,
    parent: I,
    variant: "umrah",
    service: "intercity",
    related: [DAMMAM_MAKKAH, `${I}/riyadh-to-madinah`, `${C}/dammam`, `${C}/madinah`, `${UM}/madinah-ziyarat`, `${I}/madinah-to-makkah`, SUBURBAN, GMC, STARIA],
    updated: U,
    copy: {
      en: {
        nav: "Dammam to Madinah",
        title: "Dammam to Madinah Private Car: 1,227 km",
        description: "Private car with driver from Dammam or Al Khobar to Madinah: about 1,227 km via Al Qassim, around 12 hours before stops. GMC, Suburban or Staria. Quote on WhatsApp.",
        h1: "Dammam to Madinah by private car, through Al Qassim to the Prophet's Mosque",
        eyebrow: "Intercity · Dammam → Madinah",
        answer: "A private car from Dammam to Madinah covers about 1,227 km to the Prophet's Mosque, around 11 hours 55 minutes of driving before stops on Route 65 through Al Qassim and Route 60 (Google Maps, December 2026). The line through Riyadh is longer, about 1,318 km. Families usually plan prayer and meal stops, or a night in Buraydah, and the quotation is per vehicle.",
        summary: "Eastern Province to Madinah: about 1,227 km by private car through Al Qassim, around 12 hours before stops.",
        sections: [
          {
            h: "Why Madinah first from the Eastern Province?",
            p: [
              "Many families from Dammam and Al Khobar visit Madinah on its own, for a weekend or a school holiday, without Umrah. Others start their trip in Madinah, spend some days there, and continue to Makkah, entering ihram at Dhul Hulaifah (Abyar Ali) on the way. Both plans start with the same long road west, and both are easier when the whole family travels in one private car with all its luggage.",
            ],
          },
          {
            h: "The road: Route 65 through Al Qassim, not through Riyadh",
            p: [
              "Google Maps gives two main lines. The faster one leaves the Riyadh road early, crosses to Al Qassim on Route 65, passes near Buraydah, and joins Route 60 to Madinah: about 1,227 km. The line through Riyadh and on with the [Riyadh to Madinah](services/intercity-transfers/riyadh-to-madinah) road is about 1,318 km and takes over two hours longer. A third line on Routes 65 and 66 is about 1,427 km. The driver picks the line on the day, and road works can change the choice.",
            ],
          },
          {
            h: "Splitting the trip in Buraydah",
            p: [
              "Al Qassim sits roughly in the middle of the fast line, which makes Buraydah or Unaizah a natural place for a night if you do not want a 12-hour day. The second day is then a shorter, easier drive into Madinah, arriving in time for prayer at the Prophet's Mosque. If you want to stop overnight, say so in the enquiry, and the quotation covers both days with the same car and driver.",
            ],
          },
          {
            h: "Arriving in Madinah",
            p: [
              "Vehicle access around the Prophet's Mosque is managed at prayer times and in busy seasons, so the drop-off is at the nearest point a car may reach at that hour, often your hotel entrance or an agreed gate. Give the hotel name. If you plan to visit Quba, Uhud and the other sites, add a [Madinah ziyarat](services/umrah-transport/madinah-ziyarat) tour to the same booking, and if you continue to Makkah, see [Madinah to Makkah](services/intercity-transfers/madinah-to-makkah), where the miqat stop is planned in.",
            ],
          },
          {
            h: "Which vehicle for the road to Madinah?",
            p: [
              "For a family with luggage on a 1,200 km road, a full-size SUV is the usual choice: the [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) has the most room behind the last row, and the [GMC Yukon](fleet/gmc-yukon-with-driver) is its shorter twin. A [Hyundai Staria](fleet/hyundai-staria-with-driver) takes up to 7 passengers with 10 or more bags. One to three travellers with light bags can go in a sedan. The quotation confirms the actual vehicle for your date.",
            ],
          },
        ],
        table: {
          h: "Dammam to Madinah: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Dammam", "Prophet's Mosque, Madinah", "About 1,227 km, about 11 h 55 min via Route 65 (Al Qassim) and Route 60"],
            ["Dammam", "Prophet's Mosque, Madinah", "About 1,318 km, about 14 h 05 min via Riyadh and Route 40"],
            ["Dammam", "Prophet's Mosque, Madinah", "About 1,427 km, about 14 h 02 min via Route 65 and Route 66"],
            ["Prophet's Mosque", "Dhul Hulaifah miqat (Abyar Ali)", "About 13.8 km, about 18 min via Route 60"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Dammam to Madinah enquiry",
          items: [
            "Pickup address in Dammam, Al Khobar, Dhahran or Jubail",
            "Travel date and whether you want a night on the way",
            "Adults, children and anyone who needs walking help",
            "Large suitcases, cabin bags and any boxes",
            "Madinah hotel name",
            "Later legs: ziyarat, Madinah to Makkah, or the return to Dammam",
          ],
        },
        faqs: [
          { q: "How far is Dammam from Madinah by road?", a: "About 1,227 km from Dammam to the Prophet's Mosque through Al Qassim on Route 65 and Route 60, around 11 hours 55 minutes of driving before stops (Google Maps, December 2026)." },
          { q: "Is it shorter to drive from Dammam to Madinah through Riyadh?", a: "No. The line through Riyadh is about 1,318 km and over two hours longer than the line through Al Qassim, according to Google Maps in December 2026." },
          { q: "Where can we stop overnight between Dammam and Madinah?", a: "Buraydah or Unaizah in Al Qassim, roughly halfway on the fast line. Ask for it in the enquiry and both days are quoted with the same car and driver." },
          { q: "Is the Dammam to Madinah price per person or per car?", a: "Per vehicle. The whole private car is quoted for your party; the number of passengers and bags decides the vehicle." },
          { q: "Can we continue from Madinah to Makkah for Umrah with the same driver?", a: "Yes. Add Madinah to Makkah to the enquiry. The driver stops at Dhul Hulaifah, about 14 km from the Prophet's Mosque, for those entering ihram." },
        ],
      },
      ar: {
        nav: "الدمام إلى المدينة",
        title: "من الدمام إلى المدينة بسيارة خاصة: 1227 كم",
        description: "سيارة خاصة مع سائق من الدمام أو الخبر إلى المدينة المنورة: نحو 1227 كم عبر القصيم، قرابة 12 ساعة قبل التوقفات. جمس أو سوبربان أو ستاريا، وعرض السعر على واتساب.",
        h1: "من الدمام إلى المدينة المنورة بسيارة خاصة، عبر القصيم إلى المسجد النبوي",
        eyebrow: "بين المدن · الدمام ← المدينة",
        answer: "السيارة الخاصة من الدمام إلى المدينة المنورة تقطع نحو 1227 كم إلى المسجد النبوي، قرابة 11 ساعة و55 دقيقة من القيادة قبل التوقفات عبر طريق 65 في القصيم ثم طريق 60 (خرائط جوجل، ديسمبر 2026). أما الخط عبر الرياض فأطول، نحو 1318 كم. تخطط العائلات عادة للتوقف للصلاة والطعام أو للمبيت في بريدة، وعرض السعر للسيارة كاملة.",
        summary: "من المنطقة الشرقية إلى المدينة: نحو 1227 كم بسيارة خاصة عبر القصيم، قرابة 12 ساعة قبل التوقفات.",
        sections: [
          {
            h: "لماذا المدينة أولًا من المنطقة الشرقية؟",
            p: [
              "كثير من العائلات في الدمام والخبر تزور المدينة المنورة وحدها في عطلة نهاية أسبوع أو إجازة مدرسية دون عمرة. وآخرون يبدؤون رحلتهم بالمدينة ويقضون فيها أيامًا ثم يكملون إلى مكة ويحرمون من ذي الحليفة (أبيار علي) في الطريق. والخطتان تبدآن بالطريق الطويل نفسه غربًا، وكلاهما أسهل حين تسافر العائلة كلها في سيارة خاصة واحدة مع كل أمتعتها.",
            ],
          },
          {
            h: "الطريق: طريق 65 عبر القصيم لا عبر الرياض",
            p: [
              "تعطي خرائط جوجل خطين رئيسيين. الأسرع يترك طريق الرياض مبكرًا ويعبر إلى القصيم على طريق 65 ويمر قرب بريدة ثم يلتقي بطريق 60 إلى المدينة: نحو 1227 كم. أما الخط عبر الرياض ثم طريق [من الرياض إلى المدينة](services/intercity-transfers/riyadh-to-madinah) فنحو 1318 كم ويزيد أكثر من ساعتين. وخط ثالث عبر طريقي 65 و66 نحو 1427 كم. يختار السائق الخط يوم الرحلة، وقد تغيّر أعمال الطرق الاختيار.",
            ],
          },
          {
            h: "تقسيم الرحلة في بريدة",
            p: [
              "تقع القصيم تقريبًا في منتصف الخط السريع، فتكون بريدة أو عنيزة مكانًا طبيعيًا للمبيت إن لم ترد يومًا من 12 ساعة. ويكون اليوم الثاني أقصر وأسهل حتى المدينة، فتصل في وقت الصلاة في المسجد النبوي. إن أردت المبيت فاذكر ذلك في الطلب، ويشمل عرض السعر اليومين بالسيارة نفسها والسائق نفسه.",
            ],
          },
          {
            h: "الوصول إلى المدينة",
            p: [
              "تُنظَّم حركة السيارات حول المسجد النبوي في أوقات الصلاة والمواسم، فيكون النزول عند أقرب نقطة تصلها السيارة في تلك الساعة، وغالبًا عند مدخل فندقك أو باب متفق عليه. أرسل اسم الفندق. وإن أردت زيارة قباء وأحد وبقية المعالم فأضف [جولة زيارات المدينة](services/umrah-transport/madinah-ziyarat) إلى الحجز نفسه، وإن كنت ستكمل إلى مكة فراجع [من المدينة إلى مكة](services/intercity-transfers/madinah-to-makkah) حيث يُخطَّط التوقف عند الميقات.",
            ],
          },
          {
            h: "أي سيارة لطريق المدينة؟",
            p: [
              "للعائلة مع أمتعتها في طريق 1200 كم تكون الدفع الرباعي الكبيرة الاختيار المعتاد: [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) فيها أكبر مساحة خلف الصف الأخير، و[جمس يوكن](fleet/gmc-yukon-with-driver) نظيرتها الأقصر. أما [هيونداي ستاريا](fleet/hyundai-staria-with-driver) فتتسع لسبعة ركاب مع عشر حقائب أو أكثر. ومن راكب إلى ثلاثة بحقائب خفيفة تكفيهم السيدان. ويؤكد عرض السعر السيارة الفعلية لموعدك.",
            ],
          },
        ],
        table: {
          h: "من الدمام إلى المدينة: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["الدمام", "المسجد النبوي، المدينة المنورة", "نحو 1227 كم، قرابة 11 س 55 د عبر طريق 65 (القصيم) وطريق 60"],
            ["الدمام", "المسجد النبوي، المدينة المنورة", "نحو 1318 كم، قرابة 14 س 5 د عبر الرياض وطريق 40"],
            ["الدمام", "المسجد النبوي، المدينة المنورة", "نحو 1427 كم، قرابة 14 س 2 د عبر طريقي 65 و66"],
            ["المسجد النبوي", "ميقات ذي الحليفة (أبيار علي)", "نحو 13.8 كم، قرابة 18 دقيقة عبر طريق 60"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من الدمام إلى المدينة",
          items: [
            "عنوان الاستلام في الدمام أو الخبر أو الظهران أو الجبيل",
            "تاريخ السفر، وهل تريد المبيت في الطريق",
            "عدد البالغين والأطفال، ومن يحتاج مساعدة في المشي",
            "عدد الحقائب الكبيرة وحقائب اليد وأي كراتين",
            "اسم الفندق في المدينة",
            "المشاوير اللاحقة: الزيارات، أو من المدينة إلى مكة، أو العودة إلى الدمام",
          ],
        },
        faqs: [
          { q: "كم المسافة من الدمام إلى المدينة المنورة بالسيارة؟", a: "نحو 1227 كم من الدمام إلى المسجد النبوي عبر القصيم على طريق 65 ثم طريق 60، قرابة 11 ساعة و55 دقيقة من القيادة قبل التوقفات (خرائط جوجل، ديسمبر 2026)." },
          { q: "هل الطريق من الدمام إلى المدينة عبر الرياض أقصر؟", a: "لا. الخط عبر الرياض نحو 1318 كم ويزيد أكثر من ساعتين على الخط عبر القصيم، بحسب خرائط جوجل في ديسمبر 2026." },
          { q: "أين نبيت بين الدمام والمدينة؟", a: "في بريدة أو عنيزة في القصيم، في منتصف الخط السريع تقريبًا. اطلب ذلك في الطلب ويُسعَّر اليومان بالسيارة نفسها والسائق نفسه." },
          { q: "هل سعر التوصيل من الدمام إلى المدينة للشخص أم للسيارة؟", a: "للسيارة. تُسعَّر السيارة الخاصة كاملة لمجموعتك، وعدد الركاب والحقائب يحدد السيارة." },
          { q: "هل نكمل من المدينة إلى مكة للعمرة مع السائق نفسه؟", a: "نعم. أضف مشوار المدينة إلى مكة في الطلب، ويتوقف السائق عند ذي الحليفة، على بعد نحو 14 كم من المسجد النبوي، لمن يريد الإحرام." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Madinah airport to Makkah
  {
    path: MED_MAKKAH,
    parent: UM,
    variant: "umrah",
    service: "umrah",
    related: [`${A}/madinah-airport`, `${I}/madinah-to-makkah`, `${C}/makkah`, `${UM}/makkah-ziyarat`, MIQAT, `${UM}/jeddah-airport-to-makkah`, STARIA, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Madinah Airport to Makkah",
        title: "Madinah Airport to Makkah Private Car: 457 km",
        description: "Land at Madinah (MED) and go straight to Makkah by private car: about 457 km on Route 15 with a stop at the Dhul Hulaifah miqat. GMC, Staria or sedan. Quote on WhatsApp.",
        h1: "Madinah airport to Makkah by private car, with the miqat stop on the way",
        eyebrow: "Umrah Transport · MED to Makkah",
        answer: "A private car from Prince Mohammad bin Abdulaziz Airport in Madinah to Masjid al-Haram covers about 457 km on Route 15, around 4 hours 22 minutes before stops (Google Maps, December 2026). Pilgrims going straight to Umrah usually stop at the Dhul Hulaifah miqat near Madinah to enter ihram, so plan on five hours or more door to door.",
        summary: "Landing in Madinah and going straight to Makkah: about 457 km on Route 15, with the miqat at Dhul Hulaifah.",
        sections: [
          {
            h: "When does landing in Madinah and going straight to Makkah make sense?",
            p: [
              "When your flight lands in Madinah but your hotel, your group or your Umrah date is in Makkah. Some airlines and packages fly into Madinah, and some travellers have already visited Madinah on an earlier trip. Instead of a night in Madinah and a second transfer the next day, the driver meets you at arrivals and takes you to Makkah in one trip. If you want time in Madinah first, see [Madinah airport transfers](services/airport-transfers/madinah-airport) and then [Madinah to Makkah](services/intercity-transfers/madinah-to-makkah).",
            ],
          },
          {
            h: "Ihram: Dhul Hulaifah is your miqat on this road",
            p: [
              "Pilgrims travelling from Madinah to Makkah for Umrah enter ihram at Dhul Hulaifah, the miqat at Abyar Ali on the southern edge of Madinah. It is the first part of the drive, and the mosque there has washrooms and space to change. Many travellers change into ihram clothing before they leave the airport or in the washrooms at the miqat, then make their intention there. Tell us you are going for Umrah, and the stop is planned in. For questions of ruling, follow your own scholar or group leader. Other miqat trips are on our [Miqat transfers](services/umrah-transport/miqat-transfers) page.",
            ],
          },
          {
            h: "The road: Route 15 south",
            p: [
              "From the airport the car crosses the east side of Madinah, passes the miqat and takes Route 15, the main motorway between the two Holy Cities. Google Maps gives about 457 km and 4 hours 22 minutes before stops. There are service stations with prayer areas along the way. Late at night the road is quiet; in the last hour before Makkah, traffic depends on the season and the time of day.",
            ],
          },
          {
            h: "Arriving in Makkah",
            p: [
              "Close to Masjid al-Haram, vehicle access is restricted at prayer times and in busy seasons, so the drop-off is at the nearest point a car may reach at that hour, often your hotel entrance. Many pilgrims arriving in ihram want to go to the Haram for Umrah soon after check-in; give the hotel name so the driver can plan the closest stop. If you are staying near the Haramain railway station or in Aziziyah, give that address instead.",
            ],
          },
          {
            h: "Which vehicle from Madinah airport?",
            p: [
              "Arrival day means full luggage. One or two travellers with light bags fit in a sedan. A [GMC Yukon](fleet/gmc-yukon-with-driver) gives a family more room on the four-hour road. A [Hyundai Staria](fleet/hyundai-staria-with-driver) takes up to 7 passengers with 10 or more bags. The quotation confirms the vehicle available for your landing time.",
            ],
          },
        ],
        table: {
          h: "Madinah airport to Makkah: distance and time",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Prince Mohammad bin Abdulaziz Airport (MED)", "Masjid al-Haram, Makkah", "About 457 km, about 4 h 22 min via Route 15"],
            ["Prophet's Mosque, Madinah", "Dhul Hulaifah miqat (Abyar Ali)", "About 13.8 km, about 18 min via Route 60"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Madinah airport to Makkah enquiry",
          items: [
            "Airline, flight number, landing date and time",
            "Makkah hotel name or address",
            "Adults and children, and anyone who needs walking help or a wheelchair",
            "Large suitcases, cabin bags and any extra boxes",
            "Whether you will stop at the miqat for ihram",
            "Later legs: Makkah ziyarat, Makkah to Jeddah airport or back to Madinah",
          ],
        },
        faqs: [
          { q: "How far is Madinah airport from Makkah by road?", a: "About 457 km from Prince Mohammad bin Abdulaziz Airport to Masjid al-Haram on Route 15, around 4 hours 22 minutes in usual traffic before stops (Google Maps, December 2026)." },
          { q: "Where do I enter ihram if I land in Madinah and go straight to Makkah?", a: "At Dhul Hulaifah (Abyar Ali), the miqat on the southern edge of Madinah, at the start of the drive. The driver stops there. Ask your scholar or group leader about your own case." },
          { q: "Can the driver wait while we change at the miqat?", a: "Yes. The stop at Dhul Hulaifah is planned into the trip. Tell us in the enquiry that you are travelling for Umrah." },
          { q: "Is the Madinah airport to Makkah price per person or per car?", a: "Per vehicle. The quotation is for the whole private car for your party." },
          { q: "What if my flight into Madinah is late at night?", a: "Night arrivals are normal. Send the flight number; the pickup follows the actual landing time." },
        ],
      },
      ar: {
        nav: "من مطار المدينة إلى مكة",
        title: "من مطار المدينة إلى مكة بسيارة خاصة: 457 كم",
        description: "تهبط في مطار المدينة المنورة وتتجه إلى مكة مباشرة بسيارة خاصة: نحو 457 كم على طريق 15 مع التوقف عند ميقات ذي الحليفة. جمس أو ستاريا أو سيدان، وعرض السعر على واتساب.",
        h1: "من مطار المدينة المنورة إلى مكة بسيارة خاصة، مع التوقف عند الميقات في الطريق",
        eyebrow: "نقل المعتمرين · من مطار المدينة إلى مكة",
        answer: "السيارة الخاصة من مطار الأمير محمد بن عبدالعزيز في المدينة المنورة إلى المسجد الحرام تقطع نحو 457 كم على طريق 15، قرابة 4 ساعات و22 دقيقة قبل التوقفات (خرائط جوجل، ديسمبر 2026). ومن يتجه مباشرة إلى العمرة يتوقف عادة عند ميقات ذي الحليفة قرب المدينة للإحرام، فخطط لخمس ساعات أو أكثر من الباب إلى الباب.",
        summary: "تهبط في المدينة وتتجه مباشرة إلى مكة: نحو 457 كم على طريق 15، والإحرام من ذي الحليفة.",
        sections: [
          {
            h: "متى يناسبك الهبوط في المدينة والتوجه مباشرة إلى مكة؟",
            p: [
              "حين تهبط رحلتك في المدينة لكن فندقك أو مجموعتك أو موعد عمرتك في مكة. بعض شركات الطيران والباقات تصل إلى المدينة، وبعض المسافرين زاروا المدينة في رحلة سابقة. فبدل ليلة في المدينة ومشوار ثانٍ في اليوم التالي، يستقبلك السائق في صالة الوصول ويوصلك إلى مكة في رحلة واحدة. وإن أردت أيامًا في المدينة أولًا فراجع [التوصيل من مطار المدينة](services/airport-transfers/madinah-airport) ثم [من المدينة إلى مكة](services/intercity-transfers/madinah-to-makkah).",
            ],
          },
          {
            h: "الإحرام: ذو الحليفة ميقاتك في هذا الطريق",
            p: [
              "المسافر من المدينة إلى مكة للعمرة يحرم من ذي الحليفة، الميقات في أبيار علي على الطرف الجنوبي للمدينة، وهو في أول الطريق، وفي المسجد هناك دورات مياه ومكان لتغيير الملابس. كثير من المسافرين يلبسون ملابس الإحرام قبل مغادرة المطار أو في دورات المياه عند الميقات ثم ينوون هناك. أخبرنا أنك ذاهب للعمرة ويُخطَّط التوقف. وفي الأحكام اتبع من تثق بعلمه أو مرشد مجموعتك. ومشاوير المواقيت الأخرى في صفحة [التوصيل إلى المواقيت](services/umrah-transport/miqat-transfers).",
            ],
          },
          {
            h: "الطريق: طريق 15 جنوبًا",
            p: [
              "من المطار تعبر السيارة الجهة الشرقية من المدينة وتمر بالميقات ثم تأخذ طريق 15، الطريق السريع الرئيسي بين الحرمين. تعطي خرائط جوجل نحو 457 كم و4 ساعات و22 دقيقة قبل التوقفات، وفي الطريق محطات خدمة فيها مصليات. في آخر الليل يكون الطريق هادئًا، أما الساعة الأخيرة قبل مكة فتعتمد حركتها على الموسم ووقت اليوم.",
            ],
          },
          {
            h: "الوصول إلى مكة",
            p: [
              "قرب المسجد الحرام تُقيَّد حركة السيارات في أوقات الصلاة والمواسم، فيكون النزول عند أقرب نقطة تصلها السيارة في تلك الساعة، وغالبًا عند مدخل فندقك. وكثير من المعتمرين الواصلين بالإحرام يريدون الذهاب إلى الحرم للعمرة بعد تسجيل الدخول بقليل، فأرسل اسم الفندق ليخطط السائق أقرب نقطة. وإن كان سكنك قرب محطة قطار الحرمين أو في العزيزية فأرسل ذلك العنوان.",
            ],
          },
          {
            h: "أي سيارة من مطار المدينة؟",
            p: [
              "يوم الوصول يعني الحقائب كاملة. الراكب أو الراكبان بحقائب خفيفة تكفيهم السيدان، و[جمس يوكن](fleet/gmc-yukon-with-driver) تمنح العائلة مساحة أكبر في طريق أربع ساعات، أما [هيونداي ستاريا](fleet/hyundai-staria-with-driver) فتتسع لسبعة ركاب مع عشر حقائب أو أكثر. ويؤكد عرض السعر السيارة المتاحة لموعد وصولك.",
            ],
          },
        ],
        table: {
          h: "من مطار المدينة إلى مكة: المسافة والوقت",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["مطار الأمير محمد بن عبدالعزيز (MED)", "المسجد الحرام، مكة المكرمة", "نحو 457 كم، قرابة 4 س 22 د عبر طريق 15"],
            ["المسجد النبوي، المدينة المنورة", "ميقات ذي الحليفة (أبيار علي)", "نحو 13.8 كم، قرابة 18 دقيقة عبر طريق 60"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من مطار المدينة إلى مكة",
          items: [
            "شركة الطيران ورقم الرحلة وتاريخ ووقت الهبوط",
            "اسم الفندق أو العنوان في مكة",
            "عدد البالغين والأطفال، ومن يحتاج مساعدة في المشي أو كرسيًا متحركًا",
            "عدد الحقائب الكبيرة وحقائب اليد وأي كراتين",
            "هل ستتوقف عند الميقات للإحرام",
            "المشاوير اللاحقة: زيارات مكة، أو من مكة إلى مطار جدة، أو العودة إلى المدينة",
          ],
        },
        faqs: [
          { q: "كم المسافة من مطار المدينة إلى مكة بالسيارة؟", a: "نحو 457 كم من مطار الأمير محمد بن عبدالعزيز إلى المسجد الحرام على طريق 15، قرابة 4 ساعات و22 دقيقة في الحركة المعتادة قبل التوقفات (خرائط جوجل، ديسمبر 2026)." },
          { q: "من أين أحرم إذا هبطت في المدينة واتجهت مباشرة إلى مكة؟", a: "من ذي الحليفة (أبيار علي)، الميقات على الطرف الجنوبي للمدينة في أول الطريق، ويتوقف السائق هناك. واسأل من تثق بعلمه أو مرشد مجموعتك عن حالتك." },
          { q: "هل ينتظرنا السائق حتى نغير ملابسنا عند الميقات؟", a: "نعم. التوقف عند ذي الحليفة مخطط ضمن الرحلة. اذكر في الطلب أنك مسافر للعمرة." },
          { q: "هل سعر التوصيل من مطار المدينة إلى مكة للشخص أم للسيارة؟", a: "للسيارة. عرض السعر للسيارة الخاصة كاملة لمجموعتك." },
          { q: "ماذا لو وصلت رحلتي إلى المدينة في آخر الليل؟", a: "الوصول ليلًا أمر معتاد. أرسل رقم الرحلة، ويتبع الاستقبال وقت الهبوط الفعلي." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Madinah to Taif
  {
    path: MADINAH_TAIF,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${C}/madinah`, `${T}/taif`, `${I}/makkah-to-taif`, `${I}/jeddah-to-taif`, `${A}/taif-airport`, TAHOE, GMC, STARIA],
    updated: U,
    copy: {
      en: {
        nav: "Madinah to Taif",
        title: "Madinah to Taif Private Car: 478 km",
        description: "Private car with driver from Madinah to Taif: about 478 km on Route 15, around 5 hours before stops, for families heading to the cooler hills. Quote on WhatsApp.",
        h1: "Madinah to Taif by private car, from the Prophet's city to the mountain resort",
        eyebrow: "Intercity · Madinah → Taif",
        answer: "A private car from Madinah to Taif covers about 478 km from the Prophet's Mosque to central Taif, around 5 hours 11 minutes on Route 15 before stops (Google Maps, December 2026). A line through Route 4420 is about 470 km and a few minutes slower. Families usually add one prayer and meal stop, and the quotation is per vehicle.",
        summary: "Madinah to the Taif hills by private car: about 478 km, a little over five hours before stops.",
        sections: [
          {
            h: "Who travels from Madinah to Taif?",
            p: [
              "Families who combine a visit to Madinah with a few cooler days in Taif and Al Hada, especially in summer. Residents of Taif going home after a visit to the Prophet's Mosque. Groups that land in Madinah and want to end their trip with a stay in the mountains before flying home from [Taif airport](services/airport-transfers/taif-airport) or Jeddah. There is no direct train between the two cities, and a flight with a connection takes most of a day, so the road is the practical choice.",
            ],
          },
          {
            h: "The road and the Makkah area",
            p: [
              "The fastest line follows Route 15 south from Madinah and then turns east to climb to Taif. Google Maps marks part of this road as having restricted use: the area around Makkah is open to Muslims only. If anyone in your party is not Muslim, say so in the enquiry; the driver then uses the permitted roads that stay outside the restricted area, which can change the distance and time. Google Maps also shows a line through Route 4420 at about 470 km and one through the 4th Ring Road at about 531 km.",
            ],
          },
          {
            h: "Stopping in Makkah on the way",
            p: [
              "Because the road passes close to Makkah, some pilgrims turn the trip into Madinah, Makkah and Taif. If you want to perform Umrah on the way, the driver stops at Dhul Hulaifah near Madinah for ihram, and you can break the trip in Makkah for a night or more. Then the last leg is the short climb from [Makkah to Taif](services/intercity-transfers/makkah-to-taif). Send the whole plan, and it is quoted as one booking.",
            ],
          },
          {
            h: "Arriving in Taif",
            p: [
              "Taif sits about 1,800 metres up in the Sarawat mountains. Most visitors stay in the city or in Al Hada and Al Shafa, and spend their days at the rose farms, the souq, Shubra Palace and the viewpoints along the escarpment. If you want a car with a driver for those days too, see [Taif tourism transport](services/tourism-transport/taif).",
            ],
          },
          {
            h: "Which vehicle?",
            p: [
              "On a five-hour road with a climb at the end, comfort matters. A sedan suits one to three travellers with light bags. A [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver) gives a family more room. A [Hyundai Staria](fleet/hyundai-staria-with-driver) takes up to 7 passengers with 10 or more bags. The quotation confirms the vehicle for your date.",
            ],
          },
        ],
        table: {
          h: "Madinah to Taif: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Prophet's Mosque, Madinah", "Central Taif", "About 478 km, about 5 h 11 min via Route 15"],
            ["Prophet's Mosque, Madinah", "Central Taif", "About 470 km, about 5 h 18 min via Route 15 and Route 4420"],
            ["Prophet's Mosque, Madinah", "Central Taif", "About 531 km, about 5 h 20 min via the 4th Ring Road and Route 15"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Madinah to Taif enquiry",
          items: [
            "Pickup hotel or address in Madinah",
            "Taif hotel or area (city, Al Hada, Al Shafa)",
            "Adults and children, and whether everyone in the party is Muslim (for the route)",
            "Large suitcases and cabin bags",
            "Any stop in Makkah for Umrah, and how long",
            "Later legs: days around Taif, Taif airport or Jeddah",
          ],
        },
        faqs: [
          { q: "How far is Madinah from Taif by road?", a: "About 478 km from the Prophet's Mosque to central Taif on Route 15, around 5 hours 11 minutes before stops (Google Maps, December 2026)." },
          { q: "Does the road from Madinah to Taif pass through Makkah?", a: "The fastest line passes the Makkah area, which is open to Muslims only. If anyone in the party is not Muslim, tell us, and the driver uses the permitted roads outside that area." },
          { q: "Can we stop in Makkah for Umrah between Madinah and Taif?", a: "Yes. The driver stops at Dhul Hulaifah for ihram, you stay in Makkah as long as you want, and the last leg to Taif is quoted in the same booking." },
          { q: "Is the Madinah to Taif price per person or per car?", a: "Per vehicle. The whole private car is quoted for your party." },
          { q: "Is there a train from Madinah to Taif?", a: "No. The Haramain railway links Madinah, Jeddah and Makkah, but not Taif. A private car goes door to door in a little over five hours before stops." },
        ],
      },
      ar: {
        nav: "المدينة إلى الطائف",
        title: "من المدينة إلى الطائف بسيارة خاصة: 478 كم",
        description: "سيارة خاصة مع سائق من المدينة المنورة إلى الطائف: نحو 478 كم على طريق 15، قرابة 5 ساعات قبل التوقفات، للعائلات المتجهة إلى المصايف. عرض السعر على واتساب.",
        h1: "من المدينة المنورة إلى الطائف بسيارة خاصة، من مدينة الرسول إلى المصيف الجبلي",
        eyebrow: "بين المدن · المدينة ← الطائف",
        answer: "السيارة الخاصة من المدينة المنورة إلى الطائف تقطع نحو 478 كم من المسجد النبوي إلى وسط الطائف، قرابة 5 ساعات و11 دقيقة على طريق 15 قبل التوقفات (خرائط جوجل، ديسمبر 2026). وهناك خط عبر طريق 4420 نحو 470 كم أبطأ ببضع دقائق. تضيف العائلات عادة توقفًا واحدًا للصلاة والطعام، وعرض السعر للسيارة كاملة.",
        summary: "من المدينة إلى مرتفعات الطائف بسيارة خاصة: نحو 478 كم، أكثر بقليل من خمس ساعات قبل التوقفات.",
        sections: [
          {
            h: "من يسافر من المدينة إلى الطائف؟",
            p: [
              "العائلات التي تجمع زيارة المدينة مع أيام ألطف جوًا في الطائف والهدا، خاصة في الصيف. وأهل الطائف العائدون إلى بيوتهم بعد زيارة المسجد النبوي. والمجموعات التي تصل إلى المدينة وتريد ختام رحلتها في الجبال قبل السفر من [مطار الطائف](services/airport-transfers/taif-airport) أو جدة. لا يوجد قطار مباشر بين المدينتين، والطيران مع رحلة ربط يأخذ معظم اليوم، فالطريق هو الخيار العملي.",
            ],
          },
          {
            h: "الطريق ومنطقة مكة",
            p: [
              "أسرع خط يتبع طريق 15 جنوبًا من المدينة ثم ينعطف شرقًا صاعدًا إلى الطائف. وتشير خرائط جوجل إلى أن جزءًا من هذا الطريق مقيد الاستخدام، لأن المنطقة المحيطة بمكة مخصصة للمسلمين فقط. فإن كان في مجموعتك من ليس مسلمًا فاذكر ذلك في الطلب، ويستخدم السائق الطرق المسموح بها خارج المنطقة المقيدة، وقد يغيّر ذلك المسافة والوقت. وتعرض خرائط جوجل أيضًا خطًا عبر طريق 4420 بنحو 470 كم، وآخر عبر الدائري الرابع بنحو 531 كم.",
            ],
          },
          {
            h: "التوقف في مكة في الطريق",
            p: [
              "لأن الطريق يمر قرب مكة، يجعل بعض المعتمرين الرحلة: المدينة ثم مكة ثم الطائف. فإن أردت العمرة في الطريق يتوقف السائق عند ذي الحليفة قرب المدينة للإحرام، ويمكنك المبيت في مكة ليلة أو أكثر، ثم يكون المشوار الأخير صعودًا قصيرًا [من مكة إلى الطائف](services/intercity-transfers/makkah-to-taif). أرسل الخطة كاملة وتُسعَّر حجزًا واحدًا.",
            ],
          },
          {
            h: "الوصول إلى الطائف",
            p: [
              "تقع الطائف على ارتفاع نحو 1800 متر في جبال السروات. يسكن أكثر الزوار في المدينة أو في الهدا والشفا، ويقضون أيامهم بين مزارع الورد والسوق وقصر شبرا ومطلات الحافة الجبلية. وإن أردت سيارة مع سائق لتلك الأيام أيضًا فراجع [النقل السياحي في الطائف](services/tourism-transport/taif).",
            ],
          },
          {
            h: "أي سيارة؟",
            p: [
              "في طريق خمس ساعات ينتهي بصعود جبلي تهم الراحة. السيدان تناسب من راكب إلى ثلاثة بحقائب خفيفة، و[شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) تمنح العائلة مساحة أكبر، أما [هيونداي ستاريا](fleet/hyundai-staria-with-driver) فتتسع لسبعة ركاب مع عشر حقائب أو أكثر. ويؤكد عرض السعر السيارة لموعدك.",
            ],
          },
        ],
        table: {
          h: "من المدينة إلى الطائف: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["المسجد النبوي، المدينة المنورة", "وسط الطائف", "نحو 478 كم، قرابة 5 س 11 د عبر طريق 15"],
            ["المسجد النبوي، المدينة المنورة", "وسط الطائف", "نحو 470 كم، قرابة 5 س 18 د عبر طريق 15 وطريق 4420"],
            ["المسجد النبوي، المدينة المنورة", "وسط الطائف", "نحو 531 كم، قرابة 5 س 20 د عبر الدائري الرابع وطريق 15"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من المدينة إلى الطائف",
          items: [
            "فندق أو عنوان الاستلام في المدينة",
            "فندق أو منطقة السكن في الطائف (المدينة، الهدا، الشفا)",
            "عدد البالغين والأطفال، وهل جميع أفراد المجموعة مسلمون (لاختيار الطريق)",
            "عدد الحقائب الكبيرة وحقائب اليد",
            "هل تريد التوقف في مكة للعمرة، وكم المدة",
            "المشاوير اللاحقة: أيام في الطائف، أو مطار الطائف، أو جدة",
          ],
        },
        faqs: [
          { q: "كم المسافة من المدينة المنورة إلى الطائف بالسيارة؟", a: "نحو 478 كم من المسجد النبوي إلى وسط الطائف على طريق 15، قرابة 5 ساعات و11 دقيقة قبل التوقفات (خرائط جوجل، ديسمبر 2026)." },
          { q: "هل يمر الطريق من المدينة إلى الطائف بمكة؟", a: "أسرع خط يمر بمنطقة مكة المخصصة للمسلمين فقط. إن كان في المجموعة من ليس مسلمًا فأخبرنا، ويستخدم السائق الطرق المسموح بها خارج تلك المنطقة." },
          { q: "هل نتوقف في مكة للعمرة بين المدينة والطائف؟", a: "نعم. يتوقف السائق عند ذي الحليفة للإحرام، وتبقى في مكة المدة التي تريد، ويُسعَّر المشوار الأخير إلى الطائف في الحجز نفسه." },
          { q: "هل سعر التوصيل من المدينة إلى الطائف للشخص أم للسيارة؟", a: "للسيارة. تُسعَّر السيارة الخاصة كاملة لمجموعتك." },
          { q: "هل يوجد قطار من المدينة إلى الطائف؟", a: "لا. قطار الحرمين يربط المدينة وجدة ومكة، لكنه لا يصل إلى الطائف. والسيارة الخاصة توصلك من الباب إلى الباب في أكثر بقليل من خمس ساعات قبل التوقفات." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Makkah to Yanbu
  {
    path: MAKKAH_YANBU,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${C}/yanbu`, `${C}/makkah`, `${I}/jeddah-to-yanbu`, `${I}/yanbu-to-jeddah`, `${I}/madinah-to-yanbu`, `${A}/yanbu-airport`, YANBU_ALULA, GMC, STARIA],
    updated: U,
    copy: {
      en: {
        nav: "Makkah to Yanbu",
        title: "Makkah to Yanbu Private Car: 388 km",
        description: "Private car with driver from Makkah to Yanbu: about 388 km, under 4 hours before stops, for families heading to the Red Sea coast after Umrah. Quote on WhatsApp.",
        h1: "Makkah to Yanbu by private car, from the Haram to the Red Sea coast",
        eyebrow: "Intercity · Makkah → Yanbu",
        answer: "A private car from Masjid al-Haram in Makkah to Yanbu covers about 388 km, around 3 hours 55 minutes before stops, using Route 15 and then the Jeddah to Yanbu coast road (Google Maps, December 2026). The coast road through Jeddah is about 408 km. The quotation is per vehicle, and it confirms the car and pickup time.",
        summary: "Makkah to the Yanbu coast by private car: about 388 km, under four hours before stops.",
        sections: [
          {
            h: "Who drives from Makkah to Yanbu?",
            p: [
              "Families who live in Yanbu and come home after Umrah. Engineers and contractors working at Yanbu Industrial City who spent a weekend in Makkah. Visitors who end an Umrah trip with a few days at the sea in Yanbu, a quieter coast than Jeddah, with diving and beaches. Yanbu airport has fewer flights than Jeddah, so for a family with luggage a direct car from the hotel in Makkah is usually the simplest way.",
            ],
          },
          {
            h: "The road",
            p: [
              "The fastest line leaves Makkah on Route 15 towards Madinah and then crosses west to the coast road for the last part into Yanbu: about 388 km. Google Maps also gives the line through Jeddah along the coast on the Jeddah to Yanbu highway, about 408 km, and a third line on Route 5 at about 419 km. If you want to stop in Jeddah on the way, the second line passes through the city; the trip then becomes [Jeddah to Yanbu](services/intercity-transfers/jeddah-to-yanbu) for its last part.",
            ],
          },
          {
            h: "Yanbu town or Yanbu Industrial City?",
            p: [
              "Yanbu has two parts more than 20 km apart: Yanbu Al Bahr, the old town and corniche, and the Royal Commission's Industrial City to the south-east with its housing compounds and plants. Give the exact address or compound name so the driver goes to the right one. For travel around Yanbu after you arrive, see [Yanbu city transport](services/city-transport/yanbu).",
            ],
          },
          {
            h: "Continuing to Madinah or AlUla",
            p: [
              "From Yanbu, Madinah is close: see [Madinah to Yanbu](services/intercity-transfers/madinah-to-yanbu) for that road in the other direction. Yanbu is also a good starting point for AlUla, about 359 km inland; see [Yanbu to AlUla](services/intercity-transfers/yanbu-to-alula). A trip such as Makkah, Yanbu, AlUla and Madinah can be quoted as one booking with one driver.",
            ],
          },
          {
            h: "Which vehicle?",
            p: [
              "One to three travellers with light bags fit in a sedan. A family with Umrah luggage and Zamzam usually takes a [GMC Yukon](fleet/gmc-yukon-with-driver). A [Hyundai Staria](fleet/hyundai-staria-with-driver) takes up to 7 passengers with 10 or more bags. The quotation confirms the vehicle for your date.",
            ],
          },
        ],
        table: {
          h: "Makkah to Yanbu: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Masjid al-Haram, Makkah", "Yanbu", "About 388 km, about 3 h 55 min via Route 15 and the Jeddah to Yanbu highway"],
            ["Masjid al-Haram, Makkah", "Yanbu", "About 408 km, about 4 h 19 min via the Jeddah to Yanbu highway"],
            ["Masjid al-Haram, Makkah", "Yanbu", "About 419 km, about 4 h 21 min via Route 5"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Makkah to Yanbu enquiry",
          items: [
            "Pickup hotel in Makkah",
            "Yanbu address: Yanbu Al Bahr or the Industrial City, with the compound name",
            "Adults and children",
            "Large suitcases, cabin bags and Zamzam cartons",
            "Any stop in Jeddah on the way",
            "Later legs: Madinah, AlUla or Yanbu airport",
          ],
        },
        faqs: [
          { q: "How far is Makkah from Yanbu by road?", a: "About 388 km from Masjid al-Haram to Yanbu, around 3 hours 55 minutes before stops on Route 15 and the coast road (Google Maps, December 2026)." },
          { q: "Can we stop in Jeddah between Makkah and Yanbu?", a: "Yes. The coast line through Jeddah is about 408 km. Ask for the stop in the enquiry and it is planned into the trip." },
          { q: "Do you drop off in Yanbu Industrial City?", a: "Yes. Give the compound or address; the Industrial City and Yanbu Al Bahr are more than 20 km apart." },
          { q: "Is the Makkah to Yanbu price per person or per car?", a: "Per vehicle. The quotation covers the whole private car for your party." },
          { q: "Can we continue from Yanbu to AlUla?", a: "Yes. Yanbu to AlUla is about 359 km. Send the whole plan and it is quoted as one booking." },
        ],
      },
      ar: {
        nav: "مكة إلى ينبع",
        title: "من مكة إلى ينبع بسيارة خاصة: 388 كم",
        description: "سيارة خاصة مع سائق من مكة المكرمة إلى ينبع: نحو 388 كم وأقل من 4 ساعات قبل التوقفات، للعائلات المتجهة إلى ساحل البحر الأحمر بعد العمرة. عرض السعر على واتساب.",
        h1: "من مكة المكرمة إلى ينبع بسيارة خاصة، من الحرم إلى ساحل البحر الأحمر",
        eyebrow: "بين المدن · مكة ← ينبع",
        answer: "السيارة الخاصة من المسجد الحرام في مكة إلى ينبع تقطع نحو 388 كم، قرابة 3 ساعات و55 دقيقة قبل التوقفات، عبر طريق 15 ثم الطريق الساحلي بين جدة وينبع (خرائط جوجل، ديسمبر 2026). أما الطريق الساحلي عبر جدة فنحو 408 كم. وعرض السعر للسيارة كاملة، ويؤكد السيارة وموعد الاستلام.",
        summary: "من مكة إلى ساحل ينبع بسيارة خاصة: نحو 388 كم وأقل من أربع ساعات قبل التوقفات.",
        sections: [
          {
            h: "من يسافر من مكة إلى ينبع؟",
            p: [
              "العائلات المقيمة في ينبع العائدة بعد العمرة، والمهندسون والمقاولون العاملون في مدينة ينبع الصناعية بعد عطلة في مكة، والزوار الذين يختمون رحلة العمرة بأيام على البحر في ينبع، وهو ساحل أهدأ من جدة فيه الغوص والشواطئ. رحلات مطار ينبع أقل من جدة، فالسيارة المباشرة من فندقك في مكة أسهل طريقة عادة للعائلة مع حقائبها.",
            ],
          },
          {
            h: "الطريق",
            p: [
              "أسرع خط يخرج من مكة على طريق 15 باتجاه المدينة ثم يعبر غربًا إلى الطريق الساحلي في آخر الرحلة حتى ينبع: نحو 388 كم. وتعرض خرائط جوجل أيضًا خطًا عبر جدة على الساحل بطريق جدة ينبع، نحو 408 كم، وخطًا ثالثًا على طريق 5 بنحو 419 كم. وإن أردت التوقف في جدة فالخط الثاني يمر بالمدينة، ويصبح الجزء الأخير منه طريق [من جدة إلى ينبع](services/intercity-transfers/jeddah-to-yanbu).",
            ],
          },
          {
            h: "ينبع البحر أم ينبع الصناعية؟",
            p: [
              "لينبع جزآن يفصل بينهما أكثر من 20 كم: ينبع البحر، البلدة القديمة والكورنيش، ومدينة ينبع الصناعية التابعة للهيئة الملكية في الجنوب الشرقي بمجمعاتها السكنية ومصانعها. أرسل العنوان أو اسم المجمع بالتحديد ليذهب السائق إلى المكان الصحيح. وللتنقل داخل ينبع بعد الوصول راجع [النقل داخل ينبع](services/city-transport/yanbu).",
            ],
          },
          {
            h: "إكمال الرحلة إلى المدينة أو العلا",
            p: [
              "المدينة قريبة من ينبع: راجع [من المدينة إلى ينبع](services/intercity-transfers/madinah-to-yanbu) لهذا الطريق بالاتجاه المعاكس. وينبع أيضًا نقطة انطلاق جيدة إلى العلا على بعد نحو 359 كم في الداخل: راجع [من ينبع إلى العلا](services/intercity-transfers/yanbu-to-alula). ويمكن تسعير رحلة مثل مكة ثم ينبع ثم العلا ثم المدينة حجزًا واحدًا مع سائق واحد.",
            ],
          },
          {
            h: "أي سيارة؟",
            p: [
              "من راكب إلى ثلاثة بحقائب خفيفة تكفيهم السيدان. والعائلة مع أمتعة العمرة وزمزم تأخذ عادة [جمس يوكن](fleet/gmc-yukon-with-driver)، أما [هيونداي ستاريا](fleet/hyundai-staria-with-driver) فتتسع لسبعة ركاب مع عشر حقائب أو أكثر. ويؤكد عرض السعر السيارة لموعدك.",
            ],
          },
        ],
        table: {
          h: "من مكة إلى ينبع: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["المسجد الحرام، مكة المكرمة", "ينبع", "نحو 388 كم، قرابة 3 س 55 د عبر طريق 15 وطريق جدة ينبع"],
            ["المسجد الحرام، مكة المكرمة", "ينبع", "نحو 408 كم، قرابة 4 س 19 د عبر طريق جدة ينبع"],
            ["المسجد الحرام، مكة المكرمة", "ينبع", "نحو 419 كم، قرابة 4 س 21 د عبر طريق 5"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من مكة إلى ينبع",
          items: [
            "فندق الاستلام في مكة",
            "العنوان في ينبع: ينبع البحر أو الصناعية، مع اسم المجمع",
            "عدد البالغين والأطفال",
            "عدد الحقائب الكبيرة وحقائب اليد وكراتين زمزم",
            "هل تريد التوقف في جدة في الطريق",
            "المشاوير اللاحقة: المدينة أو العلا أو مطار ينبع",
          ],
        },
        faqs: [
          { q: "كم المسافة من مكة إلى ينبع بالسيارة؟", a: "نحو 388 كم من المسجد الحرام إلى ينبع، قرابة 3 ساعات و55 دقيقة قبل التوقفات عبر طريق 15 والطريق الساحلي (خرائط جوجل، ديسمبر 2026)." },
          { q: "هل نتوقف في جدة بين مكة وينبع؟", a: "نعم. الخط الساحلي عبر جدة نحو 408 كم. اطلب التوقف في الطلب ويُخطَّط ضمن الرحلة." },
          { q: "هل توصلون إلى مدينة ينبع الصناعية؟", a: "نعم. أرسل اسم المجمع أو العنوان؛ فالصناعية وينبع البحر يفصل بينهما أكثر من 20 كم." },
          { q: "هل سعر التوصيل من مكة إلى ينبع للشخص أم للسيارة؟", a: "للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك." },
          { q: "هل نكمل من ينبع إلى العلا؟", a: "نعم. من ينبع إلى العلا نحو 359 كم. أرسل الخطة كاملة وتُسعَّر حجزًا واحدًا." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Hail to AlUla
  {
    path: HAIL_ALULA,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${C}/hail`, `${T}/alula`, `${I}/riyadh-to-hail`, `${I}/riyadh-to-alula`, `${A}/alula-airport`, `${I}/alula-to-madinah`, TAHOE, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Hail to AlUla",
        title: "Hail to AlUla Private Car: 428 km on Route 70",
        description: "Private car with driver from Hail to AlUla: about 428 km on Route 70, around 5 hours 11 minutes before stops. The usual second day of Riyadh to AlUla. Quote on WhatsApp.",
        h1: "Hail to AlUla by private car, across the northern desert on Route 70",
        eyebrow: "Intercity · Hail → AlUla",
        answer: "A private car from Hail to AlUla covers about 428 km on Route 70, around 5 hours 11 minutes before stops (Google Maps, December 2026). Hail is the usual overnight stop for travellers driving from Riyadh to AlUla, so this road is often the second day of that trip. Fuel and rest stops are fewer than on the main motorways, and the quotation is per vehicle.",
        summary: "Hail to AlUla by private car: about 428 km on Route 70, a little over five hours before stops.",
        sections: [
          {
            h: "Why this road matters",
            p: [
              "[Riyadh to AlUla](services/intercity-transfers/riyadh-to-alula) is about 1,041 km, too long for one comfortable day. Most travellers break it in Hail, a city with hotels, the Aja and Salma mountains and a well-known rock art site at Jubbah nearby. The second morning is then the road from Hail to AlUla. It is also the direct line for people who live in Hail and visit AlUla for the winter season, and for visitors who flew into Hail.",
              "Private cars with drivers on this road are much harder to find than between the big cities. Booking ahead matters, especially in AlUla's busy winter months.",
            ],
          },
          {
            h: "The road: Route 70 west",
            p: [
              "Route 70 runs west from Hail through open desert and lava fields towards the Hejaz. Google Maps gives about 428 km and 5 hours 11 minutes on the fastest line. Towns are far apart, so the driver plans fuel and a prayer stop in advance. Arriving in daylight lets you see the landscape change as the sandstone outcrops of AlUla begin.",
            ],
          },
          {
            h: "Arriving in AlUla",
            p: [
              "AlUla's hotels and resorts are spread across a wide valley, some 30 to 50 km apart, and some resorts control access at the gate. Give the hotel or resort name, and the driver plans the drop-off with it. For days around Hegra, Elephant Rock and the old town, see [AlUla tourism transport](services/tourism-transport/alula). If you fly home, [AlUla airport transfers](services/airport-transfers/alula-airport) cover the last leg.",
            ],
          },
          {
            h: "After AlUla",
            p: [
              "Many visitors continue from AlUla to Madinah, about 338 km on our [AlUla to Madinah](services/intercity-transfers/alula-to-madinah) route, or north to Tabuk. A trip such as Riyadh, Hail, AlUla and Madinah can be booked with the same car and driver from start to end.",
            ],
          },
          {
            h: "Which vehicle?",
            p: [
              "On a desert road with few stops, a full-size SUV such as the [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver) is the usual request for families. One to three travellers with light bags can go in a sedan. The quotation confirms the vehicle available for your date.",
            ],
          },
        ],
        table: {
          h: "Hail to AlUla: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Hail", "AlUla", "About 428 km, about 5 h 11 min via Route 70"],
            ["Riyadh (published route)", "AlUla", "About 1,041 km, see Riyadh to AlUla"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Hail to AlUla enquiry",
          items: [
            "Pickup hotel or address in Hail",
            "AlUla hotel or resort name",
            "Adults and children",
            "Large suitcases and cabin bags",
            "Whether this is part of a Riyadh to AlUla trip with a night in Hail",
            "Later legs: AlUla days, Madinah, Tabuk or the airport",
          ],
        },
        faqs: [
          { q: "How far is Hail from AlUla by road?", a: "About 428 km on Route 70, around 5 hours 11 minutes before stops (Google Maps, December 2026)." },
          { q: "Is Hail a good overnight stop between Riyadh and AlUla?", a: "Yes. It is the usual break on the 1,041 km road from Riyadh to AlUla, and it leaves a drive of a little over five hours for the second day." },
          { q: "Can I book a private car from Hail to AlUla at short notice?", a: "Send the request as early as you can. Fewer cars with drivers work this road than between the big cities, and AlUla's winter season is busy." },
          { q: "Is the Hail to AlUla price per person or per car?", a: "Per vehicle. The quotation covers the whole private car for your party." },
          { q: "Can the driver take us to our AlUla resort?", a: "Yes. Give the resort name. Some resorts control access at their gate, and the driver plans the drop-off with them." },
        ],
      },
      ar: {
        nav: "حائل إلى العلا",
        title: "من حائل إلى العلا بسيارة خاصة: 428 كم",
        description: "سيارة خاصة مع سائق من حائل إلى العلا: نحو 428 كم على طريق 70، قرابة 5 ساعات و11 دقيقة قبل التوقفات، وهو اليوم الثاني المعتاد من الرياض إلى العلا. عرض السعر على واتساب.",
        h1: "من حائل إلى العلا بسيارة خاصة، عبر صحراء الشمال على طريق 70",
        eyebrow: "بين المدن · حائل ← العلا",
        answer: "السيارة الخاصة من حائل إلى العلا تقطع نحو 428 كم على طريق 70، قرابة 5 ساعات و11 دقيقة قبل التوقفات (خرائط جوجل، ديسمبر 2026). وحائل محطة المبيت المعتادة لمن يسافر من الرياض إلى العلا بالسيارة، فيكون هذا الطريق غالبًا اليوم الثاني من الرحلة. محطات الوقود والاستراحات أقل من الطرق السريعة الرئيسية، وعرض السعر للسيارة كاملة.",
        summary: "من حائل إلى العلا بسيارة خاصة: نحو 428 كم على طريق 70، أكثر بقليل من خمس ساعات قبل التوقفات.",
        sections: [
          {
            h: "لماذا يهم هذا الطريق؟",
            p: [
              "طريق [من الرياض إلى العلا](services/intercity-transfers/riyadh-to-alula) نحو 1041 كم، أطول من أن يكون يومًا مريحًا واحدًا. فيقسمه أكثر المسافرين في حائل، المدينة التي فيها الفنادق وجبلا أجا وسلمى وموقع جبة المعروف للنقوش الصخرية قريبًا منها. ويكون صباح اليوم الثاني طريق حائل إلى العلا. وهو أيضًا الخط المباشر لأهل حائل الذين يزورون العلا في موسم الشتاء، وللزوار الذين وصلوا إلى حائل بالطائرة.",
              "السيارات الخاصة مع سائق على هذا الطريق أصعب بكثير في إيجادها من الطرق بين المدن الكبرى، لذلك يهم الحجز المبكر، خاصة في أشهر الشتاء المزدحمة في العلا.",
            ],
          },
          {
            h: "الطريق: طريق 70 غربًا",
            p: [
              "يمتد طريق 70 غربًا من حائل عبر صحراء مفتوحة وحرّات بركانية نحو الحجاز. تعطي خرائط جوجل نحو 428 كم و5 ساعات و11 دقيقة على أسرع خط. البلدات متباعدة، فيخطط السائق مسبقًا للوقود ولتوقف الصلاة. والوصول في النهار يتيح لك رؤية تغير المشهد حين تبدأ صخور العلا الرملية بالظهور.",
            ],
          },
          {
            h: "الوصول إلى العلا",
            p: [
              "فنادق العلا ومنتجعاتها موزعة في وادٍ واسع، يبعد بعضها عن بعض 30 إلى 50 كم، وبعض المنتجعات تنظم الدخول عند بوابتها. أرسل اسم الفندق أو المنتجع ويخطط السائق النزول على أساسه. ولأيام الحجر وجبل الفيل والبلدة القديمة راجع [النقل السياحي في العلا](services/tourism-transport/alula)، وإن كنت ستسافر بالطائرة فيغطي [التوصيل من مطار العلا وإليه](services/airport-transfers/alula-airport) المشوار الأخير.",
            ],
          },
          {
            h: "بعد العلا",
            p: [
              "يكمل كثير من الزوار من العلا إلى المدينة المنورة، نحو 338 كم في طريق [من العلا إلى المدينة](services/intercity-transfers/alula-to-madinah)، أو شمالًا إلى تبوك. ويمكن حجز رحلة مثل الرياض ثم حائل ثم العلا ثم المدينة بالسيارة نفسها والسائق نفسه من البداية إلى النهاية.",
            ],
          },
          {
            h: "أي سيارة؟",
            p: [
              "في طريق صحراوي قليل المحطات تكون الدفع الرباعي الكبيرة مثل [شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver) الطلب المعتاد للعائلات، ومن راكب إلى ثلاثة بحقائب خفيفة تكفيهم السيدان. ويؤكد عرض السعر السيارة المتاحة لموعدك.",
            ],
          },
        ],
        table: {
          h: "من حائل إلى العلا: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["حائل", "العلا", "نحو 428 كم، قرابة 5 س 11 د عبر طريق 70"],
            ["الرياض (مسار منشور)", "العلا", "نحو 1041 كم، راجع صفحة من الرياض إلى العلا"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من حائل إلى العلا",
          items: [
            "فندق أو عنوان الاستلام في حائل",
            "اسم الفندق أو المنتجع في العلا",
            "عدد البالغين والأطفال",
            "عدد الحقائب الكبيرة وحقائب اليد",
            "هل الرحلة جزء من سفر من الرياض إلى العلا مع ليلة في حائل",
            "المشاوير اللاحقة: أيام في العلا، أو المدينة، أو تبوك، أو المطار",
          ],
        },
        faqs: [
          { q: "كم المسافة من حائل إلى العلا بالسيارة؟", a: "نحو 428 كم على طريق 70، قرابة 5 ساعات و11 دقيقة قبل التوقفات (خرائط جوجل، ديسمبر 2026)." },
          { q: "هل حائل محطة مبيت مناسبة بين الرياض والعلا؟", a: "نعم. هي التوقف المعتاد في طريق الرياض إلى العلا البالغ نحو 1041 كم، ويبقى لليوم الثاني أكثر بقليل من خمس ساعات قيادة." },
          { q: "هل أحجز سيارة خاصة من حائل إلى العلا في وقت قصير؟", a: "أرسل طلبك مبكرًا قدر الإمكان، فالسيارات مع سائق على هذا الطريق أقل من الطرق بين المدن الكبرى، وموسم الشتاء في العلا مزدحم." },
          { q: "هل سعر التوصيل من حائل إلى العلا للشخص أم للسيارة؟", a: "للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك." },
          { q: "هل يوصلنا السائق إلى منتجعنا في العلا؟", a: "نعم. أرسل اسم المنتجع؛ بعض المنتجعات تنظم الدخول عند بوابتها، ويخطط السائق النزول معهم." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Yanbu to AlUla
  {
    path: YANBU_ALULA,
    parent: I,
    variant: "default",
    service: "intercity",
    related: [`${C}/yanbu`, `${T}/alula`, `${A}/yanbu-airport`, `${A}/alula-airport`, `${I}/madinah-to-alula`, MAKKAH_YANBU, TAHOE, GMC],
    updated: U,
    copy: {
      en: {
        nav: "Yanbu to AlUla",
        title: "Yanbu to AlUla Private Car: 359 km",
        description: "Private car with driver from Yanbu to AlUla: about 359 km on Route 328, around 4 hours 39 minutes before stops, from the Red Sea coast to the desert. Quote on WhatsApp.",
        h1: "Yanbu to AlUla by private car, from the Red Sea coast to the sandstone valley",
        eyebrow: "Intercity · Yanbu → AlUla",
        answer: "A private car from Yanbu to AlUla covers about 359 km on Route 328, around 4 hours 39 minutes before stops (Google Maps, December 2026). It links a stay on the Red Sea coast with AlUla's heritage sites without going back through Madinah. The road climbs inland through mountains and open desert with few towns, and the quotation is per vehicle.",
        summary: "Yanbu to AlUla by private car: about 359 km on Route 328, under five hours before stops.",
        sections: [
          {
            h: "Who travels from Yanbu to AlUla?",
            p: [
              "Visitors combining the coast and the desert: a few days of diving or beaches in Yanbu, then AlUla's tombs, rock formations and old town. Residents of Yanbu and Yanbu Industrial City on a weekend or holiday trip. Travellers who flew into [Yanbu airport](services/airport-transfers/yanbu-airport) because the flight to AlUla was full or expensive. Without a car, the trip means going back through Madinah, so a direct private car saves most of a day.",
            ],
          },
          {
            h: "The road: Route 328 inland",
            p: [
              "Google Maps gives one main line, Route 328, about 359 km and 4 hours 39 minutes. The road leaves the coast, climbs through mountains and crosses long stretches of desert before reaching the AlUla valley. Towns and fuel stations are spaced out, so the driver plans stops ahead. Most travellers start in the morning to arrive with daylight to spare.",
            ],
          },
          {
            h: "If you start in Makkah or Jeddah",
            p: [
              "Yanbu works well as a halfway point between the Holy Cities' coast and AlUla. A trip can run [Makkah to Yanbu](services/intercity-transfers/makkah-to-yanbu), a night or more by the sea, then Yanbu to AlUla. Send the whole plan, and it is quoted as one booking with the same car and driver if you want.",
            ],
          },
          {
            h: "Arriving in AlUla, and leaving",
            p: [
              "Give the hotel or resort name: AlUla's places to stay are spread across the valley, and some control access at the gate. For days at Hegra, Elephant Rock and the old town, see [AlUla tourism transport](services/tourism-transport/alula). From AlUla, the next leg is often [Madinah to AlUla](services/intercity-transfers/madinah-to-alula) in reverse, about 338 km.",
            ],
          },
          {
            h: "Which vehicle?",
            p: [
              "On a mountain and desert road, families usually ask for a full-size SUV such as the [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) or [GMC Yukon](fleet/gmc-yukon-with-driver). One to three travellers with light bags can take a sedan. The quotation confirms the vehicle for your date.",
            ],
          },
        ],
        table: {
          h: "Yanbu to AlUla: distance and time by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Yanbu", "AlUla", "About 359 km, about 4 h 39 min via Route 328"],
            ["Masjid al-Haram, Makkah", "Yanbu", "About 388 km, about 3 h 55 min (see Makkah to Yanbu)"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your Yanbu to AlUla enquiry",
          items: [
            "Pickup address in Yanbu Al Bahr or the Industrial City, or your flight into Yanbu",
            "AlUla hotel or resort name",
            "Adults and children",
            "Large suitcases and cabin bags",
            "Preferred start time",
            "Later legs: days in AlUla, Madinah or the airport",
          ],
        },
        faqs: [
          { q: "How far is Yanbu from AlUla by road?", a: "About 359 km on Route 328, around 4 hours 39 minutes before stops (Google Maps, December 2026)." },
          { q: "Do we have to go through Madinah to get from Yanbu to AlUla?", a: "No. Route 328 goes inland directly from Yanbu to AlUla without passing through Madinah." },
          { q: "Can you pick us up at Yanbu airport for AlUla?", a: "Yes. Send the flight number and landing time, and the driver meets you at arrivals." },
          { q: "Is the Yanbu to AlUla price per person or per car?", a: "Per vehicle. The quotation covers the whole private car for your party." },
          { q: "Is the Yanbu to AlUla road safe at night?", a: "It is a long road with few towns. Most travellers prefer to drive it in daylight, and the driver plans fuel and stops in advance." },
        ],
      },
      ar: {
        nav: "ينبع إلى العلا",
        title: "من ينبع إلى العلا بسيارة خاصة: 359 كم",
        description: "سيارة خاصة مع سائق من ينبع إلى العلا: نحو 359 كم على طريق 328، قرابة 4 ساعات و39 دقيقة قبل التوقفات، من ساحل البحر الأحمر إلى الصحراء. عرض السعر على واتساب.",
        h1: "من ينبع إلى العلا بسيارة خاصة، من ساحل البحر الأحمر إلى وادي الصخور",
        eyebrow: "بين المدن · ينبع ← العلا",
        answer: "السيارة الخاصة من ينبع إلى العلا تقطع نحو 359 كم على طريق 328، قرابة 4 ساعات و39 دقيقة قبل التوقفات (خرائط جوجل، ديسمبر 2026). وهي تربط الإقامة على ساحل البحر الأحمر بمواقع العلا التاريخية دون العودة عبر المدينة. يصعد الطريق إلى الداخل عبر الجبال والصحراء المفتوحة وقليل من البلدات، وعرض السعر للسيارة كاملة.",
        summary: "من ينبع إلى العلا بسيارة خاصة: نحو 359 كم على طريق 328، أقل من خمس ساعات قبل التوقفات.",
        sections: [
          {
            h: "من يسافر من ينبع إلى العلا؟",
            p: [
              "الزوار الذين يجمعون الساحل والصحراء: أيام للغوص أو الشواطئ في ينبع، ثم مقابر العلا وتكويناتها الصخرية والبلدة القديمة. وأهل ينبع وينبع الصناعية في عطلة نهاية الأسبوع أو الإجازات. والمسافرون الذين وصلوا إلى [مطار ينبع](services/airport-transfers/yanbu-airport) لأن رحلة العلا ممتلئة أو غالية. ودون سيارة تعني الرحلة العودة عبر المدينة، فالسيارة الخاصة المباشرة توفر معظم اليوم.",
            ],
          },
          {
            h: "الطريق: طريق 328 إلى الداخل",
            p: [
              "تعطي خرائط جوجل خطًا رئيسيًا واحدًا، طريق 328، نحو 359 كم و4 ساعات و39 دقيقة. يترك الطريق الساحل ويصعد عبر الجبال ويعبر مسافات طويلة من الصحراء قبل الوصول إلى وادي العلا. البلدات ومحطات الوقود متباعدة، فيخطط السائق التوقفات مسبقًا، ويبدأ أكثر المسافرين صباحًا ليصلوا والنهار باقٍ.",
            ],
          },
          {
            h: "إذا بدأت من مكة أو جدة",
            p: [
              "ينبع محطة منتصف مناسبة بين ساحل الحرمين والعلا. فيمكن أن تكون الرحلة [من مكة إلى ينبع](services/intercity-transfers/makkah-to-yanbu)، ثم ليلة أو أكثر على البحر، ثم من ينبع إلى العلا. أرسل الخطة كاملة وتُسعَّر حجزًا واحدًا، بالسيارة نفسها والسائق نفسه إن أردت.",
            ],
          },
          {
            h: "الوصول إلى العلا والمغادرة منها",
            p: [
              "أرسل اسم الفندق أو المنتجع، فأماكن الإقامة في العلا موزعة في الوادي وبعضها ينظم الدخول عند البوابة. ولأيام الحجر وجبل الفيل والبلدة القديمة راجع [النقل السياحي في العلا](services/tourism-transport/alula). ومن العلا يكون المشوار التالي غالبًا طريق [من المدينة إلى العلا](services/intercity-transfers/madinah-to-alula) بالعكس، نحو 338 كم.",
            ],
          },
          {
            h: "أي سيارة؟",
            p: [
              "في طريق جبلي صحراوي تطلب العائلات عادة دفعًا رباعيًا كبيرة مثل [شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) أو [جمس يوكن](fleet/gmc-yukon-with-driver)، ومن راكب إلى ثلاثة بحقائب خفيفة تكفيهم السيدان. ويؤكد عرض السعر السيارة لموعدك.",
            ],
          },
        ],
        table: {
          h: "من ينبع إلى العلا: المسافة والوقت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["ينبع", "العلا", "نحو 359 كم، قرابة 4 س 39 د عبر طريق 328"],
            ["المسجد الحرام، مكة المكرمة", "ينبع", "نحو 388 كم، قرابة 3 س 55 د (راجع من مكة إلى ينبع)"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل من ينبع إلى العلا",
          items: [
            "عنوان الاستلام في ينبع البحر أو الصناعية، أو رحلتك إلى مطار ينبع",
            "اسم الفندق أو المنتجع في العلا",
            "عدد البالغين والأطفال",
            "عدد الحقائب الكبيرة وحقائب اليد",
            "وقت الانطلاق المفضل",
            "المشاوير اللاحقة: أيام في العلا، أو المدينة، أو المطار",
          ],
        },
        faqs: [
          { q: "كم المسافة من ينبع إلى العلا بالسيارة؟", a: "نحو 359 كم على طريق 328، قرابة 4 ساعات و39 دقيقة قبل التوقفات (خرائط جوجل، ديسمبر 2026)." },
          { q: "هل يجب المرور بالمدينة للذهاب من ينبع إلى العلا؟", a: "لا. طريق 328 يتجه إلى الداخل مباشرة من ينبع إلى العلا دون المرور بالمدينة." },
          { q: "هل تستقبلوننا في مطار ينبع للذهاب إلى العلا؟", a: "نعم. أرسل رقم الرحلة ووقت الهبوط، ويستقبلك السائق في صالة الوصول." },
          { q: "هل سعر التوصيل من ينبع إلى العلا للشخص أم للسيارة؟", a: "للسيارة. يشمل عرض السعر السيارة الخاصة كاملة لمجموعتك." },
          { q: "هل طريق ينبع إلى العلا مناسب ليلًا؟", a: "هو طريق طويل قليل البلدات، ويفضل أكثر المسافرين قطعه في النهار، ويخطط السائق للوقود والتوقفات مسبقًا." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Miqat transfers
  {
    path: MIQAT,
    parent: UM,
    variant: "umrah",
    service: "umrah",
    related: [`${UM}/makkah-ziyarat`, `${UM}/madinah-ziyarat`, `${I}/madinah-to-makkah`, `${I}/taif-to-makkah`, `${C}/makkah`, MED_MAKKAH, DAMMAM_MAKKAH, `${UM}/family-umrah-transport`],
    updated: U,
    copy: {
      en: {
        nav: "Miqat transfers",
        title: "Miqat Transfers: Masjid Aisha, Ji'ranah, Qarn",
        description: "Private car to the miqat for ihram: Masjid Aisha at Taneem (7.8 km from the Haram), Ji'ranah, Qarn al-Manazil and Dhul Hulaifah. Driver waits, returns you to the Haram.",
        h1: "Miqat transfers by private car: to the miqat for ihram, and back to the Haram",
        eyebrow: "Umrah Transport · Miqat",
        answer: "A miqat transfer takes you by private car to the place where you enter ihram, waits while you change and pray, and brings you back to the Haram or on to your hotel. From Masjid al-Haram, Masjid Aisha at Taneem is about 7.8 km (around 19 minutes) and Al Ji'ranah about 30 km (around 31 minutes) by road (Google Maps, December 2026).",
        summary: "Private car to Masjid Aisha, Ji'ranah, Qarn al-Manazil or Dhul Hulaifah for ihram, with the driver waiting.",
        sections: [
          {
            h: "Who needs a miqat transfer?",
            p: [
              "Three kinds of traveller ask for it most. Pilgrims already in Makkah who want to perform another Umrah: scholars generally say they leave the haram boundary to the nearest point outside it, most often Masjid Aisha at Taneem or Al Ji'ranah, to enter ihram. Residents of Jeddah, Taif and other cities who go to the miqat on their way to Makkah. And families travelling between Madinah and Makkah who want the stop at Dhul Hulaifah planned properly, with time for everyone to change. For the rulings that apply to you, follow your own scholar or group leader.",
            ],
          },
          {
            h: "Masjid Aisha (Taneem): the closest point",
            p: [
              "Masjid Aisha, also called Masjid al-Taneem, is the nearest place outside the haram boundary to the Grand Mosque: about 7.8 km by road, around 19 minutes in usual traffic. It has large washrooms and areas for changing, and it is busy after Isha and in Ramadan. A round trip with time to change and pray usually takes about an hour and a half, more at peak times. The driver waits at the mosque and brings you back to the nearest permitted drop-off to the Haram.",
            ],
          },
          {
            h: "Al Ji'ranah",
            p: [
              "The mosque at Al Ji'ranah, north-east of Makkah, is about 30 km from the Haram by road, around 31 minutes. Some pilgrims prefer it because it is quieter than Taneem, and because of its history. Allow about two hours for the round trip with the stop.",
            ],
          },
          {
            h: "The miqat on the road into Makkah",
            p: [
              "Travellers coming by road enter ihram at the miqat on their route. From Madinah it is Dhul Hulaifah (Abyar Ali), about 14 km from the Prophet's Mosque; see [Madinah to Makkah](services/intercity-transfers/madinah-to-makkah) or, straight from the airport, [Madinah airport to Makkah](services/umrah-transport/madinah-airport-to-makkah). From Riyadh, Taif and the east it is Qarn al-Manazil at As-Sayl al-Kabir, about 80 km before the Haram; see [Taif to Makkah](services/intercity-transfers/taif-to-makkah) and [Dammam to Makkah](services/intercity-transfers/dammam-to-makkah). Tell us the trip is for Umrah, and the stop is built into the timing.",
            ],
          },
          {
            h: "Combining the miqat with a ziyarat tour",
            p: [
              "Some families pair the trip to Ji'ranah with a tour of the historic sites around Makkah, such as Arafat, Muzdalifah, Mina and Jabal al-Nour. Ask for a [Makkah ziyarat](services/umrah-transport/makkah-ziyarat) tour with the miqat stop at the end, so you return to the Haram in ihram, ready for Umrah.",
            ],
          },
          {
            h: "Elderly pilgrims and wheelchairs",
            p: [
              "The mosques at the miqat are large, and the walk from the car park to the washrooms can be long. If anyone in your party uses a wheelchair or walks slowly, say so in the enquiry; the driver can stop at the closest permitted point and allow extra time. A [family Umrah transport](services/umrah-transport/family-umrah-transport) booking can cover every leg of the trip with the same vehicle.",
            ],
          },
        ],
        table: {
          h: "Miqat distances by road",
          head: ["From", "To", "Road distance and time"],
          rows: [
            ["Masjid al-Haram, Makkah", "Masjid Aisha (Taneem)", "About 7.8 km, about 19 min"],
            ["Masjid al-Haram, Makkah", "Al Ji'ranah mosque", "About 29.9 km, about 31 min"],
            ["Masjid al-Haram, Makkah", "Qarn al-Manazil, As-Sayl al-Kabir", "About 80.2 km, about 1 h 02 min via Route 40"],
            ["Prophet's Mosque, Madinah", "Dhul Hulaifah (Abyar Ali)", "About 13.8 km, about 18 min via Route 60"],
            ["Source", src.en, ""],
          ],
        },
        checklist: {
          h: "Include this in your miqat transfer enquiry",
          items: [
            "Which miqat: Masjid Aisha, Ji'ranah, Qarn al-Manazil or Dhul Hulaifah",
            "Pickup hotel and date, and whether you want to go after a particular prayer",
            "Adults and children, and anyone who needs a wheelchair",
            "Return to the Haram, to the hotel, or on to another city",
            "Whether to add a ziyarat tour",
          ],
        },
        faqs: [
          { q: "How far is Masjid Aisha from the Haram?", a: "About 7.8 km by road from Masjid al-Haram to Masjid Aisha at Taneem, around 19 minutes in usual traffic (Google Maps, December 2026)." },
          { q: "How far is Al Ji'ranah from Makkah?", a: "About 30 km by road from Masjid al-Haram to the Ji'ranah mosque, around 31 minutes in usual traffic (Google Maps, December 2026)." },
          { q: "Does the driver wait at the miqat?", a: "Yes. A miqat transfer includes the wait while you change and pray, and the return to the Haram or your hotel." },
          { q: "Can I go to Masjid Aisha for a second Umrah?", a: "Many pilgrims do, and Masjid Aisha is the closest place outside the haram boundary. Ask your own scholar about the ruling for your case." },
          { q: "How long does a trip to Masjid Aisha and back take?", a: "Usually about an hour and a half with time to change and pray, and more after Isha, on Fridays and in Ramadan, when the mosque and roads are busy." },
          { q: "Is the miqat transfer price per person or per car?", a: "Per vehicle. The quotation covers the whole private car and the waiting time for your party." },
        ],
      },
      ar: {
        nav: "التوصيل إلى المواقيت",
        title: "التوصيل إلى الميقات: مسجد عائشة والجعرانة",
        description: "سيارة خاصة إلى الميقات للإحرام: مسجد عائشة بالتنعيم (7.8 كم من الحرم)، والجعرانة، وقرن المنازل، وذو الحليفة. السائق ينتظرك ويعيدك إلى الحرم.",
        h1: "التوصيل إلى المواقيت بسيارة خاصة: إلى الميقات للإحرام ثم العودة إلى الحرم",
        eyebrow: "نقل المعتمرين · المواقيت",
        answer: "التوصيل إلى الميقات يأخذك بسيارة خاصة إلى مكان الإحرام، وينتظرك السائق حتى تغير ملابسك وتصلي، ثم يعيدك إلى الحرم أو إلى فندقك. من المسجد الحرام يبعد مسجد عائشة في التنعيم نحو 7.8 كم (قرابة 19 دقيقة)، والجعرانة نحو 30 كم (قرابة 31 دقيقة) بالطريق (خرائط جوجل، ديسمبر 2026).",
        summary: "سيارة خاصة إلى مسجد عائشة أو الجعرانة أو قرن المنازل أو ذي الحليفة للإحرام، والسائق ينتظرك.",
        sections: [
          {
            h: "من يحتاج التوصيل إلى الميقات؟",
            p: [
              "ثلاثة أنواع من المسافرين يطلبونه أكثر من غيرهم. المعتمرون الموجودون في مكة ويريدون عمرة أخرى: يقول أهل العلم عمومًا إنهم يخرجون من حدود الحرم إلى أقرب نقطة خارجه، وأكثرها مسجد عائشة في التنعيم أو الجعرانة، للإحرام. والمقيمون في جدة والطائف ومدن أخرى الذين يذهبون إلى الميقات في طريقهم إلى مكة. والعائلات المسافرة بين المدينة ومكة التي تريد التوقف عند ذي الحليفة مخططًا جيدًا مع وقت كافٍ ليغير الجميع ملابسهم. وفي الأحكام التي تخصك اتبع من تثق بعلمه أو مرشد مجموعتك.",
            ],
          },
          {
            h: "مسجد عائشة (التنعيم): أقرب نقطة",
            p: [
              "مسجد عائشة، ويسمى أيضًا مسجد التنعيم، أقرب مكان خارج حدود الحرم إلى المسجد الحرام: نحو 7.8 كم بالطريق، قرابة 19 دقيقة في الحركة المعتادة. فيه دورات مياه واسعة وأماكن لتغيير الملابس، ويزدحم بعد العشاء وفي رمضان. ذهابًا وإيابًا مع وقت لتغيير الملابس والصلاة تستغرق الرحلة عادة نحو ساعة ونصف، وأكثر في أوقات الذروة. ينتظرك السائق عند المسجد ويعيدك إلى أقرب نقطة نزول مسموح بها من الحرم.",
            ],
          },
          {
            h: "الجعرانة",
            p: [
              "مسجد الجعرانة في الشمال الشرقي من مكة على بعد نحو 30 كم من الحرم بالطريق، قرابة 31 دقيقة. يفضله بعض المعتمرين لأنه أهدأ من التنعيم، ولتاريخه. احسب نحو ساعتين للذهاب والعودة مع التوقف.",
            ],
          },
          {
            h: "الميقات في الطريق إلى مكة",
            p: [
              "المسافر بالطريق يحرم من الميقات الذي على طريقه. فمن المدينة هو ذو الحليفة (أبيار علي) على بعد نحو 14 كم من المسجد النبوي؛ راجع [من المدينة إلى مكة](services/intercity-transfers/madinah-to-makkah) أو مباشرة من المطار [من مطار المدينة إلى مكة](services/umrah-transport/madinah-airport-to-makkah). ومن الرياض والطائف والشرق هو قرن المنازل في السيل الكبير على بعد نحو 80 كم قبل الحرم؛ راجع [من الطائف إلى مكة](services/intercity-transfers/taif-to-makkah) و[من الدمام إلى مكة](services/intercity-transfers/dammam-to-makkah). أخبرنا أن الرحلة للعمرة ويُحسب التوقف ضمن التوقيت.",
            ],
          },
          {
            h: "الجمع بين الميقات وجولة الزيارات",
            p: [
              "بعض العائلات تجمع مشوار الجعرانة مع جولة على المعالم التاريخية حول مكة مثل عرفات ومزدلفة ومنى وجبل النور. اطلب [جولة زيارات مكة](services/umrah-transport/makkah-ziyarat) مع التوقف عند الميقات في آخرها، فتعود إلى الحرم محرمًا جاهزًا للعمرة.",
            ],
          },
          {
            h: "كبار السن والكراسي المتحركة",
            p: [
              "مساجد المواقيت واسعة، والمشي من موقف السيارات إلى دورات المياه قد يطول. إن كان في مجموعتك من يستخدم كرسيًا متحركًا أو يمشي ببطء فاذكر ذلك في الطلب، ويتوقف السائق عند أقرب نقطة مسموح بها ويعطي وقتًا إضافيًا. ويمكن أن يغطي حجز [نقل العائلات للعمرة](services/umrah-transport/family-umrah-transport) كل مشاوير الرحلة بالسيارة نفسها.",
            ],
          },
        ],
        table: {
          h: "مسافات المواقيت بالطريق",
          head: ["من", "إلى", "المسافة والوقت بالطريق"],
          rows: [
            ["المسجد الحرام، مكة المكرمة", "مسجد عائشة (التنعيم)", "نحو 7.8 كم، قرابة 19 دقيقة"],
            ["المسجد الحرام، مكة المكرمة", "مسجد الجعرانة", "نحو 29.9 كم، قرابة 31 دقيقة"],
            ["المسجد الحرام، مكة المكرمة", "قرن المنازل، السيل الكبير", "نحو 80.2 كم، قرابة ساعة ودقيقتين عبر طريق 40"],
            ["المسجد النبوي، المدينة المنورة", "ذو الحليفة (أبيار علي)", "نحو 13.8 كم، قرابة 18 دقيقة عبر طريق 60"],
            ["المصدر", src.ar, ""],
          ],
        },
        checklist: {
          h: "ماذا تذكر في طلب التوصيل إلى الميقات",
          items: [
            "أي ميقات: مسجد عائشة أو الجعرانة أو قرن المنازل أو ذو الحليفة",
            "فندق الاستلام والتاريخ، وهل تريد الذهاب بعد صلاة معينة",
            "عدد البالغين والأطفال، ومن يحتاج كرسيًا متحركًا",
            "العودة إلى الحرم أو إلى الفندق أو الإكمال إلى مدينة أخرى",
            "هل تريد إضافة جولة زيارات",
          ],
        },
        faqs: [
          { q: "كم يبعد مسجد عائشة عن الحرم؟", a: "نحو 7.8 كم بالطريق من المسجد الحرام إلى مسجد عائشة في التنعيم، قرابة 19 دقيقة في الحركة المعتادة (خرائط جوجل، ديسمبر 2026)." },
          { q: "كم تبعد الجعرانة عن مكة؟", a: "نحو 30 كم بالطريق من المسجد الحرام إلى مسجد الجعرانة، قرابة 31 دقيقة في الحركة المعتادة (خرائط جوجل، ديسمبر 2026)." },
          { q: "هل ينتظرنا السائق عند الميقات؟", a: "نعم. يشمل التوصيل إلى الميقات الانتظار حتى تغير ملابسك وتصلي، ثم العودة إلى الحرم أو فندقك." },
          { q: "هل أذهب إلى مسجد عائشة لعمرة ثانية؟", a: "يفعل ذلك كثير من المعتمرين، ومسجد عائشة أقرب مكان خارج حدود الحرم. واسأل من تثق بعلمه عن حكم حالتك." },
          { q: "كم تستغرق رحلة مسجد عائشة ذهابًا وإيابًا؟", a: "نحو ساعة ونصف عادة مع وقت لتغيير الملابس والصلاة، وأكثر بعد العشاء وفي الجمعة ورمضان حين يزدحم المسجد والطرق." },
          { q: "هل سعر التوصيل إلى الميقات للشخص أم للسيارة؟", a: "للسيارة. يشمل عرض السعر السيارة الخاصة كاملة ووقت الانتظار لمجموعتك." },
        ],
      },
    },
  },
];

/**
 * Inbound contextual links (SEO-RULES.md 7A: 3+ contextual internal links per page). One sentence is appended to the
 * last paragraph of a section on each existing page that a buyer of the new route or vehicle would read first.
 */
const links: { path: string; section: number; to: string; text: L<string> }[] = [
  { path: `${C}/dammam`, section: 0, to: DAMMAM_MAKKAH, text: { en: "Driving to the Holy Cities? See [Dammam to Makkah](services/intercity-transfers/dammam-to-makkah), about 1,279 km via Riyadh, and [Dammam to Madinah](services/intercity-transfers/dammam-to-madinah), about 1,227 km through Al Qassim.", ar: "مسافر بالسيارة إلى الحرمين؟ راجع [من الدمام إلى مكة](services/intercity-transfers/dammam-to-makkah)، نحو 1279 كم عبر الرياض، و[من الدمام إلى المدينة](services/intercity-transfers/dammam-to-madinah)، نحو 1227 كم عبر القصيم." } },
  { path: `${I}/dammam-to-riyadh`, section: 0, to: DAMMAM_MAKKAH, text: { en: "Going on to Umrah? [Dammam to Makkah](services/intercity-transfers/dammam-to-makkah) continues past Riyadh with the miqat stop at Qarn al-Manazil.", ar: "ستكمل إلى العمرة؟ طريق [من الدمام إلى مكة](services/intercity-transfers/dammam-to-makkah) يكمل بعد الرياض مع التوقف عند ميقات قرن المنازل." } },
  { path: `${I}/riyadh-to-madinah`, section: 0, to: DAMMAM_MADINAH, text: { en: "Starting in the Eastern Province? [Dammam to Madinah](services/intercity-transfers/dammam-to-madinah) through Al Qassim is shorter than going via Riyadh.", ar: "تبدأ من المنطقة الشرقية؟ طريق [من الدمام إلى المدينة](services/intercity-transfers/dammam-to-madinah) عبر القصيم أقصر من المرور بالرياض." } },
  { path: `${A}/madinah-airport`, section: 0, to: MED_MAKKAH, text: { en: "Going straight to Umrah? [Madinah airport to Makkah](services/umrah-transport/madinah-airport-to-makkah) is about 457 km, with the stop at Dhul Hulaifah for ihram.", ar: "متجه مباشرة إلى العمرة؟ [من مطار المدينة إلى مكة](services/umrah-transport/madinah-airport-to-makkah) نحو 457 كم مع التوقف عند ذي الحليفة للإحرام." } },
  { path: `${I}/madinah-to-makkah`, section: 0, to: MIQAT, text: { en: "For the ihram stop and later trips to Masjid Aisha or Ji'ranah, see [Miqat transfers](services/umrah-transport/miqat-transfers).", ar: "لتوقف الإحرام ولمشاوير مسجد عائشة أو الجعرانة لاحقًا راجع [التوصيل إلى المواقيت](services/umrah-transport/miqat-transfers)." } },
  { path: `${UM}/makkah-ziyarat`, section: 0, to: MIQAT, text: { en: "Planning another Umrah? A [miqat transfer](services/umrah-transport/miqat-transfers) to Masjid Aisha at Taneem is about 7.8 km from the Haram.", ar: "تخطط لعمرة أخرى؟ [التوصيل إلى الميقات](services/umrah-transport/miqat-transfers) في مسجد عائشة بالتنعيم على بعد نحو 7.8 كم من الحرم." } },
  { path: `${T}/taif`, section: 0, to: MADINAH_TAIF, text: { en: "Coming from Madinah? [Madinah to Taif](services/intercity-transfers/madinah-to-taif) is about 478 km by private car.", ar: "قادم من المدينة؟ طريق [من المدينة إلى الطائف](services/intercity-transfers/madinah-to-taif) نحو 478 كم بالسيارة الخاصة." } },
  { path: `${C}/madinah`, section: 0, to: MADINAH_TAIF, text: { en: "Heading to the hills after your visit? See [Madinah to Taif](services/intercity-transfers/madinah-to-taif).", ar: "متجه إلى المصايف بعد زيارتك؟ راجع [من المدينة إلى الطائف](services/intercity-transfers/madinah-to-taif)." } },
  { path: `${C}/yanbu`, section: 0, to: MAKKAH_YANBU, text: { en: "Coming home after Umrah? [Makkah to Yanbu](services/intercity-transfers/makkah-to-yanbu) is about 388 km; for the desert, [Yanbu to AlUla](services/intercity-transfers/yanbu-to-alula) is about 359 km.", ar: "عائد بعد العمرة؟ [من مكة إلى ينبع](services/intercity-transfers/makkah-to-yanbu) نحو 388 كم، وإلى الصحراء [من ينبع إلى العلا](services/intercity-transfers/yanbu-to-alula) نحو 359 كم." } },
  { path: `${I}/jeddah-to-yanbu`, section: 0, to: MAKKAH_YANBU, text: { en: "Starting in Makkah? [Makkah to Yanbu](services/intercity-transfers/makkah-to-yanbu) takes Route 15 and is about 388 km.", ar: "تبدأ من مكة؟ طريق [من مكة إلى ينبع](services/intercity-transfers/makkah-to-yanbu) عبر طريق 15 نحو 388 كم." } },
  { path: `${C}/hail`, section: 0, to: HAIL_ALULA, text: { en: "Going on to AlUla? [Hail to AlUla](services/intercity-transfers/hail-to-alula) is about 428 km on Route 70.", ar: "ستكمل إلى العلا؟ طريق [من حائل إلى العلا](services/intercity-transfers/hail-to-alula) نحو 428 كم على طريق 70." } },
  { path: `${I}/riyadh-to-alula`, section: 0, to: HAIL_ALULA, text: { en: "Splitting the drive in Hail? The second day is [Hail to AlUla](services/intercity-transfers/hail-to-alula), about 428 km.", ar: "تقسم الرحلة في حائل؟ اليوم الثاني هو [من حائل إلى العلا](services/intercity-transfers/hail-to-alula)، نحو 428 كم." } },
  { path: `${T}/alula`, section: 0, to: YANBU_ALULA, text: { en: "Arriving from the coast or the north? See [Yanbu to AlUla](services/intercity-transfers/yanbu-to-alula) and [Hail to AlUla](services/intercity-transfers/hail-to-alula).", ar: "قادم من الساحل أو الشمال؟ راجع [من ينبع إلى العلا](services/intercity-transfers/yanbu-to-alula) و[من حائل إلى العلا](services/intercity-transfers/hail-to-alula)." } },
  { path: `${I}/madinah-to-alula`, section: 0, to: YANBU_ALULA, text: { en: "Staying on the coast first? [Yanbu to AlUla](services/intercity-transfers/yanbu-to-alula) goes inland without passing Madinah.", ar: "تقيم على الساحل أولًا؟ طريق [من ينبع إلى العلا](services/intercity-transfers/yanbu-to-alula) يتجه إلى الداخل دون المرور بالمدينة." } },
  { path: "fleet/gmc-yukon-with-driver", section: 1, to: SUBURBAN, text: { en: "Compare them on the [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) and [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) pages.", ar: "قارن بينها في صفحتي [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) و[شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver)." } },
  { path: "fleet/hyundai-staria-with-driver", section: 0, to: SEDAN, text: { en: "Travelling light with one to three people? A [private sedan with a driver](fleet/sedan-with-driver) is usually enough.", ar: "تسافر بحقائب خفيفة وعددكم من واحد إلى ثلاثة؟ تكفي عادة [سيدان خاصة مع سائق](fleet/sedan-with-driver)." } },
  { path: `${A}/jeddah-airport`, section: 0, to: SEDAN, text: { en: "One or two travellers? A [private sedan with a driver](fleet/sedan-with-driver) such as a Camry is usually enough from JED.", ar: "راكب أو اثنان؟ [السيدان الخاصة مع سائق](fleet/sedan-with-driver) مثل الكامري تكفي عادة من مطار جدة." } },
  { path: `${A}/riyadh-airport`, section: 0, to: SEDAN, text: { en: "Business trip on your own? Ask for a [private sedan with a driver](fleet/sedan-with-driver) such as a Camry or Taurus.", ar: "رحلة عمل بمفردك؟ اطلب [سيدان خاصة مع سائق](fleet/sedan-with-driver) مثل الكامري أو التوروس." } },
  { path: "luxury-transportation/vip-delegation-transport", section: 0, to: SUBURBAN, text: { en: "Delegations with luggage often ask for a [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver), the long-body SUV.", ar: "الوفود التي معها أمتعة تطلب غالبًا [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver)، الدفع الرباعي الطويلة." } },
  { path: `${T}/alula`, section: 1, to: TAHOE, text: { en: "Families often book a [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) for days in the valley.", ar: "تحجز العائلات غالبًا [شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) لأيام الوادي." } },
];

export function applyGrowth20261204(pages: ServicePage[]) {
  for (const a of links) {
    const p = pages.find((x) => x.path === a.path);
    if (!p) throw new Error(`growth-2026-12-04: unknown page ${a.path}`);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[a.section];
      if (!s) throw new Error(`growth-2026-12-04: no section ${a.section} on ${a.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${a.text[l]}`];
    }
    if (!p.related.includes(a.to)) p.related.push(a.to);
  }
}
