import type { Locale } from "@/i18n/routing";
import type { Copy, ServicePage } from "./types";

/**
 * Inside-Jordan cluster, stage 3 (2026-12-04). Owner, 2026-12-04: "within Jordan we have drivers" (capability confirmed;
 * vehicle models, capacities and prices inside Jordan are NOT confirmed, so pages never name a model or a seat count).
 *
 * Demand (Google Autocomplete EN + AR, 2026-12-04, docs/jordan-stage-3-keyword-research.csv): 10/10 suggestions in both
 * directions for Amman-Petra, Amman-Dead Sea, Amman-Wadi Rum, Aqaba-Petra, Aqaba-Wadi Rum, Petra-Wadi Rum, Dead Sea-Petra,
 * Amman-Aqaba, "queen alia airport to …", "aqaba airport to …", "private driver / private car with driver Jordan".
 * Arabic: "من عمان الى البتراء / البحر الميت / وادي رم / العقبة" with كم كيلو، كم ساعة، توصيل، مواصلات. AVOID "سائق في الأردن"
 * in Arabic headings: its suggestions are job-seeker intent (وظائف سائق، مطلوب سائق).
 *
 * Facts, checked 2026-12-04 (approximate, attributed on the page, never promised):
 *  - Rome2Rio driving: Queen Alia Airport-Amman 33.5 km / 31 min; QAIA-Petra 204 km / 2 h 32; QAIA-Dead Sea 53 km / 56 min;
 *    Amman-Petra 229 km / 2 h 49; Amman-Dead Sea 51 km / 48 min; Aqaba-Petra 126 km / 1 h 34; Amman-Aqaba 331 km / 3 h 37;
 *    Aqaba airport (AQJ)-Aqaba 10 km / 11 min; Haql-Aqaba 36 km / 30 min.
 *  - Daytrip: Amman-Wadi Rum 321 km, about 4 h 10 door to door; Petra-Wadi Rum 113 km, about 1 h 50.
 *  - Rough Guides: Aqaba to the Wadi Rum Visitor Centre about 70 km, about an hour, north on Route 15. Rough Guides /
 *    Wikivoyage: ordinary cars go as far as the Visitor Centre or Rum village; inside the protected area only licensed
 *    4x4s; most camps collect guests from the Visitor Centre or Rum village if told the arrival time.
 *  - Jordan Tourism Board (Visit Jordan): the Dead Sea about 188 km from Petra, about 3 hours; Amman to Petra by the Dead
 *    Sea Highway (Route 65) about 251 km, 4 to 5 hours; Petra's Siq trail starts at the Petra Visitors' Center.
 * NOT claimed: prices, vehicle models or capacities in Jordan, 24/7, licences, guiding, entry tickets, free waiting.
 */
const U = "2026-12-04";
const S = "services";
const I = `${S}/intercity-transfers`;
const A = `${S}/airport-transfers`;
const X = `${S}/cross-border-transfers`;

export const JORDAN_HUB = `${S}/tourism-transport/jordan`;
export const QAIA = `${A}/queen-alia-airport`;
export const AQJ = `${A}/aqaba-airport`;
export const AMMAN_PETRA = `${I}/amman-to-petra`;
export const AMMAN_DEAD_SEA = `${I}/amman-to-dead-sea`;
export const AMMAN_WADI_RUM = `${I}/amman-to-wadi-rum`;
export const AMMAN_AQABA = `${I}/amman-to-aqaba`;
export const AQABA_PETRA = `${I}/aqaba-to-petra`;
export const AQABA_WADI_RUM = `${I}/aqaba-to-wadi-rum`;
export const PETRA_WADI_RUM = `${I}/petra-to-wadi-rum`;
export const DEAD_SEA_PETRA = `${I}/dead-sea-to-petra`;
export const HAQL_AQABA = `${I}/haql-to-aqaba`;
const XJ = `${X}/jordan`;
const TABUK_AQABA = `${I}/tabuk-to-aqaba`;
const NEOM_AQABA = `${I}/neom-to-aqaba`;
const RIYADH_AMMAN = `${I}/riyadh-to-amman`;
const TABUK_AMMAN = `${I}/tabuk-to-amman`;

type P = { path: string; parent: string; service: ServicePage["service"]; related: string[]; en: Copy; ar: Copy };
const page = (p: P): ServicePage => ({ path: p.path, parent: p.parent, variant: "default", service: p.service, related: p.related, updated: U, copy: { en: p.en, ar: p.ar } });

/* ═════════════════════════ Hub: private car with driver in Jordan ═════════════════════════ */
const hub = page({
  path: JORDAN_HUB,
  parent: `${S}/tourism-transport`,
  service: "intercity",
  related: [QAIA, AQJ, AMMAN_PETRA, AMMAN_DEAD_SEA, AMMAN_WADI_RUM, AQABA_PETRA, AQABA_WADI_RUM, PETRA_WADI_RUM, DEAD_SEA_PETRA, AMMAN_AQABA, XJ, RIYADH_AMMAN, TABUK_AQABA],
  en: {
    nav: "Private Car with Driver in Jordan",
    title: "Private Car with Driver in Jordan: Transfers",
    description: "Private car with a driver in Jordan: Queen Alia and Aqaba airport transfers, Amman, Petra, Wadi Rum, the Dead Sea and Aqaba. Request a written quote on WhatsApp.",
    h1: "Private car with driver in Jordan: airports, Petra, Wadi Rum and the Dead Sea",
    eyebrow: "Jordan · Private transfers",
    answer: "RideSaudi arranges a private car with a driver inside Jordan for your party only: from Queen Alia or Aqaba airport, and between Amman, the Dead Sea, Petra, Wadi Rum and Aqaba, in either direction. It suits families and visitors from Saudi Arabia and the Gulf who want one car and one plan instead of buses and taxis. Every trip is quoted in writing before you commit.",
    summary: "Private car with a driver inside Jordan: airport transfers and routes between Amman, the Dead Sea, Petra, Wadi Rum and Aqaba.",
    sections: [
      {
        h: "The routes visitors ask for",
        p: ["Jordan's classic circuit runs from Amman down to Petra, on to Wadi Rum and the Red Sea at Aqaba, with the Dead Sea close to Amman. Each leg has its own page with the road, the timing and what to tell us:"],
        list: [
          "Arrivals: [Queen Alia Airport transfers](services/airport-transfers/queen-alia-airport) and [Aqaba airport transfers](services/airport-transfers/aqaba-airport)",
          "From Amman: [Amman to Petra](services/intercity-transfers/amman-to-petra), [Amman to the Dead Sea](services/intercity-transfers/amman-to-dead-sea), [Amman to Wadi Rum](services/intercity-transfers/amman-to-wadi-rum), [Amman to Aqaba](services/intercity-transfers/amman-to-aqaba)",
          "In the south: [Aqaba to Petra](services/intercity-transfers/aqaba-to-petra), [Aqaba to Wadi Rum](services/intercity-transfers/aqaba-to-wadi-rum), [Petra to Wadi Rum](services/intercity-transfers/petra-to-wadi-rum)",
          "Across the country: [Dead Sea to Petra](services/intercity-transfers/dead-sea-to-petra)",
        ],
      },
      {
        h: "Coming from Saudi Arabia",
        p: ["Many of our Jordan travellers start in the Kingdom. Some fly from Riyadh or Jeddah into Amman and need a car from Queen Alia; others drive in and want the car to carry on inside Jordan. The border routes are on [Saudi Arabia to Jordan](services/cross-border-transfers/jordan), including [Tabuk to Aqaba](services/intercity-transfers/tabuk-to-aqaba) and [Riyadh to Amman](services/intercity-transfers/riyadh-to-amman). Arabic-speaking families can arrange everything on WhatsApp in Arabic."],
      },
      {
        h: "One transfer, or a car for several days",
        p: ["Most bookings are point-to-point transfers: airport to hotel, Amman to Petra, Petra to a Wadi Rum camp. You can also ask for a car for a full day or for a multi-day circuit, for example Amman, the Dead Sea, Petra, Wadi Rum and Aqaba over five days. Send the whole plan in one enquiry; the quotation sets out each day and what is included. Entry tickets, guides and hotels are not part of a transfer; we only arrange the car and driver."],
      },
      {
        h: "Choosing a car for Jordan's roads",
        p: ["Distances in Jordan are shorter than in Saudi Arabia, but the roads south of Amman include long desert stretches and steep, winding descents near Petra and the Dead Sea. Tell us the number of adults, children and suitcases. We suggest a sedan, an SUV or a larger van for the group and confirm the vehicle in the quotation. Ordinary cars stop at the Wadi Rum Visitor Centre or Rum village; inside the desert, camps use their own 4x4s."],
      },
    ],
    table: {
      h: "Main private routes in Jordan: road distance and driving time",
      head: ["Route (either direction)", "Road distance", "Driving time", "Source"],
      rows: [
        ["Queen Alia Airport to Amman", "About 34 km", "About 31 min", "Rome2Rio"],
        ["Amman to the Dead Sea", "About 51 km", "About 48 min", "Rome2Rio"],
        ["Amman to Petra", "About 229 km", "About 2 h 50 min", "Rome2Rio"],
        ["Amman to Wadi Rum", "About 321 km", "About 4 h 10 min", "Daytrip"],
        ["Amman to Aqaba", "About 331 km", "About 3 h 40 min", "Rome2Rio"],
        ["Aqaba to Petra", "About 126 km", "About 1 h 35 min", "Rome2Rio"],
        ["Aqaba to Wadi Rum Visitor Centre", "About 70 km", "About 1 h", "Rough Guides"],
        ["Petra to Wadi Rum", "About 113 km", "About 1 h 50 min", "Daytrip"],
        ["Dead Sea to Petra", "About 188 km", "About 3 h", "Jordan Tourism Board"],
      ],
    },
    checklist: { h: "Send this with your Jordan enquiry", items: ["Arrival flight or starting point, and dates", "Each stop: Amman, Dead Sea, Petra, Wadi Rum, Aqaba, with hotel or camp names", "Transfers only, or a car for full days", "Adults, children and suitcases", "Language you prefer to speak with the driver (Arabic or English)", "Whether you are coming from or going back to Saudi Arabia"] },
    faqs: [
      { q: "Can I book a private car with a driver inside Jordan?", a: "Yes. RideSaudi arranges private cars with drivers inside Jordan for airport transfers and routes between Amman, the Dead Sea, Petra, Wadi Rum and Aqaba. Each trip is quoted in writing first." },
      { q: "Can I hire a car and driver in Jordan for several days?", a: "You can request a car for full days or a multi-day circuit. Send the plan day by day and the quotation lists each day." },
      { q: "Do you include Petra or Wadi Rum tickets and guides?", a: "No. We arrange the car and driver only. Buy entry tickets and book guides or camps separately." },
      { q: "Can the same booking cover Saudi Arabia and Jordan?", a: "You can request a trip that starts in Saudi Arabia and continues inside Jordan. The border arrangement is set out in the quotation." },
    ],
  },
  ar: {
    nav: "سيارة مع سائق في الأردن",
    title: "سيارة خاصة مع سائق في الأردن: توصيل ومشاوير",
    description: "سيارة خاصة مع سائق داخل الأردن: التوصيل من مطار الملكة علياء ومطار العقبة، وعمّان والبتراء ووادي رم والبحر الميت والعقبة. اطلب عرض سعر عبر واتساب.",
    h1: "سيارة خاصة مع سائق في الأردن: المطارات والبتراء ووادي رم والبحر الميت",
    eyebrow: "الأردن · توصيل خاص",
    answer: "ترتّب RideSaudi سيارة خاصة مع سائق داخل الأردن لك ولمرافقيك فقط: من مطار الملكة علياء أو مطار العقبة، وبين عمّان والبحر الميت والبتراء ووادي رم والعقبة بالاتجاهين. وهي مناسبة للعائلات والزوار القادمين من السعودية والخليج ممن يريدون سيارة واحدة وخطة واحدة بدل الباصات وسيارات الأجرة. وتُسعَّر كل رحلة كتابيًا قبل أن تلتزم.",
    summary: "سيارة خاصة مع سائق داخل الأردن: توصيل المطارات والمشاوير بين عمّان والبحر الميت والبتراء ووادي رم والعقبة.",
    sections: [
      {
        h: "المشاوير التي يطلبها الزوار",
        p: ["الجولة المعروفة في الأردن تنزل من عمّان إلى البتراء ثم وادي رم والبحر الأحمر في العقبة، والبحر الميت قريب من عمّان. ولكل مرحلة صفحتها بالطريق والتوقيت وما تخبرنا به:"],
        list: [
          "الوصول: [التوصيل من مطار الملكة علياء](services/airport-transfers/queen-alia-airport) و[التوصيل من مطار العقبة](services/airport-transfers/aqaba-airport)",
          "من عمّان: [عمّان إلى البتراء](services/intercity-transfers/amman-to-petra)، [عمّان إلى البحر الميت](services/intercity-transfers/amman-to-dead-sea)، [عمّان إلى وادي رم](services/intercity-transfers/amman-to-wadi-rum)، [عمّان إلى العقبة](services/intercity-transfers/amman-to-aqaba)",
          "في الجنوب: [العقبة إلى البتراء](services/intercity-transfers/aqaba-to-petra)، [العقبة إلى وادي رم](services/intercity-transfers/aqaba-to-wadi-rum)، [البتراء إلى وادي رم](services/intercity-transfers/petra-to-wadi-rum)",
          "عبر البلاد: [البحر الميت إلى البتراء](services/intercity-transfers/dead-sea-to-petra)",
        ],
      },
      {
        h: "القادمون من السعودية",
        p: ["كثير من مسافرينا إلى الأردن يبدؤون من المملكة. بعضهم يطير من الرياض أو جدة إلى عمّان ويحتاج سيارة من مطار الملكة علياء، وبعضهم يدخل برًّا ويريد أن تكمل السيارة داخل الأردن. ومسارات الحدود في صفحة [من السعودية إلى الأردن](services/cross-border-transfers/jordan)، ومنها [تبوك إلى العقبة](services/intercity-transfers/tabuk-to-aqaba) و[الرياض إلى عمّان](services/intercity-transfers/riyadh-to-amman). ويمكن للعائلات ترتيب كل شيء عبر واتساب بالعربية."],
      },
      {
        h: "توصيلة واحدة أو سيارة لعدة أيام",
        p: ["معظم الحجوزات توصيل من نقطة إلى نقطة: من المطار إلى الفندق، أو من عمّان إلى البتراء، أو من البتراء إلى مخيم في وادي رم. ويمكنك أيضًا طلب سيارة ليوم كامل أو لجولة عدة أيام، مثل عمّان والبحر الميت والبتراء ووادي رم والعقبة خلال خمسة أيام. أرسل الخطة كاملة في طلب واحد، ويوضح عرض السعر كل يوم وما يشمله. ولا تدخل تذاكر الدخول والمرشدون والفنادق في التوصيل؛ نحن نرتب السيارة والسائق فقط."],
      },
      {
        h: "اختيار السيارة لطرق الأردن",
        p: ["المسافات في الأردن أقصر منها في السعودية، لكن الطرق جنوب عمّان فيها مقاطع صحراوية طويلة ونزول متعرج حاد قرب البتراء والبحر الميت. أخبرنا بعدد البالغين والأطفال والحقائب، ونقترح سيدان أو دفعًا رباعيًا أو فانًا أكبر بحسب المجموعة ونؤكد السيارة في عرض السعر. والسيارات العادية تتوقف عند مركز زوار وادي رم أو قرية رم، أما داخل الصحراء فتستخدم المخيمات سياراتها ذات الدفع الرباعي."],
      },
    ],
    table: {
      h: "أهم المشاوير الخاصة في الأردن: المسافة البرية ومدة القيادة",
      head: ["المسار (بالاتجاهين)", "المسافة البرية", "مدة القيادة", "المصدر"],
      rows: [
        ["مطار الملكة علياء إلى عمّان", "نحو 34 كم", "نحو 31 دقيقة", "روم تو ريو"],
        ["عمّان إلى البحر الميت", "نحو 51 كم", "نحو 48 دقيقة", "روم تو ريو"],
        ["عمّان إلى البتراء", "نحو 229 كم", "نحو ساعتين و50 دقيقة", "روم تو ريو"],
        ["عمّان إلى وادي رم", "نحو 321 كم", "نحو 4 ساعات و10 دقائق", "داي تريب"],
        ["عمّان إلى العقبة", "نحو 331 كم", "نحو 3 ساعات و40 دقيقة", "روم تو ريو"],
        ["العقبة إلى البتراء", "نحو 126 كم", "نحو ساعة و35 دقيقة", "روم تو ريو"],
        ["العقبة إلى مركز زوار وادي رم", "نحو 70 كم", "نحو ساعة", "رف غايدز"],
        ["البتراء إلى وادي رم", "نحو 113 كم", "نحو ساعة و50 دقيقة", "داي تريب"],
        ["البحر الميت إلى البتراء", "نحو 188 كم", "نحو 3 ساعات", "هيئة تنشيط السياحة الأردنية"],
      ],
    },
    checklist: { h: "ما ترسله مع طلبك في الأردن", items: ["رحلة الوصول أو نقطة البداية والتواريخ", "كل محطة: عمّان والبحر الميت والبتراء ووادي رم والعقبة مع أسماء الفنادق أو المخيمات", "توصيلات فقط أم سيارة لأيام كاملة", "عدد البالغين والأطفال والحقائب", "اللغة التي تفضلها مع السائق (العربية أو الإنجليزية)", "هل أنت قادم من السعودية أو عائد إليها"] },
    faqs: [
      { q: "هل يمكنني حجز سيارة خاصة مع سائق داخل الأردن؟", a: "نعم. ترتّب RideSaudi سيارات خاصة مع سائق داخل الأردن للتوصيل من المطارات وللمشاوير بين عمّان والبحر الميت والبتراء ووادي رم والعقبة، وتُسعَّر كل رحلة كتابيًا أولًا." },
      { q: "هل يمكن حجز سيارة مع سائق في الأردن لعدة أيام؟", a: "يمكنك طلب سيارة لأيام كاملة أو لجولة عدة أيام. أرسل الخطة يومًا بيوم، ويوضح عرض السعر كل يوم." },
      { q: "هل تشمل الرحلة تذاكر البتراء أو وادي رم والمرشدين؟", a: "لا. نرتب السيارة والسائق فقط، فاشترِ تذاكر الدخول واحجز المرشد أو المخيم بشكل منفصل." },
      { q: "هل يغطي حجز واحد السعودية والأردن معًا؟", a: "يمكنك طلب رحلة تبدأ في السعودية وتكمل داخل الأردن، ويوضح عرض السعر ترتيب العبور عند الحدود." },
    ],
  },
});

/* ═════════════════════════ Queen Alia International Airport (AMM) ═════════════════════════ */
const qaia = page({
  path: QAIA,
  parent: A,
  service: "airport",
  related: [JORDAN_HUB, AMMAN_PETRA, AMMAN_DEAD_SEA, AMMAN_WADI_RUM, AMMAN_AQABA, RIYADH_AMMAN],
  en: {
    nav: "Queen Alia Airport Transfer",
    title: "Queen Alia Airport Transfer (AMM): Private Car",
    description: "Private car with a driver from Queen Alia International Airport (AMM) to Amman, the Dead Sea, Petra, Wadi Rum or Aqaba. Send your flight number for a written quote.",
    h1: "Queen Alia Airport transfer: private car from AMM to Amman, Petra and the Dead Sea",
    eyebrow: "Airport transfer · Jordan · AMM",
    answer: "A Queen Alia Airport transfer is a pre-booked private car with a driver that meets you at Queen Alia International Airport (AMM) and takes your party to Amman, the Dead Sea, Petra, Wadi Rum or Aqaba, or brings you back for a flight. Rome2Rio puts the airport about 34 km and 31 minutes from Amman by road. RideSaudi quotes each transfer in writing from your flight details.",
    summary: "Private transfers from Queen Alia International Airport (AMM) to Amman, the Dead Sea, Petra, Wadi Rum and Aqaba.",
    sections: [
      {
        h: "Where Queen Alia is, and why it matters",
        p: ["Queen Alia sits south of Amman on the Airport Road, close to the Desert Highway that runs south to Petra and Aqaba. That position matters: if you are going straight to Petra or Wadi Rum, the car does not need to cross Amman at all. Rome2Rio gives about 34 km and 31 minutes to Amman, about 53 km and 56 minutes to the Dead Sea, and about 204 km and 2 hours 32 minutes to Petra."],
      },
      {
        h: "Arrivals: from the terminal to your hotel",
        p: ["Send the flight number and arrival time. Immigration, visa on arrival for eligible nationalities, the Jordan Pass check and baggage can take a while on busy evenings, so the pickup is planned around the landing time rather than a fixed clock. For Amman, give the area or hotel, for example Abdoun, Sweifieh, Shmeisani, Abdali or the 7th Circle hotels. Families flying in from Riyadh, Jeddah or Dammam often arrive late at night; tell us if the group includes small children or elderly travellers."],
      },
      {
        h: "Going straight on: Dead Sea, Petra, Wadi Rum or Aqaba",
        p: ["Many visitors skip Amman on the first day. The Dead Sea hotels are under an hour away; Petra is about two and a half hours; Wadi Rum and [Amman to Aqaba](services/intercity-transfers/amman-to-aqaba) are long first days after a flight. If you land in the afternoon and are heading for Wadi Rum, consider a night in Petra or Amman first so you reach the desert camp in daylight."],
      },
      {
        h: "Departures back to Queen Alia",
        p: ["For a flight out, tell us the departure time and where you are coming from. From central Amman the run is short; from the Dead Sea or Petra, plan the start time with plenty of margin for check-in. If you are flying back to Saudi Arabia, Arabic and English messages are both fine on WhatsApp."],
      },
    ],
    table: {
      h: "Distances from Queen Alia International Airport (AMM)",
      head: ["Destination", "Road distance", "Driving time", "Source"],
      rows: [
        ["Amman", "About 34 km", "About 31 min", "Rome2Rio"],
        ["Dead Sea", "About 53 km", "About 56 min", "Rome2Rio"],
        ["Petra (Wadi Musa)", "About 204 km", "About 2 h 32 min", "Rome2Rio"],
      ],
    },
    checklist: { h: "Send this with your Queen Alia transfer request", items: ["Flight number, date and landing or departure time", "Hotel or address in Amman, the Dead Sea, Petra, Wadi Rum or Aqaba", "Adults, children and suitcases", "One way, or return to the airport later", "Any stop on the way, such as Madaba or Mount Nebo"] },
    faqs: [
      { q: "How far is Queen Alia Airport from Amman?", a: "Rome2Rio gives about 34 km and about 31 minutes by road to Amman. Traffic in the city can add time." },
      { q: "Can I go from Queen Alia Airport straight to Petra?", a: "Yes. Rome2Rio puts Petra about 204 km and 2 hours 32 minutes from the airport, and the car does not need to go through Amman." },
      { q: "Will the driver wait if my flight lands late?", a: "Send your flight number; the pickup is planned around the actual landing. Waiting terms are stated in your quotation." },
      { q: "Can you take us from Queen Alia Airport to the Dead Sea hotels?", a: "Yes. Rome2Rio gives about 53 km and 56 minutes. Name the hotel and we quote the transfer." },
    ],
  },
  ar: {
    nav: "التوصيل من مطار الملكة علياء",
    title: "توصيل من مطار الملكة علياء بسيارة خاصة",
    description: "سيارة خاصة مع سائق من مطار الملكة علياء الدولي إلى عمّان أو البحر الميت أو البتراء أو وادي رم أو العقبة. أرسل رقم رحلتك واستلم عرض سعر مكتوبًا.",
    h1: "التوصيل من مطار الملكة علياء: سيارة خاصة إلى عمّان والبتراء والبحر الميت",
    eyebrow: "توصيل مطار · الأردن · مطار الملكة علياء",
    answer: "التوصيل من مطار الملكة علياء سيارة خاصة مع سائق محجوزة مسبقًا تستقبلك في مطار الملكة علياء الدولي وتنقل مجموعتك إلى عمّان أو البحر الميت أو البتراء أو وادي رم أو العقبة، أو تعيدك للحاق برحلتك. ويقدّر روم تو ريو المطار بنحو 34 كم و31 دقيقة عن عمّان. وتُسعِّر RideSaudi كل توصيل كتابيًا من بيانات رحلتك.",
    summary: "توصيل خاص من مطار الملكة علياء الدولي إلى عمّان والبحر الميت والبتراء ووادي رم والعقبة.",
    sections: [
      {
        h: "موقع مطار الملكة علياء ولماذا يهم",
        p: ["يقع مطار الملكة علياء جنوب عمّان على طريق المطار، قريبًا من الطريق الصحراوي المتجه جنوبًا إلى البتراء والعقبة. وهذا مهم: فإن كنت متجهًا مباشرة إلى البتراء أو وادي رم فلا حاجة لعبور عمّان أصلًا. ويذكر روم تو ريو نحو 34 كم و31 دقيقة إلى عمّان، ونحو 53 كم و56 دقيقة إلى البحر الميت، ونحو 204 كم وساعتين و32 دقيقة إلى البتراء."],
      },
      {
        h: "الوصول: من الصالة إلى فندقك",
        p: ["أرسل رقم الرحلة وموعد الهبوط. فالجوازات والتأشيرة عند الوصول للجنسيات المؤهلة وفحص الأردن باس والحقائب قد تأخذ وقتًا في المساءات المزدحمة، ولذلك يُخطط الاستقبال حول موعد الهبوط لا حول ساعة ثابتة. وفي عمّان حدد المنطقة أو الفندق، مثل عبدون أو الصويفية أو الشميساني أو العبدلي أو فنادق الدوار السابع. والعائلات القادمة من الرياض أو جدة أو الدمام تصل غالبًا في وقت متأخر من الليل؛ أخبرنا إن كان معكم أطفال صغار أو كبار سن."],
      },
      {
        h: "المتابعة مباشرة: البحر الميت أو البتراء أو وادي رم أو العقبة",
        p: ["كثير من الزوار لا يبيتون في عمّان أول يوم. ففنادق البحر الميت على بعد أقل من ساعة، والبتراء نحو ساعتين ونصف، أما وادي رم و[عمّان إلى العقبة](services/intercity-transfers/amman-to-aqaba) فيومان أولان طويلان بعد الطيران. وإن كان هبوطك عصرًا ووجهتك وادي رم ففكر في ليلة في البتراء أو عمّان أولًا لتصل إلى المخيم الصحراوي في النهار."],
      },
      {
        h: "المغادرة إلى مطار الملكة علياء",
        p: ["للحاق برحلة مغادرة أخبرنا بموعد الإقلاع ومن أين تنطلق. فمن وسط عمّان المشوار قصير، أما من البحر الميت أو البتراء فخطط لوقت الانطلاق بهامش واسع لإجراءات السفر. وإن كنت عائدًا إلى السعودية فالرسائل بالعربية أو الإنجليزية مقبولة عبر واتساب."],
      },
    ],
    table: {
      h: "المسافات من مطار الملكة علياء الدولي",
      head: ["الوجهة", "المسافة البرية", "مدة القيادة", "المصدر"],
      rows: [
        ["عمّان", "نحو 34 كم", "نحو 31 دقيقة", "روم تو ريو"],
        ["البحر الميت", "نحو 53 كم", "نحو 56 دقيقة", "روم تو ريو"],
        ["البتراء (وادي موسى)", "نحو 204 كم", "نحو ساعتين و32 دقيقة", "روم تو ريو"],
      ],
    },
    checklist: { h: "ما ترسله مع طلب التوصيل من مطار الملكة علياء", items: ["رقم الرحلة والتاريخ وموعد الهبوط أو الإقلاع", "الفندق أو العنوان في عمّان أو البحر الميت أو البتراء أو وادي رم أو العقبة", "عدد البالغين والأطفال والحقائب", "ذهاب فقط أم عودة إلى المطار لاحقًا", "أي توقف في الطريق مثل مادبا أو جبل نيبو"] },
    faqs: [
      { q: "كم يبعد مطار الملكة علياء عن عمّان؟", a: "يذكر روم تو ريو نحو 34 كم وقرابة 31 دقيقة بالسيارة إلى عمّان، وقد يضيف ازدحام المدينة وقتًا." },
      { q: "هل يمكنني الذهاب من مطار الملكة علياء مباشرة إلى البتراء؟", a: "نعم. يضع روم تو ريو البتراء على بعد نحو 204 كم وساعتين و32 دقيقة من المطار، ولا تحتاج السيارة إلى المرور بعمّان." },
      { q: "هل ينتظر السائق إذا تأخرت رحلتي؟", a: "أرسل رقم رحلتك ويُخطط الاستقبال حول الهبوط الفعلي، وتُذكر شروط الانتظار في عرض السعر." },
      { q: "هل توصلوننا من مطار الملكة علياء إلى فنادق البحر الميت؟", a: "نعم. يذكر روم تو ريو نحو 53 كم و56 دقيقة. اذكر اسم الفندق ونسعّر التوصيل." },
    ],
  },
});

/* ═════════════════════════ King Hussein International Airport, Aqaba (AQJ) ═════════════════════════ */
const aqj = page({
  path: AQJ,
  parent: A,
  service: "airport",
  related: [JORDAN_HUB, AQABA_WADI_RUM, AQABA_PETRA, HAQL_AQABA, TABUK_AQABA, NEOM_AQABA],
  en: {
    nav: "Aqaba Airport Transfer",
    title: "Aqaba Airport Transfer (AQJ): Private Car",
    description: "Private car with a driver from Aqaba's King Hussein International Airport (AQJ) to Aqaba hotels, Wadi Rum, Petra or across the border to Saudi Arabia. Get a quote.",
    h1: "Aqaba airport transfer: private car from AQJ to Aqaba, Wadi Rum and Petra",
    eyebrow: "Airport transfer · Jordan · AQJ",
    answer: "An Aqaba airport transfer is a pre-booked private car with a driver from King Hussein International Airport (AQJ) to your hotel in Aqaba, a Wadi Rum camp, Petra or across the border into Saudi Arabia, and back for your flight. Rome2Rio puts the airport about 10 km and 11 minutes from Aqaba. RideSaudi quotes each transfer in writing from your flight and destination.",
    summary: "Private transfers from King Hussein International Airport in Aqaba (AQJ) to Aqaba, Wadi Rum, Petra and Saudi Arabia.",
    sections: [
      {
        h: "A small airport close to the city",
        p: ["King Hussein International Airport lies just north of Aqaba, and Rome2Rio gives about 10 km and 11 minutes to the city. Hotel areas differ more than the distance suggests: the city centre and Ayla are close, while Tala Bay and the South Beach resorts are further down the coast towards the Saudi border. Name your hotel so the transfer is quoted correctly."],
      },
      {
        h: "From AQJ to Wadi Rum or Petra",
        p: ["Aqaba is the nearest airport to Wadi Rum and the southern approach to Petra. Rough Guides puts the Wadi Rum Visitor Centre about 70 km and an hour away, and Rome2Rio gives about 126 km and an hour and a half from Aqaba to Petra. Tell us your camp name for Wadi Rum: ordinary cars stop at the Visitor Centre or Rum village, where most camps collect their guests."],
      },
      {
        h: "From AQJ into Saudi Arabia",
        p: ["Aqaba's airport is also a gateway for the Saudi north-west. Engineers and visitors fly in and continue by road through the Al-Durra crossing to Haql, NEOM or Tabuk. Those trips are quoted as cross-border transfers: see [Haql to Aqaba](services/intercity-transfers/haql-to-aqaba), [NEOM to Aqaba](services/intercity-transfers/neom-to-aqaba) and [Tabuk to Aqaba](services/intercity-transfers/tabuk-to-aqaba). Check every passenger's right to enter Saudi Arabia before you fly."],
      },
      {
        h: "Flights out of Aqaba",
        p: ["For a departure, send the flight time and pickup point. From a Wadi Rum camp or from Petra the drive is long enough that the start time needs a margin; from an Aqaba hotel it is short. Tell us about bulky luggage such as dive gear. Coming down from the capital by road instead of flying? See [Amman to Aqaba](services/intercity-transfers/amman-to-aqaba)."],
      },
      {
        h: "Arriving on a low-cost or charter flight",
        p: ["Some flights into King Hussein International Airport are seasonal, low-cost or charter services that land in the evening or at night. With a pre-booked car the driver is planned around your landing, so you do not have to look for transport after a late arrival. Send the flight number rather than only the scheduled time, so a changed arrival is picked up."],
      },
    ],
    checklist: { h: "Send this with your Aqaba airport request", items: ["Flight number, date and time", "Hotel in Aqaba, camp in Wadi Rum, hotel in Petra, or Saudi destination", "Adults, children and suitcases, plus dive or sports gear", "One way or return to the airport", "For Saudi Arabia: each passenger's nationality and visa or residency"] },
    faqs: [
      { q: "How far is Aqaba airport from the city?", a: "Rome2Rio gives about 10 km and about 11 minutes from King Hussein International Airport to Aqaba." },
      { q: "Can I get a private car from Aqaba airport to Wadi Rum?", a: "Yes. Rough Guides puts the Wadi Rum Visitor Centre about 70 km away. Give your camp name; camps usually collect guests at the Visitor Centre or Rum village." },
      { q: "Can I go from Aqaba airport to Petra by private car?", a: "Yes. Rome2Rio gives about 126 km and 1 hour 35 minutes from Aqaba to Petra." },
      { q: "Can you drive me from Aqaba airport into Saudi Arabia?", a: "You can request a cross-border transfer to Haql, NEOM or Tabuk via the Al-Durra crossing. It is quoted with the border arrangement stated." },
    ],
  },
  ar: {
    nav: "التوصيل من مطار العقبة",
    title: "توصيل من مطار العقبة بسيارة خاصة",
    description: "سيارة خاصة مع سائق من مطار الملك الحسين الدولي في العقبة إلى فنادق العقبة أو وادي رم أو البتراء أو عبر الحدود إلى السعودية. اطلب عرض سعر.",
    h1: "التوصيل من مطار العقبة: سيارة خاصة إلى العقبة ووادي رم والبتراء",
    eyebrow: "توصيل مطار · الأردن · مطار العقبة",
    answer: "التوصيل من مطار العقبة سيارة خاصة مع سائق محجوزة مسبقًا من مطار الملك الحسين الدولي إلى فندقك في العقبة أو مخيم في وادي رم أو البتراء أو عبر الحدود إلى السعودية، والعودة للحاق برحلتك. ويقدّر روم تو ريو المطار بنحو 10 كم و11 دقيقة عن العقبة. وتُسعِّر RideSaudi كل توصيل كتابيًا من رحلتك ووجهتك.",
    summary: "توصيل خاص من مطار الملك الحسين الدولي في العقبة إلى العقبة ووادي رم والبتراء والسعودية.",
    sections: [
      {
        h: "مطار صغير قريب من المدينة",
        p: ["يقع مطار الملك الحسين الدولي شمال العقبة مباشرة، ويذكر روم تو ريو نحو 10 كم و11 دقيقة إلى المدينة. لكن مناطق الفنادق تختلف أكثر مما توحي به المسافة: فوسط المدينة وأيلة قريبان، أما خليج تالا ومنتجعات الشاطئ الجنوبي فأبعد على الساحل نحو الحدود السعودية. اذكر اسم فندقك ليُسعَّر التوصيل بدقة."],
      },
      {
        h: "من مطار العقبة إلى وادي رم أو البتراء",
        p: ["العقبة أقرب مطار إلى وادي رم والمدخل الجنوبي إلى البتراء. ويضع رف غايدز مركز زوار وادي رم على بعد نحو 70 كم وساعة تقريبًا، ويذكر روم تو ريو نحو 126 كم وساعة ونصف من العقبة إلى البتراء. أخبرنا باسم مخيمك في وادي رم؛ فالسيارات العادية تتوقف عند مركز الزوار أو قرية رم حيث تستقبل معظم المخيمات ضيوفها."],
      },
      {
        h: "من مطار العقبة إلى السعودية",
        p: ["مطار العقبة أيضًا بوابة لشمال غرب المملكة. فيصل إليه مهندسون وزوار ويكملون برًّا عبر منفذ الدرة إلى حقل أو نيوم أو تبوك. وتُسعَّر هذه الرحلات توصيلًا عبر الحدود: راجع [حقل إلى العقبة](services/intercity-transfers/haql-to-aqaba) و[نيوم إلى العقبة](services/intercity-transfers/neom-to-aqaba) و[تبوك إلى العقبة](services/intercity-transfers/tabuk-to-aqaba). وتحقق من أهلية كل راكب لدخول السعودية قبل السفر."],
      },
      {
        h: "المغادرة من مطار العقبة",
        p: ["للمغادرة أرسل موعد الرحلة ومكان الاستقبال. فمن مخيم في وادي رم أو من البتراء يحتاج وقت الانطلاق إلى هامش، أما من فندق في العقبة فالمشوار قصير. وأخبرنا عن الأمتعة الكبيرة مثل معدات الغوص. قادم من العاصمة برًّا بدل الطيران؟ راجع [عمّان إلى العقبة](services/intercity-transfers/amman-to-aqaba)."],
      },
      {
        h: "الوصول برحلة اقتصادية أو مستأجرة",
        p: ["بعض الرحلات إلى مطار الملك الحسين الدولي موسمية أو اقتصادية أو مستأجرة وتهبط مساءً أو ليلًا. ومع السيارة المحجوزة مسبقًا يُخطط السائق حول موعد هبوطك، فلا تحتاج إلى البحث عن وسيلة نقل بعد وصول متأخر. أرسل رقم الرحلة لا موعدها المجدول فقط، ليُتابَع أي تغيير في موعد الوصول."],
      },
    ],
    checklist: { h: "ما ترسله مع طلب التوصيل من مطار العقبة", items: ["رقم الرحلة والتاريخ والوقت", "الفندق في العقبة أو المخيم في وادي رم أو الفندق في البتراء أو الوجهة في السعودية", "عدد البالغين والأطفال والحقائب ومعدات الغوص أو الرياضة", "ذهاب فقط أم عودة إلى المطار", "للسعودية: جنسية كل راكب وتأشيرته أو إقامته"] },
    faqs: [
      { q: "كم يبعد مطار العقبة عن المدينة؟", a: "يذكر روم تو ريو نحو 10 كم وقرابة 11 دقيقة من مطار الملك الحسين الدولي إلى العقبة." },
      { q: "هل يمكنني حجز سيارة خاصة من مطار العقبة إلى وادي رم؟", a: "نعم. يضع رف غايدز مركز زوار وادي رم على بعد نحو 70 كم. اذكر اسم مخيمك، فالمخيمات تستقبل ضيوفها عادة عند مركز الزوار أو قرية رم." },
      { q: "هل يمكن الذهاب من مطار العقبة إلى البتراء بسيارة خاصة؟", a: "نعم. يذكر روم تو ريو نحو 126 كم وساعة و35 دقيقة من العقبة إلى البتراء." },
      { q: "هل توصلونني من مطار العقبة إلى السعودية؟", a: "يمكنك طلب توصيل عبر الحدود إلى حقل أو نيوم أو تبوك عبر منفذ الدرة، ويُسعَّر مع توضيح ترتيب العبور." },
    ],
  },
});

/* ═════════════════════════ Amman ⇄ Petra ═════════════════════════ */
const ammanPetra = page({
  path: AMMAN_PETRA,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, QAIA, PETRA_WADI_RUM, DEAD_SEA_PETRA, AQABA_PETRA, AMMAN_DEAD_SEA],
  en: {
    nav: "Amman to Petra",
    title: "Amman to Petra Private Transfer by Car",
    description: "Private car with a driver from Amman to Petra (Wadi Musa), or Petra to Amman: about 229 km by the Desert Highway, or the slower King's Highway. Get a written quote.",
    h1: "Amman to Petra by private car: Desert Highway or King's Highway",
    eyebrow: "Jordan · Amman ⇄ Petra",
    answer: "A private Amman to Petra transfer is a pre-booked car with a driver from your Amman hotel or Queen Alia Airport to Wadi Musa, the town at the Petra entrance, and back. Rome2Rio gives about 229 km and 2 hours 50 minutes by the Desert Highway. Slower scenic roads, the King's Highway and the Dead Sea Highway, can be chosen instead. RideSaudi quotes the trip in writing before you commit.",
    summary: "A private road transfer between Amman and Petra (Wadi Musa), by the Desert Highway or a scenic route.",
    sections: [
      {
        h: "Three roads to Petra",
        p: ["The quickest way is the Desert Highway south past Queen Alia Airport; Rome2Rio gives about 229 km and just under three hours. The King's Highway runs parallel to the west through Madaba, Karak and Shobak: slower and winding, it turns the drive into a day of stops. The Jordan Tourism Board describes a third choice, the Dead Sea Highway (Route 65), at about 251 km and 4 to 5 hours, which suits travellers who want to see the Dead Sea on the way. Tell us which one you want; each is quoted differently."],
      },
      {
        h: "Amman to Petra: day trip or overnight",
        p: ["A same-day return from Amman is possible but long: six hours on the road plus a visit inside Petra, which itself involves hours of walking from the Petra Visitors' Center through the Siq to the Treasury. Most families stay at least one night in Wadi Musa and visit early the next morning, when it is cooler and quieter. If you book a day trip, ask for the car to wait; waiting time is set out in the quotation."],
      },
      {
        h: "Petra to Amman: the return",
        p: ["The return usually starts at a Wadi Musa hotel and ends at an Amman address or at Queen Alia for a flight. Because the airport is south of Amman, a Petra to airport transfer is shorter than Petra to the city; give the flight time and we plan the start with a margin. Many travellers continue south instead, to [Petra to Wadi Rum](services/intercity-transfers/petra-to-wadi-rum) or to Aqaba."],
      },
      {
        h: "Little Petra and other stops",
        p: ["Little Petra (Siq al-Barid) lies a short drive north of Wadi Musa and is often added to the Petra day. On the King's Highway, Madaba, Mount Nebo, Karak castle and Shobak castle are the usual stops. List the stops you want in the enquiry so the day is planned and quoted once."],
      },
      {
        h: "Petra for visitors from Saudi Arabia",
        p: ["For travellers already in north-west Saudi Arabia, Petra is closer than many expect: from Tabuk or Aqaba it is a short continuation rather than a separate trip. Visitors flying from Riyadh or Jeddah usually land at Queen Alia and drive south. Either way, the Amman–Petra leg can be booked on its own or as part of a longer plan, in Arabic on WhatsApp if you prefer."],
      },
    ],
    checklist: { h: "Include this in your Amman–Petra enquiry", items: ["Direction, date and start time", "Amman hotel or Queen Alia flight, and Wadi Musa hotel", "Desert Highway, King's Highway or Dead Sea Highway", "Day trip with waiting, or one way", "Stops you want: Madaba, Mount Nebo, Karak, Shobak, Little Petra", "Adults, children and suitcases"] },
    faqs: [
      { q: "How long is the drive from Amman to Petra?", a: "Rome2Rio gives about 229 km and 2 hours 50 minutes by the Desert Highway. The King's Highway and the Dead Sea Highway take longer." },
      { q: "Can I do Amman to Petra and back in one day by private car?", a: "Yes, with the car waiting, but it is a long day: about six hours of driving plus several hours walking in Petra. Many people stay a night in Wadi Musa." },
      { q: "Can you pick us up from Queen Alia Airport and go straight to Petra?", a: "Yes. Rome2Rio puts Petra about 204 km and 2 hours 32 minutes from the airport, without going through Amman." },
      { q: "Can we take the King's Highway from Amman to Petra?", a: "Yes, ask for it in the enquiry. It is slower and winding, with stops such as Madaba, Karak and Shobak, and is quoted as a longer day." },
      { q: "Is Petra closer to Queen Alia Airport or to Amman city?", a: "To the airport: Rome2Rio gives about 204 km from Queen Alia against about 229 km from Amman, because the airport is south of the city." },
    ],
  },
  ar: {
    nav: "عمّان إلى البتراء",
    title: "توصيل من عمّان إلى البتراء بسيارة خاصة",
    description: "سيارة خاصة مع سائق من عمّان إلى البتراء (وادي موسى) أو من البتراء إلى عمّان: نحو 229 كم عبر الطريق الصحراوي أو طريق الملوك. اطلب عرض سعر.",
    h1: "من عمّان إلى البتراء بسيارة خاصة: الطريق الصحراوي أو طريق الملوك",
    eyebrow: "الأردن · عمّان ⇄ البتراء",
    answer: "التوصيل الخاص من عمّان إلى البتراء سيارة مع سائق محجوزة مسبقًا من فندقك في عمّان أو من مطار الملكة علياء إلى وادي موسى، البلدة عند مدخل البتراء، والعودة. ويذكر روم تو ريو نحو 229 كم وساعتين و50 دقيقة عبر الطريق الصحراوي، ويمكن اختيار طرق أبطأ وأجمل مثل طريق الملوك أو طريق البحر الميت. وتُسعِّر RideSaudi الرحلة كتابيًا قبل أن تلتزم.",
    summary: "توصيل بري خاص بين عمّان والبتراء (وادي موسى) عبر الطريق الصحراوي أو طريق سياحي.",
    sections: [
      {
        h: "ثلاثة طرق إلى البتراء",
        p: ["أسرع طريق هو الطريق الصحراوي جنوبًا مرورًا بمطار الملكة علياء، ويذكر روم تو ريو نحو 229 كم وأقل من ثلاث ساعات. وطريق الملوك يوازيه غربًا عبر مادبا والكرك والشوبك، وهو أبطأ ومتعرج ويجعل الرحلة يومًا من التوقفات. وتصف هيئة تنشيط السياحة الأردنية خيارًا ثالثًا هو طريق البحر الميت (الطريق 65) بنحو 251 كم ومن 4 إلى 5 ساعات، وهو مناسب لمن يريد رؤية البحر الميت في الطريق. أخبرنا بالطريق الذي تريده، فلكل منها تسعير مختلف."],
      },
      {
        h: "من عمّان إلى البتراء: رحلة يوم أم مبيت",
        p: ["العودة في اليوم نفسه من عمّان ممكنة لكنها طويلة: ست ساعات على الطريق إضافة إلى زيارة البتراء نفسها، وفيها ساعات من المشي من مركز زوار البتراء عبر السيق إلى الخزنة. ولذلك تبيت معظم العائلات ليلة على الأقل في وادي موسى وتزور في الصباح الباكر حين يكون الجو ألطف والمكان أهدأ. وإن حجزت رحلة يوم فاطلب أن تنتظر السيارة، وتُذكر مدة الانتظار في عرض السعر."],
      },
      {
        h: "من البتراء إلى عمّان: طريق العودة",
        p: ["تبدأ العودة عادة من فندق في وادي موسى وتنتهي في عنوان في عمّان أو في مطار الملكة علياء للحاق برحلة. ولأن المطار جنوب عمّان فالمشوار من البتراء إلى المطار أقصر منه إلى المدينة؛ أرسل موعد الرحلة ونخطط الانطلاق بهامش كافٍ. وكثير من المسافرين يكملون جنوبًا بدل العودة، إلى [البتراء إلى وادي رم](services/intercity-transfers/petra-to-wadi-rum) أو إلى العقبة."],
      },
      {
        h: "البتراء الصغيرة ومحطات أخرى",
        p: ["تقع البتراء الصغيرة (سيق البارد) على مسافة قصيرة شمال وادي موسى وتُضاف كثيرًا إلى يوم البتراء. وعلى طريق الملوك تكون المحطات المعتادة مادبا وجبل نيبو وقلعة الكرك وقلعة الشوبك. اذكر المحطات التي تريدها في الطلب ليُخطط اليوم ويُسعَّر مرة واحدة."],
      },
      {
        h: "البتراء لزوار السعودية",
        p: ["البتراء أقرب مما يظن كثير من المقيمين في شمال غرب السعودية: فمن تبوك أو العقبة تكون امتدادًا قصيرًا لا رحلة مستقلة. أما القادمون جوًّا من الرياض أو جدة فيهبطون عادة في مطار الملكة علياء ثم يتجهون جنوبًا. وفي الحالتين يمكن حجز مرحلة عمّان – البتراء وحدها أو ضمن خطة أطول، وبالعربية عبر واتساب إن فضّلت."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب عمّان – البتراء", items: ["الاتجاه والتاريخ ووقت الانطلاق", "الفندق في عمّان أو رحلة مطار الملكة علياء، والفندق في وادي موسى", "الطريق الصحراوي أو طريق الملوك أو طريق البحر الميت", "رحلة يوم مع انتظار أم ذهاب فقط", "المحطات: مادبا، جبل نيبو، الكرك، الشوبك، البتراء الصغيرة", "عدد البالغين والأطفال والحقائب"] },
    faqs: [
      { q: "كم ساعة من عمّان إلى البتراء بالسيارة؟", a: "يذكر روم تو ريو نحو 229 كم وساعتين و50 دقيقة عبر الطريق الصحراوي، ويستغرق طريق الملوك وطريق البحر الميت وقتًا أطول." },
      { q: "هل يمكن الذهاب من عمّان إلى البتراء والعودة في يوم واحد بسيارة خاصة؟", a: "نعم مع انتظار السيارة، لكنه يوم طويل: نحو ست ساعات قيادة وساعات من المشي في البتراء، ولذلك يبيت كثيرون ليلة في وادي موسى." },
      { q: "هل تستقبلوننا من مطار الملكة علياء وتذهبون مباشرة إلى البتراء؟", a: "نعم. يضع روم تو ريو البتراء على بعد نحو 204 كم وساعتين و32 دقيقة من المطار دون المرور بعمّان." },
      { q: "هل يمكن سلوك طريق الملوك من عمّان إلى البتراء؟", a: "نعم، اطلبه في الطلب. فهو أبطأ ومتعرج مع محطات مثل مادبا والكرك والشوبك، ويُسعَّر يومًا أطول." },
      { q: "هل البتراء أقرب إلى مطار الملكة علياء أم إلى مدينة عمّان؟", a: "إلى المطار: يذكر روم تو ريو نحو 204 كم من مطار الملكة علياء مقابل نحو 229 كم من عمّان، لأن المطار جنوب المدينة." },
    ],
  },
});

/* ═════════════════════════ Amman ⇄ Dead Sea ═════════════════════════ */
const ammanDeadSea = page({
  path: AMMAN_DEAD_SEA,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, QAIA, DEAD_SEA_PETRA, AMMAN_PETRA],
  en: {
    nav: "Amman to Dead Sea",
    title: "Amman to Dead Sea Private Transfer",
    description: "Private car with a driver from Amman or Queen Alia Airport to the Dead Sea hotels, and back: about 51 km, under an hour. Add Madaba or Mount Nebo. Get a quote.",
    h1: "Amman to the Dead Sea by private car, and back",
    eyebrow: "Jordan · Amman ⇄ Dead Sea",
    answer: "A private Amman to Dead Sea transfer is a pre-booked car with a driver from your Amman hotel to a Dead Sea resort or public beach, and back. Rome2Rio gives about 51 km and 48 minutes; from Queen Alia Airport it is about 53 km and 56 minutes. The road drops more than a kilometre in height to the lowest point on land. RideSaudi quotes the trip in writing first.",
    summary: "A short private transfer between Amman or Queen Alia Airport and the Dead Sea hotels, with optional stops.",
    sections: [
      {
        h: "A short drive down to the lowest point on land",
        p: ["The Dead Sea hotels cluster on the northern shore at Sweimeh, under an hour from Amman. The road descends steeply from the hills to the shore, which sits around 400 metres below sea level, so the temperature can rise noticeably on the way down. Rome2Rio gives about 51 km and 48 minutes from Amman and about 53 km and 56 minutes from Queen Alia Airport."],
      },
      {
        h: "Day trip from Amman, or a stay",
        p: ["Families often do the Dead Sea as a day out from Amman: a morning drive down, a few hours at a resort day pass or a public beach, and back before dark. Others stay one or two nights. For a day trip, tell us whether the car should wait or come back at a set time; waiting is stated in the quotation."],
      },
      {
        h: "Stops on the way: Madaba, Mount Nebo, Ma'in",
        p: ["The road from Amman can pass Madaba, known for its mosaic map, and Mount Nebo above the Jordan Valley. The Ma'in hot springs are a separate side trip into the hills. Add the stops you want to the enquiry so the day is planned once."],
      },
      {
        h: "The Baptism Site near the Dead Sea",
        p: ["A short drive north of the Dead Sea hotels lies Bethany Beyond the Jordan, the Baptism Site, listed by UNESCO as a World Heritage Site. Visitors often combine it with a Dead Sea day: the site is visited on a guided route from its own visitor centre, so ask for the car to wait there and add it to the plan."],
      },
      {
        h: "Amman Beach and the resort day passes",
        p: ["Not every Dead Sea visit needs a hotel booking. Amman Beach and other public beaches charge an entry fee and have showers, which matter after a float in the salty water; many resorts also sell day passes. Tell us where you plan to swim, because the public beaches and the resort strip are a few kilometres apart and the car waits or returns to the right gate."],
      },
      {
        h: "Dead Sea to Amman, the airport or Petra",
        p: ["Leaving the Dead Sea, most people head back to Amman or to Queen Alia for a flight. Others carry on south to Petra by the Dead Sea Highway: see [Dead Sea to Petra](services/intercity-transfers/dead-sea-to-petra)."],
      },
    ],
    checklist: { h: "Include this in your Amman–Dead Sea enquiry", items: ["Direction, date and time", "Amman hotel or flight, and the Dead Sea resort or beach", "Day trip with waiting, or one way", "Stops: Madaba, Mount Nebo, Ma'in hot springs", "Adults, children and bags"] },
    faqs: [
      { q: "How far is the Dead Sea from Amman by car?", a: "Rome2Rio gives about 51 km and 48 minutes from Amman to the Dead Sea." },
      { q: "Can I do a day trip from Amman to the Dead Sea with a private driver?", a: "Yes. Ask for the car to wait or return at a set time; the quotation states the waiting terms." },
      { q: "Can we stop at Madaba or Mount Nebo on the way to the Dead Sea?", a: "Yes, list the stops in your enquiry and they are planned into the day." },
      { q: "How far is Queen Alia Airport from the Dead Sea?", a: "Rome2Rio gives about 53 km and 56 minutes from the airport to the Dead Sea." },
      { q: "Is the Dead Sea worth a day trip from Amman?", a: "For most visitors, yes: it is under an hour each way, so a morning drive, a few hours of floating and a return before dark fit easily into one day." },
    ],
  },
  ar: {
    nav: "عمّان إلى البحر الميت",
    title: "توصيل من عمّان إلى البحر الميت بسيارة خاصة",
    description: "سيارة خاصة مع سائق من عمّان أو مطار الملكة علياء إلى فنادق البحر الميت والعودة: نحو 51 كم وأقل من ساعة، مع مادبا أو جبل نيبو. اطلب عرض سعر.",
    h1: "من عمّان إلى البحر الميت بسيارة خاصة والعودة",
    eyebrow: "الأردن · عمّان ⇄ البحر الميت",
    answer: "التوصيل الخاص من عمّان إلى البحر الميت سيارة مع سائق محجوزة مسبقًا من فندقك في عمّان إلى منتجع أو شاطئ عام على البحر الميت، والعودة. ويذكر روم تو ريو نحو 51 كم و48 دقيقة، ومن مطار الملكة علياء نحو 53 كم و56 دقيقة. وينحدر الطريق أكثر من كيلومتر إلى أخفض نقطة على اليابسة. وتُسعِّر RideSaudi الرحلة كتابيًا أولًا.",
    summary: "توصيل خاص قصير بين عمّان أو مطار الملكة علياء وفنادق البحر الميت مع محطات اختيارية.",
    sections: [
      {
        h: "مشوار قصير إلى أخفض نقطة على اليابسة",
        p: ["تتجمع فنادق البحر الميت على الشاطئ الشمالي في منطقة سويمة، على بعد أقل من ساعة من عمّان. وينحدر الطريق بشدة من التلال إلى الشاطئ الذي يقع نحو 400 متر تحت سطح البحر، فترتفع الحرارة بوضوح أثناء النزول. ويذكر روم تو ريو نحو 51 كم و48 دقيقة من عمّان، ونحو 53 كم و56 دقيقة من مطار الملكة علياء."],
      },
      {
        h: "رحلة يوم من عمّان أم إقامة",
        p: ["كثير من العائلات تقضي يومًا في البحر الميت انطلاقًا من عمّان: نزول صباحي وساعات في منتجع بتذكرة يومية أو شاطئ عام، ثم العودة قبل الغروب. وآخرون يقيمون ليلة أو ليلتين. وفي رحلة اليوم أخبرنا هل تنتظر السيارة أم تعود في وقت محدد، ويُذكر الانتظار في عرض السعر."],
      },
      {
        h: "محطات في الطريق: مادبا وجبل نيبو وماعين",
        p: ["يمكن أن يمر الطريق من عمّان بمادبا المعروفة بخريطتها الفسيفسائية، وبجبل نيبو المطل على وادي الأردن. أما حمامات ماعين فرحلة جانبية مستقلة في الجبال. أضف المحطات التي تريدها إلى الطلب ليُخطط اليوم مرة واحدة."],
      },
      {
        h: "موقع المغطس قرب البحر الميت",
        p: ["على مسافة قصيرة شمال فنادق البحر الميت يقع المغطس (بيت عنيا عبر الأردن)، المدرج على قائمة اليونسكو للتراث العالمي. وكثيرًا ما يُضم إلى يوم البحر الميت: إذ تُزار المنطقة بمسار مرافق ينطلق من مركز الزوار الخاص بها، فاطلب أن تنتظر السيارة هناك وأضفه إلى الخطة."],
      },
      {
        h: "شاطئ عمّان وتذاكر المنتجعات اليومية",
        p: ["ليست كل زيارة للبحر الميت بحاجة إلى حجز فندق. فشاطئ عمّان والشواطئ العامة الأخرى تتقاضى رسم دخول وفيها دشات، وهي مهمة بعد الطفو في الماء المالح، وكثير من المنتجعات تبيع تذاكر يومية. أخبرنا أين تنوي السباحة، لأن الشواطئ العامة وشريط المنتجعات تفصل بينها كيلومترات قليلة، فتنتظر السيارة أو تعود عند البوابة الصحيحة."],
      },
      {
        h: "من البحر الميت إلى عمّان أو المطار أو البتراء",
        p: ["عند مغادرة البحر الميت يعود معظم الناس إلى عمّان أو إلى مطار الملكة علياء للحاق برحلة، ويكمل آخرون جنوبًا إلى البتراء عبر طريق البحر الميت: راجع [البحر الميت إلى البتراء](services/intercity-transfers/dead-sea-to-petra)."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب عمّان – البحر الميت", items: ["الاتجاه والتاريخ والوقت", "الفندق في عمّان أو الرحلة، والمنتجع أو الشاطئ في البحر الميت", "رحلة يوم مع انتظار أم ذهاب فقط", "المحطات: مادبا، جبل نيبو، حمامات ماعين", "عدد البالغين والأطفال والحقائب"] },
    faqs: [
      { q: "كم المسافة من عمّان إلى البحر الميت بالسيارة؟", a: "يذكر روم تو ريو نحو 51 كم و48 دقيقة من عمّان إلى البحر الميت." },
      { q: "هل يمكنني قضاء يوم في البحر الميت من عمّان مع سائق خاص؟", a: "نعم. اطلب أن تنتظر السيارة أو تعود في وقت محدد، ويوضح عرض السعر شروط الانتظار." },
      { q: "هل يمكن التوقف في مادبا أو جبل نيبو في الطريق إلى البحر الميت؟", a: "نعم، اذكر المحطات في طلبك وتُدرج في خطة اليوم." },
      { q: "كم يبعد مطار الملكة علياء عن البحر الميت؟", a: "يذكر روم تو ريو نحو 53 كم و56 دقيقة من المطار إلى البحر الميت." },
      { q: "هل يستحق البحر الميت رحلة يوم من عمّان؟", a: "لمعظم الزوار نعم: فهو أقل من ساعة في كل اتجاه، فيتسع يوم واحد بسهولة لنزول صباحي وساعات من الطفو وعودة قبل الغروب." },
    ],
  },
});

/* ═════════════════════════ Amman ⇄ Wadi Rum ═════════════════════════ */
const ammanWadiRum = page({
  path: AMMAN_WADI_RUM,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, QAIA, AQABA_WADI_RUM, PETRA_WADI_RUM, AMMAN_PETRA],
  en: {
    nav: "Amman to Wadi Rum",
    title: "Amman to Wadi Rum Private Transfer by Car",
    description: "Private car with a driver from Amman or Queen Alia Airport to Wadi Rum, or back: about 321 km, roughly 4 hours, to the Visitor Centre or Rum village. Get a quote.",
    h1: "Amman to Wadi Rum by private car, to your camp's meeting point",
    eyebrow: "Jordan · Amman ⇄ Wadi Rum",
    answer: "A private Amman to Wadi Rum transfer is a pre-booked car with a driver from Amman or Queen Alia Airport down the Desert Highway to the Wadi Rum Visitor Centre or Rum village, where desert camps collect their guests, and back. Daytrip lists about 321 km and 4 hours 10 minutes door to door. It is a long drive, so many travellers break it at Petra. RideSaudi quotes the trip in writing.",
    summary: "A long private transfer between Amman or Queen Alia Airport and Wadi Rum's Visitor Centre or Rum village.",
    sections: [
      {
        h: "Almost the length of the country",
        p: ["Wadi Rum lies in the far south, closer to Aqaba than to Amman. The route follows the Desert Highway south past Queen Alia and Ma'an, then turns off towards Rum. Daytrip lists about 321 km and around 4 hours 10 minutes door to door; other planners give 4 to 5 hours with traffic. Starting at Queen Alia instead of central Amman saves the city traffic."],
      },
      {
        h: "Where the car stops in Wadi Rum",
        p: ["After four hours on the Desert Highway, the last stretch is the side road to Rum. The car's journey ends where the camp's begins: at the Visitor Centre or in Rum village, from where the camp's own 4x4 drives you into the sand. Coming from Amman, the risk is arriving after dark, when hand-overs are slower and the desert road is harder to enjoy; that is why we ask for the camp's contact and plan the start time back from your camp's latest check-in."],
      },
      {
        h: "The Desert Highway itself",
        p: ["Most of this trip is on Jordan's main north–south artery, shared with heavy trucks between Amman, Ma'an and Aqaba. It is a straight, open road with service stations along the way, so stops for prayer, coffee and fuel are easy to plan. Expect slower stretches through roadworks and near Ma'an; a door-to-door estimate of around four hours already allows for normal traffic, not for long stops."],
      },
      {
        h: "Two nights or one in the desert",
        p: ["Because the drive from Amman is long, one night in Wadi Rum can feel rushed: you arrive late afternoon and leave after breakfast. Many travellers book two nights so there is a full day for a jeep tour, sandboarding or a sunset viewpoint. Tell us both dates; the outbound and the return are quoted together, and the return pickup is timed for when the camp brings you out."],
      },
      {
        h: "Break the journey at Petra?",
        p: ["Because Petra is roughly on the way, many visitors go Amman to Petra on day one and [Petra to Wadi Rum](services/intercity-transfers/petra-to-wadi-rum) on day two, which turns one long drive into two easy ones. Tell us if you want it as one trip or two."],
      },
      {
        h: "Wadi Rum to Amman: heading back north",
        p: ["The return starts at the camp's meeting point, usually mid-morning after the camp brings you out of the desert, and ends in Amman or at Queen Alia. For an evening flight, plan the camp pickup early; we confirm the timing with you before the day."],
      },
    ],
    checklist: { h: "Include this in your Amman–Wadi Rum enquiry", items: ["Which way you are going, and the day", "Where in Amman you start, or your Queen Alia landing time", "Your camp, its phone number and latest check-in", "Straight through, or Petra overnight first", "Group size and suitcases (camps prefer small bags in the desert)"] },
    faqs: [
      { q: "How far is Wadi Rum from Amman by car?", a: "Daytrip lists about 321 km and around 4 hours 10 minutes door to door from Amman to Wadi Rum." },
      { q: "Can a normal car drive into Wadi Rum?", a: "Only to the Visitor Centre or Rum village. Inside the desert, licensed 4x4s from the camps take over." },
      { q: "Can you take us from Queen Alia Airport straight to Wadi Rum?", a: "Yes. The airport is on the way south, so the car avoids Amman. It is still about four hours, so plan to arrive in daylight." },
      { q: "Should we stop at Petra between Amman and Wadi Rum?", a: "Many travellers do, splitting the drive over two days. Ask for both legs in one enquiry." },
    ],
  },
  ar: {
    nav: "عمّان إلى وادي رم",
    title: "توصيل من عمّان إلى وادي رم بسيارة خاصة",
    description: "سيارة خاصة مع سائق من عمّان أو مطار الملكة علياء إلى وادي رم والعودة: نحو 321 كم وقرابة 4 ساعات إلى مركز الزوار أو قرية رم. اطلب عرض سعر.",
    h1: "من عمّان إلى وادي رم بسيارة خاصة حتى نقطة لقاء مخيمك",
    eyebrow: "الأردن · عمّان ⇄ وادي رم",
    answer: "التوصيل الخاص من عمّان إلى وادي رم سيارة مع سائق محجوزة مسبقًا من عمّان أو مطار الملكة علياء عبر الطريق الصحراوي إلى مركز زوار وادي رم أو قرية رم، حيث تستقبل المخيمات الصحراوية ضيوفها، والعودة. ويذكر داي تريب نحو 321 كم و4 ساعات و10 دقائق من الباب إلى الباب. وهي رحلة طويلة يقسمها كثيرون بالتوقف في البتراء. وتُسعِّر RideSaudi الرحلة كتابيًا.",
    summary: "توصيل خاص طويل بين عمّان أو مطار الملكة علياء ومركز زوار وادي رم أو قرية رم.",
    sections: [
      {
        h: "تقريبًا طول البلاد كلها",
        p: ["يقع وادي رم في أقصى الجنوب، وهو أقرب إلى العقبة منه إلى عمّان. ويتبع الطريق الطريق الصحراوي جنوبًا مرورًا بمطار الملكة علياء ومعان ثم ينعطف نحو رم. ويذكر داي تريب نحو 321 كم وقرابة 4 ساعات و10 دقائق من الباب إلى الباب، وتذكر مصادر أخرى من 4 إلى 5 ساعات مع الازدحام. والانطلاق من مطار الملكة علياء بدل وسط عمّان يوفر ازدحام المدينة."],
      },
      {
        h: "أين تتوقف السيارة في وادي رم",
        p: ["بعد أربع ساعات على الطريق الصحراوي يأتي الطريق الجانبي إلى رم. وتنتهي رحلة السيارة حيث تبدأ رحلة المخيم: عند مركز الزوار أو في قرية رم، ومن هناك تنقلك سيارة الدفع الرباعي التابعة للمخيم إلى الرمال. والخطر عند القدوم من عمّان هو الوصول بعد الغروب، حين يصبح التسليم أبطأ وطريق الصحراء أقل متعة؛ ولهذا نطلب رقم المخيم ونحسب وقت الانطلاق رجوعًا من آخر موعد استقبال لديه."],
      },
      {
        h: "الطريق الصحراوي نفسه",
        p: ["معظم هذه الرحلة على الشريان الرئيسي بين شمال الأردن وجنوبه، وتشاركه الشاحنات الثقيلة بين عمّان ومعان والعقبة. وهو طريق مستقيم مفتوح فيه محطات خدمة على امتداده، فيسهل التخطيط للتوقف للصلاة والقهوة والوقود. وتوقّع مقاطع أبطأ عند أعمال الطرق وقرب معان؛ وتقدير الأربع ساعات تقريبًا يشمل الازدحام العادي لا التوقفات الطويلة."],
      },
      {
        h: "ليلتان أم ليلة واحدة في الصحراء",
        p: ["لأن الطريق من عمّان طويل، فقد تبدو الليلة الواحدة في وادي رم مستعجلة: تصل آخر العصر وتغادر بعد الفطور. ولذلك يحجز كثير من المسافرين ليلتين ليبقى يوم كامل لجولة الدفع الرباعي أو التزلج على الرمال أو مشاهدة الغروب. أخبرنا بالتاريخين، فيُسعَّر الذهاب والعودة معًا ويُحدد موعد العودة بحسب وقت إخراج المخيم لك."],
      },
      {
        h: "هل تقسم الرحلة بالبتراء؟",
        p: ["لأن البتراء تقع تقريبًا على الطريق، يذهب كثير من الزوار من عمّان إلى البتراء في اليوم الأول ثم [البتراء إلى وادي رم](services/intercity-transfers/petra-to-wadi-rum) في اليوم الثاني، فتصبح الرحلة الطويلة رحلتين سهلتين. أخبرنا هل تريدها رحلة واحدة أم اثنتين."],
      },
      {
        h: "من وادي رم إلى عمّان: العودة شمالًا",
        p: ["تبدأ العودة من نقطة لقاء المخيم، عادة في منتصف الصباح بعد أن يخرجك المخيم من الصحراء، وتنتهي في عمّان أو مطار الملكة علياء. ولرحلة طيران مسائية خطط لاستلام مبكر من المخيم، ونؤكد التوقيت معك قبل اليوم."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب عمّان – وادي رم", items: ["وجهتك واليوم", "مكان انطلاقك في عمّان أو موعد هبوطك في مطار الملكة علياء", "مخيمك ورقم هاتفه وآخر موعد استقبال", "مباشرة أم مبيت في البتراء أولًا", "حجم المجموعة والحقائب (المخيمات تفضّل الحقائب الصغيرة في الصحراء)"] },
    faqs: [
      { q: "كم كيلو من عمّان إلى وادي رم بالسيارة؟", a: "يذكر داي تريب نحو 321 كم وقرابة 4 ساعات و10 دقائق من الباب إلى الباب من عمّان إلى وادي رم." },
      { q: "هل تستطيع السيارة العادية دخول وادي رم؟", a: "تصل فقط إلى مركز الزوار أو قرية رم، وداخل الصحراء تتولى سيارات الدفع الرباعي المرخصة التابعة للمخيمات النقل." },
      { q: "هل توصلوننا من مطار الملكة علياء مباشرة إلى وادي رم؟", a: "نعم. المطار على الطريق جنوبًا فتتجنب السيارة عمّان، لكنها تبقى نحو أربع ساعات، فخطط للوصول في النهار." },
      { q: "هل نتوقف في البتراء بين عمّان ووادي رم؟", a: "يفعل ذلك كثير من المسافرين فيقسمون الطريق على يومين. اطلب المرحلتين في طلب واحد." },
    ],
  },
});

/* ═════════════════════════ Amman ⇄ Aqaba ═════════════════════════ */
const ammanAqaba = page({
  path: AMMAN_AQABA,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, QAIA, AQJ, AQABA_PETRA, AQABA_WADI_RUM],
  en: {
    nav: "Amman to Aqaba",
    title: "Amman to Aqaba Private Car Transfer",
    description: "Private car with a driver from Amman to Aqaba on the Red Sea, or Aqaba to Amman: about 331 km by the Desert Highway, around 3 hours 40 minutes. Request a quote.",
    h1: "Amman to Aqaba by private car, down the Desert Highway",
    eyebrow: "Jordan · Amman ⇄ Aqaba",
    answer: "A private Amman to Aqaba transfer is a pre-booked car with a driver from Amman or Queen Alia Airport to Aqaba, Jordan's Red Sea city, and back. Rome2Rio gives about 331 km and 3 hours 40 minutes by the Desert Highway. Flights also link the two cities; the road wins for families with luggage or anyone stopping at Petra or Wadi Rum. RideSaudi quotes each trip in writing.",
    summary: "A private road transfer between Amman and Aqaba by the Desert Highway, with optional stops at Petra or Wadi Rum.",
    sections: [
      {
        h: "The Desert Highway end to end",
        p: ["Amman to Aqaba is the full length of the Desert Highway: south past Queen Alia and Ma'an, then down the escarpment to the Red Sea. Rome2Rio gives about 331 km and 3 hours 40 minutes. The last section drops steeply towards Aqaba; heavy trucks use the same road, so we never plan it as a race against a fixed time."],
      },
      {
        h: "Road or flight?",
        p: ["Short flights connect Amman and Aqaba, and for one person with hand luggage they are quicker. A private car makes sense for a family with suitcases, for a door-to-door trip from an Amman home to an Aqaba resort, or when you want to stop at Petra or Wadi Rum on the way, which turns the drive into part of the holiday."],
      },
      {
        h: "Aqaba to Amman",
        p: ["The northbound trip starts at an Aqaba hotel, Tala Bay or the port, and ends in Amman or at Queen Alia for a flight. If you are flying from Queen Alia, the airport is reached before Amman, which shortens the trip; give the flight time so the start includes a margin."],
      },
      {
        h: "Onward to Saudi Arabia",
        p: ["Aqaba is a few kilometres from the Saudi border. Some visitors drive Amman to Aqaba, spend a few days by the sea, then cross into Saudi Arabia at Al-Durra: see [Haql to Aqaba](services/intercity-transfers/haql-to-aqaba) and [Tabuk to Aqaba](services/intercity-transfers/tabuk-to-aqaba)."],
      },
      {
        h: "Families travelling from the Gulf",
        p: ["Many families who drive Amman to Aqaba are on a summer holiday from Saudi Arabia or the Gulf, with grandparents, small children and a lot of luggage. Tell us the ages and any needs, such as a child seat or extra stops for an elderly passenger; the drive is planned around them, and the vehicle we suggest is sized for the bags as well as the people."],
      },
      {
        h: "Aqaba for a few days",
        p: ["Aqaba, part of the Aqaba Special Economic Zone, has beaches, dive sites and the Ayla and Tala Bay developments, so many visitors stay several nights. If you will need the car again during the stay, for example a day at [Aqaba to Wadi Rum](services/intercity-transfers/aqaba-to-wadi-rum), add those dates to the same enquiry rather than booking each ride separately."],
      },
    ],
    checklist: { h: "Include this in your Amman–Aqaba enquiry", items: ["Direction, date and start time", "Amman address or Queen Alia flight, and Aqaba hotel", "Direct, or stops at Petra or Wadi Rum", "Adults, children and luggage", "Whether you continue into Saudi Arabia afterwards"] },
    faqs: [
      { q: "How long is the drive from Amman to Aqaba?", a: "Rome2Rio gives about 331 km and 3 hours 40 minutes by the Desert Highway, before stops." },
      { q: "Is it better to fly or drive from Amman to Aqaba?", a: "Flying is quicker for one person with little luggage. A private car suits families with bags and trips that stop at Petra or Wadi Rum." },
      { q: "Can we stop at Petra between Amman and Aqaba?", a: "Yes. Petra is near the route; ask for the stop and it is planned and quoted with the trip." },
      { q: "Can I book Aqaba to Queen Alia Airport for a flight?", a: "Yes. Give the departure time; the airport is south of Amman, so it is reached before the city." },
    ],
  },
  ar: {
    nav: "عمّان إلى العقبة",
    title: "توصيل من عمّان إلى العقبة بسيارة خاصة",
    description: "سيارة خاصة مع سائق من عمّان إلى العقبة على البحر الأحمر أو من العقبة إلى عمّان: نحو 331 كم عبر الطريق الصحراوي وقرابة 3 ساعات و40 دقيقة. اطلب عرض سعر.",
    h1: "من عمّان إلى العقبة بسيارة خاصة عبر الطريق الصحراوي",
    eyebrow: "الأردن · عمّان ⇄ العقبة",
    answer: "التوصيل الخاص من عمّان إلى العقبة سيارة مع سائق محجوزة مسبقًا من عمّان أو مطار الملكة علياء إلى العقبة، مدينة الأردن على البحر الأحمر، والعودة. ويذكر روم تو ريو نحو 331 كم و3 ساعات و40 دقيقة عبر الطريق الصحراوي. وهناك رحلات طيران بين المدينتين، لكن الطريق أنسب للعائلات مع الأمتعة ولمن يتوقف في البتراء أو وادي رم. وتُسعِّر RideSaudi كل رحلة كتابيًا.",
    summary: "توصيل بري خاص بين عمّان والعقبة عبر الطريق الصحراوي مع توقف اختياري في البتراء أو وادي رم.",
    sections: [
      {
        h: "الطريق الصحراوي من أوله إلى آخره",
        p: ["الرحلة من عمّان إلى العقبة هي الطريق الصحراوي بطوله: جنوبًا مرورًا بمطار الملكة علياء ومعان ثم نزولًا من المرتفعات إلى البحر الأحمر. ويذكر روم تو ريو نحو 331 كم و3 ساعات و40 دقيقة. والجزء الأخير ينحدر بشدة نحو العقبة وتسلكه الشاحنات الثقيلة أيضًا، ولذلك لا نخطط الرحلة سباقًا مع وقت ثابت."],
      },
      {
        h: "بالسيارة أم بالطائرة؟",
        p: ["هناك رحلات طيران قصيرة بين عمّان والعقبة، وهي أسرع لشخص واحد بحقيبة يد. أما السيارة الخاصة فأنسب لعائلة معها حقائب، أو لرحلة من باب منزل في عمّان إلى منتجع في العقبة، أو حين تريد التوقف في البتراء أو وادي رم في الطريق فتصبح الرحلة جزءًا من الإجازة."],
      },
      {
        h: "من العقبة إلى عمّان",
        p: ["تبدأ الرحلة شمالًا من فندق في العقبة أو خليج تالا أو الميناء، وتنتهي في عمّان أو في مطار الملكة علياء للحاق برحلة. وإن كانت رحلتك من مطار الملكة علياء فالمطار يأتي قبل عمّان فتقصر الرحلة؛ أرسل موعد الإقلاع ليشمل الانطلاق هامشًا كافيًا."],
      },
      {
        h: "المتابعة إلى السعودية",
        p: ["العقبة على بعد كيلومترات قليلة من الحدود السعودية. فبعض الزوار ينزلون من عمّان إلى العقبة ويقضون أيامًا على البحر ثم يعبرون إلى السعودية من منفذ الدرة: راجع [حقل إلى العقبة](services/intercity-transfers/haql-to-aqaba) و[تبوك إلى العقبة](services/intercity-transfers/tabuk-to-aqaba)."],
      },
      {
        h: "العائلات القادمة من الخليج",
        p: ["كثير من العائلات التي تنزل من عمّان إلى العقبة في إجازة صيفية من السعودية أو الخليج، ومعها الأجداد والأطفال الصغار وأمتعة كثيرة. أخبرنا بالأعمار وأي احتياجات، مثل مقعد طفل أو توقفات إضافية لكبار السن؛ فتُخطط الرحلة حولهم، وتُقترح سيارة تتسع للحقائب كما تتسع للركاب."],
      },
      {
        h: "العقبة لعدة أيام",
        p: ["العقبة منطقة اقتصادية خاصة فيها شواطئ ومواقع غوص ومشروعا أيلة وخليج تالا، ولذلك يقيم فيها كثير من الزوار عدة ليال. وإن احتجت السيارة مرة أخرى أثناء الإقامة، مثل يوم في [العقبة إلى وادي رم](services/intercity-transfers/aqaba-to-wadi-rum)، فأضف تلك التواريخ إلى الطلب نفسه بدل حجز كل مشوار منفصلًا."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب عمّان – العقبة", items: ["الاتجاه والتاريخ ووقت الانطلاق", "العنوان في عمّان أو رحلة مطار الملكة علياء، والفندق في العقبة", "مباشرة أم توقف في البتراء أو وادي رم", "عدد البالغين والأطفال والحقائب", "هل ستكمل إلى السعودية بعدها"] },
    faqs: [
      { q: "كم ساعة من عمّان إلى العقبة بالسيارة؟", a: "يذكر روم تو ريو نحو 331 كم و3 ساعات و40 دقيقة عبر الطريق الصحراوي قبل التوقفات." },
      { q: "هل الأفضل الطيران أم السيارة من عمّان إلى العقبة؟", a: "الطيران أسرع لشخص واحد بأمتعة قليلة، والسيارة الخاصة أنسب للعائلات مع الحقائب وللرحلات التي تتوقف في البتراء أو وادي رم." },
      { q: "هل يمكن التوقف في البتراء بين عمّان والعقبة؟", a: "نعم. البتراء قريبة من الطريق، فاطلب التوقف ويُخطط ويُسعَّر مع الرحلة." },
      { q: "هل يمكن حجز توصيل من العقبة إلى مطار الملكة علياء؟", a: "نعم. أرسل موعد الإقلاع، فالمطار جنوب عمّان ويُوصل إليه قبل المدينة." },
    ],
  },
});

/* ═════════════════════════ Aqaba ⇄ Petra ═════════════════════════ */
const aqabaPetra = page({
  path: AQABA_PETRA,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, AQJ, AMMAN_PETRA, PETRA_WADI_RUM, AQABA_WADI_RUM],
  en: {
    nav: "Aqaba to Petra",
    title: "Aqaba to Petra Private Transfer by Car",
    description: "Private car with a driver from Aqaba or its airport to Petra (Wadi Musa), or Petra to Aqaba: about 126 km, roughly 1 hour 35 minutes. Day trip or one way. Get a quote.",
    h1: "Aqaba to Petra by private car: day trip or one way",
    eyebrow: "Jordan · Aqaba ⇄ Petra",
    answer: "A private Aqaba to Petra transfer is a pre-booked car with a driver from an Aqaba hotel, the port or King Hussein International Airport to Wadi Musa at the Petra entrance, and back. Rome2Rio gives about 126 km and 1 hour 35 minutes, which makes a day trip from the Red Sea realistic. RideSaudi quotes the trip in writing, with waiting time stated for day trips.",
    summary: "A private road transfer between Aqaba and Petra (Wadi Musa), as a day trip or one way.",
    sections: [
      {
        h: "Up from the Red Sea to the Petra hills",
        p: ["From Aqaba the road climbs north on the Desert Highway, then turns west to Wadi Musa. Rome2Rio gives about 126 km and about 1 hour 35 minutes. Petra sits more than a thousand metres higher than Aqaba, so winter mornings can be cold at the site even when the coast is warm; tell the family to bring a layer."],
      },
      {
        h: "A day trip from Aqaba",
        p: ["With about an hour and a half each way, Aqaba is a good base for Petra. A typical day leaves early, gives five or six hours inside Petra and returns in the evening. Ask for the car to wait; waiting time is set out in the quotation. Petra tickets are bought separately at the Petra Visitors' Center, where the Siq trail begins."],
      },
      {
        h: "Petra to Aqaba, or on to Saudi Arabia",
        p: ["Travellers finishing a Jordan circuit often come down from Petra to Aqaba for the sea, or to the airport; if your trip started in the capital, the direct road is described on [Amman to Aqaba](services/intercity-transfers/amman-to-aqaba). Some continue across the border: Aqaba to the Al-Durra crossing is a short drive, then Haql, NEOM or Tabuk on the Saudi side."],
      },
      {
        h: "Cruise and port passengers",
        p: ["Cruise passengers docking in Aqaba often want Petra in a single day. Send the ship's arrival and all-aboard times; the plan works back from the all-aboard time with a margin, because missing the ship is not an option."],
      },
      {
        h: "Petra by Night and late returns",
        p: ["Petra by Night, a candle-lit walk to the Treasury, runs only on selected evenings. If you want to attend it from Aqaba, check the current schedule with the site first and tell us: the return then starts late at night, which changes the driver's day and the quotation. Staying the night in Wadi Musa is the simpler choice for most families."],
      },
      {
        h: "What a Petra day from Aqaba looks like",
        p: ["Leave Aqaba around seven, reach Wadi Musa before nine, and enter through the Visitors' Center while it is still cool. The Siq to the Treasury is the first hour; the Royal Tombs, the Colonnaded Street and, for the fit, the long climb to the Monastery fill the rest. Allow a late lunch in Wadi Musa and leave by mid-afternoon to be back by the sea before dark."],
      },
    ],
    checklist: { h: "Include this in your Aqaba–Petra enquiry", items: ["Direction and date", "Aqaba hotel, port (ship and all-aboard time) or airport flight", "Day trip with waiting, or one way", "Wadi Musa hotel if staying", "Adults, children and bags"] },
    faqs: [
      { q: "How far is Petra from Aqaba?", a: "Rome2Rio gives about 126 km and about 1 hour 35 minutes by road from Aqaba to Petra." },
      { q: "Can I visit Petra as a day trip from Aqaba by private car?", a: "Yes. Ask for the car to wait; most day trips allow five or six hours at Petra. Waiting time is stated in the quotation." },
      { q: "Can you pick up cruise passengers at Aqaba port for Petra?", a: "Yes. Send the ship's arrival and all-aboard times and the day is planned back from the all-aboard time." },
      { q: "Do you include Petra entry tickets?", a: "No. Tickets are bought at the Petra Visitors' Center. We arrange the car and driver only." },
      { q: "What time should we leave Aqaba for a Petra day trip?", a: "Around 7am, to reach Wadi Musa before 9am while it is cool, and leave Petra by mid-afternoon to be back before dark." },
    ],
  },
  ar: {
    nav: "العقبة إلى البتراء",
    title: "توصيل من العقبة إلى البتراء بسيارة خاصة",
    description: "سيارة خاصة مع سائق من العقبة أو مطارها إلى البتراء (وادي موسى) أو من البتراء إلى العقبة: نحو 126 كم وقرابة ساعة و35 دقيقة، رحلة يوم أو ذهاب فقط. اطلب عرض سعر.",
    h1: "من العقبة إلى البتراء بسيارة خاصة: رحلة يوم أو ذهاب فقط",
    eyebrow: "الأردن · العقبة ⇄ البتراء",
    answer: "التوصيل الخاص من العقبة إلى البتراء سيارة مع سائق محجوزة مسبقًا من فندق في العقبة أو الميناء أو مطار الملك الحسين الدولي إلى وادي موسى عند مدخل البتراء، والعودة. ويذكر روم تو ريو نحو 126 كم وساعة و35 دقيقة، مما يجعل رحلة اليوم من البحر الأحمر واقعية. وتُسعِّر RideSaudi الرحلة كتابيًا مع توضيح مدة الانتظار في رحلات اليوم.",
    summary: "توصيل بري خاص بين العقبة والبتراء (وادي موسى) رحلةَ يوم أو ذهابًا فقط.",
    sections: [
      {
        h: "صعودًا من البحر الأحمر إلى جبال البتراء",
        p: ["من العقبة يصعد الطريق شمالًا على الطريق الصحراوي ثم ينعطف غربًا إلى وادي موسى. ويذكر روم تو ريو نحو 126 كم وقرابة ساعة و35 دقيقة. وتقع البتراء أعلى من العقبة بأكثر من ألف متر، فقد تكون صباحات الشتاء باردة في الموقع ولو كان الساحل دافئًا؛ ذكّر العائلة بإحضار ملابس إضافية."],
      },
      {
        h: "رحلة يوم من العقبة",
        p: ["مع ساعة ونصف تقريبًا في كل اتجاه تصلح العقبة قاعدة لزيارة البتراء. فاليوم المعتاد يبدأ مبكرًا ويمنح خمس أو ست ساعات داخل البتراء ثم يعود مساءً. اطلب أن تنتظر السيارة، وتُذكر مدة الانتظار في عرض السعر. وتُشترى تذاكر البتراء بشكل منفصل في مركز زوار البتراء حيث يبدأ مسار السيق."],
      },
      {
        h: "من البتراء إلى العقبة أو إلى السعودية",
        p: ["كثير ممن ينهون جولتهم في الأردن ينزلون من البتراء إلى العقبة للبحر أو إلى المطار، وإن بدأت رحلتك من العاصمة فالطريق المباشر موضح في صفحة [عمّان إلى العقبة](services/intercity-transfers/amman-to-aqaba). ويكمل بعضهم عبر الحدود: فمن العقبة إلى منفذ الدرة مشوار قصير، ثم حقل أو نيوم أو تبوك في الجانب السعودي."],
      },
      {
        h: "ركاب الرحلات البحرية والميناء",
        p: ["ركاب السفن السياحية الراسية في العقبة يريدون غالبًا البتراء في يوم واحد. أرسل موعد وصول السفينة وموعد العودة إليها، ويُخطط اليوم رجوعًا من موعد العودة مع هامش كافٍ، لأن فوات السفينة ليس خيارًا."],
      },
      {
        h: "البتراء ليلًا والعودة المتأخرة",
        p: ["برنامج البتراء ليلًا، وهو مسير على ضوء الشموع إلى الخزنة، لا يُقام إلا في أمسيات محددة. فإن أردت حضوره انطلاقًا من العقبة فتحقق أولًا من الجدول الحالي لدى الموقع وأخبرنا، لأن العودة تبدأ حينها في وقت متأخر من الليل، وهذا يغيّر يوم السائق وعرض السعر. والمبيت في وادي موسى أسهل لمعظم العائلات."],
      },
      {
        h: "كيف يبدو يوم البتراء من العقبة",
        p: ["انطلق من العقبة نحو السابعة، فتصل إلى وادي موسى قبل التاسعة وتدخل من مركز الزوار والجو ما زال لطيفًا. يأخذ السيق حتى الخزنة الساعة الأولى، ثم المدافن الملكية وشارع الأعمدة، وللقادرين الصعود الطويل إلى الدير. اترك وقتًا لغداء متأخر في وادي موسى وانطلق منتصف العصر لتعود إلى البحر قبل الغروب."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب العقبة – البتراء", items: ["الاتجاه والتاريخ", "الفندق في العقبة أو الميناء (السفينة وموعد العودة إليها) أو رحلة المطار", "رحلة يوم مع انتظار أم ذهاب فقط", "الفندق في وادي موسى إن كنت ستبيت", "عدد البالغين والأطفال والحقائب"] },
    faqs: [
      { q: "كم كيلو من العقبة إلى البتراء؟", a: "يذكر روم تو ريو نحو 126 كم وقرابة ساعة و35 دقيقة بالسيارة من العقبة إلى البتراء." },
      { q: "هل يمكن زيارة البتراء في يوم واحد من العقبة بسيارة خاصة؟", a: "نعم. اطلب أن تنتظر السيارة، فمعظم رحلات اليوم تتيح خمس أو ست ساعات في البتراء، وتُذكر مدة الانتظار في عرض السعر." },
      { q: "هل تستقبلون ركاب السفن من ميناء العقبة إلى البتراء؟", a: "نعم. أرسل موعد وصول السفينة وموعد العودة إليها، ويُخطط اليوم بالرجوع من موعد العودة." },
      { q: "هل تشمل الرحلة تذاكر دخول البتراء؟", a: "لا. تُشترى التذاكر في مركز زوار البتراء، ونحن نرتب السيارة والسائق فقط." },
      { q: "متى ننطلق من العقبة في رحلة يوم إلى البتراء؟", a: "نحو السابعة صباحًا لتصل إلى وادي موسى قبل التاسعة والجو لطيف، ثم تغادر البتراء منتصف العصر لتعود قبل الغروب." },
    ],
  },
});

/* ═════════════════════════ Aqaba ⇄ Wadi Rum ═════════════════════════ */
const aqabaWadiRum = page({
  path: AQABA_WADI_RUM,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, AQJ, PETRA_WADI_RUM, AMMAN_WADI_RUM, AQABA_PETRA],
  en: {
    nav: "Aqaba to Wadi Rum",
    title: "Aqaba to Wadi Rum Private Transfer",
    description: "Private car with a driver from Aqaba or its airport to the Wadi Rum Visitor Centre or Rum village, and back: about 70 km, around an hour. Name your camp for a quote.",
    h1: "Aqaba to Wadi Rum by private car, to your desert camp's pickup point",
    eyebrow: "Jordan · Aqaba ⇄ Wadi Rum",
    answer: "A private Aqaba to Wadi Rum transfer is a pre-booked car with a driver from an Aqaba hotel, the port or King Hussein International Airport to the Wadi Rum Visitor Centre or Rum village, where desert camps meet their guests, and back. Rough Guides puts the Visitor Centre about 70 km and an hour north of Aqaba on Route 15. RideSaudi quotes the transfer in writing.",
    summary: "A short private transfer between Aqaba and Wadi Rum's Visitor Centre or Rum village for desert camp guests.",
    sections: [
      {
        h: "The closest city to Wadi Rum",
        p: ["Aqaba is the natural gateway to Wadi Rum. Rough Guides gives about 70 km and roughly an hour north on Route 15 to the Visitor Centre; Wikivoyage describes the turn-off about 40 km out of Aqaba, then a side road of about 21 km to the entrance. From King Hussein International Airport the trip is a little shorter, because the airport is on the north side of the city."],
      },
      {
        h: "Meeting your camp",
        p: ["Ordinary cars stop at the Visitor Centre or Rum village; inside the protected area only licensed 4x4s drive. Most camps collect guests at one of those two points if they know the time. Send your camp's name and contact with the enquiry, and the drop-off is planned for when the camp expects you. Arriving before dark makes the hand-over easier."],
      },
      {
        h: "Desert seasons and what they mean for the transfer",
        p: ["Wadi Rum is a different place in July and in January. Summer days are very hot, so arrivals in the late afternoon are more comfortable; winter days are pleasant but nights in the camps are cold, and darkness comes early, which brings the latest sensible arrival forward. Tell us the month you are travelling and we suggest a pickup time from Aqaba that fits the season."],
      },
      {
        h: "Rum village, the Visitor Centre and the Seven Pillars",
        p: ["Arriving by road, the first landmarks are the Visitor Centre at the entrance to the protected area and, a few kilometres further, Rum village beneath Jebel Rum. Near the Visitor Centre stands the rock formation known as the Seven Pillars of Wisdom, a common photo stop. Camps choose one meeting point or the other; if yours uses the village, the car continues past the Visitor Centre, so tell us which."],
      },
      {
        h: "Wadi Rum to Aqaba",
        p: ["After a night or two in the desert, the camp brings you out to the meeting point and the car takes you to an Aqaba hotel, the port or the airport. For a flight the same day, tell us the departure time so the camp and the car are timed together."],
      },
      {
        h: "A day trip or a night under the stars",
        p: ["Some visitors staying in Aqaba go to Wadi Rum for a day: a morning transfer, a jeep tour booked with a camp or at the Visitor Centre, and back in the evening. Others combine Wadi Rum with Petra: see [Petra to Wadi Rum](services/intercity-transfers/petra-to-wadi-rum)."],
      },
    ],
    checklist: { h: "Include this in your Aqaba–Wadi Rum enquiry", items: ["Direction, date and time", "Aqaba hotel, port or airport flight", "Camp name and contact, and its meeting point", "Day trip with waiting, or one way", "Adults, children and bags"] },
    faqs: [
      { q: "How far is Wadi Rum from Aqaba?", a: "Rough Guides gives about 70 km and roughly an hour from Aqaba to the Wadi Rum Visitor Centre on Route 15." },
      { q: "Will the car drive into the Wadi Rum desert to our camp?", a: "No. Ordinary cars stop at the Visitor Centre or Rum village; the camp collects you there with a licensed 4x4." },
      { q: "Can you collect us from Aqaba airport for Wadi Rum?", a: "Yes. Send the flight and camp name; the airport is on the north side of Aqaba, on the way to Wadi Rum." },
      { q: "Can we do Wadi Rum as a day trip from Aqaba?", a: "Yes. Book the jeep tour with a camp or at the Visitor Centre, and ask for the car to wait or return at a set time." },
      { q: "Is Wadi Rum closer to Aqaba or to Petra?", a: "To Aqaba: about 70 km to the Visitor Centre, against roughly 113 km from Petra. Aqaba is also the nearest airport." },
      { q: "Can the camp's 4x4 meet us in Aqaba instead?", a: "Some camps offer their own transfers; most meet guests at the Visitor Centre or Rum village. If your camp only meets there, book the Aqaba leg as a private car and send us the camp's contact." },
    ],
  },
  ar: {
    nav: "العقبة إلى وادي رم",
    title: "توصيل من العقبة إلى وادي رم بسيارة خاصة",
    description: "سيارة خاصة مع سائق من العقبة أو مطارها إلى مركز زوار وادي رم أو قرية رم والعودة: نحو 70 كم وقرابة ساعة. اذكر اسم مخيمك لعرض السعر.",
    h1: "من العقبة إلى وادي رم بسيارة خاصة حتى نقطة استقبال مخيمك",
    eyebrow: "الأردن · العقبة ⇄ وادي رم",
    answer: "التوصيل الخاص من العقبة إلى وادي رم سيارة مع سائق محجوزة مسبقًا من فندق في العقبة أو الميناء أو مطار الملك الحسين الدولي إلى مركز زوار وادي رم أو قرية رم حيث تستقبل المخيمات الصحراوية ضيوفها، والعودة. ويضع رف غايدز مركز الزوار على بعد نحو 70 كم وساعة شمال العقبة عبر الطريق 15. وتُسعِّر RideSaudi التوصيل كتابيًا.",
    summary: "توصيل خاص قصير بين العقبة ومركز زوار وادي رم أو قرية رم لضيوف المخيمات الصحراوية.",
    sections: [
      {
        h: "أقرب مدينة إلى وادي رم",
        p: ["العقبة هي البوابة الطبيعية لوادي رم. ويذكر رف غايدز نحو 70 كم وقرابة ساعة شمالًا عبر الطريق 15 إلى مركز الزوار، وتصف ويكي فوياج المنعطف على بعد نحو 40 كم من العقبة ثم طريقًا جانبيًا بطول نحو 21 كم إلى المدخل. ومن مطار الملك الحسين الدولي تكون الرحلة أقصر قليلًا لأن المطار في الطرف الشمالي من المدينة."],
      },
      {
        h: "لقاء المخيم",
        p: ["تتوقف السيارات العادية عند مركز الزوار أو قرية رم، أما داخل المحمية فلا تسير إلا سيارات الدفع الرباعي المرخصة. وتستقبل معظم المخيمات ضيوفها عند إحدى هاتين النقطتين إن عرفت الموعد. أرسل اسم مخيمك ورقم التواصل معه مع الطلب، ويُخطط النزول في الوقت الذي يتوقعك فيه المخيم، والوصول قبل الغروب يسهّل التسليم."],
      },
      {
        h: "مواسم الصحراء وأثرها في التوصيل",
        p: ["وادي رم في يوليو غيره في يناير. فأيام الصيف شديدة الحرارة، فيكون الوصول آخر العصر أريح؛ وأيام الشتاء لطيفة لكن ليالي المخيمات باردة والظلام يحل مبكرًا، فيتقدم آخر موعد معقول للوصول. أخبرنا بشهر سفرك ونقترح وقت انطلاق من العقبة يناسب الموسم."],
      },
      {
        h: "قرية رم ومركز الزوار وأعمدة الحكمة السبعة",
        p: ["عند القدوم بالسيارة يكون أول ما تراه مركز الزوار عند مدخل المحمية، ثم بعد بضعة كيلومترات قرية رم تحت جبل رم. وقرب مركز الزوار تقف التكوينات الصخرية المعروفة بأعمدة الحكمة السبعة، وهي محطة تصوير مألوفة. وتختار المخيمات إحدى نقطتي اللقاء؛ فإن كان مخيمك يستقبل في القرية تكمل السيارة بعد مركز الزوار، فأخبرنا بذلك."],
      },
      {
        h: "من وادي رم إلى العقبة",
        p: ["بعد ليلة أو ليلتين في الصحراء يخرجك المخيم إلى نقطة اللقاء وتنقلك السيارة إلى فندق في العقبة أو الميناء أو المطار. وإن كانت لديك رحلة طيران في اليوم نفسه فأخبرنا بموعد الإقلاع ليُنسق توقيت المخيم والسيارة معًا."],
      },
      {
        h: "رحلة يوم أم ليلة تحت النجوم",
        p: ["بعض المقيمين في العقبة يزورون وادي رم ليوم واحد: توصيل صباحي وجولة بسيارة دفع رباعي تُحجز مع مخيم أو في مركز الزوار ثم العودة مساءً. وآخرون يجمعون وادي رم مع البتراء: راجع [البتراء إلى وادي رم](services/intercity-transfers/petra-to-wadi-rum)."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب العقبة – وادي رم", items: ["الاتجاه والتاريخ والوقت", "الفندق في العقبة أو الميناء أو رحلة المطار", "اسم المخيم ورقم التواصل ونقطة اللقاء", "رحلة يوم مع انتظار أم ذهاب فقط", "عدد البالغين والأطفال والحقائب"] },
    faqs: [
      { q: "كم المسافة من العقبة إلى وادي رم؟", a: "يذكر رف غايدز نحو 70 كم وقرابة ساعة من العقبة إلى مركز زوار وادي رم عبر الطريق 15." },
      { q: "هل تدخل السيارة صحراء وادي رم حتى المخيم؟", a: "لا. تتوقف السيارات العادية عند مركز الزوار أو قرية رم، ويستقبلك المخيم هناك بسيارة دفع رباعي مرخصة." },
      { q: "هل تستقبلوننا من مطار العقبة إلى وادي رم؟", a: "نعم. أرسل رقم الرحلة واسم المخيم، فالمطار في الطرف الشمالي من العقبة على طريق وادي رم." },
      { q: "هل يمكن زيارة وادي رم في يوم واحد من العقبة؟", a: "نعم. احجز جولة الدفع الرباعي مع مخيم أو في مركز الزوار، واطلب أن تنتظر السيارة أو تعود في وقت محدد." },
      { q: "هل وادي رم أقرب إلى العقبة أم إلى البتراء؟", a: "إلى العقبة: نحو 70 كم حتى مركز الزوار مقابل نحو 113 كم من البتراء، والعقبة أيضًا أقرب مطار إليه." },
      { q: "هل يمكن أن تستقبلنا سيارة المخيم في العقبة بدلًا من ذلك؟", a: "بعض المخيمات تقدّم توصيلها الخاص، لكن معظمها يستقبل الضيوف عند مركز الزوار أو قرية رم. فإن كان مخيمك لا يستقبل إلا هناك فاحجز مرحلة العقبة بسيارة خاصة وأرسل لنا رقم المخيم." },
    ],
  },
});

/* ═════════════════════════ Petra ⇄ Wadi Rum ═════════════════════════ */
const petraWadiRum = page({
  path: PETRA_WADI_RUM,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, AMMAN_PETRA, AQABA_WADI_RUM, AMMAN_WADI_RUM, AQABA_PETRA],
  en: {
    nav: "Petra to Wadi Rum",
    title: "Petra to Wadi Rum Private Transfer by Car",
    description: "Private car with a driver from your Wadi Musa hotel to the Wadi Rum Visitor Centre or Rum village, or back: about 113 km, under 2 hours. Name your camp for a quote.",
    h1: "Petra to Wadi Rum by private car: hotel to desert camp meeting point",
    eyebrow: "Jordan · Petra ⇄ Wadi Rum",
    answer: "A private Petra to Wadi Rum transfer is a pre-booked car with a driver from your hotel in Wadi Musa, the town at Petra, to the Wadi Rum Visitor Centre or Rum village where camps collect their guests, and the reverse. Daytrip lists about 113 km and 1 hour 50 minutes. It is the most travelled leg of a Jordan circuit. RideSaudi quotes it in writing.",
    summary: "A private transfer between Wadi Musa (Petra) hotels and Wadi Rum's Visitor Centre or Rum village.",
    sections: [
      {
        h: "The middle leg of the classic Jordan route",
        p: ["Petra and Wadi Rum are the two highlights of southern Jordan, and most visitors see them back to back. Daytrip lists about 113 km and 1 hour 50 minutes from Petra; other planners give 100 to 110 km and 1.5 to 2 hours. The road leaves the Petra hills and joins the Desert Highway south before turning off to Rum."],
      },
      {
        h: "Timing the day around Petra and the camp",
        p: ["A common plan is a full day in Petra, a night in Wadi Musa, then a mid-morning departure so you reach the camp for lunch or an afternoon jeep tour. Squeezing in a second morning at Petra, for the Monastery climb for example, still works if you leave Wadi Musa by early afternoon. Your camp tells you whether it meets guests at the Visitor Centre or in Rum village; pass that on with the booking."],
      },
      {
        h: "Wadi Rum to Petra",
        p: ["In reverse, the camp brings you out of the desert in the morning and the car takes you up to your Wadi Musa hotel, often in time for an afternoon at Little Petra or an evening visit. Tell us the time the camp will have you at the meeting point."],
      },
      {
        h: "Your suitcases while you are in the desert",
        p: ["Camps work with 4x4s and tents, and big suitcases are awkward on the sand. If one car takes you from Petra to Rum and another collects you afterwards, everything goes with you into the camp; if you book both legs with us on consecutive days, ask in the enquiry whether the bags can stay with the vehicle overnight, and the quotation will say."],
      },
      {
        h: "Desert Highway or the back road",
        p: ["Drivers usually leave the Petra hills eastwards to join the Desert Highway, then run south to the Rum turn-off; it is the steadier road. A narrower road through the villages south of Wadi Musa is shorter on the map but slower in practice. We plan the route that suits the time of day, and either way you see the landscape change from Petra's sandstone mountains to the open red desert."],
      },
      {
        h: "After Wadi Rum",
        p: ["From Wadi Rum most travellers go to the Red Sea or fly home: see [Aqaba to Wadi Rum](services/intercity-transfers/aqaba-to-wadi-rum) for the Aqaba leg, or [Amman to Wadi Rum](services/intercity-transfers/amman-to-wadi-rum) if you are heading back north to Queen Alia."],
      },
    ],
    checklist: { h: "Include this in your Petra–Wadi Rum enquiry", items: ["Petra-to-camp or camp-to-Petra, and which morning", "Your Wadi Musa hotel name", "Camp phone number and where it meets guests", "Where you go after the desert: Aqaba, Amman or a flight", "How many travellers and how much luggage"] },
    faqs: [
      { q: "How far is Wadi Rum from Petra?", a: "Daytrip lists about 113 km and 1 hour 50 minutes; other sources give 100 to 110 km and 1.5 to 2 hours." },
      { q: "Can you take us from our Petra hotel to our Wadi Rum camp?", a: "To the camp's meeting point at the Visitor Centre or Rum village. The camp drives you into the desert by 4x4." },
      { q: "What time should we leave Petra for Wadi Rum?", a: "Most leave mid-morning to reach the camp for lunch. Leaving early afternoon still arrives in daylight." },
      { q: "Can we book Petra to Wadi Rum and then Wadi Rum to Aqaba together?", a: "Yes. Send both legs in one enquiry and they are quoted together." },
      { q: "Can we visit Little Petra on the way from Petra to Wadi Rum?", a: "Little Petra is north of Wadi Musa, the opposite direction, so it fits better the day before. Ask if you still want it; it is quoted as a detour." },
    ],
  },
  ar: {
    nav: "البتراء إلى وادي رم",
    title: "توصيل من البتراء إلى وادي رم بسيارة خاصة",
    description: "سيارة خاصة مع سائق من فندقك في وادي موسى إلى مركز زوار وادي رم أو قرية رم والعودة: نحو 113 كم وأقل من ساعتين. اذكر اسم مخيمك لعرض السعر.",
    h1: "من البتراء إلى وادي رم بسيارة خاصة: من الفندق إلى نقطة لقاء المخيم",
    eyebrow: "الأردن · البتراء ⇄ وادي رم",
    answer: "التوصيل الخاص من البتراء إلى وادي رم سيارة مع سائق محجوزة مسبقًا من فندقك في وادي موسى، البلدة عند البتراء، إلى مركز زوار وادي رم أو قرية رم حيث تستقبل المخيمات ضيوفها، والعكس. ويذكر داي تريب نحو 113 كم وساعة و50 دقيقة. وهي أكثر مراحل الجولة الأردنية طلبًا. وتُسعِّرها RideSaudi كتابيًا.",
    summary: "توصيل خاص بين فنادق وادي موسى (البتراء) ومركز زوار وادي رم أو قرية رم.",
    sections: [
      {
        h: "المرحلة الوسطى من الجولة الأردنية المعروفة",
        p: ["البتراء ووادي رم أبرز معالم جنوب الأردن، ومعظم الزوار يرونهما متتاليين. ويذكر داي تريب نحو 113 كم وساعة و50 دقيقة من البتراء، وتذكر مصادر أخرى من 100 إلى 110 كم ومن ساعة ونصف إلى ساعتين. ويغادر الطريق جبال البتراء وينضم إلى الطريق الصحراوي جنوبًا قبل أن ينعطف نحو رم."],
      },
      {
        h: "توقيت اليوم بين البتراء والمخيم",
        p: ["الخطة الشائعة يوم كامل في البتراء وليلة في وادي موسى ثم انطلاق في منتصف الصباح لتصل إلى المخيم وقت الغداء أو لجولة دفع رباعي بعد الظهر. وإن أردت صباحًا ثانيًا في البتراء، لصعود الدير مثلًا، فما زال ذلك ممكنًا إن غادرت وادي موسى بعد الظهر مبكرًا. ومخيمك هو من يحدد هل يستقبل ضيوفه عند مركز الزوار أم في قرية رم، فأرسل ذلك مع الحجز."],
      },
      {
        h: "من وادي رم إلى البتراء",
        p: ["في الاتجاه المعاكس يخرجك المخيم من الصحراء صباحًا وتنقلك السيارة إلى فندقك في وادي موسى، وكثيرًا ما يبقى وقت لزيارة البتراء الصغيرة بعد الظهر أو زيارة مسائية. أخبرنا بالوقت الذي سيوصلك فيه المخيم إلى نقطة اللقاء."],
      },
      {
        h: "حقائبك أثناء إقامتك في الصحراء",
        p: ["تعمل المخيمات بسيارات الدفع الرباعي والخيام، والحقائب الكبيرة مرهقة على الرمال. فإن أوصلتك سيارة من البتراء إلى رم وأخذتك سيارة أخرى بعد ذلك فكل أمتعتك تدخل معك إلى المخيم؛ وإن حجزت المرحلتين معنا في يومين متتاليين فاسأل في الطلب هل يمكن أن تبقى الحقائب في السيارة ليلًا، ويوضح عرض السعر ذلك."],
      },
      {
        h: "الطريق الصحراوي أم الطريق الداخلي",
        p: ["عادة يغادر السائقون جبال البتراء شرقًا للانضمام إلى الطريق الصحراوي ثم يتجهون جنوبًا إلى منعطف رم، وهو الطريق الأكثر انتظامًا. وهناك طريق أضيق عبر القرى جنوب وادي موسى أقصر على الخريطة لكنه أبطأ فعليًا. ونخطط الطريق المناسب لوقت اليوم، وفي الحالتين ترى المشهد يتحول من جبال البتراء الرملية إلى الصحراء الحمراء المفتوحة."],
      },
      {
        h: "بعد وادي رم",
        p: ["من وادي رم يتجه معظم المسافرين إلى البحر الأحمر أو يعودون جوًّا: راجع [العقبة إلى وادي رم](services/intercity-transfers/aqaba-to-wadi-rum) لمرحلة العقبة، أو [عمّان إلى وادي رم](services/intercity-transfers/amman-to-wadi-rum) إن كنت عائدًا شمالًا إلى مطار الملكة علياء."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب البتراء – وادي رم", items: ["من البتراء إلى المخيم أم العكس، وفي أي صباح", "اسم فندقك في وادي موسى", "رقم المخيم ومكان استقباله للضيوف", "وجهتك بعد الصحراء: العقبة أو عمّان أو رحلة طيران", "عدد المسافرين وكمية الأمتعة"] },
    faqs: [
      { q: "كم المسافة من البتراء إلى وادي رم؟", a: "يذكر داي تريب نحو 113 كم وساعة و50 دقيقة، وتذكر مصادر أخرى من 100 إلى 110 كم ومن ساعة ونصف إلى ساعتين." },
      { q: "هل توصلوننا من فندقنا في البتراء إلى مخيمنا في وادي رم؟", a: "حتى نقطة لقاء المخيم عند مركز الزوار أو قرية رم، ثم ينقلك المخيم إلى الصحراء بسيارة دفع رباعي." },
      { q: "متى ننطلق من البتراء إلى وادي رم؟", a: "ينطلق معظم المسافرين في منتصف الصباح ليصلوا إلى المخيم وقت الغداء، والانطلاق بعد الظهر مبكرًا يصل أيضًا في النهار." },
      { q: "هل يمكن حجز البتراء إلى وادي رم ثم وادي رم إلى العقبة معًا؟", a: "نعم. أرسل المرحلتين في طلب واحد وتُسعَّران معًا." },
      { q: "هل يمكن زيارة البتراء الصغيرة في الطريق من البتراء إلى وادي رم؟", a: "البتراء الصغيرة شمال وادي موسى أي في الاتجاه المعاكس، فتناسب اليوم السابق أكثر. وإن أردتها رغم ذلك فاطلبها وتُسعَّر انعطافًا إضافيًا." },
    ],
  },
});

/* ═════════════════════════ Dead Sea ⇄ Petra ═════════════════════════ */
const deadSeaPetra = page({
  path: DEAD_SEA_PETRA,
  parent: JORDAN_HUB,
  service: "intercity",
  related: [JORDAN_HUB, AMMAN_DEAD_SEA, AMMAN_PETRA, PETRA_WADI_RUM],
  en: {
    nav: "Dead Sea to Petra",
    title: "Dead Sea to Petra Private Transfer by Car",
    description: "Private car with a driver from your Dead Sea hotel to Petra (Wadi Musa), or Petra to the Dead Sea: about 188 km, around 3 hours, by the Dead Sea Highway. Get a quote.",
    h1: "Dead Sea to Petra by private car, along the Dead Sea Highway",
    eyebrow: "Jordan · Dead Sea ⇄ Petra",
    answer: "A private Dead Sea to Petra transfer is a pre-booked car with a driver from a Dead Sea resort to your hotel in Wadi Musa at Petra, and the reverse. The Jordan Tourism Board puts the Dead Sea about 188 km from Petra, around 3 hours by road. The usual way runs south along the Dead Sea shore, so there is no need to go back through Amman. RideSaudi quotes the trip in writing.",
    summary: "A private transfer between the Dead Sea resorts and Petra (Wadi Musa) without going back through Amman.",
    sections: [
      {
        h: "South along the shore instead of back through Amman",
        p: ["Travellers at the Dead Sea often assume Petra means returning to Amman first. It does not: the Dead Sea Highway (Route 65) follows the shore south, then climbs inland towards Petra. The Jordan Tourism Board gives about 188 km and around 3 hours; private transfer planners give 3 to 4 hours depending on stops. Another option climbs to the King's Highway and passes Karak."],
      },
      {
        h: "A day of two landscapes",
        p: ["The drive starts around 400 metres below sea level and ends in the Petra hills more than a kilometre higher. The shore road passes the southern Dead Sea and the potash works before turning uphill. Karak castle is a natural stop if you take the inland road; add it to the enquiry."],
      },
      {
        h: "Petra to the Dead Sea",
        p: ["The reverse works well after Petra and Wadi Rum: a slow end to the trip at a Dead Sea resort before the flight home from Queen Alia, which is about an hour from the Dead Sea. Give your resort name and the date of your flight so both legs are planned together."],
      },
      {
        h: "Which hotel on the Dead Sea",
        p: ["Most resorts are on the northern shore at Sweimeh; a few hotels and public beaches lie further south. The difference changes the length of the drive, so name the hotel in the enquiry."],
      },
      {
        h: "Wadi Mujib on the shore road",
        p: ["Halfway down the shore, the road crosses the mouth of Wadi Mujib, a deep canyon that drains into the Dead Sea and is a well-known stop for the view and, in the warmer months, for guided canyon walks booked locally. If you want to stop, say so in the enquiry; a long stop changes the day and is quoted with it."],
      },
      {
        h: "Leaving the Dead Sea: timing the climb",
        p: ["Check-out at the Dead Sea resorts is usually late morning. Leaving soon after means the climb to Petra happens in the early afternoon and you reach Wadi Musa with daylight left for a walk to the Treasury or a rest before an early start next day. In summer, the shore road is very hot at midday, so a morning departure is the comfortable choice."],
      },
    ],
    checklist: { h: "Include this in your Dead Sea–Petra enquiry", items: ["Direction, date and start time", "Dead Sea resort and Wadi Musa hotel", "Shore road, or inland via Karak", "Any onward flight from Queen Alia", "Adults, children and bags"] },
    faqs: [
      { q: "How far is Petra from the Dead Sea?", a: "The Jordan Tourism Board puts the Dead Sea about 188 km from Petra, around 3 hours by road." },
      { q: "Do we have to go back to Amman to get from the Dead Sea to Petra?", a: "No. The Dead Sea Highway runs south along the shore and then climbs towards Petra, so the car does not pass through Amman." },
      { q: "Can we stop at Karak castle between the Dead Sea and Petra?", a: "Yes, on the inland route. Ask for the stop and it is planned into the day." },
      { q: "Can you take us from Petra to the Dead Sea and then to Queen Alia Airport?", a: "Yes. Send both dates and the flight; the two transfers are quoted together." },
    ],
  },
  ar: {
    nav: "البحر الميت إلى البتراء",
    title: "توصيل من البحر الميت إلى البتراء بسيارة خاصة",
    description: "سيارة خاصة مع سائق من فندقك في البحر الميت إلى البتراء (وادي موسى) أو العكس: نحو 188 كم وقرابة 3 ساعات عبر طريق البحر الميت. اطلب عرض سعر.",
    h1: "من البحر الميت إلى البتراء بسيارة خاصة عبر طريق البحر الميت",
    eyebrow: "الأردن · البحر الميت ⇄ البتراء",
    answer: "التوصيل الخاص من البحر الميت إلى البتراء سيارة مع سائق محجوزة مسبقًا من منتجع على البحر الميت إلى فندقك في وادي موسى عند البتراء، والعكس. وتضع هيئة تنشيط السياحة الأردنية البحر الميت على بعد نحو 188 كم من البتراء وقرابة 3 ساعات بالسيارة. والطريق المعتاد يتجه جنوبًا على شاطئ البحر الميت دون الحاجة للعودة إلى عمّان. وتُسعِّر RideSaudi الرحلة كتابيًا.",
    summary: "توصيل خاص بين منتجعات البحر الميت والبتراء (وادي موسى) دون العودة إلى عمّان.",
    sections: [
      {
        h: "جنوبًا على الشاطئ بدل العودة إلى عمّان",
        p: ["يظن كثير من المقيمين في البحر الميت أن الذهاب إلى البتراء يعني العودة إلى عمّان أولًا، وهذا غير صحيح: فطريق البحر الميت (الطريق 65) يتبع الشاطئ جنوبًا ثم يصعد إلى الداخل نحو البتراء. وتذكر هيئة تنشيط السياحة الأردنية نحو 188 كم وقرابة 3 ساعات، ويذكر منظمو التوصيل الخاص من 3 إلى 4 ساعات بحسب التوقفات. وهناك خيار آخر يصعد إلى طريق الملوك ويمر بالكرك."],
      },
      {
        h: "يوم بمنظرين مختلفين",
        p: ["تبدأ الرحلة نحو 400 متر تحت سطح البحر وتنتهي في جبال البتراء على ارتفاع يزيد على كيلومتر. ويمر الطريق الساحلي بجنوب البحر الميت ومصانع البوتاس قبل أن يصعد. وقلعة الكرك محطة طبيعية إن سلكت الطريق الداخلي، فأضفها إلى الطلب."],
      },
      {
        h: "من البتراء إلى البحر الميت",
        p: ["الاتجاه المعاكس مناسب بعد البتراء ووادي رم: نهاية هادئة للرحلة في منتجع على البحر الميت قبل العودة جوًّا من مطار الملكة علياء الذي يبعد نحو ساعة عن البحر الميت. أرسل اسم المنتجع وتاريخ رحلتك لتُخطط المرحلتان معًا."],
      },
      {
        h: "أي فندق على البحر الميت",
        p: ["معظم المنتجعات على الشاطئ الشمالي في منطقة سويمة، وبعض الفنادق والشواطئ العامة أبعد جنوبًا. والفرق يغيّر طول الرحلة، فاذكر اسم الفندق في الطلب."],
      },
      {
        h: "وادي الموجب على الطريق الساحلي",
        p: ["في منتصف الطريق الساحلي يعبر الطريق مصب وادي الموجب، وهو أخدود عميق يصب في البحر الميت ومحطة معروفة للإطلالة، وفي الأشهر الدافئة لمسارات الوادي المرافقة التي تُحجز محليًا. إن أردت التوقف فاذكر ذلك في الطلب، فالتوقف الطويل يغيّر اليوم ويُسعَّر معه."],
      },
      {
        h: "مغادرة البحر الميت: توقيت الصعود",
        p: ["موعد المغادرة في منتجعات البحر الميت عادة قبل الظهر. والانطلاق بعده مباشرة يعني أن الصعود إلى البتراء يكون بعد الظهر مبكرًا، فتصل إلى وادي موسى ومعك ضوء نهار لمشي قصير إلى الخزنة أو لراحة قبل بداية مبكرة في اليوم التالي. وفي الصيف يكون الطريق الساحلي شديد الحرارة ظهرًا، فالانطلاق صباحًا هو الخيار المريح."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب البحر الميت – البتراء", items: ["الاتجاه والتاريخ ووقت الانطلاق", "المنتجع في البحر الميت والفندق في وادي موسى", "الطريق الساحلي أم الداخلي عبر الكرك", "أي رحلة طيران لاحقة من مطار الملكة علياء", "عدد البالغين والأطفال والحقائب"] },
    faqs: [
      { q: "كم المسافة من البحر الميت إلى البتراء؟", a: "تضع هيئة تنشيط السياحة الأردنية البحر الميت على بعد نحو 188 كم من البتراء وقرابة 3 ساعات بالسيارة." },
      { q: "هل يجب العودة إلى عمّان للذهاب من البحر الميت إلى البتراء؟", a: "لا. طريق البحر الميت يتجه جنوبًا على الشاطئ ثم يصعد نحو البتراء، فلا تمر السيارة بعمّان." },
      { q: "هل يمكن التوقف في قلعة الكرك بين البحر الميت والبتراء؟", a: "نعم على الطريق الداخلي. اطلب التوقف ويُدرج في خطة اليوم." },
      { q: "هل توصلوننا من البتراء إلى البحر الميت ثم إلى مطار الملكة علياء؟", a: "نعم. أرسل التاريخين ورقم الرحلة وتُسعَّر المرحلتان معًا." },
    ],
  },
});

/* ═════════════════════════ Haql ⇄ Aqaba (cross-border, own page from 2026-12-04) ═════════════════════════ */
const haqlAqaba = page({
  path: HAQL_AQABA,
  parent: XJ,
  service: "crossborder",
  related: [XJ, AQJ, NEOM_AQABA, TABUK_AQABA, JORDAN_HUB, AQABA_WADI_RUM],
  en: {
    nav: "Haql to Aqaba",
    title: "Haql to Aqaba Private Car via Al-Durra Border",
    description: "Private car with a driver from Haql to Aqaba, Jordan, or Aqaba to Haql, via the Al-Durra crossing: about 36 km of road plus border time. Request a written quote.",
    h1: "Haql to Aqaba by private car, across the Al-Durra border",
    eyebrow: "Cross-border · Haql ⇄ Aqaba",
    answer: "A private Haql to Aqaba transfer is a pre-booked car with a driver from Haql, the Saudi town at the top of the Gulf of Aqaba, to Aqaba in Jordan, and back, crossing at Al-Durra. Rome2Rio gives about 36 km and 30 minutes of driving; the border is what takes time. It is the shortest road between Saudi Arabia and Jordan. RideSaudi quotes each trip in writing.",
    summary: "The shortest Saudi–Jordan road: a private transfer between Haql and Aqaba through the Al-Durra crossing.",
    sections: [
      {
        h: "Two towns on one gulf",
        p: ["Haql and Aqaba face each other across the top of the Gulf of Aqaba. The coast road runs north from Haql to the Al-Durra crossing and on into Aqaba; Rome2Rio puts the driving at about 36 km and 30 minutes. Because the driving is so short, the border decides the length of the trip: plan it as a half-day at most, and never as something to squeeze before a flight."],
      },
      {
        h: "Haql to Aqaba: who travels",
        p: ["Residents of Haql and the surrounding coast cross for shopping, family visits and the hotels and beaches of Aqaba. Others are heading for Aqaba's King Hussein International Airport, or on to Wadi Rum and Petra. Give the Aqaba hotel, the airport flight or the next stop in Jordan, so the trip after the border is planned too."],
      },
      {
        h: "Aqaba to Haql: coming back",
        p: ["The southbound trip starts at an Aqaba hotel or the airport and ends at a Haql address or continues to NEOM or Tabuk. Each passenger needs the right to enter Saudi Arabia, so check visas and residency first. Groups and families should keep all passports in the car, not in the boot."],
      },
      {
        h: "Round trips and the same-day return",
        p: ["A same-day round trip from Haql is the request we see most often. It is possible, but two border passages in one day make the timing uncertain. Tell us both times you have in mind; the quotation states how the return and any waiting are handled."],
      },
      {
        h: "Shopping and family visits in Aqaba",
        p: ["For many Haql residents, Aqaba is the nearest big town: a shopping trip, a family visit or a meal by the sea. These short trips are where border timing matters most, because the border can take longer than the drive. Tell us the shops or address you need in Aqaba and how long you want there, and the quotation states the waiting before the return."],
      },
    ],
    checklist: { h: "Include this in your Haql–Aqaba enquiry", items: ["Direction, date and time", "Haql address and Aqaba hotel, airport flight or next stop", "One way or same-day round trip", "Each passenger's nationality and visa or residency", "Adults, children and bags"] },
    faqs: [
      { q: "How far is Aqaba from Haql by car?", a: "Rome2Rio gives about 36 km and 30 minutes of driving. Time at the Al-Durra crossing comes on top and varies." },
      { q: "Which border do you cross between Haql and Aqaba?", a: "Al-Durra, on the Gulf of Aqaba coast between the two towns. The quotation states how the crossing is handled." },
      { q: "Can I go from Haql to Aqaba and back on the same day?", a: "You can request it. Two border passages make the timing uncertain, so the quotation sets out the return and any waiting." },
      { q: "Can you take me from Haql to Aqaba airport?", a: "Yes. Send the flight time; the plan leaves a generous margin for the border." },
    ],
  },
  ar: {
    nav: "حقل إلى العقبة",
    title: "توصيل من حقل إلى العقبة عبر منفذ الدرة",
    description: "سيارة خاصة مع سائق من حقل إلى العقبة في الأردن أو من العقبة إلى حقل عبر منفذ الدرة: نحو 36 كم من الطريق إضافة إلى وقت المنفذ. اطلب عرض سعر.",
    h1: "من حقل إلى العقبة بسيارة خاصة عبر منفذ الدرة",
    eyebrow: "عبر الحدود · حقل ⇄ العقبة",
    answer: "التوصيل الخاص من حقل إلى العقبة سيارة مع سائق محجوزة مسبقًا من حقل، البلدة السعودية في رأس خليج العقبة، إلى العقبة في الأردن والعودة، عبر منفذ الدرة. ويذكر روم تو ريو نحو 36 كم و30 دقيقة قيادة، أما المنفذ فهو ما يأخذ الوقت. وهو أقصر طريق بين السعودية والأردن. وتُسعِّر RideSaudi كل رحلة كتابيًا.",
    summary: "أقصر طريق بين السعودية والأردن: توصيل خاص بين حقل والعقبة عبر منفذ الدرة.",
    sections: [
      {
        h: "بلدتان على خليج واحد",
        p: ["تتقابل حقل والعقبة في رأس خليج العقبة. ويتجه الطريق الساحلي شمالًا من حقل إلى منفذ الدرة ثم إلى العقبة، ويقدّر روم تو ريو القيادة بنحو 36 كم و30 دقيقة. ولأن القيادة قصيرة جدًّا فالمنفذ هو الذي يحدد طول الرحلة: خطط لها نصف يوم على الأكثر، ولا تحشرها قبل رحلة طيران."],
      },
      {
        h: "من حقل إلى العقبة: من يسافر",
        p: ["يعبر سكان حقل والساحل المحيط للتسوق وزيارة الأقارب وفنادق العقبة وشواطئها. وآخرون متجهون إلى مطار الملك الحسين الدولي في العقبة أو إلى وادي رم والبتراء. اذكر الفندق في العقبة أو رحلة المطار أو المحطة التالية في الأردن ليُخطط ما بعد المنفذ أيضًا."],
      },
      {
        h: "من العقبة إلى حقل: العودة",
        p: ["تبدأ رحلة الجنوب من فندق في العقبة أو من المطار وتنتهي في عنوان في حقل أو تكمل إلى نيوم أو تبوك. ويحتاج كل راكب إلى ما يخوّله دخول السعودية، فتحقق من التأشيرات والإقامات أولًا. واحتفظوا بكل الجوازات داخل السيارة لا في الصندوق."],
      },
      {
        h: "الذهاب والعودة في اليوم نفسه",
        p: ["الذهاب والعودة من حقل في اليوم نفسه أكثر طلب يصلنا على هذا الطريق. وهو ممكن، لكن عبور المنفذ مرتين في يوم واحد يجعل التوقيت غير مضمون. أخبرنا بالوقتين اللذين تفكر فيهما، ويوضح عرض السعر طريقة التعامل مع العودة وأي انتظار."],
      },
      {
        h: "التسوق وزيارة الأهل في العقبة",
        p: ["العقبة لكثير من سكان حقل أقرب مدينة كبيرة: رحلة تسوق أو زيارة عائلية أو وجبة على البحر. وفي هذه الرحلات القصيرة يكون توقيت المنفذ أهم شيء، لأن المنفذ قد يستغرق أكثر من القيادة. أخبرنا بالمحلات أو العنوان الذي تقصده في العقبة وكم تريد البقاء، ويوضح عرض السعر مدة الانتظار قبل العودة."],
      },
    ],
    checklist: { h: "ما تضيفه إلى طلب حقل – العقبة", items: ["الاتجاه والتاريخ والوقت", "العنوان في حقل والفندق في العقبة أو رحلة المطار أو المحطة التالية", "ذهاب فقط أم ذهاب وعودة في اليوم نفسه", "جنسية كل راكب وتأشيرته أو إقامته", "عدد البالغين والأطفال والحقائب"] },
    faqs: [
      { q: "كم كيلو من حقل إلى العقبة بالسيارة؟", a: "يذكر روم تو ريو نحو 36 كم و30 دقيقة قيادة، ويضاف إليها وقت منفذ الدرة الذي يتفاوت." },
      { q: "ما المنفذ بين حقل والعقبة؟", a: "منفذ الدرة على ساحل خليج العقبة بين البلدتين، ويوضح عرض السعر طريقة العبور." },
      { q: "هل يمكن الذهاب من حقل إلى العقبة والعودة في اليوم نفسه؟", a: "يمكنك طلب ذلك. عبور المنفذ مرتين يجعل التوقيت غير مضمون، فيوضح عرض السعر العودة وأي انتظار." },
      { q: "هل توصلونني من حقل إلى مطار العقبة؟", a: "نعم. أرسل موعد الرحلة، ويترك التخطيط هامشًا واسعًا للمنفذ." },
    ],
  },
});

export const jordanDomesticPages: ServicePage[] = [hub, qaia, aqj, ammanPetra, ammanDeadSea, ammanWadiRum, ammanAqaba, aqabaPetra, aqabaWadiRum, petraWadiRum, deadSeaPetra, haqlAqaba];

/** Pages that serve Jordan only (schema areaServed = Jordan). Haql–Aqaba is cross-border (both countries). */
export const JORDAN_ONLY_PATHS = new Set(jordanDomesticPages.filter((p) => p.path !== HAQL_AQABA).map((p) => p.path));

/** Links into the new pages from existing ones, and wording updates now that trips inside Jordan are offered. */
export function applyJordanDomestic(pages: ServicePage[]) {
  const get = (path: string) => {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`jordan-domestic: unknown page ${path}`);
    return p;
  };
  const swap = (path: string, l: Locale, from: string, to: string) => {
    const c = get(path).copy[l];
    const s = JSON.stringify(c);
    if (!s.includes(JSON.stringify(from).slice(1, -1))) throw new Error(`jordan-domestic: text not found on ${path}/${l}: ${from.slice(0, 50)}`);
    get(path).copy[l] = JSON.parse(s.split(JSON.stringify(from).slice(1, -1)).join(JSON.stringify(to).slice(1, -1)));
  };

  // Cross-border Jordan page: the "inside Jordan only?" FAQ now says yes and links the new hub.
  swap(XJ, "en", "Not at the moment. RideSaudi quotes journeys that start or end in Saudi Arabia. A stop in Jordan, such as Petra on the way to Amman, can be requested as part of a cross-border trip.",
    "Yes. Trips inside Jordan, such as Queen Alia Airport transfers and Amman to Petra, the Dead Sea or Wadi Rum, are quoted separately; see the private car with driver in Jordan page.");
  swap(XJ, "ar", "ليس حاليًا. تُسعِّر RideSaudi الرحلات التي تبدأ أو تنتهي في السعودية. ويمكن طلب توقف داخل الأردن، مثل البتراء في الطريق إلى عمّان، ضمن رحلة عبر الحدود.",
    "نعم. تُسعَّر الرحلات داخل الأردن، مثل التوصيل من مطار الملكة علياء ومن عمّان إلى البتراء أو البحر الميت أو وادي رم، بشكل منفصل؛ راجع صفحة السيارة الخاصة مع سائق في الأردن.");
  // Tabuk–Aqaba used to say domestic rides were not quoted.
  swap(TABUK_AQABA, "en", "; we do not quote separate rides that start and end inside Jordan.", "; trips inside Jordan can also be booked on their own, for example [Aqaba to Wadi Rum](services/intercity-transfers/aqaba-to-wadi-rum) and [Aqaba to Petra](services/intercity-transfers/aqaba-to-petra).");
  swap(TABUK_AQABA, "ar", "؛ ولا نسعّر مشاوير منفصلة تبدأ وتنتهي داخل الأردن.", "؛ ويمكن أيضًا حجز مشاوير داخل الأردن وحدها، مثل [العقبة إلى وادي رم](services/intercity-transfers/aqaba-to-wadi-rum) و[العقبة إلى البتراء](services/intercity-transfers/aqaba-to-petra).");
  // NEOM–Aqaba: Haql now has its own page, so NEOM stops targeting Haql in its title, H1 and description.
  const neom = get(NEOM_AQABA);
  neom.copy.en.title = "NEOM to Aqaba Private Transfer via Al-Durra";
  neom.copy.en.h1 = "NEOM to Aqaba by private car, via the Al-Durra crossing";
  neom.copy.en.nav = "NEOM to Aqaba";
  neom.copy.en.description = "Private car with a driver from NEOM sites such as Sharma, Gayal, Magna or Oxagon to Aqaba, Jordan, and back, via the Al-Durra crossing. Request a quotation.";
  neom.copy.ar.title = "توصيل خاص من نيوم إلى العقبة عبر منفذ الدرة";
  neom.copy.ar.h1 = "من نيوم إلى العقبة بسيارة خاصة عبر منفذ الدرة";
  neom.copy.ar.description = "سيارة خاصة بسائق من مواقع نيوم مثل شرما وقيال ومقنا وأوكساجون إلى العقبة في الأردن والعودة، عبر منفذ الدرة. اطلب عرض سعر.";
  for (const l of ["en", "ar"] as Locale[]) {
    const s = neom.copy[l].sections.find((x) => x.h === (l === "en" ? "Passing Haql on the way" : "المرور بحقل في الطريق"))!;
    s.p.push(l === "en" ? "Starting in Haql itself? See [Haql to Aqaba](services/intercity-transfers/haql-to-aqaba)." : "تبدأ من حقل نفسها؟ راجع [حقل إلى العقبة](services/intercity-transfers/haql-to-aqaba).");
  }
  neom.related.push(HAQL_AQABA);

  // Cross-border Jordan page and hub lists: add Haql–Aqaba and the inside-Jordan hub.
  for (const l of ["en", "ar"] as Locale[]) {
    const s = get(XJ).copy[l].sections[2];
    s.p.push(l === "en"
      ? "From Haql, the shortest crossing of all is on [Haql to Aqaba](services/intercity-transfers/haql-to-aqaba). Once in Jordan, the same booking can continue inside the country: see [private car with driver in Jordan](services/tourism-transport/jordan)."
      : "ومن حقل أقصر عبور على الإطلاق في صفحة [حقل إلى العقبة](services/intercity-transfers/haql-to-aqaba). وبعد دخول الأردن يمكن أن يكمل الحجز داخل البلاد: راجع [سيارة خاصة مع سائق في الأردن](services/tourism-transport/jordan).");
  }
  get(XJ).related.push(HAQL_AQABA, JORDAN_HUB);
  const xhub = get(X);
  for (const l of ["en", "ar"] as Locale[]) {
    const list = xhub.copy[l].sections.find((s) => s.list?.some((i) => i.includes("services/intercity-transfers/tabuk-to-amman")))?.list;
    if (!list) throw new Error("jordan-domestic: cross-border hub Jordan list missing");
    const i = list.findIndex((x) => x.includes("tabuk-to-amman"));
    list[i] += l === "en" ? ", [Haql to Aqaba](services/intercity-transfers/haql-to-aqaba)" : "، [حقل إلى العقبة](services/intercity-transfers/haql-to-aqaba)";
  }
  xhub.related.push(HAQL_AQABA);

  // Riyadh–Amman and Tabuk–Amman: arriving in Amman, the car can continue inside Jordan.
  const onward: Record<string, Record<Locale, string>> = {
    [RIYADH_AMMAN]: {
      en: "After a long day from Riyadh, many families rest in Amman and then spend a day at [the Dead Sea](services/intercity-transfers/amman-to-dead-sea) or head south to [Petra](services/intercity-transfers/amman-to-petra); both can go in the same enquiry.",
      ar: "بعد يوم طويل من الرياض ترتاح عائلات كثيرة في عمّان ثم تقضي يومًا في [البحر الميت](services/intercity-transfers/amman-to-dead-sea) أو تتجه جنوبًا إلى [البتراء](services/intercity-transfers/amman-to-petra)، ويمكن إضافة الاثنين إلى الطلب نفسه.",
    },
    [TABUK_AMMAN]: {
      en: "Coming up from Tabuk you pass close to Petra; if you would rather see it on the way back, book [Amman to Petra](services/intercity-transfers/amman-to-petra) separately, or a morning at [the Dead Sea](services/intercity-transfers/amman-to-dead-sea) before you return.",
      ar: "في الطريق من تبوك تمر قرب البتراء؛ وإن فضّلت زيارتها في العودة فاحجز [عمّان إلى البتراء](services/intercity-transfers/amman-to-petra) منفصلة، أو صباحًا في [البحر الميت](services/intercity-transfers/amman-to-dead-sea) قبل أن تعود.",
    },
  };
  for (const path of [RIYADH_AMMAN, TABUK_AMMAN]) {
    const p = get(path);
    for (const l of ["en", "ar"] as Locale[]) p.copy[l].sections[1].p.push(onward[path][l]);
    p.related.push(AMMAN_PETRA, AMMAN_DEAD_SEA);
  }
  // Tourism hub lists its children automatically (Jordan hub's parent is services/tourism-transport).
}
