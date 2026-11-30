import type { Locale } from "@/i18n/routing";
import type { Copy, Section, ServicePage } from "./types";

/**
 * Cross-border cluster upgrade (2026-11-30). See docs/cross-border/ for the audit, keyword map and URL decision.
 *
 * - URLs stay where they are (hub + country pages under /services/cross-border-transfers/, routes under
 *   /services/intercity-transfers/), because the owner decided on 2026-11-15 not to move routes to /routes/ and the
 *   existing URLs are already in the sitemap. One page per city pair covers both directions (owner, 2026-11-24).
 * - Every distance and driving time below was read on Google Maps on 30 Nov 2026 (fastest suggested route, city centre
 *   to city centre, traffic at the moment of checking, no stops) and excludes border processing, which we never estimate.
 * - Entry rules are not restated: the text links to official portals. Vehicle types are the ones the owner lists for the
 *   partner network; no capacities except the owner-confirmed Hyundai Staria (7 passengers, 10+ bags). Whether a
 *   vehicle and driver are permitted for a given crossing is confirmed in each quotation, never promised on the page.
 * - All cross-border pages use the "crossborder" service, so the form pre-selects it and CRM leads are easy to spot.
 */

const U = "2026-11-30";
const S = "services";
const X = `${S}/cross-border-transfers`;
const I = `${S}/intercity-transfers`;
const A = `${S}/airport-transfers`;
const C = `${S}/city-transport`;
const GMC = "fleet/gmc-yukon-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";

type L<T> = Record<Locale, T>;
type Table = { h: string; head: string[]; rows: string[][] };

const SRC: L<string> = {
  en: "Google Maps, fastest suggested route, checked 30 Nov 2026; border time not included",
  ar: "خرائط جوجل، أسرع مسار مقترح، تحقق في 30 نوفمبر 2026؛ دون وقت المنفذ",
};

/** All pages in the cross-border cluster (existing + new). They switch to the "crossborder" form service. */
export const CROSS_BORDER_ROUTES = [
  `${I}/riyadh-to-dubai`,
  `${I}/riyadh-to-abu-dhabi`,
  `${I}/dammam-to-dubai`,
  `${I}/riyadh-to-doha`,
  `${I}/dammam-to-doha`,
  `${I}/al-ahsa-to-doha`,
  `${I}/riyadh-to-manama`,
  `${I}/dammam-to-bahrain`,
  `${I}/riyadh-to-kuwait-city`,
  `${I}/dammam-to-kuwait-city`,
];
const CLUSTER = [X, `${X}/uae`, `${X}/qatar`, `${X}/bahrain`, `${X}/kuwait`, ...CROSS_BORDER_ROUTES];

/* ───────────────────────── Hub: full rewrite ───────────────────────── */

const hubTable: L<Table> = {
  en: {
    h: "Saudi cross-border routes: crossing, road distance and driving time",
    head: ["Route (either direction)", "Border crossing", "Road distance", "Driving time"],
    rows: [
      ["Al Khobar to Manama", "King Fahd Causeway", "About 53 km", "About 1 h 05 min"],
      ["Dammam to Manama", "King Fahd Causeway", "About 78 km", "About 1 h 25 min"],
      ["Riyadh to Manama", "King Fahd Causeway", "About 467 km", "About 5 h 25 min"],
      ["Al Ahsa (Hofuf) to Doha", "Salwa / Abu Samra", "About 262 km", "About 3 h 15 min"],
      ["Dammam to Doha", "Salwa / Abu Samra", "About 340 km", "About 3 h 55 min"],
      ["Riyadh to Doha", "Salwa / Abu Samra", "About 583 km", "About 7 h"],
      ["Dammam to Kuwait City", "Al Khafji / Al Nuwaiseeb", "About 422 km", "About 4 h 30 min"],
      ["Riyadh to Kuwait City", "Al Khafji / Al Nuwaiseeb", "About 639 km", "About 8 h"],
      ["Dammam to Dubai", "Al Batha / Ghuwaifat", "About 813 km", "About 8 h 35 min"],
      ["Riyadh to Abu Dhabi", "Al Batha / Ghuwaifat", "About 959 km", "About 10 h 40 min"],
      ["Riyadh to Dubai", "Al Batha / Ghuwaifat", "About 1,054 km", "About 11 h 30 min"],
      ["Source", SRC.en, "", ""],
    ],
  },
  ar: {
    h: "مسارات السعودية عبر الحدود: المنفذ والمسافة البرية ومدة القيادة",
    head: ["المسار (في الاتجاهين)", "المنفذ الحدودي", "المسافة البرية", "مدة القيادة"],
    rows: [
      ["الخبر إلى المنامة", "جسر الملك فهد", "نحو 53 كم", "نحو ساعة و5 دقائق"],
      ["الدمام إلى المنامة", "جسر الملك فهد", "نحو 78 كم", "نحو ساعة و25 دقيقة"],
      ["الرياض إلى المنامة", "جسر الملك فهد", "نحو 467 كم", "نحو 5 ساعات و25 دقيقة"],
      ["الأحساء (الهفوف) إلى الدوحة", "سلوى / أبو سمرة", "نحو 262 كم", "نحو 3 ساعات و15 دقيقة"],
      ["الدمام إلى الدوحة", "سلوى / أبو سمرة", "نحو 340 كم", "نحو 3 ساعات و55 دقيقة"],
      ["الرياض إلى الدوحة", "سلوى / أبو سمرة", "نحو 583 كم", "نحو 7 ساعات"],
      ["الدمام إلى مدينة الكويت", "الخفجي / النويصيب", "نحو 422 كم", "نحو 4 ساعات ونصف"],
      ["الرياض إلى مدينة الكويت", "الخفجي / النويصيب", "نحو 639 كم", "نحو 8 ساعات"],
      ["الدمام إلى دبي", "البطحاء / الغويفات", "نحو 813 كم", "نحو 8 ساعات و35 دقيقة"],
      ["الرياض إلى أبوظبي", "البطحاء / الغويفات", "نحو 959 كم", "نحو 10 ساعات و40 دقيقة"],
      ["الرياض إلى دبي", "البطحاء / الغويفات", "نحو 1054 كم", "نحو 11 ساعة ونصف"],
      ["المصدر", SRC.ar, "", ""],
    ],
  },
};

const hubCopy: L<Copy> = {
  en: {
    nav: "Cross-Border Transfers",
    title: "Cross-Border Private Car Transfers from Saudi",
    description: "Private car with driver from Saudi Arabia to Dubai, Abu Dhabi, Doha, Bahrain and Kuwait, door to door. Checked distances, border crossings and a written quote.",
    h1: "Private cross-border car transfers from Saudi Arabia to the UAE, Qatar, Bahrain and Kuwait",
    eyebrow: "Cross-Border Transfers",
    answer: "RideSaudi arranges a private car with a driver, door to door, from Saudi cities such as Riyadh, Dammam, Al Khobar and Al Ahsa to Dubai, Abu Dhabi, Doha, Manama and Kuwait City, and back. The car carries only your party. Each trip is quoted in writing, including whether the same car crosses the border; your travel documents stay your responsibility.",
    summary: "Private door-to-door road transfers between Saudi Arabia and the UAE, Qatar, Bahrain and Kuwait.",
    sections: [
      {
        h: "Choose your route",
        p: ["Each route page covers the pickup areas, the crossing, the return direction and the questions travellers ask before booking. The same page handles both directions, for example Riyadh to Doha and Doha to Riyadh."],
        list: [
          "Bahrain: [Dammam and Al Khobar to Bahrain](services/intercity-transfers/dammam-to-bahrain), [Riyadh to Manama](services/intercity-transfers/riyadh-to-manama)",
          "Qatar: [Al Ahsa to Doha](services/intercity-transfers/al-ahsa-to-doha), [Dammam to Doha](services/intercity-transfers/dammam-to-doha), [Riyadh to Doha](services/intercity-transfers/riyadh-to-doha)",
          "Kuwait: [Dammam to Kuwait City](services/intercity-transfers/dammam-to-kuwait-city), [Riyadh to Kuwait City](services/intercity-transfers/riyadh-to-kuwait-city)",
          "UAE: [Riyadh to Dubai](services/intercity-transfers/riyadh-to-dubai), [Riyadh to Abu Dhabi](services/intercity-transfers/riyadh-to-abu-dhabi), [Dammam to Dubai](services/intercity-transfers/dammam-to-dubai)",
        ],
      },
      {
        h: "Which border each country uses",
        p: ["Bahrain, Qatar and the UAE each have one road crossing with Saudi Arabia, so the destination fixes the crossing. Kuwait has more than one; from Riyadh and the Eastern Province, Google Maps routes through Al Khafji. What varies is the queue, which depends on the day, the hour and holidays."],
        list: [
          "Bahrain: the King Fahd Causeway from the Al Khobar side, about 25 km of bridges and embankments with both countries' checks on the causeway. See [Saudi Arabia to Bahrain](services/cross-border-transfers/bahrain).",
          "Qatar: Salwa on the Saudi side and Abu Samra on the Qatari side, Qatar's only land border. See [Saudi Arabia to Qatar](services/cross-border-transfers/qatar).",
          "Kuwait: Al Khafji on the Saudi side and Al Nuwaiseeb on the Kuwaiti side, on the Gulf coast road. See [Saudi Arabia to Kuwait](services/cross-border-transfers/kuwait).",
          "UAE: Al Batha on the Saudi side and Ghuwaifat on the UAE side, in the Al Dhafra region of Abu Dhabi emirate. See [Saudi Arabia to the UAE](services/cross-border-transfers/uae).",
        ],
      },
      {
        h: "How a cross-border quote works",
        p: [
          "Send the route, date, pickup time, passengers, large bags and each passenger's nationality and residency status. We check which partner in our network holds the permissions for that crossing on your date, then send a written quotation that names the vehicle type, says whether the same car and driver go all the way or the trip changes vehicle at the border, and lists what the price includes.",
          "Nothing is booked until you accept the quotation. Payment can be made by payment link, STC Pay or cash, and a booking can be cancelled at least 24 hours before pickup. We reply on WhatsApp within 15 minutes between 8am and midnight, Saudi time.",
        ],
      },
      {
        h: "Vehicles for long cross-border journeys",
        p: [
          "For a five- to eleven-hour drive the vehicle matters more than on a city transfer. The partner network includes full-size SUVs such as the [GMC Yukon](fleet/gmc-yukon-with-driver), Yukon XL, Chevrolet Suburban and Tahoe and the Toyota Land Cruiser, the [Hyundai Staria](fleet/hyundai-staria-with-driver) van for families (7 passengers and 10 or more bags), and premium sedans including the Mercedes-Benz S-Class for executives travelling light.",
          "Not every model is available on every route or date, and a vehicle must be permitted for the crossing. Choose a preference in the form, or leave it open and we suggest the vehicle that fits your passengers and luggage.",
        ],
      },
      {
        h: "Who chooses the road over a flight",
        p: ["Flying is faster for one person with a small bag, and we say so. The road makes sense for families with children and luggage, groups who would otherwise buy four or five tickets, executives who want to work or rest on the way, travellers moving between a home or office and a hotel without two airport transfers, and anyone visiting places off the flight network, such as Al Ahsa, Al Khobar or the outskirts of Doha and Kuwait City."],
      },
      {
        h: "What RideSaudi is, and who drives",
        p: ["RideSaudi is a booking and coordination service. We do not own a fleet; the journey is driven by an independent transport partner whose vehicle and driver are permitted for the crossing. Passenger carriage across borders is regulated; for example, on 5 September 2026 [Bahrain's Ministry of Transportation and Telecommunications announced](https://www.mtt.gov.bh/news/transportation-ministry-announces-licensed-taxis-permitted-transport-passengers-king-fahd), in coordination with Saudi Arabia's Transport General Authority, that licensed taxis from both countries may carry passengers across the King Fahd Causeway from 6 September, with vehicles no more than five years old. We assign a crossing only to a partner who is permitted for it, and if none is available for your date we tell you rather than improvise."],
      },
      {
        h: "Documents: check the official sources",
        p: ["Entry rules depend on nationality, residency and purpose of travel, and they change. We do not issue visas or permits and cannot confirm eligibility. Before you book, check every passenger with the official portals:"],
        list: [
          "[Saudi visa portal](https://ksavisa.sa/) for entering or re-entering Saudi Arabia",
          "[UAE ICP](https://icp.gov.ae/) and the [UAE government portal](https://u.ae/en/information-and-services/visa-and-emirates-id)",
          "[Qatar Ministry of Interior](https://portal.moi.gov.qa/) and [Hayya](https://hayya.qa/)",
          "[Bahrain eVisa](https://www.evisa.gov.bh/) and the [King Fahd Causeway Authority](https://kfca.sa/)",
          "[Kuwait Ministry of Interior](https://www.moi.gov.kw/)",
        ],
      },
      {
        h: "Coming into Saudi Arabia",
        p: ["The same routes run the other way: pickup from a hotel, home or airport in Dubai, Abu Dhabi, Doha, Manama or Kuwait City, and drop-off at your address in Riyadh, Dammam, Al Khobar or Al Ahsa. Many travellers book both legs together; the return can be on another date and with a different vehicle if your group changes."],
      },
    ],
    checklist: { h: "What to include in a cross-border enquiry", items: ["Pickup and drop-off: city and address, hotel or airport", "Date and pickup time, and any flight or meeting at the other end", "One way or return, with the return date", "Passengers, large bags and child seats", "Each passenger's nationality and visa or residency status", "Preferred vehicle, or leave it open"] },
    faqs: [
      { q: "Can I hire a private car with a driver from Saudi Arabia to another Gulf country?", a: "Yes, you can request one to the UAE, Qatar, Bahrain or Kuwait, or from those countries into Saudi Arabia. Each trip is quoted in writing and confirmed before you pay." },
      { q: "Is a cross-border transfer shared with other passengers?", a: "No. The vehicle carries only your party, door to door." },
      { q: "Does the same car take me across the border?", a: "Your quotation says so explicitly: either the same permitted car and driver go all the way, or the trip changes vehicle at the border. We never leave that to the day of travel." },
      { q: "Which Saudi cities are closest to each neighbour?", a: "Al Khobar to Bahrain (about 53 km), Al Ahsa to Qatar (about 262 km to Doha), Dammam to Kuwait City (about 422 km) and, for the UAE, Al Ahsa or Dammam (about 734 and 813 km to Dubai)." },
      { q: "How long does the border take?", a: "It varies with the day, the hour and holidays, so we do not estimate it. Plan margin on top of the driving time and avoid tight flight connections." },
      { q: "Can I book a GMC Yukon or Suburban for a cross-border trip?", a: "You can ask for one. Full-size SUVs are in the partner network, and the quotation confirms whether one permitted for your crossing is available on your date." },
      { q: "Are prices published for cross-border routes?", a: "Not yet. Each journey is quoted individually because vehicle, crossing permissions, waiting and return legs change the price." },
    ],
  },
  ar: {
    nav: "التوصيل عبر الحدود",
    title: "توصيل خاص بالسيارة من السعودية إلى دول الخليج",
    description: "سيارة خاصة مع سائق من السعودية إلى دبي وأبوظبي والدوحة والبحرين والكويت من الباب إلى الباب. مسافات موثقة ومنافذ واضحة وعرض سعر مكتوب.",
    h1: "توصيل خاص بالسيارة من السعودية إلى الإمارات وقطر والبحرين والكويت",
    eyebrow: "التوصيل عبر الحدود",
    answer: "ترتّب RideSaudi سيارة خاصة مع سائق من الباب إلى الباب، من مدن سعودية مثل الرياض والدمام والخبر والأحساء إلى دبي وأبوظبي والدوحة والمنامة ومدينة الكويت، وبالعكس. السيارة لك ولمرافقيك فقط. وتُسعَّر كل رحلة بعرض مكتوب يوضح إن كانت السيارة نفسها تعبر المنفذ، أما وثائق السفر فمسؤوليتك.",
    summary: "توصيل بري خاص من الباب إلى الباب بين السعودية والإمارات وقطر والبحرين والكويت.",
    sections: [
      {
        h: "اختر مسارك",
        p: ["تشرح كل صفحة مسار مناطق الاستلام والمنفذ ورحلة العودة والأسئلة التي يطرحها المسافرون قبل الحجز. والصفحة نفسها تغطي الاتجاهين، مثل الرياض إلى الدوحة والدوحة إلى الرياض."],
        list: [
          "البحرين: [من الدمام والخبر إلى البحرين](services/intercity-transfers/dammam-to-bahrain)، [من الرياض إلى المنامة](services/intercity-transfers/riyadh-to-manama)",
          "قطر: [من الأحساء إلى الدوحة](services/intercity-transfers/al-ahsa-to-doha)، [من الدمام إلى الدوحة](services/intercity-transfers/dammam-to-doha)، [من الرياض إلى الدوحة](services/intercity-transfers/riyadh-to-doha)",
          "الكويت: [من الدمام إلى الكويت](services/intercity-transfers/dammam-to-kuwait-city)، [من الرياض إلى الكويت](services/intercity-transfers/riyadh-to-kuwait-city)",
          "الإمارات: [من الرياض إلى دبي](services/intercity-transfers/riyadh-to-dubai)، [من الرياض إلى أبوظبي](services/intercity-transfers/riyadh-to-abu-dhabi)، [من الدمام إلى دبي](services/intercity-transfers/dammam-to-dubai)",
        ],
      },
      {
        h: "أي منفذ تستخدمه كل دولة",
        p: ["للبحرين وقطر والإمارات منفذ بري واحد مع السعودية، فالوجهة هي التي تحدد المنفذ. أما الكويت فلها أكثر من منفذ، وتوجّه خرائط جوجل القادمين من الرياض والمنطقة الشرقية عبر الخفجي. والمتغير هو الانتظار الذي يختلف باليوم والساعة والإجازات."],
        list: [
          "البحرين: جسر الملك فهد من جهة الخبر، نحو 25 كم من الجسور والردم وإجراءات البلدين على الجسر. راجع [من السعودية إلى البحرين](services/cross-border-transfers/bahrain).",
          "قطر: منفذ سلوى من الجانب السعودي وأبو سمرة من الجانب القطري، وهو المنفذ البري الوحيد لقطر. راجع [من السعودية إلى قطر](services/cross-border-transfers/qatar).",
          "الكويت: منفذ الخفجي من الجانب السعودي والنويصيب من الجانب الكويتي على الطريق الساحلي. راجع [من السعودية إلى الكويت](services/cross-border-transfers/kuwait).",
          "الإمارات: منفذ البطحاء من الجانب السعودي والغويفات من الجانب الإماراتي في منطقة الظفرة بإمارة أبوظبي. راجع [من السعودية إلى الإمارات](services/cross-border-transfers/uae).",
        ],
      },
      {
        h: "كيف يُعدّ عرض السعر للرحلة الدولية",
        p: [
          "أرسل المسار والتاريخ ووقت الاستلام وعدد الركاب والحقائب الكبيرة وجنسية كل راكب وحالة إقامته. نتحقق من الشريك الذي يملك تصريح العبور من هذا المنفذ في تاريخك، ثم نرسل عرضًا مكتوبًا يذكر نوع السيارة، وهل تكمل السيارة والسائق الرحلة كلها أم تُبدَّل السيارة عند المنفذ، وما الذي يشمله السعر.",
          "لا يُعدّ شيء محجوزًا حتى تقبل العرض. والدفع برابط دفع أو STC Pay أو نقدًا، ويمكن الإلغاء قبل موعد الاستلام بـ24 ساعة على الأقل. ونرد على واتساب خلال 15 دقيقة من الثامنة صباحًا حتى منتصف الليل بتوقيت السعودية.",
        ],
      },
      {
        h: "السيارات المناسبة للرحلات الطويلة عبر الحدود",
        p: [
          "في رحلة تمتد من خمس إلى إحدى عشرة ساعة تصبح السيارة أهم مما هي في مشوار داخل المدينة. وتضم شبكة الشركاء سيارات دفع رباعي كبيرة مثل [جمس يوكن](fleet/gmc-yukon-with-driver) ويوكن XL وشفروليه سوبربان وتاهو وتويوتا لاند كروزر، وفان [هيونداي ستاريا](fleet/hyundai-staria-with-driver) للعائلات (7 ركاب و10 حقائب أو أكثر)، وسيارات سيدان فاخرة منها مرسيدس الفئة S لرجال الأعمال المسافرين بأمتعة خفيفة.",
          "ليس كل طراز متاحًا على كل مسار أو في كل تاريخ، ويجب أن تكون السيارة مصرّحًا لها بالعبور. اختر تفضيلك في النموذج أو اتركه لنا لنقترح السيارة المناسبة لعدد الركاب والحقائب.",
        ],
      },
      {
        h: "متى يكون الطريق البري أفضل من الطيران",
        p: ["الطيران أسرع لمسافر واحد بحقيبة صغيرة، ونقول ذلك بوضوح. أما الطريق البري فيناسب العائلات مع الأطفال والحقائب، والمجموعات التي كانت ستشتري أربع تذاكر أو خمسًا، ورجال الأعمال الذين يريدون العمل أو الراحة في الطريق، ومن ينتقل من منزل أو مكتب إلى فندق دون مشوارين إلى المطار، ومن يقصد أماكن بعيدة عن خطوط الطيران مثل الأحساء والخبر وأطراف الدوحة والكويت."],
      },
      {
        h: "من نحن ومن يقود السيارة",
        p: ["RideSaudi خدمة حجز وتنسيق، ولا نملك أسطولًا؛ يقود الرحلة شريك نقل مستقل تكون سيارته وسائقه مصرّحًا لهما بالعبور. ونقل الركاب عبر الحدود منظَّم؛ فمثلًا [أعلنت وزارة المواصلات والاتصالات في البحرين](https://www.mtt.gov.bh/news/transportation-ministry-announces-licensed-taxis-permitted-transport-passengers-king-fahd) في 5 سبتمبر 2026، بالتنسيق مع الهيئة العامة للنقل في السعودية، السماح لسيارات الأجرة المرخصة من البلدين بنقل الركاب عبر جسر الملك فهد اعتبارًا من 6 سبتمبر، على ألا يزيد عمر السيارة على خمس سنوات. ولا نسند رحلة دولية إلا إلى شريك مصرّح له بها، وإن لم يتوفر شريك في تاريخك أخبرناك بذلك بدل الارتجال."],
      },
      {
        h: "الوثائق: راجع المصادر الرسمية",
        p: ["تعتمد شروط الدخول على الجنسية والإقامة وغرض السفر، وهي تتغير. لا نصدر تأشيرات أو تصاريح ولا نستطيع تأكيد أهليتك. قبل الحجز تحقق لكل راكب من البوابات الرسمية:"],
        list: [
          "[منصة التأشيرات السعودية](https://ksavisa.sa/) للدخول إلى السعودية أو العودة إليها",
          "[الهيئة الاتحادية للهوية والجنسية في الإمارات](https://icp.gov.ae/) و[البوابة الحكومية الإماراتية](https://u.ae/en/information-and-services/visa-and-emirates-id)",
          "[وزارة الداخلية القطرية](https://portal.moi.gov.qa/) و[منصة هيّا](https://hayya.qa/)",
          "[التأشيرة الإلكترونية للبحرين](https://www.evisa.gov.bh/) و[المؤسسة العامة لجسر الملك فهد](https://kfca.sa/)",
          "[وزارة الداخلية الكويتية](https://www.moi.gov.kw/)",
        ],
      },
      {
        h: "القدوم إلى السعودية",
        p: ["تعمل المسارات نفسها في الاتجاه المعاكس: استلام من فندق أو منزل أو مطار في دبي أو أبوظبي أو الدوحة أو المنامة أو مدينة الكويت، والتوصيل إلى عنوانك في الرياض أو الدمام أو الخبر أو الأحساء. ويحجز كثيرون الاتجاهين معًا، ويمكن أن تكون العودة في تاريخ آخر وبسيارة مختلفة إن تغيّر عدد المجموعة."],
      },
    ],
    checklist: { h: "ما الذي تضيفه إلى طلب التوصيل الدولي", items: ["نقطة الاستلام والوصول: المدينة والعنوان أو الفندق أو المطار", "التاريخ ووقت الاستلام، وأي رحلة طيران أو موعد في الطرف الآخر", "ذهاب فقط أم ذهاب وعودة، مع تاريخ العودة", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة التأشيرة أو الإقامة", "السيارة المفضلة، أو اتركها لنا"] },
    faqs: [
      { q: "هل يمكنني حجز سيارة خاصة مع سائق من السعودية إلى دولة خليجية أخرى؟", a: "نعم، يمكنك طلبها إلى الإمارات أو قطر أو البحرين أو الكويت، أو منها إلى السعودية. تُسعَّر كل رحلة بعرض مكتوب وتُؤكَّد قبل الدفع." },
      { q: "هل التوصيل عبر الحدود مشترك مع ركاب آخرين؟", a: "لا. السيارة لك ولمرافقيك فقط، من الباب إلى الباب." },
      { q: "هل تعبر بي السيارة نفسها المنفذ؟", a: "يذكر عرض السعر ذلك صراحة: إما أن تكمل السيارة المصرّح لها والسائق الرحلة كلها، وإما أن تُبدَّل السيارة عند المنفذ. لا نترك ذلك ليوم السفر." },
      { q: "ما أقرب المدن السعودية إلى كل دولة مجاورة؟", a: "الخبر إلى البحرين (نحو 53 كم)، والأحساء إلى قطر (نحو 262 كم إلى الدوحة)، والدمام إلى الكويت (نحو 422 كم)، وللإمارات الأحساء أو الدمام (نحو 734 و813 كم إلى دبي)." },
      { q: "كم يستغرق الانتظار عند المنفذ؟", a: "يختلف باليوم والساعة والإجازات، لذا لا نقدّره. اترك هامشًا فوق مدة القيادة وتجنب الرحلات الجوية القريبة." },
      { q: "هل يمكنني طلب جمس يوكن أو سوبربان لرحلة دولية؟", a: "يمكنك طلبها. سيارات الدفع الرباعي الكبيرة ضمن شبكة الشركاء، ويؤكد عرض السعر توفر سيارة مصرّح لها بعبور منفذك في تاريخك." },
      { q: "هل تُنشر أسعار للرحلات عبر الحدود؟", a: "ليس بعد. تُسعَّر كل رحلة على حدة لأن السيارة وتصاريح العبور والانتظار ورحلة العودة كلها تغيّر السعر." },
    ],
  },
};

/* ───────────────────────── Country pages: additions ───────────────────────── */

type CountryPatch = { table: L<Table>; sections: L<Section[]>; faqs: L<{ q: string; a: string }[]>; replace?: [Locale, string, string][]; related: string[] };

const countries: Record<string, CountryPatch> = {
  [`${X}/uae`]: {
    related: [`${I}/riyadh-to-dubai`, `${I}/riyadh-to-abu-dhabi`, `${I}/dammam-to-dubai`, X],
    replace: [
      ["en", "Ask us how the day or days are planned; we agree this with you instead of publishing estimates.", "The driving time alone is eight to more than eleven hours (see the table), before the border, so most travellers leave at dawn or split the trip."],
      ["ar", "اسأل كيف يُخطَّط اليوم أو الأيام، فنتفق على ذلك معك بدل نشر تقديرات.", "فمدة القيادة وحدها من ثماني ساعات إلى أكثر من إحدى عشرة ساعة (انظر الجدول) قبل المنفذ، ولذلك ينطلق أغلب المسافرين فجرًا أو يقسّمون الرحلة."],
    ],
    table: {
      en: { h: "Saudi Arabia to the UAE: distance and driving time by starting city", head: ["Route", "Road distance", "Driving time"], rows: [["Al Ahsa (Hofuf) to Dubai", "About 734 km", "About 7 h 40 min"], ["Dammam to Dubai", "About 813 km", "About 8 h 35 min"], ["Riyadh to Abu Dhabi", "About 959 km", "About 10 h 40 min"], ["Riyadh to Dubai", "About 1,054 km", "About 11 h 30 min"], ["Source", SRC.en, ""]] },
      ar: { h: "من السعودية إلى الإمارات: المسافة ومدة القيادة حسب مدينة الانطلاق", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["الأحساء (الهفوف) إلى دبي", "نحو 734 كم", "نحو 7 ساعات و40 دقيقة"], ["الدمام إلى دبي", "نحو 813 كم", "نحو 8 ساعات و35 دقيقة"], ["الرياض إلى أبوظبي", "نحو 959 كم", "نحو 10 ساعات و40 دقيقة"], ["الرياض إلى دبي", "نحو 1054 كم", "نحو 11 ساعة ونصف"], ["المصدر", SRC.ar, ""]] },
    },
    sections: {
      en: [
        { h: "Routes to the UAE", p: ["All Saudi road traffic to the UAE meets at Al Batha and enters at Ghuwaifat, then follows the E11 coast road through Abu Dhabi emirate. Abu Dhabi is therefore on the way to Dubai and Sharjah, and a drop-off there shortens the day by roughly an hour and a half."], list: ["[Riyadh to Dubai](services/intercity-transfers/riyadh-to-dubai), the longest regular request", "[Riyadh to Abu Dhabi](services/intercity-transfers/riyadh-to-abu-dhabi), for the capital, Yas and Saadiyat", "[Dammam and Al Khobar to Dubai](services/intercity-transfers/dammam-to-dubai), from the Eastern Province"] },
        { h: "Dubai, Abu Dhabi or Sharjah to Saudi Arabia", p: ["The reverse journey starts at a UAE hotel, home or airport and re-enters Saudi Arabia at Al Batha. Check Saudi entry or re-entry for every passenger on the [Saudi visa portal](https://ksavisa.sa/), and UAE exit and entry rules with [UAE ICP](https://icp.gov.ae/). Sharjah, Ajman and Ras Al Khaimah lie beyond Dubai; name the emirate and address and the quotation covers the extra distance."] },
      ],
      ar: [
        { h: "المسارات إلى الإمارات", p: ["تلتقي كل الحركة البرية من السعودية إلى الإمارات عند منفذ البطحاء وتدخل من الغويفات، ثم تسلك الطريق الساحلي E11 عبر إمارة أبوظبي. ولذلك تقع أبوظبي على طريق دبي والشارقة، والنزول فيها يختصر اليوم بنحو ساعة ونصف."], list: ["[من الرياض إلى دبي](services/intercity-transfers/riyadh-to-dubai)، أطول الطلبات المعتادة", "[من الرياض إلى أبوظبي](services/intercity-transfers/riyadh-to-abu-dhabi)، للعاصمة وجزيرتي ياس والسعديات", "[من الدمام والخبر إلى دبي](services/intercity-transfers/dammam-to-dubai)، من المنطقة الشرقية"] },
        { h: "من دبي أو أبوظبي أو الشارقة إلى السعودية", p: ["تبدأ الرحلة العكسية من فندق أو منزل أو مطار في الإمارات وتعود إلى السعودية من منفذ البطحاء. تحقق من دخول كل راكب أو عودته إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)، ومن شروط الخروج والدخول الإماراتية عبر [الهيئة الاتحادية للهوية والجنسية](https://icp.gov.ae/). وتقع الشارقة وعجمان ورأس الخيمة بعد دبي؛ اذكر الإمارة والعنوان ويغطي عرض السعر المسافة الإضافية."] },
      ],
    },
    faqs: {
      en: [{ q: "Which Saudi city is closest to Dubai by road?", a: "Al Ahsa (Hofuf), about 734 km by the fastest route on Google Maps, followed by Dammam at about 813 km." }],
      ar: [{ q: "ما أقرب مدينة سعودية إلى دبي برًّا؟", a: "الأحساء (الهفوف)، نحو 734 كم بأسرع مسار في خرائط جوجل، تليها الدمام بنحو 813 كم." }],
    },
  },
  [`${X}/qatar`]: {
    related: [`${I}/riyadh-to-doha`, `${I}/al-ahsa-to-doha`, X],
    table: {
      en: { h: "Saudi Arabia to Qatar: distance and driving time by starting city", head: ["Route", "Road distance", "Driving time"], rows: [["Al Ahsa (Hofuf) to the Salwa crossing", "About 174 km", "About 2 h 20 min"], ["Al Ahsa (Hofuf) to Doha", "About 262 km", "About 3 h 15 min"], ["Dammam to Doha", "About 340 km", "About 3 h 55 min"], ["Riyadh to Doha", "About 583 km", "About 7 h"], ["Source", SRC.en, ""]] },
      ar: { h: "من السعودية إلى قطر: المسافة ومدة القيادة حسب مدينة الانطلاق", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["الأحساء (الهفوف) إلى منفذ سلوى", "نحو 174 كم", "نحو ساعتين و20 دقيقة"], ["الأحساء (الهفوف) إلى الدوحة", "نحو 262 كم", "نحو 3 ساعات و15 دقيقة"], ["الدمام إلى الدوحة", "نحو 340 كم", "نحو 3 ساعات و55 دقيقة"], ["الرياض إلى الدوحة", "نحو 583 كم", "نحو 7 ساعات"], ["المصدر", SRC.ar, ""]] },
    },
    sections: {
      en: [
        { h: "Routes to Qatar", p: ["Every road to Qatar passes through Al Ahsa governorate before Salwa, which is why Al Ahsa is the shortest Saudi start and a natural stop for travellers from Riyadh."], list: ["[Al Ahsa to Doha](services/intercity-transfers/al-ahsa-to-doha), the shortest crossing", "[Dammam and Al Khobar to Doha](services/intercity-transfers/dammam-to-doha)", "[Riyadh to Doha](services/intercity-transfers/riyadh-to-doha), a full day on the road"] },
        { h: "Doha to Saudi Arabia", p: ["Pickups in Qatar are usually from West Bay, Lusail, The Pearl or Hamad International Airport. Check Qatari exit rules with the [Qatar Ministry of Interior](https://portal.moi.gov.qa/) and Saudi entry for each passenger on the [Saudi visa portal](https://ksavisa.sa/); visitors entering Qatar may also need [Hayya](https://hayya.qa/)."] },
      ],
      ar: [
        { h: "المسارات إلى قطر", p: ["يمر كل طريق إلى قطر بمحافظة الأحساء قبل سلوى، ولهذا كانت الأحساء أقصر نقطة انطلاق سعودية ومحطة طبيعية للقادمين من الرياض."], list: ["[من الأحساء إلى الدوحة](services/intercity-transfers/al-ahsa-to-doha)، أقصر رحلة عبور", "[من الدمام والخبر إلى الدوحة](services/intercity-transfers/dammam-to-doha)", "[من الرياض إلى الدوحة](services/intercity-transfers/riyadh-to-doha)، يوم كامل على الطريق"] },
        { h: "من الدوحة إلى السعودية", p: ["يكون الاستلام في قطر عادة من الخليج الغربي أو لوسيل أو اللؤلؤة أو مطار حمد الدولي. تحقق من شروط الخروج من قطر عبر [وزارة الداخلية القطرية](https://portal.moi.gov.qa/) ومن دخول كل راكب إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)، وقد يحتاج زوار قطر إلى [منصة هيّا](https://hayya.qa/)."] },
      ],
    },
    faqs: {
      en: [{ q: "What is the shortest road from Saudi Arabia to Doha?", a: "From Al Ahsa (Hofuf): about 262 km and 3 h 15 min of driving on Google Maps, before border time." }],
      ar: [{ q: "ما أقصر طريق بري من السعودية إلى الدوحة؟", a: "من الأحساء (الهفوف): نحو 262 كم و3 ساعات و15 دقيقة قيادة بحسب خرائط جوجل، قبل وقت المنفذ." }],
    },
  },
  [`${X}/bahrain`]: {
    related: [`${I}/dammam-to-bahrain`, `${I}/riyadh-to-manama`, X],
    table: {
      en: { h: "Saudi Arabia to Bahrain: distance and driving time by starting city", head: ["Route", "Road distance", "Driving time"], rows: [["Al Khobar to Manama", "About 53 km", "About 1 h 05 min"], ["Dammam to Manama", "About 78 km", "About 1 h 25 min"], ["Riyadh to Manama", "About 467 km", "About 5 h 25 min"], ["Source", SRC.en, ""]] },
      ar: { h: "من السعودية إلى البحرين: المسافة ومدة القيادة حسب مدينة الانطلاق", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["الخبر إلى المنامة", "نحو 53 كم", "نحو ساعة و5 دقائق"], ["الدمام إلى المنامة", "نحو 78 كم", "نحو ساعة و25 دقيقة"], ["الرياض إلى المنامة", "نحو 467 كم", "نحو 5 ساعات و25 دقيقة"], ["المصدر", SRC.ar, ""]] },
    },
    sections: {
      en: [
        { h: "Licensed vehicles on the causeway", p: ["On 5 September 2026 [Bahrain's Ministry of Transportation and Telecommunications announced](https://www.mtt.gov.bh/news/transportation-ministry-announces-licensed-taxis-permitted-transport-passengers-king-fahd), in coordination with Saudi Arabia's Transport General Authority, that licensed taxis from Bahrain and Saudi Arabia may carry passengers across the causeway from 6 September, provided the vehicles meet the technical requirements and are no more than five years old. Our quotation for a Bahrain trip states which permitted partner and vehicle will cross. Causeway status and rules are published by the [King Fahd Causeway Authority](https://kfca.sa/); Bahrain visas by [Bahrain eVisa](https://www.evisa.gov.bh/)."] },
        { h: "Routes to Bahrain", p: ["Most trips start in the Eastern Province, a short drive from the causeway; from Riyadh the causeway follows about four and a half hours on Route 40."], list: ["[Dammam, Al Khobar and Dhahran to Bahrain](services/intercity-transfers/dammam-to-bahrain), including King Fahd International Airport pickups", "[Riyadh to Manama](services/intercity-transfers/riyadh-to-manama), including King Khalid International Airport pickups"] },
      ],
      ar: [
        { h: "السيارات المرخّصة على الجسر", p: ["في 5 سبتمبر 2026 [أعلنت وزارة المواصلات والاتصالات في البحرين](https://www.mtt.gov.bh/news/transportation-ministry-announces-licensed-taxis-permitted-transport-passengers-king-fahd)، بالتنسيق مع الهيئة العامة للنقل في السعودية، السماح لسيارات الأجرة المرخصة من البحرين والسعودية بنقل الركاب عبر الجسر اعتبارًا من 6 سبتمبر، بشرط استيفاء المتطلبات الفنية وألا يزيد عمر السيارة على خمس سنوات. ويذكر عرض السعر لرحلة البحرين الشريك والسيارة المصرّح لهما بالعبور. وتنشر [المؤسسة العامة لجسر الملك فهد](https://kfca.sa/) حالة الجسر وأنظمته، وتنشر [التأشيرة الإلكترونية للبحرين](https://www.evisa.gov.bh/) شروط التأشيرة."] },
        { h: "المسارات إلى البحرين", p: ["تبدأ أغلب الرحلات من المنطقة الشرقية على مسافة قصيرة من الجسر؛ أما من الرياض فيأتي الجسر بعد نحو أربع ساعات ونصف على الطريق 40."], list: ["[من الدمام والخبر والظهران إلى البحرين](services/intercity-transfers/dammam-to-bahrain)، ومنها الاستلام من مطار الملك فهد الدولي", "[من الرياض إلى المنامة](services/intercity-transfers/riyadh-to-manama)، ومنها الاستلام من مطار الملك خالد الدولي"] },
      ],
    },
    faqs: {
      en: [{ q: "Can a taxi take me across the King Fahd Causeway?", a: "Yes. Bahrain's Ministry of Transportation and Telecommunications announced that, from 6 September 2026, licensed taxis from Bahrain and Saudi Arabia may carry passengers across the causeway. Your quotation names the permitted partner and vehicle for your crossing." }],
      ar: [{ q: "هل يمكن لسيارة أجرة أن تعبر بي جسر الملك فهد؟", a: "نعم. أعلنت وزارة المواصلات والاتصالات في البحرين السماح لسيارات الأجرة المرخصة من البحرين والسعودية بنقل الركاب عبر الجسر اعتبارًا من 6 سبتمبر 2026. ويذكر عرض السعر الشريك والسيارة المصرّح لهما برحلتك." }],
    },
  },
  [`${X}/kuwait`]: {
    related: [`${I}/riyadh-to-kuwait-city`, `${I}/dammam-to-kuwait-city`, X],
    table: {
      en: { h: "Saudi Arabia to Kuwait: distance and driving time by starting city", head: ["Route", "Road distance", "Driving time"], rows: [["Jubail to Kuwait City", "About 342 km", "About 3 h 45 min"], ["King Fahd International Airport (DMM) to Kuwait City", "About 406 km", "About 4 h 15 min"], ["Dammam to Kuwait City", "About 422 km", "About 4 h 30 min"], ["Al Khobar to Kuwait City", "About 442 km", "About 4 h 50 min"], ["Riyadh to Kuwait City (via Al Khafji)", "About 639 km", "About 8 h"], ["Source", SRC.en, ""]] },
      ar: { h: "من السعودية إلى الكويت: المسافة ومدة القيادة حسب مدينة الانطلاق", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["الجبيل إلى مدينة الكويت", "نحو 342 كم", "نحو 3 ساعات و45 دقيقة"], ["مطار الملك فهد الدولي إلى مدينة الكويت", "نحو 406 كم", "نحو 4 ساعات و15 دقيقة"], ["الدمام إلى مدينة الكويت", "نحو 422 كم", "نحو 4 ساعات ونصف"], ["الخبر إلى مدينة الكويت", "نحو 442 كم", "نحو 4 ساعات و50 دقيقة"], ["الرياض إلى مدينة الكويت (عبر الخفجي)", "نحو 639 كم", "نحو 8 ساعات"], ["المصدر", SRC.ar, ""]] },
    },
    sections: {
      en: [
        { h: "Routes to Kuwait", p: ["The coast road north from Dammam passes Jubail and reaches the Al Khafji crossing after about 310 km; Kuwait's Al Nuwaiseeb post is on the other side. Google Maps also sends traffic from Riyadh through Al Khafji."], list: ["[Dammam, Al Khobar and Jubail to Kuwait City](services/intercity-transfers/dammam-to-kuwait-city)", "[Riyadh to Kuwait City](services/intercity-transfers/riyadh-to-kuwait-city)"] },
        { h: "Kuwait to Saudi Arabia", p: ["Pickups in Kuwait are usually in Kuwait City, Salmiya, Hawalli or Kuwait International Airport. Check Kuwaiti rules with the [Kuwait Ministry of Interior](https://www.moi.gov.kw/) and Saudi entry for each passenger on the [Saudi visa portal](https://ksavisa.sa/)."] },
      ],
      ar: [
        { h: "المسارات إلى الكويت", p: ["يتجه الطريق الساحلي شمالًا من الدمام مرورًا بالجبيل ليصل إلى منفذ الخفجي بعد نحو 310 كم، ويقابله منفذ النويصيب الكويتي. وتوجّه خرائط جوجل القادمين من الرياض عبر الخفجي أيضًا."], list: ["[من الدمام والخبر والجبيل إلى الكويت](services/intercity-transfers/dammam-to-kuwait-city)", "[من الرياض إلى الكويت](services/intercity-transfers/riyadh-to-kuwait-city)"] },
        { h: "من الكويت إلى السعودية", p: ["يكون الاستلام في الكويت عادة من مدينة الكويت أو السالمية أو حولي أو مطار الكويت الدولي. تحقق من الأنظمة الكويتية عبر [وزارة الداخلية الكويتية](https://www.moi.gov.kw/) ومن دخول كل راكب إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)."] },
      ],
    },
    faqs: {
      en: [{ q: "How far is the Al Khafji border from Dammam?", a: "About 310 km, roughly 3 h 05 min of driving on Google Maps; Kuwait City is about 110 km further." }],
      ar: [{ q: "كم يبعد منفذ الخفجي عن الدمام؟", a: "نحو 310 كم، أي قرابة 3 ساعات و5 دقائق قيادة بحسب خرائط جوجل، وتبعد مدينة الكويت نحو 110 كم بعده." }],
    },
  },
};

/* ───────────────────────── Existing route pages: verified figures ───────────────────────── */

type RoutePatch = { table?: L<Table>; replace: [Locale, string, string][]; faqs?: L<{ q: string; a: string }[]> };

const routeTable = (en: [string, string][], ar: [string, string][], hEn: string, hAr: string): L<Table> => ({
  en: { h: hEn, head: ["Detail", "Figure"], rows: [...en, ["Source", SRC.en]] },
  ar: { h: hAr, head: ["البند", "الرقم"], rows: [...ar, ["المصدر", SRC.ar]] },
});

const routes: Record<string, RoutePatch> = {
  [`${I}/riyadh-to-dubai`]: {
    table: routeTable(
      [["Road distance, Riyadh to Dubai", "About 1,054 km by the fastest route (a 994 km route via Route 10 took about 20 minutes longer)"], ["Driving time", "About 11 h 30 min without stops"], ["Crossing", "Al Batha (Saudi Arabia) / Ghuwaifat (UAE)"], ["Riyadh to Abu Dhabi, for comparison", "About 959 km, about 10 h 40 min"]],
      [["المسافة البرية من الرياض إلى دبي", "نحو 1054 كم بأسرع مسار (ومسار بطول 994 كم عبر الطريق 10 كان أطول بنحو 20 دقيقة)"], ["مدة القيادة", "نحو 11 ساعة ونصف دون توقف"], ["المنفذ", "البطحاء (السعودية) / الغويفات (الإمارات)"], ["الرياض إلى أبوظبي للمقارنة", "نحو 959 كم، نحو 10 ساعات و40 دقيقة"]],
      "Riyadh to Dubai by road: distance, time and crossing", "من الرياض إلى دبي برًّا: المسافة والمدة والمنفذ",
    ),
    replace: [
      ["en", "Published distances and times vary from roughly 980 to 1,200 km and 9 to 12 hours of driving, and border processing can add up to around two hours on busy days. Treat all figures as approximate; the quotation covers the planned timing and any rest arrangements.", "On Google Maps (30 Nov 2026) the fastest route is about 1,054 km and 11 h 30 min of driving before the border, so this is a dawn-to-evening day. The quotation covers the planned timing, rest stops and whether one driver or a relay is used."],
      ["ar", "وتتفاوت المسافات والأزمنة المنشورة من نحو 980 إلى 1200 كم وما بين 9 و12 ساعة قيادة، وقد تضيف إجراءات المنفذ حتى نحو ساعتين في الأيام المزدحمة. اعتبر كل الأرقام تقريبية؛ ويغطي عرض السعر التوقيت المخطط وأي ترتيبات للراحة.", "وبحسب خرائط جوجل (30 نوفمبر 2026) يبلغ أسرع مسار نحو 1054 كم و11 ساعة ونصف من القيادة قبل المنفذ، فهي رحلة من الفجر إلى المساء. ويغطي عرض السعر التوقيت المخطط والاستراحات، وهل يقود سائق واحد أم يتناوب سائقان."],
      ["en", "Public sources vary, from roughly 980 to 1,200 km and 9 to 12 hours of driving, before border processing. Treat this as approximate.", "About 1,054 km and 11 h 30 min of driving by the fastest route on Google Maps (checked 30 Nov 2026), plus time at the Al Batha and Ghuwaifat border."],
      ["ar", "تتباين المصادر العامة من نحو 980 إلى 1200 كم وما بين 9 و12 ساعة قيادة قبل إجراءات المنفذ. اعتبر ذلك تقريبيًا.", "نحو 1054 كم و11 ساعة ونصف من القيادة بأسرع مسار في خرائط جوجل (تحقق في 30 نوفمبر 2026)، يضاف إليها وقت منفذي البطحاء والغويفات."],
    ],
    faqs: {
      en: [{ q: "Is a GMC or Suburban available from Riyadh to Dubai?", a: "Full-size SUVs are in the partner network and suit this eleven-hour drive. The quotation confirms whether one permitted to cross into the UAE is free on your date." }],
      ar: [{ q: "هل تتوفر جمس أو سوبربان من الرياض إلى دبي؟", a: "سيارات الدفع الرباعي الكبيرة ضمن شبكة الشركاء وتناسب هذه الرحلة الممتدة إحدى عشرة ساعة. ويؤكد عرض السعر توفر سيارة مصرّح لها بدخول الإمارات في تاريخك." }],
    },
  },
  [`${I}/riyadh-to-abu-dhabi`]: {
    table: routeTable(
      [["Road distance, Riyadh to Abu Dhabi", "About 959 km"], ["Driving time", "About 10 h 40 min without stops"], ["Crossing", "Al Batha / Ghuwaifat"], ["Continuing to Dubai", "Riyadh to Dubai is about 1,054 km in total"]],
      [["المسافة البرية من الرياض إلى أبوظبي", "نحو 959 كم"], ["مدة القيادة", "نحو 10 ساعات و40 دقيقة دون توقف"], ["المنفذ", "البطحاء / الغويفات"], ["المتابعة إلى دبي", "الرياض إلى دبي نحو 1054 كم إجمالًا"]],
      "Riyadh to Abu Dhabi by road: distance and time", "من الرياض إلى أبوظبي برًّا: المسافة والمدة",
    ),
    replace: [
      ["en", "Public sources disagree, giving roughly 900 to 1,000 km. Plan for a full day of driving plus border time and check a current map before you travel.", "About 959 km and 10 h 40 min of driving by the fastest route on Google Maps (checked 30 Nov 2026), plus border time. Plan a full day."],
      ["ar", "تختلف المصادر العامة وتذكر نحو 900 إلى 1000 كم. خطط ليوم كامل من القيادة مع وقت المنفذ وراجع خريطة حديثة قبل السفر.", "نحو 959 كم و10 ساعات و40 دقيقة قيادة بأسرع مسار في خرائط جوجل (تحقق في 30 نوفمبر 2026)، يضاف إليها وقت المنفذ. خطط ليوم كامل."],
      ["ar", "وزمن الإجراءات في المنفذ متغير ولا ننشره ولا نعد به.", "وزمن الإجراءات في المنفذ متغير، فلا نقدّره ولا نعد به."],
    ],
  },
  [`${I}/dammam-to-dubai`]: {
    table: routeTable(
      [["Road distance, Dammam to Dubai", "About 813 km"], ["Driving time", "About 8 h 35 min without stops"], ["From Al Ahsa (Hofuf) instead", "About 734 km, about 7 h 40 min"], ["Crossing", "Al Batha / Ghuwaifat"]],
      [["المسافة البرية من الدمام إلى دبي", "نحو 813 كم"], ["مدة القيادة", "نحو 8 ساعات و35 دقيقة دون توقف"], ["من الأحساء (الهفوف) بدلًا من ذلك", "نحو 734 كم، نحو 7 ساعات و40 دقيقة"], ["المنفذ", "البطحاء / الغويفات"]],
      "Dammam to Dubai by road: distance and time", "من الدمام إلى دبي برًّا: المسافة والمدة",
    ),
    replace: [
      ["en", "Most public route calculators give about 880 km and nine to nine and a half hours of driving, before border time. Sources differ, so treat it as approximate.", "About 813 km and 8 h 35 min of driving by the fastest route on Google Maps (checked 30 Nov 2026), before border time. From Al Ahsa it is about 734 km."],
      ["ar", "تذكر أغلب حاسبات المسافات العامة نحو 880 كم وتسع ساعات إلى تسع ساعات ونصف من القيادة قبل وقت المنفذ. وتختلف المصادر، فاعتبر الرقم تقريبيًا.", "نحو 813 كم و8 ساعات و35 دقيقة قيادة بأسرع مسار في خرائط جوجل (تحقق في 30 نوفمبر 2026) قبل وقت المنفذ. ومن الأحساء نحو 734 كم."],
    ],
  },
  [`${I}/riyadh-to-doha`]: {
    table: routeTable(
      [["Road distance, Riyadh to Doha", "About 583 km"], ["Driving time", "About 7 h without stops"], ["Crossing", "Salwa (Saudi Arabia) / Abu Samra (Qatar)"], ["Natural break", "Al Ahsa, about 175 km before the border"]],
      [["المسافة البرية من الرياض إلى الدوحة", "نحو 583 كم"], ["مدة القيادة", "نحو 7 ساعات دون توقف"], ["المنفذ", "سلوى (السعودية) / أبو سمرة (قطر)"], ["محطة استراحة طبيعية", "الأحساء، قبل المنفذ بنحو 175 كم"]],
      "Riyadh to Doha by road: distance, time and crossing", "من الرياض إلى الدوحة برًّا: المسافة والمدة والمنفذ",
    ),
    replace: [
      ["en", "Distance and time are approximate: public travel sources give about 570 to 580 km and 6 to 7 hours of driving, before border processing, which some travellers report can take up to around two hours.", "Google Maps (30 Nov 2026) gives about 583 km and 7 hours of driving by the fastest route, before border processing, which some travellers report can take up to around two hours."],
      ["ar", "والمسافة والزمن تقريبيان: فمصادر السفر العامة تذكر نحو 570 إلى 580 كم وما بين 6 و7 ساعات قيادة قبل إجراءات المنفذ، وقد يستغرق بعضها بحسب ما يذكره مسافرون نحو ساعتين.", "وتذكر خرائط جوجل (30 نوفمبر 2026) نحو 583 كم و7 ساعات قيادة بأسرع مسار قبل إجراءات المنفذ، التي قد تستغرق بحسب ما يذكره مسافرون نحو ساعتين."],
      ["en", "Public travel sources give roughly 570 to 580 km and 6 to 7 hours of driving before border processing. Treat that as approximate; the quotation covers planned timing.", "About 583 km and 7 hours of driving by the fastest route on Google Maps (checked 30 Nov 2026), before border processing at Salwa."],
      ["ar", "تذكر مصادر السفر العامة نحو 570 إلى 580 كم وما بين 6 و7 ساعات قيادة قبل إجراءات المنفذ. اعتبر ذلك تقريبيًا؛ ويغطي عرض السعر التوقيت المخطط.", "نحو 583 كم و7 ساعات قيادة بأسرع مسار في خرائط جوجل (تحقق في 30 نوفمبر 2026)، قبل إجراءات منفذ سلوى."],
    ],
  },
  [`${I}/dammam-to-doha`]: {
    table: routeTable(
      [["Road distance, Dammam to Doha", "About 340 km"], ["Driving time", "About 3 h 55 min without stops"], ["Crossing", "Salwa / Abu Samra"], ["Shorter start in Al Ahsa", "Hofuf to Doha is about 262 km"]],
      [["المسافة البرية من الدمام إلى الدوحة", "نحو 340 كم"], ["مدة القيادة", "نحو 3 ساعات و55 دقيقة دون توقف"], ["المنفذ", "سلوى / أبو سمرة"], ["انطلاق أقصر من الأحساء", "الهفوف إلى الدوحة نحو 262 كم"]],
      "Dammam to Doha by road: distance and time", "من الدمام إلى الدوحة برًّا: المسافة والمدة",
    ),
    replace: [
      ["en", "Public sources range from about 330 to 410 km and three and a half to five hours of driving, plus border time. Treat every figure as approximate.", "About 340 km and 3 h 55 min of driving by the fastest route on Google Maps (checked 30 Nov 2026), plus border time at Salwa."],
      ["ar", "تتراوح المصادر العامة بين نحو 330 و410 كم وثلاث ساعات ونصف إلى خمس ساعات قيادة، يضاف إليها وقت المنفذ. اعتبر كل رقم تقريبيًا.", "نحو 340 كم و3 ساعات و55 دقيقة قيادة بأسرع مسار في خرائط جوجل (تحقق في 30 نوفمبر 2026)، يضاف إليها وقت منفذ سلوى."],
      ["en", "and we do not publish a crossing time.", "so we do not estimate a crossing time."],
      ["ar", "ولا ننشر زمنًا للعبور.", "فلا نقدّر زمنًا للعبور."],
    ],
  },
  [`${I}/dammam-to-bahrain`]: {
    table: routeTable(
      [["Al Khobar to Manama", "About 53 km, about 1 h 05 min"], ["Dammam to Manama", "About 78 km, about 1 h 25 min"], ["Crossing", "King Fahd Causeway, about 25 km long"]],
      [["الخبر إلى المنامة", "نحو 53 كم، نحو ساعة و5 دقائق"], ["الدمام إلى المنامة", "نحو 78 كم، نحو ساعة و25 دقيقة"], ["المنفذ", "جسر الملك فهد، بطول نحو 25 كم"]],
      "Dammam and Al Khobar to Bahrain: distance and time", "من الدمام والخبر إلى البحرين: المسافة والمدة",
    ),
    replace: [
      ["en", "queues and processing times vary by day and hour and we do not publish a crossing time.", "queues and processing times vary by day and hour, so we do not estimate a crossing time."],
      ["ar", "ولا ننشر زمنًا للعبور.", "فلا نقدّر زمنًا للعبور."],
      ["en", "Crossing time depends on traffic and processing, so we do not publish a figure.", "Crossing time depends on traffic and processing, so we do not estimate it; Al Khobar to Manama is about 53 km of driving in total."],
    ],
  },
  [`${I}/riyadh-to-kuwait-city`]: {
    table: routeTable(
      [["Road distance, Riyadh to Kuwait City", "About 639 km"], ["Driving time", "About 8 h without stops"], ["Crossing", "Al Khafji (Saudi Arabia) / Al Nuwaiseeb (Kuwait)"]],
      [["المسافة البرية من الرياض إلى مدينة الكويت", "نحو 639 كم"], ["مدة القيادة", "نحو 8 ساعات دون توقف"], ["المنفذ", "الخفجي (السعودية) / النويصيب (الكويت)"]],
      "Riyadh to Kuwait City by road: distance and time", "من الرياض إلى الكويت برًّا: المسافة والمدة",
    ),
    replace: [
      ["en", "We do not publish a distance or duration here because no authoritative figure has been checked; the quotation covers the planned schedule, rest stops and expected border processing.", "Google Maps (30 Nov 2026) gives about 639 km and 8 hours of driving by the fastest route, which uses the Al Khafji crossing; the quotation covers rest stops and the planned schedule around border processing."],
      ["ar", "ولا ننشر هنا مسافة أو مدة لأننا لم نتحقق من رقم موثوق؛ فعرض السعر يغطي الجدول المخطط ومحطات الراحة والمدة المتوقعة لإجراءات المنفذ.", "وتذكر خرائط جوجل (30 نوفمبر 2026) نحو 639 كم و8 ساعات قيادة بأسرع مسار، وهو يمر بمنفذ الخفجي؛ ويغطي عرض السعر محطات الراحة والجدول المخطط حول إجراءات المنفذ."],
      ["en", "We do not publish an estimate. Timing, rest stops and border processing are covered in your quotation.", "About 639 km and 8 hours of driving on Google Maps (checked 30 Nov 2026), plus time at the Al Khafji border; rest stops are planned in your quotation."],
      ["ar", "لا ننشر تقديرًا. ويغطي عرض السعر التوقيت ومحطات الراحة وإجراءات المنفذ.", "نحو 639 كم و8 ساعات قيادة بحسب خرائط جوجل (تحقق في 30 نوفمبر 2026)، يضاف إليها وقت منفذ الخفجي؛ وتُخطَّط محطات الراحة في عرض السعر."],
    ],
  },
};

/* ───────────────────────── New route pages ───────────────────────── */

export const crossBorderNewPages: ServicePage[] = [
  {
    path: `${I}/al-ahsa-to-doha`,
    parent: `${X}/qatar`,
    variant: "default",
    service: "crossborder",
    related: [`${X}/qatar`, `${I}/dammam-to-doha`, `${I}/riyadh-to-doha`, `${C}/al-ahsa`, `${A}/al-ahsa-airport`, X],
    updated: U,
    copy: {
      en: {
        nav: "Al Ahsa to Doha",
        title: "Al Ahsa to Doha Private Car via Salwa",
        description: "Private car with driver from Al Ahsa (Hofuf, Al Mubarraz) to Doha via the Salwa border, about 262 km, and from Doha back to Al Ahsa. Written quote.",
        h1: "Al Ahsa to Doha by private car, the shortest Saudi road to Qatar",
        eyebrow: "Cross-border · Al Ahsa ⇄ Doha",
        answer: "A private Al Ahsa to Doha transfer is a car with a driver from Hofuf, Al Mubarraz or anywhere in Al Ahsa to Doha, Qatar, through the Salwa crossing, and back. Google Maps gives about 262 km and 3 h 15 min of driving, the shortest road from any Saudi city to Doha. The car is yours alone and each trip is quoted in writing.",
        summary: "The shortest Saudi road to Qatar: a private car from Hofuf and Al Mubarraz to Doha via Salwa.",
        sections: [
          { h: "Why Al Ahsa is the closest start", p: ["Salwa sits in the south-east of Al Ahsa governorate, about 174 km and 2 h 20 min from Hofuf on Route 615. That puts Al Ahsa well ahead of Dammam (about 340 km to Doha) and Riyadh (about 583 km). Families in Hofuf and Al Mubarraz visiting relatives in Qatar, and staff of companies with sites on both sides, often make the trip and back within a day."] },
          { h: "Pickup in Hofuf, Al Mubarraz and the oasis towns", p: ["Tell us the district or the address: central Hofuf, Al Mubarraz, the villages around Al Qarah or Al Oyun, or [Al Ahsa International Airport](services/airport-transfers/al-ahsa-airport) for a traveller who has just landed. Give the Doha end as precisely: a home, a hotel in West Bay or Lusail, or Hamad International Airport, which Google Maps puts about 270 km and 3 h 20 min from Hofuf."] },
          { h: "Doha to Al Ahsa: coming back", p: ["The reverse trip starts at a Doha address or Hamad International Airport and re-enters Saudi Arabia at Salwa. If you are flying into Doha to reach Al Ahsa, send your flight number and the driver plans around the arrival time; a return on another day can go in the same enquiry. For onward travel inside Saudi Arabia see [Al Ahsa city transport](services/city-transport/al-ahsa)."] },
          { h: "Day trip or overnight", p: ["Driving both ways takes about six and a half hours before any time at the border, so a same-day return is realistic only with an early start and a flexible finish. If the visit is longer, we quote the return as its own leg so the car is not waiting for you."] },
          { h: "Documents and the crossing", p: ["Every passenger needs the documents Qatar and Saudi Arabia require for their nationality and status. Check them with the [Qatar Ministry of Interior](https://portal.moi.gov.qa/) and the [Saudi visa portal](https://ksavisa.sa/) before booking. The quotation states which permitted partner and vehicle make the crossing; we do not estimate time at the border."] },
        ],
        table: { h: "Al Ahsa to Doha by road", head: ["Route", "Road distance", "Driving time"], rows: [["Hofuf to the Salwa crossing", "About 174 km", "About 2 h 20 min"], ["Hofuf to central Doha", "About 262 km", "About 3 h 15 min"], ["Hofuf to Hamad International Airport", "About 270 km", "About 3 h 20 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Al Ahsa to Doha enquiry", items: ["Pickup district in Al Ahsa and the Doha address or airport", "Date, time and any flight at Hamad International Airport", "One way, same-day return or a return on another date", "Passengers, large bags and child seats", "Each passenger's nationality and residency status"] },
        faqs: [
          { q: "How far is Al Ahsa from Doha by road?", a: "About 262 km from Hofuf to central Doha, roughly 3 h 15 min of driving on Google Maps (checked 30 Nov 2026), before border time." },
          { q: "How far is the Salwa border from Hofuf?", a: "About 174 km, roughly 2 h 20 min on Route 615." },
          { q: "Can I go from Al Ahsa to Doha and back in one day?", a: "It is possible with an early start: about six and a half hours of driving in total, plus the border twice. Tell us your plans and we quote a same-day return or two separate legs." },
          { q: "Can you collect me at Hamad International Airport and drive me to Al Ahsa?", a: "Yes, you can request it. Send the flight number; availability and the permitted vehicle are confirmed in the quotation." },
          { q: "Is the Al Ahsa to Doha car shared?", a: "No. It is a private car for your party only, door to door." },
        ],
      },
      ar: {
        nav: "الأحساء إلى الدوحة",
        title: "توصيل من الأحساء إلى الدوحة عبر منفذ سلوى",
        description: "سيارة خاصة مع سائق من الأحساء (الهفوف والمبرز) إلى الدوحة عبر منفذ سلوى، نحو 262 كم، ومن الدوحة إلى الأحساء. عرض سعر مكتوب.",
        h1: "من الأحساء إلى الدوحة بسيارة خاصة، أقصر طريق سعودي إلى قطر",
        eyebrow: "عبر الحدود · الأحساء ⇄ الدوحة",
        answer: "التوصيل الخاص من الأحساء إلى الدوحة سيارة مع سائق من الهفوف أو المبرز أو أي مكان في الأحساء إلى الدوحة في قطر عبر منفذ سلوى، وبالعكس. وتذكر خرائط جوجل نحو 262 كم و3 ساعات و15 دقيقة قيادة، وهو أقصر طريق من أي مدينة سعودية إلى الدوحة. السيارة لك وحدك، وتُسعَّر كل رحلة بعرض مكتوب.",
        summary: "أقصر طريق سعودي إلى قطر: سيارة خاصة من الهفوف والمبرز إلى الدوحة عبر سلوى.",
        sections: [
          { h: "لماذا الأحساء أقرب نقطة انطلاق", p: ["يقع منفذ سلوى جنوب شرق محافظة الأحساء، على بعد نحو 174 كم وساعتين و20 دقيقة من الهفوف عبر الطريق 615. وهذا يجعل الأحساء أقرب بكثير من الدمام (نحو 340 كم إلى الدوحة) والرياض (نحو 583 كم). ولذلك تقطع عائلات الهفوف والمبرز الرحلة لزيارة أقاربها في قطر، وكذلك موظفو الشركات التي لها مواقع على الجانبين، وكثيرًا ما يعودون في اليوم نفسه."] },
          { h: "الاستلام من الهفوف والمبرز وقرى الواحة", p: ["أخبرنا بالحي أو العنوان: وسط الهفوف أو المبرز أو القرى حول القارة والعيون، أو [مطار الأحساء الدولي](services/airport-transfers/al-ahsa-airport) لمن وصل للتو. وحدد الوجهة في الدوحة بالدقة نفسها: منزل أو فندق في الخليج الغربي أو لوسيل أو مطار حمد الدولي، الذي تضعه خرائط جوجل على بعد نحو 270 كم و3 ساعات و20 دقيقة من الهفوف."] },
          { h: "من الدوحة إلى الأحساء: رحلة العودة", p: ["تبدأ الرحلة العكسية من عنوان في الدوحة أو من مطار حمد الدولي وتعود إلى السعودية من منفذ سلوى. وإن كنت ستصل جوًّا إلى الدوحة لتتجه إلى الأحساء فأرسل رقم الرحلة ليخطط السائق حول موعد الوصول، ويمكن إضافة عودة في يوم آخر إلى الطلب نفسه. وللتنقل بعد ذلك داخل السعودية راجع [التنقل في الأحساء](services/city-transport/al-ahsa)."] },
          { h: "ذهاب وعودة في يوم واحد أم مبيت", p: ["تستغرق القيادة ذهابًا وإيابًا نحو ست ساعات ونصف قبل أي وقت عند المنفذ، فالعودة في اليوم نفسه واقعية فقط مع انطلاق مبكر ونهاية مرنة. وإن طالت الزيارة سعّرنا العودة رحلة مستقلة حتى لا تنتظرك السيارة."] },
          { h: "الوثائق والعبور", p: ["يحتاج كل راكب إلى الوثائق التي تشترطها قطر والسعودية لجنسيته ووضعه. تحقق منها عبر [وزارة الداخلية القطرية](https://portal.moi.gov.qa/) و[منصة التأشيرات السعودية](https://ksavisa.sa/) قبل الحجز. ويذكر عرض السعر الشريك والسيارة المصرّح لهما بالعبور، ولا نقدّر وقت الانتظار عند المنفذ."] },
        ],
        table: { h: "من الأحساء إلى الدوحة برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["الهفوف إلى منفذ سلوى", "نحو 174 كم", "نحو ساعتين و20 دقيقة"], ["الهفوف إلى وسط الدوحة", "نحو 262 كم", "نحو 3 ساعات و15 دقيقة"], ["الهفوف إلى مطار حمد الدولي", "نحو 270 كم", "نحو 3 ساعات و20 دقيقة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب الأحساء إلى الدوحة", items: ["حي الاستلام في الأحساء والعنوان أو المطار في الدوحة", "التاريخ والوقت وأي رحلة طيران من مطار حمد", "ذهاب فقط أم عودة في اليوم نفسه أم في تاريخ آخر", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة إقامته"] },
        faqs: [
          { q: "كم تبعد الأحساء عن الدوحة بالسيارة؟", a: "نحو 262 كم من الهفوف إلى وسط الدوحة، أي قرابة 3 ساعات و15 دقيقة قيادة بحسب خرائط جوجل (تحقق في 30 نوفمبر 2026)، قبل وقت المنفذ." },
          { q: "كم يبعد منفذ سلوى عن الهفوف؟", a: "نحو 174 كم، أي قرابة ساعتين و20 دقيقة عبر الطريق 615." },
          { q: "هل يمكنني الذهاب من الأحساء إلى الدوحة والعودة في يوم واحد؟", a: "ممكن مع انطلاق مبكر: نحو ست ساعات ونصف من القيادة إجمالًا مع عبور المنفذ مرتين. أخبرنا بخطتك ونسعّر عودة في اليوم نفسه أو رحلتين منفصلتين." },
          { q: "هل يمكنكم استلامي من مطار حمد الدولي وإيصالي إلى الأحساء؟", a: "نعم، يمكنك طلب ذلك. أرسل رقم الرحلة، ويؤكد عرض السعر التوفر والسيارة المصرّح لها." },
          { q: "هل سيارة الأحساء إلى الدوحة مشتركة؟", a: "لا. السيارة خاصة لك ولمرافقيك فقط، من الباب إلى الباب." },
        ],
      },
    },
  },
  {
    path: `${I}/dammam-to-kuwait-city`,
    parent: `${X}/kuwait`,
    variant: "default",
    service: "crossborder",
    related: [`${X}/kuwait`, `${I}/riyadh-to-kuwait-city`, `${A}/dammam-airport`, `${C}/dammam`, `${C}/jubail`, X],
    updated: U,
    copy: {
      en: {
        nav: "Dammam to Kuwait",
        title: "Dammam to Kuwait Private Car via Al Khafji",
        description: "Private car with driver from Dammam, Al Khobar, Jubail or Dammam airport to Kuwait City via Al Khafji, about 422 km, and back. Written quote.",
        h1: "Dammam to Kuwait City by private car, north along the Gulf coast",
        eyebrow: "Cross-border · Dammam ⇄ Kuwait",
        answer: "A private Dammam to Kuwait transfer is a car with a driver from Dammam, Al Khobar, Dhahran, Jubail or King Fahd International Airport to Kuwait City through the Al Khafji crossing, and back. Google Maps gives about 422 km and 4 h 30 min of driving from Dammam. The car carries only your party, and each journey is quoted in writing.",
        summary: "A private car north along the Gulf coast from Dammam, Al Khobar and Jubail to Kuwait City via Al Khafji.",
        sections: [
          { h: "The coast road to Al Khafji", p: ["From Dammam the road runs north on Route 95 past Jubail, then along the coast to Al Khafji, about 310 km and 3 h 05 min away. Kuwait's Al Nuwaiseeb post is on the other side, and Kuwait City is roughly another 110 km. Jubail is the closest large starting point, about 342 km from Kuwait City."] },
          { h: "Pickups from Dammam airport, Al Khobar and Jubail", p: ["Many travellers land at [King Fahd International Airport](services/airport-transfers/dammam-airport) and continue straight to Kuwait; the airport is about 406 km and 4 h 15 min from Kuwait City, and the driver works around your arrival time. Others start from a Corniche hotel in Al Khobar (about 442 km), a Dhahran compound or an address in [Jubail](services/city-transport/jubail)."] },
          { h: "Kuwait City to Dammam: the return", p: ["Pickups in Kuwait are usually in Kuwait City, Salmiya, Hawalli or Kuwait International Airport, ending at a home, hotel or office in Dammam, Al Khobar or Dhahran, or continuing to Dammam airport for a flight. Add the return date to the same enquiry, or request it later."] },
          { h: "Families and business travellers", p: ["This route is popular with families travelling between relatives on both sides of the border and with engineers and managers moving between Eastern Province industrial sites and Kuwait. For a family with luggage the [Hyundai Staria](fleet/hyundai-staria-with-driver) takes 7 passengers and 10 or more bags; executives often ask for a full-size SUV such as the GMC Yukon."] },
          { h: "Documents and the crossing", p: ["Check Kuwaiti requirements with the [Kuwait Ministry of Interior](https://www.moi.gov.kw/) and Saudi exit or re-entry on the [Saudi visa portal](https://ksavisa.sa/) for every passenger. The quotation names the permitted partner and vehicle for the crossing; time at Al Khafji varies, so we do not estimate it."] },
        ],
        table: { h: "Dammam, Al Khobar and Jubail to Kuwait City by road", head: ["Route", "Road distance", "Driving time"], rows: [["Dammam to the Al Khafji crossing", "About 310 km", "About 3 h 05 min"], ["Jubail to Kuwait City", "About 342 km", "About 3 h 45 min"], ["King Fahd International Airport to Kuwait City", "About 406 km", "About 4 h 15 min"], ["Dammam to Kuwait City", "About 422 km", "About 4 h 30 min"], ["Al Khobar to Kuwait City", "About 442 km", "About 4 h 50 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Dammam to Kuwait enquiry", items: ["Pickup in Dammam, Al Khobar, Dhahran, Jubail or the airport, and the Kuwait address", "Date, time and flight number if you are landing at Dammam", "One way or return, with the return date", "Passengers, large bags and child seats", "Each passenger's nationality and residency status"] },
        faqs: [
          { q: "How far is Dammam from Kuwait City by road?", a: "About 422 km and 4 h 30 min of driving on Google Maps (checked 30 Nov 2026), before time at the Al Khafji border." },
          { q: "Can you pick me up at Dammam airport and drive me to Kuwait?", a: "Yes, you can request it. King Fahd International Airport is about 406 km from Kuwait City; send your flight number so the pickup follows your arrival." },
          { q: "Which border does the Dammam to Kuwait road use?", a: "Al Khafji on the Saudi side and Al Nuwaiseeb on the Kuwaiti side, on the Gulf coast road." },
          { q: "Can a family with a lot of luggage travel from Dammam to Kuwait?", a: "Yes. Ask for the Hyundai Staria (7 passengers, 10 or more bags) or a full-size SUV; the quotation confirms the permitted vehicle." },
          { q: "Can you bring me from Kuwait City to Al Khobar?", a: "Yes, request the reverse journey from a Kuwait address or Kuwait International Airport to Al Khobar, Dammam or Dhahran." },
        ],
      },
      ar: {
        nav: "الدمام إلى الكويت",
        title: "توصيل من الدمام إلى الكويت عبر منفذ الخفجي",
        description: "سيارة خاصة مع سائق من الدمام أو الخبر أو الجبيل أو مطار الدمام إلى مدينة الكويت عبر الخفجي، نحو 422 كم، وبالعكس. عرض سعر مكتوب.",
        h1: "من الدمام إلى الكويت بسيارة خاصة على طريق الساحل شمالًا",
        eyebrow: "عبر الحدود · الدمام ⇄ الكويت",
        answer: "التوصيل الخاص من الدمام إلى الكويت سيارة مع سائق من الدمام أو الخبر أو الظهران أو الجبيل أو مطار الملك فهد الدولي إلى مدينة الكويت عبر منفذ الخفجي، وبالعكس. وتذكر خرائط جوجل نحو 422 كم و4 ساعات ونصف من القيادة من الدمام. السيارة لك ولمرافقيك فقط، وتُسعَّر كل رحلة بعرض مكتوب.",
        summary: "سيارة خاصة شمالًا على ساحل الخليج من الدمام والخبر والجبيل إلى مدينة الكويت عبر الخفجي.",
        sections: [
          { h: "الطريق الساحلي إلى الخفجي", p: ["من الدمام يتجه الطريق شمالًا على الطريق 95 مرورًا بالجبيل ثم بمحاذاة الساحل حتى الخفجي، على بعد نحو 310 كم و3 ساعات و5 دقائق. ويقابله منفذ النويصيب الكويتي، وتبعد مدينة الكويت نحو 110 كم أخرى. والجبيل أقرب نقطة انطلاق كبيرة، على بعد نحو 342 كم من مدينة الكويت."] },
          { h: "الاستلام من مطار الدمام والخبر والجبيل", p: ["يهبط كثير من المسافرين في [مطار الملك فهد الدولي](services/airport-transfers/dammam-airport) ويتجهون مباشرة إلى الكويت؛ ويبعد المطار نحو 406 كم و4 ساعات و15 دقيقة عن مدينة الكويت، ويرتب السائق الاستلام حسب موعد وصولك. ويبدأ آخرون من فندق على كورنيش الخبر (نحو 442 كم) أو مجمع سكني في الظهران أو عنوان في [الجبيل](services/city-transport/jubail)."] },
          { h: "من الكويت إلى الدمام: رحلة العودة", p: ["يكون الاستلام في الكويت عادة من مدينة الكويت أو السالمية أو حولي أو مطار الكويت الدولي، والتوصيل إلى منزل أو فندق أو مكتب في الدمام أو الخبر أو الظهران، أو إلى مطار الدمام للحاق برحلة. أضف تاريخ العودة إلى الطلب نفسه أو اطلبها لاحقًا."] },
          { h: "للعائلات ورجال الأعمال", p: ["يكثر هذا المسار بين العائلات التي يقيم أقاربها على جانبي الحدود، وبين المهندسين والمديرين المتنقلين بين المواقع الصناعية في المنطقة الشرقية والكويت. وللعائلة مع حقائب كثيرة يتسع فان [هيونداي ستاريا](fleet/hyundai-staria-with-driver) لـ7 ركاب و10 حقائب أو أكثر، ويطلب رجال الأعمال غالبًا سيارة دفع رباعي كبيرة مثل جمس يوكن."] },
          { h: "الوثائق والعبور", p: ["تحقق لكل راكب من المتطلبات الكويتية عبر [وزارة الداخلية الكويتية](https://www.moi.gov.kw/) ومن الخروج من السعودية أو العودة إليها عبر [منصة التأشيرات السعودية](https://ksavisa.sa/). ويذكر عرض السعر الشريك والسيارة المصرّح لهما بالعبور، أما وقت الانتظار في الخفجي فيتفاوت ولا نقدّره."] },
        ],
        table: { h: "من الدمام والخبر والجبيل إلى مدينة الكويت برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["الدمام إلى منفذ الخفجي", "نحو 310 كم", "نحو 3 ساعات و5 دقائق"], ["الجبيل إلى مدينة الكويت", "نحو 342 كم", "نحو 3 ساعات و45 دقيقة"], ["مطار الملك فهد الدولي إلى مدينة الكويت", "نحو 406 كم", "نحو 4 ساعات و15 دقيقة"], ["الدمام إلى مدينة الكويت", "نحو 422 كم", "نحو 4 ساعات ونصف"], ["الخبر إلى مدينة الكويت", "نحو 442 كم", "نحو 4 ساعات و50 دقيقة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب الدمام إلى الكويت", items: ["الاستلام من الدمام أو الخبر أو الظهران أو الجبيل أو المطار، والعنوان في الكويت", "التاريخ والوقت ورقم الرحلة إن كنت ستهبط في الدمام", "ذهاب فقط أم ذهاب وعودة، مع تاريخ العودة", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة إقامته"] },
        faqs: [
          { q: "كم تبعد الدمام عن مدينة الكويت بالسيارة؟", a: "نحو 422 كم و4 ساعات ونصف من القيادة بحسب خرائط جوجل (تحقق في 30 نوفمبر 2026)، قبل وقت منفذ الخفجي." },
          { q: "هل يمكنكم استلامي من مطار الدمام وإيصالي إلى الكويت؟", a: "نعم، يمكنك طلب ذلك. يبعد مطار الملك فهد الدولي نحو 406 كم عن مدينة الكويت؛ أرسل رقم رحلتك ليُرتَّب الاستلام بعد وصولك." },
          { q: "أي منفذ يستخدمه طريق الدمام إلى الكويت؟", a: "الخفجي من الجانب السعودي والنويصيب من الجانب الكويتي، على الطريق الساحلي." },
          { q: "هل تناسب الرحلة من الدمام إلى الكويت عائلة معها حقائب كثيرة؟", a: "نعم. اطلب هيونداي ستاريا (7 ركاب و10 حقائب أو أكثر) أو سيارة دفع رباعي كبيرة، ويؤكد عرض السعر السيارة المصرّح لها." },
          { q: "هل يمكنكم إحضاري من مدينة الكويت إلى الخبر؟", a: "نعم، اطلب الرحلة العكسية من عنوان في الكويت أو من مطار الكويت الدولي إلى الخبر أو الدمام أو الظهران." },
        ],
      },
    },
  },
];

/** Existing pages that should link to the two new routes from their main content. */
const backlinks: { path: string; section: number; text: L<string>; related: string }[] = [
  {
    path: `${C}/al-ahsa`, section: 0, related: `${I}/al-ahsa-to-doha`,
    text: { en: "Al Ahsa is also the shortest Saudi start for Qatar: see [Al Ahsa to Doha by private car](services/intercity-transfers/al-ahsa-to-doha).", ar: "والأحساء أيضًا أقرب نقطة انطلاق سعودية إلى قطر: راجع [التوصيل من الأحساء إلى الدوحة](services/intercity-transfers/al-ahsa-to-doha)." },
  },
  {
    path: `${I}/dammam-to-doha`, section: 0, related: `${I}/al-ahsa-to-doha`,
    text: { en: "If you start in Hofuf or Al Mubarraz, the [Al Ahsa to Doha route](services/intercity-transfers/al-ahsa-to-doha) is about 80 km shorter.", ar: "وإن كنت تبدأ من الهفوف أو المبرز فإن [مسار الأحساء إلى الدوحة](services/intercity-transfers/al-ahsa-to-doha) أقصر بنحو 80 كم." },
  },
  {
    path: `${I}/riyadh-to-kuwait-city`, section: 0, related: `${I}/dammam-to-kuwait-city`,
    text: { en: "From the Eastern Province the trip is shorter: see [Dammam to Kuwait City](services/intercity-transfers/dammam-to-kuwait-city).", ar: "ومن المنطقة الشرقية تكون الرحلة أقصر: راجع [من الدمام إلى الكويت](services/intercity-transfers/dammam-to-kuwait-city)." },
  },
  {
    path: `${A}/dammam-airport`, section: 0, related: `${I}/dammam-to-kuwait-city`,
    text: { en: "Travellers continuing abroad by road can book [Dammam to Kuwait City](services/intercity-transfers/dammam-to-kuwait-city) or [Dammam to Bahrain](services/intercity-transfers/dammam-to-bahrain) from the airport.", ar: "ويمكن لمن يواصل السفر برًّا إلى الخارج حجز [الدمام إلى الكويت](services/intercity-transfers/dammam-to-kuwait-city) أو [الدمام إلى البحرين](services/intercity-transfers/dammam-to-bahrain) من المطار." },
  },
  {
    path: `${C}/jubail`, section: 0, related: `${I}/dammam-to-kuwait-city`,
    text: { en: "Jubail is the closest large city to Kuwait by road; see [Dammam and Jubail to Kuwait City](services/intercity-transfers/dammam-to-kuwait-city).", ar: "والجبيل أقرب مدينة كبيرة إلى الكويت برًّا؛ راجع [من الدمام والجبيل إلى الكويت](services/intercity-transfers/dammam-to-kuwait-city)." },
  },
];

function swap(page: ServicePage, l: Locale, from: string, to: string) {
  const c = page.copy[l];
  for (const s of c.sections) {
    const i = s.p.findIndex((p) => p.includes(from));
    if (i >= 0) {
      s.p[i] = s.p[i].replace(from, to);
      return;
    }
  }
  for (const f of c.faqs)
    if (f.a.includes(from)) {
      f.a = f.a.replace(from, to);
      return;
    }
  throw new Error(`cross-border: text not found on ${page.path}/${l}: ${from.slice(0, 60)}`);
}

export function applyCrossBorder(pages: ServicePage[]) {
  const get = (path: string) => {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`cross-border: unknown page ${path}`);
    return p;
  };

  // Hub: full rewrite, keep URL and parent.
  const hub = get(X);
  hub.copy = { en: hubCopy.en, ar: hubCopy.ar };
  for (const l of ["en", "ar"] as Locale[]) hub.copy[l].table = hubTable[l];
  hub.updated = U;
  hub.related = [...new Set([...CROSS_BORDER_ROUTES, GMC, STARIA, `${S}/intercity-transfers`, `${A}/dammam-airport`, `${A}/riyadh-airport`])];

  for (const [path, c] of Object.entries(countries)) {
    const p = get(path);
    for (const l of ["en", "ar"] as Locale[]) {
      p.copy[l].table = c.table[l];
      p.copy[l].sections.push(...c.sections[l]);
      p.copy[l].faqs.push(...c.faqs[l]);
    }
    for (const [l, from, to] of c.replace ?? []) swap(p, l, from, to);
    for (const r of c.related) if (!p.related.includes(r)) p.related.push(r);
    p.updated = U;
  }

  for (const [path, r] of Object.entries(routes)) {
    const p = get(path);
    for (const [l, from, to] of r.replace) swap(p, l, from, to);
    for (const l of ["en", "ar"] as Locale[]) {
      if (r.table) {
        if (p.copy[l].table) (p.copy[l].tables ??= []).push({ after: 0, ...r.table[l] });
        else p.copy[l].table = r.table[l];
      }
      if (r.faqs) p.copy[l].faqs.push(...r.faqs[l]);
    }
    if (!p.related.includes(X)) p.related.push(X);
    p.updated = U;
  }

  for (const b of backlinks) {
    const p = get(b.path);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[b.section];
      if (!s) throw new Error(`cross-border: no section ${b.section} on ${b.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${b.text[l]}`];
    }
    if (!p.related.includes(b.related)) p.related.push(b.related);
  }

  for (const path of CLUSTER) get(path).service = "crossborder";
}
