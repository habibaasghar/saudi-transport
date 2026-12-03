import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";

/**
 * Inbound ("back") cross-border routes, 2026-12-04. The owner confirmed RideSaudi serves Bahrain, Qatar, the UAE,
 * Kuwait and Jordan in both directions and asked for separate return-direction pages. Autocomplete (gl=sa, EN + AR,
 * 4 Dec 2026) shows inbound intent of its own, led by airport arrivals: "bahrain airport to khobar taxi",
 * "توصيل من مطار البحرين الى الدمام", "kuwait to dammam taxi price", "توصيل من الكويت الى الرياض",
 * "private taxi from doha to riyadh", "dubai to riyadh car with driver". Each page is written from the arrival side
 * (pickup abroad, entry into Saudi Arabia, Saudi drop-off) so it does not repeat the outbound pair page.
 *
 * Distances: Google Maps, fastest suggested route, read 4 Dec 2026, border time excluded.
 */

const U = "2026-12-04";
const I = "services/intercity-transfers";
const X = "services/cross-border-transfers";
const A = "services/airport-transfers";
const C = "services/city-transport";

const SRC: Record<Locale, string> = {
  en: "Google Maps, fastest suggested route, checked 4 Dec 2026; border time not included",
  ar: "خرائط جوجل، أسرع مسار مقترح، تحقق في 4 ديسمبر 2026؛ دون وقت المنفذ",
};

export const crossBorderReversePages: ServicePage[] = [
  /* ───────── Bahrain (incl. BAH airport) to Al Khobar, Dammam, Dhahran ───────── */
  {
    path: `${I}/bahrain-to-dammam`,
    parent: `${X}/bahrain`,
    variant: "default",
    service: "crossborder",
    related: [`${I}/dammam-to-bahrain`, `${I}/bahrain-to-riyadh`, `${X}/bahrain`, `${A}/dammam-airport`, `${C}/al-khobar`, `${C}/dammam`],
    updated: U,
    copy: {
      en: {
        nav: "Bahrain to Khobar & Dammam",
        title: "Bahrain Airport to Khobar & Dammam Private Car",
        description: "Private car with driver from Bahrain International Airport or any Bahrain address to Al Khobar, Dammam or Dhahran over the King Fahd Causeway. Written quote.",
        h1: "Bahrain airport to Al Khobar, Dammam and Dhahran by private car",
        eyebrow: "Cross-border · Bahrain → Eastern Province",
        answer: "RideSaudi arranges a private car with a driver from Bahrain International Airport, a Manama hotel or any Bahrain address to Al Khobar, Dammam, Dhahran or King Fahd International Airport, over the King Fahd Causeway. Google Maps puts the airport about 55 km and an hour from Al Khobar. The car is yours alone, and each trip is quoted in writing.",
        summary: "From Bahrain International Airport or a Bahrain address to Al Khobar, Dammam and Dhahran over the causeway.",
        sections: [
          { h: "Why so many trips start at Bahrain airport", p: ["Many people who live or work in the Eastern Province fly in and out of Bahrain International Airport in Muharraq: some routes and fares are only available there, and Al Khobar is closer to it by road than Dammam's own airport is to parts of the city. The airport is about 55 km from Al Khobar, 79 km from Dammam and 88 km from Dhahran. Send your flight number and arrival time, and the pickup is planned around it."] },
          { h: "Over the causeway into Saudi Arabia", p: ["From Muharraq the road crosses Manama and Bahrain's west coast to the King Fahd Causeway. Passport and customs checks for both countries take place on the causeway itself, so the queue is the only part of the trip we cannot plan. Weekend evenings and holiday periods are usually the busiest; for a meeting or a flight on the Saudi side, leave margin. Causeway status and rules are published by the [King Fahd Causeway Authority](https://kfca.sa/)."] },
          { h: "Drop-off in Al Khobar, Dammam and Dhahran", p: ["Give the exact address: a Corniche hotel or home in [Al Khobar](services/city-transport/al-khobar), a compound or office in Dhahran, an address in [Dammam](services/city-transport/dammam), or [King Fahd International Airport](services/airport-transfers/dammam-airport) for an onward flight, about 105 km from Bahrain airport. Jubail and Al Ahsa can be quoted as the destination too."] },
          { h: "Entering Saudi Arabia: documents", p: ["Each passenger needs the right to enter Saudi Arabia: a Saudi ID, an iqama with a valid re-entry visa, a GCC national ID, or a visa. Check visitor eligibility on the [Saudi visa portal](https://ksavisa.sa/) and Bahrain exit rules with [Bahrain eVisa](https://www.evisa.gov.bh/) before booking. We arrange the road transport only and cannot confirm eligibility."] },
          { h: "Vehicles for airport arrivals", p: ["For a family landing with several suitcases, the [Hyundai Staria](fleet/hyundai-staria-with-driver) takes 7 passengers and 10 or more bags; executives often ask for a [GMC Yukon](fleet/gmc-yukon-with-driver) or a premium sedan. The quotation confirms the vehicle and the partner permitted to cross. For the trip the other way, see [Dammam and Al Khobar to Bahrain](services/intercity-transfers/dammam-to-bahrain)."] },
        ],
        table: { h: "Bahrain airport to the Eastern Province by road", head: ["Route", "Road distance", "Driving time"], rows: [["Bahrain International Airport to Al Khobar", "About 55 km", "About 1 h"], ["Bahrain International Airport to Dammam", "About 79 km", "About 1 h 15 min"], ["Bahrain International Airport to Dhahran", "About 88 km", "About 1 h 25 min"], ["Bahrain International Airport to King Fahd International Airport (DMM)", "About 105 km", "About 1 h 30 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Bahrain to Eastern Province enquiry", items: ["Flight number and landing time, or the Bahrain pickup address", "Drop-off address in Al Khobar, Dammam, Dhahran or DMM airport", "Passengers, large bags and child seats", "Each passenger's nationality and Saudi entry status", "Return trip to Bahrain, if needed"] },
        faqs: [
          { q: "How far is Bahrain airport from Al Khobar?", a: "About 55 km, roughly an hour of driving on Google Maps (checked 4 Dec 2026), plus time at the causeway checks." },
          { q: "Can you pick me up at Bahrain International Airport and take me to Dammam?", a: "Yes, you can request it. Send your flight number; Dammam is about 79 km from the airport and the quotation confirms the vehicle." },
          { q: "Is Bahrain airport a practical way to reach Dhahran?", a: "For many flights, yes: Dhahran is about 88 km from Bahrain International Airport by road. Compare it with your fare and flight times into Dammam." },
          { q: "Can I go from Bahrain airport straight to King Fahd International Airport?", a: "Yes. It is about 105 km. If you have a connecting flight, leave a wide margin for the causeway." },
          { q: "Who checks my documents for Saudi Arabia?", a: "Saudi passport and customs officers on the causeway. Check your entry eligibility on the Saudi visa portal before you travel." },
        ],
      },
      ar: {
        nav: "من البحرين إلى الخبر والدمام",
        title: "توصيل من مطار البحرين إلى الخبر والدمام",
        description: "سيارة خاصة مع سائق من مطار البحرين الدولي أو أي عنوان في البحرين إلى الخبر أو الدمام أو الظهران عبر جسر الملك فهد. عرض سعر مكتوب.",
        h1: "من مطار البحرين إلى الخبر والدمام والظهران بسيارة خاصة",
        eyebrow: "عبر الحدود · البحرين ← المنطقة الشرقية",
        answer: "ترتّب RideSaudi سيارة خاصة مع سائق من مطار البحرين الدولي أو فندق في المنامة أو أي عنوان في البحرين إلى الخبر أو الدمام أو الظهران أو مطار الملك فهد الدولي عبر جسر الملك فهد. وتضع خرائط جوجل المطار على بعد نحو 55 كم وساعة من الخبر. السيارة لك وحدك، وتُسعَّر كل رحلة بعرض مكتوب.",
        summary: "من مطار البحرين أو أي عنوان في البحرين إلى الخبر والدمام والظهران عبر الجسر.",
        sections: [
          { h: "لماذا تبدأ رحلات كثيرة من مطار البحرين", p: ["كثير من سكان المنطقة الشرقية والعاملين فيها يسافرون عبر مطار البحرين الدولي في المحرق، فبعض الرحلات والأسعار لا تتوفر إلا منه، والخبر أقرب إليه برًّا من قرب مطار الدمام لبعض أحيائها. ويبعد المطار نحو 55 كم عن الخبر و79 كم عن الدمام و88 كم عن الظهران. أرسل رقم رحلتك وموعد وصولها ويُخطَّط الاستلام حسبه."] },
          { h: "عبر الجسر إلى السعودية", p: ["من المحرق يعبر الطريق المنامة والساحل الغربي للبحرين حتى جسر الملك فهد. وتتم إجراءات الجوازات والجمارك للبلدين على الجسر نفسه، فالطابور هو الجزء الوحيد الذي لا يمكن تخطيطه. وتكون أمسيات نهاية الأسبوع والإجازات عادة الأكثر ازدحامًا؛ فإن كان لديك موعد أو رحلة في الجانب السعودي فاترك هامشًا. وتنشر [المؤسسة العامة لجسر الملك فهد](https://kfca.sa/) حالة الجسر وأنظمته."] },
          { h: "التوصيل في الخبر والدمام والظهران", p: ["حدد العنوان بدقة: فندق أو منزل على كورنيش [الخبر](services/city-transport/al-khobar)، أو مجمع سكني أو مكتب في الظهران، أو عنوان في [الدمام](services/city-transport/dammam)، أو [مطار الملك فهد الدولي](services/airport-transfers/dammam-airport) لرحلة لاحقة، على بعد نحو 105 كم من مطار البحرين. ويمكن تسعير الجبيل والأحساء وجهةً أيضًا."] },
          { h: "دخول السعودية: الوثائق", p: ["يحتاج كل راكب إلى ما يخوّله دخول السعودية: هوية سعودية، أو إقامة مع تأشيرة خروج وعودة سارية، أو هوية خليجية، أو تأشيرة. تحقق من أهلية الزوار عبر [منصة التأشيرات السعودية](https://ksavisa.sa/) ومن أنظمة الخروج من البحرين عبر [التأشيرة الإلكترونية للبحرين](https://www.evisa.gov.bh/) قبل الحجز. نحن نرتّب النقل البري فقط ولا نستطيع تأكيد الأهلية."] },
          { h: "سيارات مناسبة للقادمين من المطار", p: ["لعائلة تصل بعدة حقائب يتسع فان [هيونداي ستاريا](fleet/hyundai-staria-with-driver) لـ7 ركاب و10 حقائب أو أكثر، ويطلب رجال الأعمال غالبًا [جمس يوكن](fleet/gmc-yukon-with-driver) أو سيدان فاخرة. ويؤكد عرض السعر السيارة والشريك المصرّح له بالعبور. وللرحلة في الاتجاه المعاكس راجع [من الدمام والخبر إلى البحرين](services/intercity-transfers/dammam-to-bahrain)."] },
        ],
        table: { h: "من مطار البحرين إلى المنطقة الشرقية برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["مطار البحرين الدولي إلى الخبر", "نحو 55 كم", "نحو ساعة"], ["مطار البحرين الدولي إلى الدمام", "نحو 79 كم", "نحو ساعة و15 دقيقة"], ["مطار البحرين الدولي إلى الظهران", "نحو 88 كم", "نحو ساعة و25 دقيقة"], ["مطار البحرين الدولي إلى مطار الملك فهد الدولي", "نحو 105 كم", "نحو ساعة ونصف"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب البحرين إلى المنطقة الشرقية", items: ["رقم الرحلة وموعد الهبوط، أو عنوان الاستلام في البحرين", "عنوان التوصيل في الخبر أو الدمام أو الظهران أو مطار الدمام", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة دخوله إلى السعودية", "رحلة العودة إلى البحرين إن احتجتها"] },
        faqs: [
          { q: "كم يبعد مطار البحرين عن الخبر؟", a: "نحو 55 كم، أي قرابة ساعة قيادة بحسب خرائط جوجل (تحقق في 4 ديسمبر 2026)، يضاف إليها وقت الإجراءات على الجسر." },
          { q: "هل يمكنكم استلامي من مطار البحرين الدولي وإيصالي إلى الدمام؟", a: "نعم، يمكنك طلب ذلك. أرسل رقم رحلتك؛ تبعد الدمام نحو 79 كم عن المطار، ويؤكد عرض السعر السيارة." },
          { q: "هل مطار البحرين خيار عملي للوصول إلى الظهران؟", a: "في رحلات كثيرة نعم، فالظهران على بعد نحو 88 كم برًّا من مطار البحرين الدولي. قارن ذلك بسعر رحلتك ومواعيد الرحلات إلى الدمام." },
          { q: "هل يمكنني الذهاب من مطار البحرين مباشرة إلى مطار الملك فهد الدولي؟", a: "نعم، المسافة نحو 105 كم. وإن كانت لديك رحلة ربط فاترك هامشًا واسعًا لعبور الجسر." },
          { q: "من يتحقق من وثائقي لدخول السعودية؟", a: "موظفو الجوازات والجمارك السعوديون على الجسر. تحقق من أهليتك للدخول عبر منصة التأشيرات السعودية قبل السفر." },
        ],
      },
    },
  },

  /* ───────── Bahrain to Riyadh ───────── */
  {
    path: `${I}/bahrain-to-riyadh`,
    parent: `${X}/bahrain`,
    variant: "default",
    service: "crossborder",
    related: [`${I}/riyadh-to-manama`, `${I}/bahrain-to-dammam`, `${X}/bahrain`, `${A}/riyadh-airport`, `${C}/riyadh`],
    updated: U,
    copy: {
      en: {
        nav: "Bahrain to Riyadh",
        title: "Bahrain to Riyadh Private Car over the Causeway",
        description: "Private car with driver from Manama or Bahrain International Airport to Riyadh, about 474 km over the King Fahd Causeway. One way or return. Written quote.",
        h1: "Bahrain to Riyadh by private car, door to door over the causeway",
        eyebrow: "Cross-border · Bahrain → Riyadh",
        answer: "RideSaudi arranges a private car with a driver from a Manama hotel, a Bahrain home or Bahrain International Airport to any address in Riyadh, crossing at the King Fahd Causeway. Google Maps gives about 474 km and just under 5 hours of driving from the airport, before the causeway queue. The car carries only your party and the price is quoted in writing.",
        summary: "From Manama or Bahrain International Airport to Riyadh, about 474 km over the King Fahd Causeway.",
        sections: [
          { h: "Who books Bahrain to Riyadh by road", p: ["Mostly Riyadh families on their way home from a Bahrain weekend or holiday with children and luggage, people who flew into Bahrain because the flight suited them better, and business travellers moving between offices in Manama and Riyadh. For one person with hand luggage a flight is quicker; the road wins when there are several passengers, a lot of luggage, or two addresses that are far from either airport."] },
          { h: "The route: causeway, Eastern Province, Route 40", p: ["After the causeway checks the car passes Al Khobar and joins Route 40 west to Riyadh. Dammam is a natural break about an hour after the border, and the rest of the drive is open highway. Allow time for the causeway itself, which is busiest on weekend evenings and at the end of holidays."] },
          { h: "Drop-off in Riyadh", p: ["Give the district or exact address: north Riyadh, Olaya, KAFD, a hotel, a home, or [King Khalid International Airport](services/airport-transfers/riyadh-airport) for an onward flight. If part of the group stops in Dammam or Al Khobar on the way, say so and it is quoted as one journey. For the outbound trip see [Riyadh to Manama](services/intercity-transfers/riyadh-to-manama)."] },
          { h: "Documents for entering Saudi Arabia", p: ["Every passenger needs the right to enter Saudi Arabia: a Saudi ID, an iqama with a valid exit and re-entry visa, a GCC national ID or a visa. Check visitor rules on the [Saudi visa portal](https://ksavisa.sa/). Causeway notices are on the [King Fahd Causeway Authority](https://kfca.sa/) site. We do not issue visas or confirm eligibility."] },
        ],
        table: { h: "Bahrain to Riyadh by road", head: ["Route", "Road distance", "Driving time"], rows: [["Bahrain International Airport to Riyadh", "About 474 km", "About 4 h 55 min"], ["Bahrain International Airport to Dammam (natural break)", "About 79 km", "About 1 h 15 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Bahrain to Riyadh enquiry", items: ["Pickup: Bahrain hotel, home or flight number", "Drop-off address in Riyadh, or RUH airport and flight time", "Passengers, large bags and child seats", "Each passenger's nationality and Saudi entry status", "Any stop in Dammam or Al Khobar"] },
        faqs: [
          { q: "How long is the drive from Bahrain to Riyadh?", a: "About 474 km and just under 5 hours of driving from Bahrain International Airport on Google Maps (checked 4 Dec 2026), plus the causeway queue." },
          { q: "Can you collect us from a Manama hotel and drop us at home in Riyadh?", a: "Yes, door to door. Give both addresses and the passenger count; the quotation confirms the vehicle." },
          { q: "Can we stop in Dammam on the way from Bahrain to Riyadh?", a: "Yes. A drop-off or a break in Dammam or Al Khobar is added to the same quotation." },
          { q: "Is a private car from Bahrain to Riyadh shared?", a: "No. The vehicle carries only your group." },
        ],
      },
      ar: {
        nav: "من البحرين إلى الرياض",
        title: "توصيل من البحرين إلى الرياض عبر جسر الملك فهد",
        description: "سيارة خاصة مع سائق من المنامة أو مطار البحرين الدولي إلى الرياض، نحو 474 كم عبر جسر الملك فهد. ذهاب فقط أو ذهاب وعودة، بعرض سعر مكتوب.",
        h1: "من البحرين إلى الرياض بسيارة خاصة من الباب إلى الباب عبر الجسر",
        eyebrow: "عبر الحدود · البحرين ← الرياض",
        answer: "ترتّب RideSaudi سيارة خاصة مع سائق من فندق في المنامة أو منزل في البحرين أو مطار البحرين الدولي إلى أي عنوان في الرياض، بالعبور من جسر الملك فهد. وتذكر خرائط جوجل نحو 474 كم وأقل من 5 ساعات قيادة من المطار قبل انتظار الجسر. السيارة لك ولمرافقيك فقط، والسعر بعرض مكتوب.",
        summary: "من المنامة أو مطار البحرين الدولي إلى الرياض، نحو 474 كم عبر جسر الملك فهد.",
        sections: [
          { h: "من يحجز من البحرين إلى الرياض برًّا", p: ["في الغالب عائلات من الرياض عائدة من عطلة نهاية أسبوع أو إجازة في البحرين ومعها أطفال وحقائب، ومن سافر جوًّا إلى البحرين لأن الرحلة ناسبته أكثر، ورجال أعمال يتنقلون بين مكاتب في المنامة والرياض. لمسافر واحد بحقيبة يد الطيران أسرع؛ أما الطريق البري فيتفوق مع عدة ركاب أو حقائب كثيرة أو عنوانين بعيدين عن المطارين."] },
          { h: "المسار: الجسر ثم المنطقة الشرقية ثم الطريق 40", p: ["بعد إجراءات الجسر تمر السيارة بالخبر ثم تسلك الطريق 40 غربًا إلى الرياض. والدمام محطة استراحة طبيعية بعد نحو ساعة من المنفذ، وبقية الرحلة طريق سريع مفتوح. اترك وقتًا للجسر نفسه، فهو أكثر ازدحامًا في أمسيات نهاية الأسبوع ونهايات الإجازات."] },
          { h: "التوصيل في الرياض", p: ["حدد الحي أو العنوان: شمال الرياض أو العليا أو المركز المالي أو فندق أو منزل، أو [مطار الملك خالد الدولي](services/airport-transfers/riyadh-airport) لرحلة لاحقة. وإن نزل جزء من المجموعة في الدمام أو الخبر في الطريق فاذكر ذلك ليُسعَّر كرحلة واحدة. ولرحلة الذهاب راجع [من الرياض إلى المنامة](services/intercity-transfers/riyadh-to-manama)."] },
          { h: "وثائق دخول السعودية", p: ["يحتاج كل راكب إلى ما يخوّله دخول السعودية: هوية سعودية، أو إقامة مع تأشيرة خروج وعودة سارية، أو هوية خليجية، أو تأشيرة. تحقق من شروط الزوار عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)، وتنشر [المؤسسة العامة لجسر الملك فهد](https://kfca.sa/) إعلانات الجسر. لا نصدر تأشيرات ولا نؤكد الأهلية."] },
        ],
        table: { h: "من البحرين إلى الرياض برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["مطار البحرين الدولي إلى الرياض", "نحو 474 كم", "نحو 4 ساعات و55 دقيقة"], ["مطار البحرين الدولي إلى الدمام (استراحة طبيعية)", "نحو 79 كم", "نحو ساعة و15 دقيقة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب البحرين إلى الرياض", items: ["الاستلام: فندق أو منزل في البحرين أو رقم الرحلة", "عنوان التوصيل في الرياض أو مطار الرياض وموعد الرحلة", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة دخوله إلى السعودية", "أي توقف في الدمام أو الخبر"] },
        faqs: [
          { q: "كم تستغرق الرحلة بالسيارة من البحرين إلى الرياض؟", a: "نحو 474 كم وأقل من 5 ساعات قيادة من مطار البحرين الدولي بحسب خرائط جوجل (تحقق في 4 ديسمبر 2026)، يضاف إليها انتظار الجسر." },
          { q: "هل يمكنكم استلامنا من فندق في المنامة وإيصالنا إلى منزلنا في الرياض؟", a: "نعم، من الباب إلى الباب. أعطنا العنوانين وعدد الركاب، ويؤكد عرض السعر السيارة." },
          { q: "هل يمكننا التوقف في الدمام في الطريق من البحرين إلى الرياض؟", a: "نعم. يُضاف النزول أو الاستراحة في الدمام أو الخبر إلى عرض السعر نفسه." },
          { q: "هل السيارة الخاصة من البحرين إلى الرياض مشتركة؟", a: "لا. السيارة لمجموعتك فقط." },
        ],
      },
    },
  },

  /* ───────── Doha to Riyadh ───────── */
  {
    path: `${I}/doha-to-riyadh`,
    parent: `${X}/qatar`,
    variant: "default",
    service: "crossborder",
    related: [`${I}/riyadh-to-doha`, `${I}/al-ahsa-to-doha`, `${X}/qatar`, `${A}/riyadh-airport`, `${C}/riyadh`, `${C}/al-ahsa`],
    updated: U,
    copy: {
      en: {
        nav: "Doha to Riyadh",
        title: "Doha to Riyadh Private Car via Salwa",
        description: "Private car with driver from Doha or Hamad International Airport to Riyadh via Abu Samra and Salwa, about 597 km. Stops in Al Ahsa possible. Written quote.",
        h1: "Doha to Riyadh by private car, through Abu Samra and Salwa",
        eyebrow: "Cross-border · Doha → Riyadh",
        answer: "RideSaudi arranges a private car with a driver from a Doha hotel, home or Hamad International Airport to any address in Riyadh, leaving Qatar at Abu Samra and entering Saudi Arabia at Salwa. Google Maps gives about 597 km and 6 h 35 min from the airport, before border time. The car is for your party only and the trip is quoted in writing.",
        summary: "From Doha or Hamad International Airport to Riyadh via Abu Samra and Salwa, about 597 km.",
        sections: [
          { h: "Leaving Doha: pickups and Abu Samra", p: ["Pickups are usually at a hotel in West Bay or Lusail, a home, or Hamad International Airport after an arrival. The road runs south-west to Abu Samra, Qatar's exit post, and then to Salwa on the Saudi side. Check Qatari exit requirements with the [Qatar Ministry of Interior](https://portal.moi.gov.qa/) and Saudi entry for each passenger on the [Saudi visa portal](https://ksavisa.sa/)."] },
          { h: "Al Ahsa: the natural halfway stop", p: ["After Salwa the road passes through Al Ahsa governorate, about 270 km from Hamad airport. It is the obvious place for a meal or prayer break, and some travellers stay a night there before continuing; see [Al Ahsa city transport](services/city-transport/al-ahsa). From Al Ahsa, Route 10 runs on to Riyadh."] },
          { h: "Arriving in Riyadh", p: ["Give the Riyadh address or district, or [King Khalid International Airport](services/airport-transfers/riyadh-airport) if you are flying on. Families heading home after a Qatar visit often book this together with the outbound [Riyadh to Doha](services/intercity-transfers/riyadh-to-doha) trip so both legs use the same quotation."] },
          { h: "Road or flight from Doha", p: ["Flying Doha to Riyadh is about an hour in the air; for a single traveller it is usually faster. A car is chosen for families with luggage, groups who would buy several tickets, travellers with pets or bulky items, or when both ends of the journey are far from the airports."] },
        ],
        table: { h: "Doha to Saudi Arabia by road", head: ["Route", "Road distance", "Driving time"], rows: [["Hamad International Airport to Al Hofuf (Al Ahsa)", "About 274 km", "About 3 h 15 min"], ["Hamad International Airport to Dammam", "About 341 km", "About 3 h 50 min"], ["Hamad International Airport to Riyadh", "About 597 km", "About 6 h 35 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Doha to Riyadh enquiry", items: ["Doha pickup address or flight number at Hamad International Airport", "Riyadh drop-off address or RUH flight time", "Passengers, large bags and child seats", "Each passenger's nationality and Saudi entry status", "Any stop or overnight in Al Ahsa"] },
        faqs: [
          { q: "How far is Doha airport from Riyadh by road?", a: "About 597 km and 6 h 35 min of driving from Hamad International Airport on Google Maps (checked 4 Dec 2026), before time at Abu Samra and Salwa." },
          { q: "Can you collect me at Hamad International Airport and drive me to Riyadh?", a: "Yes, you can request it. Send your flight number; the quotation confirms the vehicle and the partner permitted to cross." },
          { q: "Can I be dropped in Dammam instead of Riyadh?", a: "Yes. Hamad airport to Dammam is about 341 km; see the table above and ask for that destination." },
          { q: "Is there a good place to stop between Doha and Riyadh?", a: "Al Ahsa, about 270 km from Hamad airport, is the usual break, and an overnight stop there can be quoted." },
        ],
      },
      ar: {
        nav: "من الدوحة إلى الرياض",
        title: "توصيل من الدوحة إلى الرياض عبر منفذ سلوى",
        description: "سيارة خاصة مع سائق من الدوحة أو مطار حمد الدولي إلى الرياض عبر أبو سمرة وسلوى، نحو 597 كم، مع إمكانية التوقف في الأحساء. عرض سعر مكتوب.",
        h1: "من الدوحة إلى الرياض بسيارة خاصة عبر أبو سمرة وسلوى",
        eyebrow: "عبر الحدود · الدوحة ← الرياض",
        answer: "ترتّب RideSaudi سيارة خاصة مع سائق من فندق أو منزل في الدوحة أو من مطار حمد الدولي إلى أي عنوان في الرياض، بالخروج من قطر عند أبو سمرة والدخول إلى السعودية عند سلوى. وتذكر خرائط جوجل نحو 597 كم و6 ساعات و35 دقيقة من المطار قبل وقت المنفذ. السيارة لمجموعتك فقط وتُسعَّر الرحلة بعرض مكتوب.",
        summary: "من الدوحة أو مطار حمد الدولي إلى الرياض عبر أبو سمرة وسلوى، نحو 597 كم.",
        sections: [
          { h: "الانطلاق من الدوحة: الاستلام ومنفذ أبو سمرة", p: ["يكون الاستلام عادة من فندق في الخليج الغربي أو لوسيل أو من منزل أو من مطار حمد الدولي بعد الوصول. ويتجه الطريق جنوبًا غربًا إلى أبو سمرة، منفذ الخروج القطري، ثم إلى سلوى في الجانب السعودي. تحقق من شروط الخروج من قطر عبر [وزارة الداخلية القطرية](https://portal.moi.gov.qa/) ومن دخول كل راكب إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)."] },
          { h: "الأحساء: محطة منتصف الطريق", p: ["بعد سلوى يمر الطريق بمحافظة الأحساء على بعد نحو 270 كم من مطار حمد، وهي المكان الطبيعي لاستراحة للطعام أو الصلاة، ويبيت فيها بعض المسافرين ليلة قبل المتابعة؛ راجع [التنقل في الأحساء](services/city-transport/al-ahsa). ومن الأحساء يكمل الطريق 10 إلى الرياض."] },
          { h: "الوصول إلى الرياض", p: ["أعطنا العنوان أو الحي في الرياض، أو [مطار الملك خالد الدولي](services/airport-transfers/riyadh-airport) إن كانت لديك رحلة لاحقة. وكثيرًا ما تحجز العائلات العائدة من زيارة قطر هذه الرحلة مع رحلة الذهاب [من الرياض إلى الدوحة](services/intercity-transfers/riyadh-to-doha) ليكون الاتجاهان في عرض سعر واحد."] },
          { h: "الطريق البري أم الطيران من الدوحة", p: ["الطيران من الدوحة إلى الرياض نحو ساعة في الجو، وهو أسرع غالبًا لمسافر واحد. أما السيارة فتُختار للعائلات مع الحقائب، والمجموعات التي كانت ستشتري عدة تذاكر، ومن يسافر بأغراض كبيرة، أو حين يكون طرفا الرحلة بعيدين عن المطارين."] },
        ],
        table: { h: "من الدوحة إلى السعودية برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["مطار حمد الدولي إلى الهفوف (الأحساء)", "نحو 274 كم", "نحو 3 ساعات و15 دقيقة"], ["مطار حمد الدولي إلى الدمام", "نحو 341 كم", "نحو 3 ساعات و50 دقيقة"], ["مطار حمد الدولي إلى الرياض", "نحو 597 كم", "نحو 6 ساعات و35 دقيقة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب الدوحة إلى الرياض", items: ["عنوان الاستلام في الدوحة أو رقم الرحلة في مطار حمد", "عنوان التوصيل في الرياض أو موعد رحلتك من مطار الرياض", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة دخوله إلى السعودية", "أي توقف أو مبيت في الأحساء"] },
        faqs: [
          { q: "كم يبعد مطار الدوحة عن الرياض برًّا؟", a: "نحو 597 كم و6 ساعات و35 دقيقة قيادة من مطار حمد الدولي بحسب خرائط جوجل (تحقق في 4 ديسمبر 2026)، قبل وقت منفذي أبو سمرة وسلوى." },
          { q: "هل يمكنكم استلامي من مطار حمد الدولي وإيصالي إلى الرياض؟", a: "نعم، يمكنك طلب ذلك. أرسل رقم رحلتك، ويؤكد عرض السعر السيارة والشريك المصرّح له بالعبور." },
          { q: "هل يمكن أن أنزل في الدمام بدل الرياض؟", a: "نعم. يبعد مطار حمد عن الدمام نحو 341 كم؛ راجع الجدول أعلاه واطلب هذه الوجهة." },
          { q: "هل يوجد مكان مناسب للتوقف بين الدوحة والرياض؟", a: "الأحساء، على بعد نحو 270 كم من مطار حمد، هي الاستراحة المعتادة، ويمكن تسعير مبيت فيها." },
        ],
      },
    },
  },

  /* ───────── Kuwait to Dammam / Eastern Province ───────── */
  {
    path: `${I}/kuwait-to-dammam`,
    parent: `${X}/kuwait`,
    variant: "default",
    service: "crossborder",
    related: [`${I}/dammam-to-kuwait-city`, `${I}/kuwait-to-riyadh`, `${X}/kuwait`, `${A}/dammam-airport`, `${C}/jubail`, `${C}/al-khobar`],
    updated: U,
    copy: {
      en: {
        nav: "Kuwait to Dammam",
        title: "Kuwait to Dammam Private Car via Al Khafji",
        description: "Private car with driver from Kuwait City or Kuwait International Airport to Dammam, Al Khobar, Jubail or Dammam airport via Al Khafji. Written quote.",
        h1: "Kuwait to Dammam, Al Khobar and Jubail by private car",
        eyebrow: "Cross-border · Kuwait → Eastern Province",
        answer: "RideSaudi arranges a private car with a driver from Kuwait City, Salmiya or Kuwait International Airport to Dammam, Al Khobar, Jubail or King Fahd International Airport, leaving Kuwait at Al Nuwaiseeb and entering Saudi Arabia at Al Khafji. Google Maps gives about 413 km and 4 h 20 min from Kuwait airport to Dammam. The car is yours alone and the trip is quoted in writing.",
        summary: "From Kuwait City or Kuwait International Airport south along the coast to Dammam, Al Khobar and Jubail.",
        sections: [
          { h: "South along the coast from Kuwait", p: ["The road leaves Kuwait at Al Nuwaiseeb and enters Saudi Arabia at Al Khafji, then follows Route 95 south along the Gulf. Jubail comes first, about 335 km from Kuwait airport, then Dammam and Al Khobar. Check Kuwaiti exit rules with the [Kuwait Ministry of Interior](https://www.moi.gov.kw/) and Saudi entry on the [Saudi visa portal](https://ksavisa.sa/)."] },
          { h: "Straight to Dammam airport", p: ["Some travellers drive from Kuwait to catch a flight from [King Fahd International Airport](services/airport-transfers/dammam-airport), about 390 km and 4 hours from Kuwait International Airport. Send the flight time and leave margin for Al Khafji, which can be slow at weekends and holidays."] },
          { h: "Jubail and the industrial cities", p: ["Engineers and managers moving between Kuwait and the industrial areas of [Jubail](services/city-transport/jubail) often ask for a pickup at a Kuwait office or hotel and drop-off at a Royal Commission address or camp gate. Give the gate or address so the driver knows the entry point."] },
          { h: "Vehicles and the way back", p: ["Families usually ask for the [Hyundai Staria](fleet/hyundai-staria-with-driver) (7 passengers, 10 or more bags) or a full-size SUV such as the GMC Yukon. The quotation confirms the vehicle and the partner permitted to cross. For the outbound trip see [Dammam to Kuwait City](services/intercity-transfers/dammam-to-kuwait-city)."] },
        ],
        table: { h: "Kuwait airport to the Eastern Province by road", head: ["Route", "Road distance", "Driving time"], rows: [["Kuwait International Airport to Jubail", "About 335 km", "About 3 h 40 min"], ["Kuwait International Airport to King Fahd International Airport (DMM)", "About 390 km", "About 4 h 10 min"], ["Kuwait International Airport to Dammam", "About 413 km", "About 4 h 20 min"], ["Kuwait International Airport to Al Khobar", "About 434 km", "About 4 h 35 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Kuwait to Eastern Province enquiry", items: ["Kuwait pickup address or flight number", "Drop-off in Dammam, Al Khobar, Jubail or DMM airport", "Passengers, large bags and child seats", "Each passenger's nationality and Saudi entry status", "Return trip to Kuwait, if needed"] },
        faqs: [
          { q: "How long does it take from Kuwait to Dammam by car?", a: "About 4 h 20 min of driving for roughly 413 km from Kuwait International Airport on Google Maps (checked 4 Dec 2026), plus time at Al Nuwaiseeb and Al Khafji." },
          { q: "Can you take me from Kuwait airport to Dammam airport?", a: "Yes, you can request it. It is about 390 km; send both flight times so the plan leaves enough margin." },
          { q: "Can I be dropped in Jubail on the way from Kuwait?", a: "Yes. Jubail is about 335 km from Kuwait airport and comes before Dammam on the road." },
          { q: "Is the Kuwait to Dammam car private?", a: "Yes. Only your party travels in the vehicle." },
        ],
      },
      ar: {
        nav: "من الكويت إلى الدمام",
        title: "توصيل من الكويت إلى الدمام عبر منفذ الخفجي",
        description: "سيارة خاصة مع سائق من مدينة الكويت أو مطار الكويت الدولي إلى الدمام أو الخبر أو الجبيل أو مطار الدمام عبر الخفجي. عرض سعر مكتوب.",
        h1: "من الكويت إلى الدمام والخبر والجبيل بسيارة خاصة",
        eyebrow: "عبر الحدود · الكويت ← المنطقة الشرقية",
        answer: "ترتّب RideSaudi سيارة خاصة مع سائق من مدينة الكويت أو السالمية أو مطار الكويت الدولي إلى الدمام أو الخبر أو الجبيل أو مطار الملك فهد الدولي، بالخروج من الكويت عند النويصيب والدخول إلى السعودية عند الخفجي. وتذكر خرائط جوجل نحو 413 كم و4 ساعات و20 دقيقة من مطار الكويت إلى الدمام. السيارة لك وحدك وتُسعَّر الرحلة بعرض مكتوب.",
        summary: "من مدينة الكويت أو مطار الكويت الدولي جنوبًا على الساحل إلى الدمام والخبر والجبيل.",
        sections: [
          { h: "جنوبًا على الساحل من الكويت", p: ["يخرج الطريق من الكويت عند النويصيب ويدخل السعودية عند الخفجي، ثم يتبع الطريق 95 جنوبًا بمحاذاة الخليج. تأتي الجبيل أولًا على بعد نحو 335 كم من مطار الكويت، ثم الدمام والخبر. تحقق من شروط الخروج من الكويت عبر [وزارة الداخلية الكويتية](https://www.moi.gov.kw/) ومن الدخول إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)."] },
          { h: "مباشرة إلى مطار الدمام", p: ["يسافر بعضهم برًّا من الكويت للحاق برحلة من [مطار الملك فهد الدولي](services/airport-transfers/dammam-airport)، على بعد نحو 390 كم و4 ساعات من مطار الكويت الدولي. أرسل موعد الرحلة واترك هامشًا لمنفذ الخفجي الذي قد يكون بطيئًا في عطلات نهاية الأسبوع والإجازات."] },
          { h: "الجبيل والمدن الصناعية", p: ["يطلب المهندسون والمديرون المتنقلون بين الكويت والمناطق الصناعية في [الجبيل](services/city-transport/jubail) غالبًا الاستلام من مكتب أو فندق في الكويت والتوصيل إلى عنوان في الهيئة الملكية أو بوابة سكن عمال. أعطنا البوابة أو العنوان ليعرف السائق نقطة الدخول."] },
          { h: "السيارات ورحلة العودة", p: ["تطلب العائلات عادة [هيونداي ستاريا](fleet/hyundai-staria-with-driver) (7 ركاب و10 حقائب أو أكثر) أو سيارة دفع رباعي كبيرة مثل جمس يوكن. ويؤكد عرض السعر السيارة والشريك المصرّح له بالعبور. ولرحلة الذهاب راجع [من الدمام إلى الكويت](services/intercity-transfers/dammam-to-kuwait-city)."] },
        ],
        table: { h: "من مطار الكويت إلى المنطقة الشرقية برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["مطار الكويت الدولي إلى الجبيل", "نحو 335 كم", "نحو 3 ساعات و40 دقيقة"], ["مطار الكويت الدولي إلى مطار الملك فهد الدولي", "نحو 390 كم", "نحو 4 ساعات و10 دقائق"], ["مطار الكويت الدولي إلى الدمام", "نحو 413 كم", "نحو 4 ساعات و20 دقيقة"], ["مطار الكويت الدولي إلى الخبر", "نحو 434 كم", "نحو 4 ساعات و35 دقيقة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب الكويت إلى المنطقة الشرقية", items: ["عنوان الاستلام في الكويت أو رقم الرحلة", "التوصيل في الدمام أو الخبر أو الجبيل أو مطار الدمام", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة دخوله إلى السعودية", "رحلة العودة إلى الكويت إن احتجتها"] },
        faqs: [
          { q: "كم تستغرق الرحلة من الكويت إلى الدمام بالسيارة؟", a: "نحو 4 ساعات و20 دقيقة قيادة لمسافة 413 كم تقريبًا من مطار الكويت الدولي بحسب خرائط جوجل (تحقق في 4 ديسمبر 2026)، يضاف إليها وقت منفذي النويصيب والخفجي." },
          { q: "هل يمكنكم توصيلي من مطار الكويت إلى مطار الدمام؟", a: "نعم، يمكنك طلب ذلك. المسافة نحو 390 كم؛ أرسل موعدي الرحلتين ليترك التخطيط هامشًا كافيًا." },
          { q: "هل يمكن أن أنزل في الجبيل في الطريق من الكويت؟", a: "نعم. تبعد الجبيل نحو 335 كم عن مطار الكويت وتأتي قبل الدمام على الطريق." },
          { q: "هل سيارة الكويت إلى الدمام خاصة؟", a: "نعم. لا يركب في السيارة إلا مجموعتك." },
        ],
      },
    },
  },

  /* ───────── Kuwait to Riyadh ───────── */
  {
    path: `${I}/kuwait-to-riyadh`,
    parent: `${X}/kuwait`,
    variant: "default",
    service: "crossborder",
    related: [`${I}/riyadh-to-kuwait-city`, `${I}/kuwait-to-dammam`, `${X}/kuwait`, `${A}/riyadh-airport`, `${C}/riyadh`],
    updated: U,
    copy: {
      en: {
        nav: "Kuwait to Riyadh",
        title: "Kuwait to Riyadh Private Car with Driver",
        description: "Private car with driver from Kuwait City or Kuwait International Airport to Riyadh or King Khalid International Airport, about 631 km. Written quote.",
        h1: "Kuwait to Riyadh by private car, a full day on the road",
        eyebrow: "Cross-border · Kuwait → Riyadh",
        answer: "RideSaudi arranges a private car with a driver from a Kuwait City address or Kuwait International Airport to Riyadh or King Khalid International Airport. Google Maps gives about 631 km and 7 h 15 min from Kuwait airport to central Riyadh, before border time. The vehicle carries only your party, and the trip is quoted in writing with the vehicle and crossing arrangements.",
        summary: "From Kuwait City or Kuwait International Airport to Riyadh, about 631 km.",
        sections: [
          { h: "A long day, best started early", p: ["With about seven hours of driving plus the border, most travellers leave Kuwait in the morning to reach Riyadh by evening. Plan meal and prayer breaks with the driver. Google Maps routes this trip through the Al Khafji crossing on the coast before turning inland."] },
          { h: "Ending at King Khalid International Airport", p: ["Some travellers drive to Riyadh to fly onwards. [King Khalid International Airport](services/airport-transfers/riyadh-airport) is about 603 km and 7 hours from Kuwait airport by road. For a same-day flight, leave a very wide margin or travel the day before."] },
          { h: "Families and relocations", p: ["The road suits families moving between Kuwait and Riyadh with many bags, and people who prefer one door-to-door journey to two airport transfers and a flight. For the trip the other way see [Riyadh to Kuwait City](services/intercity-transfers/riyadh-to-kuwait-city); for the shorter coastal route see [Kuwait to Dammam](services/intercity-transfers/kuwait-to-dammam)."] },
          { h: "Documents", p: ["Check Kuwaiti exit rules with the [Kuwait Ministry of Interior](https://www.moi.gov.kw/) and Saudi entry for every passenger on the [Saudi visa portal](https://ksavisa.sa/). RideSaudi arranges the transport only and cannot confirm eligibility."] },
        ],
        table: { h: "Kuwait to Riyadh by road", head: ["Route", "Road distance", "Driving time"], rows: [["Kuwait International Airport to King Khalid International Airport (RUH)", "About 603 km", "About 7 h"], ["Kuwait International Airport to central Riyadh", "About 631 km", "About 7 h 15 min"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Kuwait to Riyadh enquiry", items: ["Kuwait pickup address or flight number", "Riyadh address or RUH flight time", "Passengers, large bags and child seats", "Each passenger's nationality and Saudi entry status", "Preferred departure time"] },
        faqs: [
          { q: "How far is Kuwait from Riyadh by car?", a: "About 631 km and 7 h 15 min from Kuwait International Airport to central Riyadh on Google Maps (checked 4 Dec 2026), before border time." },
          { q: "Can you drive me from Kuwait to Riyadh airport?", a: "Yes, you can request it. King Khalid International Airport is about 603 km from Kuwait airport; leave a wide margin before any flight." },
          { q: "Which border does the Kuwait to Riyadh drive use?", a: "Google Maps routes it through Al Nuwaiseeb on the Kuwaiti side and Al Khafji on the Saudi side." },
          { q: "Can the same booking include a return to Kuwait?", a: "Yes. Give the return date and it is quoted with the outbound leg." },
        ],
      },
      ar: {
        nav: "من الكويت إلى الرياض",
        title: "توصيل من الكويت إلى الرياض بسيارة خاصة مع سائق",
        description: "سيارة خاصة مع سائق من مدينة الكويت أو مطار الكويت الدولي إلى الرياض أو مطار الملك خالد الدولي، نحو 631 كم. عرض سعر مكتوب.",
        h1: "من الكويت إلى الرياض بسيارة خاصة، يوم كامل على الطريق",
        eyebrow: "عبر الحدود · الكويت ← الرياض",
        answer: "ترتّب RideSaudi سيارة خاصة مع سائق من عنوان في مدينة الكويت أو من مطار الكويت الدولي إلى الرياض أو مطار الملك خالد الدولي. وتذكر خرائط جوجل نحو 631 كم و7 ساعات و15 دقيقة من مطار الكويت إلى وسط الرياض قبل وقت المنفذ. السيارة لمجموعتك فقط، وتُسعَّر الرحلة بعرض مكتوب يوضح السيارة وترتيبات العبور.",
        summary: "من مدينة الكويت أو مطار الكويت الدولي إلى الرياض، نحو 631 كم.",
        sections: [
          { h: "يوم طويل يُفضَّل أن يبدأ مبكرًا", p: ["مع نحو سبع ساعات قيادة إضافة إلى المنفذ، يغادر أغلب المسافرين الكويت صباحًا ليصلوا إلى الرياض مساءً. خطط لاستراحات الطعام والصلاة مع السائق. وتوجّه خرائط جوجل هذه الرحلة عبر منفذ الخفجي على الساحل قبل الاتجاه إلى الداخل."] },
          { h: "الانتهاء في مطار الملك خالد الدولي", p: ["يسافر بعضهم برًّا إلى الرياض ليكمل جوًّا. ويبعد [مطار الملك خالد الدولي](services/airport-transfers/riyadh-airport) نحو 603 كم و7 ساعات برًّا عن مطار الكويت. ولرحلة في اليوم نفسه اترك هامشًا واسعًا جدًا أو سافر قبلها بيوم."] },
          { h: "للعائلات والانتقال", p: ["يناسب الطريق البري العائلات المنتقلة بين الكويت والرياض بحقائب كثيرة، ومن يفضل رحلة واحدة من الباب إلى الباب على مشوارين إلى المطار ورحلة طيران. وللاتجاه المعاكس راجع [من الرياض إلى الكويت](services/intercity-transfers/riyadh-to-kuwait-city)، وللمسار الساحلي الأقصر راجع [من الكويت إلى الدمام](services/intercity-transfers/kuwait-to-dammam)."] },
          { h: "الوثائق", p: ["تحقق من شروط الخروج من الكويت عبر [وزارة الداخلية الكويتية](https://www.moi.gov.kw/) ومن دخول كل راكب إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/). ترتّب RideSaudi النقل فقط ولا تستطيع تأكيد الأهلية."] },
        ],
        table: { h: "من الكويت إلى الرياض برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["مطار الكويت الدولي إلى مطار الملك خالد الدولي", "نحو 603 كم", "نحو 7 ساعات"], ["مطار الكويت الدولي إلى وسط الرياض", "نحو 631 كم", "نحو 7 ساعات و15 دقيقة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب الكويت إلى الرياض", items: ["عنوان الاستلام في الكويت أو رقم الرحلة", "العنوان في الرياض أو موعد رحلتك من مطار الرياض", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة دخوله إلى السعودية", "وقت الانطلاق المفضل"] },
        faqs: [
          { q: "كم تبعد الكويت عن الرياض بالسيارة؟", a: "نحو 631 كم و7 ساعات و15 دقيقة من مطار الكويت الدولي إلى وسط الرياض بحسب خرائط جوجل (تحقق في 4 ديسمبر 2026)، قبل وقت المنفذ." },
          { q: "هل يمكنكم توصيلي من الكويت إلى مطار الرياض؟", a: "نعم، يمكنك طلب ذلك. يبعد مطار الملك خالد الدولي نحو 603 كم عن مطار الكويت؛ اترك هامشًا واسعًا قبل أي رحلة." },
          { q: "أي منفذ تستخدمه رحلة الكويت إلى الرياض؟", a: "توجّهها خرائط جوجل عبر النويصيب في الجانب الكويتي والخفجي في الجانب السعودي." },
          { q: "هل يمكن أن يشمل الحجز نفسه العودة إلى الكويت؟", a: "نعم. أعطنا تاريخ العودة ويُسعَّر مع رحلة الذهاب." },
        ],
      },
    },
  },

  /* ───────── Dubai / Abu Dhabi to Riyadh ───────── */
  {
    path: `${I}/dubai-to-riyadh`,
    parent: `${X}/uae`,
    variant: "default",
    service: "crossborder",
    related: [`${I}/riyadh-to-dubai`, `${I}/riyadh-to-abu-dhabi`, `${X}/uae`, `${A}/riyadh-airport`, `${C}/riyadh`],
    updated: U,
    copy: {
      en: {
        nav: "Dubai to Riyadh",
        title: "Dubai to Riyadh Private Car with Driver",
        description: "Private car with driver from Dubai, Dubai airport or Abu Dhabi to Riyadh via Ghuwaifat and Al Batha, about 1,006 km. Families and executives. Written quote.",
        h1: "Dubai to Riyadh by private car, via Ghuwaifat and Al Batha",
        eyebrow: "Cross-border · UAE → Riyadh",
        answer: "RideSaudi arranges a private car with a driver from a Dubai hotel or home, Dubai International Airport, or Abu Dhabi to any address in Riyadh, leaving the UAE at Ghuwaifat and entering Saudi Arabia at Al Batha. Google Maps gives about 1,006 km and 11 hours from Dubai airport, before border time. The car is for your party only and the trip is quoted in writing.",
        summary: "From Dubai, Dubai International Airport or Abu Dhabi to Riyadh, about 1,006 km via Ghuwaifat and Al Batha.",
        sections: [
          { h: "Picking up in Dubai or Abu Dhabi", p: ["Pickups are usually at a Dubai hotel or home, Dubai International Airport, or on the way at an Abu Dhabi address or Zayed International Airport, which saves about 110 km: Google Maps puts Zayed airport about 894 km and 9 h 45 min from Riyadh. Check UAE exit rules with [UAE ICP](https://icp.gov.ae/) and Saudi entry on the [Saudi visa portal](https://ksavisa.sa/)."] },
          { h: "Planning an eleven-hour journey", p: ["This is the longest regular cross-border request, so the plan matters more than on any other route. Most travellers leave before dawn to cross Ghuwaifat and Al Batha in daylight and reach Riyadh by evening; some prefer an overnight stop. The quotation sets out the timing, the breaks and whether one driver or a relay is used."] },
          { h: "Arriving in Riyadh", p: ["Give the Riyadh address or district, or [King Khalid International Airport](services/airport-transfers/riyadh-airport) for an onward flight. Families returning from a UAE holiday often book this with the outbound [Riyadh to Dubai](services/intercity-transfers/riyadh-to-dubai) trip so both legs are on one quotation."] },
          { h: "When the road beats flying", p: ["For one or two people the flight is faster. A car makes sense for large families or groups, for people moving house or carrying bulky luggage, and for travellers who want to avoid four airport transfers. Full-size SUVs such as the [GMC Yukon](fleet/gmc-yukon-with-driver) and Suburban are the usual choice for comfort on a journey this long."] },
        ],
        table: { h: "UAE to Riyadh by road", head: ["Route", "Road distance", "Driving time"], rows: [["Zayed International Airport (Abu Dhabi) to Riyadh", "About 894 km", "About 9 h 45 min"], ["Dubai International Airport to Riyadh", "About 1,006 km", "About 11 h"], ["Source", SRC.en, ""]] },
        checklist: { h: "Include this in your Dubai to Riyadh enquiry", items: ["Pickup in Dubai or Abu Dhabi, or flight number", "Riyadh address or RUH flight time", "Passengers, large bags and child seats", "Each passenger's nationality and Saudi entry status", "Overnight stop or straight through"] },
        faqs: [
          { q: "How long is the drive from Dubai to Riyadh?", a: "About 1,006 km and 11 hours of driving from Dubai International Airport on Google Maps (checked 4 Dec 2026), before time at Ghuwaifat and Al Batha." },
          { q: "Is it shorter to start the Riyadh trip in Abu Dhabi?", a: "Yes. From Zayed International Airport it is about 894 km and 9 h 45 min, so an Abu Dhabi pickup saves over an hour." },
          { q: "Can I book a GMC from Dubai to Riyadh?", a: "You can ask for one. Full-size SUVs are in the partner network, and the quotation confirms a vehicle permitted to cross on your date." },
          { q: "Can the trip from Dubai to Riyadh include an overnight stop?", a: "Yes. Tell us where you would like to stop and it is planned and quoted as part of the journey." },
        ],
      },
      ar: {
        nav: "من دبي إلى الرياض",
        title: "توصيل من دبي إلى الرياض بسيارة خاصة مع سائق",
        description: "سيارة خاصة مع سائق من دبي أو مطار دبي أو أبوظبي إلى الرياض عبر الغويفات والبطحاء، نحو 1006 كم، للعائلات ورجال الأعمال. عرض سعر مكتوب.",
        h1: "من دبي إلى الرياض بسيارة خاصة عبر الغويفات والبطحاء",
        eyebrow: "عبر الحدود · الإمارات ← الرياض",
        answer: "ترتّب RideSaudi سيارة خاصة مع سائق من فندق أو منزل في دبي أو من مطار دبي الدولي أو من أبوظبي إلى أي عنوان في الرياض، بالخروج من الإمارات عند الغويفات والدخول إلى السعودية عند البطحاء. وتذكر خرائط جوجل نحو 1006 كم و11 ساعة من مطار دبي قبل وقت المنفذ. السيارة لمجموعتك فقط وتُسعَّر الرحلة بعرض مكتوب.",
        summary: "من دبي أو مطار دبي الدولي أو أبوظبي إلى الرياض، نحو 1006 كم عبر الغويفات والبطحاء.",
        sections: [
          { h: "الاستلام في دبي أو أبوظبي", p: ["يكون الاستلام عادة من فندق أو منزل في دبي أو من مطار دبي الدولي، أو في الطريق من عنوان في أبوظبي أو مطار زايد الدولي، وهو ما يوفّر نحو 110 كم: إذ تضع خرائط جوجل مطار زايد على بعد نحو 894 كم و9 ساعات و45 دقيقة من الرياض. تحقق من شروط الخروج من الإمارات عبر [الهيئة الاتحادية للهوية والجنسية](https://icp.gov.ae/) ومن الدخول إلى السعودية عبر [منصة التأشيرات السعودية](https://ksavisa.sa/)."] },
          { h: "التخطيط لرحلة من إحدى عشرة ساعة", p: ["هذه أطول رحلة دولية معتادة، فالتخطيط فيها أهم من أي مسار آخر. ينطلق أغلب المسافرين قبل الفجر ليعبروا الغويفات والبطحاء نهارًا ويصلوا إلى الرياض مساءً، ويفضّل بعضهم المبيت في الطريق. ويحدد عرض السعر التوقيت والاستراحات، وهل يقود سائق واحد أم يتناوب سائقان."] },
          { h: "الوصول إلى الرياض", p: ["أعطنا العنوان أو الحي في الرياض، أو [مطار الملك خالد الدولي](services/airport-transfers/riyadh-airport) لرحلة لاحقة. وكثيرًا ما تحجز العائلات العائدة من إجازة في الإمارات هذه الرحلة مع رحلة الذهاب [من الرياض إلى دبي](services/intercity-transfers/riyadh-to-dubai) ليكون الاتجاهان في عرض سعر واحد."] },
          { h: "متى يتفوق الطريق البري على الطيران", p: ["لشخص أو شخصين الطيران أسرع. أما السيارة فمناسبة للعائلات الكبيرة والمجموعات، ولمن ينتقل بسكنه أو يحمل أمتعة كبيرة، ولمن يريد تجنب أربعة مشاوير إلى المطارات. وسيارات الدفع الرباعي الكبيرة مثل [جمس يوكن](fleet/gmc-yukon-with-driver) وسوبربان هي الاختيار المعتاد للراحة في رحلة بهذا الطول."] },
        ],
        table: { h: "من الإمارات إلى الرياض برًّا", head: ["المسار", "المسافة البرية", "مدة القيادة"], rows: [["مطار زايد الدولي (أبوظبي) إلى الرياض", "نحو 894 كم", "نحو 9 ساعات و45 دقيقة"], ["مطار دبي الدولي إلى الرياض", "نحو 1006 كم", "نحو 11 ساعة"], ["المصدر", SRC.ar, ""]] },
        checklist: { h: "ما الذي تضيفه إلى طلب دبي إلى الرياض", items: ["الاستلام في دبي أو أبوظبي، أو رقم الرحلة", "العنوان في الرياض أو موعد رحلتك من مطار الرياض", "عدد الركاب والحقائب الكبيرة ومقاعد الأطفال", "جنسية كل راكب وحالة دخوله إلى السعودية", "مبيت في الطريق أم رحلة متواصلة"] },
        faqs: [
          { q: "كم تستغرق الرحلة بالسيارة من دبي إلى الرياض؟", a: "نحو 1006 كم و11 ساعة قيادة من مطار دبي الدولي بحسب خرائط جوجل (تحقق في 4 ديسمبر 2026)، قبل وقت منفذي الغويفات والبطحاء." },
          { q: "هل بدء رحلة الرياض من أبوظبي أقصر؟", a: "نعم. من مطار زايد الدولي المسافة نحو 894 كم و9 ساعات و45 دقيقة، فالاستلام من أبوظبي يوفّر أكثر من ساعة." },
          { q: "هل يمكنني حجز جمس من دبي إلى الرياض؟", a: "يمكنك طلبها. سيارات الدفع الرباعي الكبيرة ضمن شبكة الشركاء، ويؤكد عرض السعر سيارة مصرّحًا لها بالعبور في تاريخك." },
          { q: "هل يمكن أن تتضمن رحلة دبي إلى الرياض مبيتًا في الطريق؟", a: "نعم. أخبرنا أين تريد التوقف ويُخطَّط ويُسعَّر ضمن الرحلة." },
        ],
      },
    },
  },
];

/** Inbound pages that each outbound page and country hub should link to from body text. */
const backlinks: { path: string; section: number; related: string; text: Record<Locale, string> }[] = [
  { path: `${I}/dammam-to-bahrain`, section: 3, related: `${I}/bahrain-to-dammam`, text: { en: "Landing at Bahrain airport? See [Bahrain airport to Al Khobar and Dammam](services/intercity-transfers/bahrain-to-dammam).", ar: "ستصل إلى مطار البحرين؟ راجع [من مطار البحرين إلى الخبر والدمام](services/intercity-transfers/bahrain-to-dammam)." } },
  { path: `${I}/riyadh-to-manama`, section: 2, related: `${I}/bahrain-to-riyadh`, text: { en: "The return trip has its own page: [Bahrain to Riyadh](services/intercity-transfers/bahrain-to-riyadh).", ar: "ولرحلة العودة صفحة مستقلة: [من البحرين إلى الرياض](services/intercity-transfers/bahrain-to-riyadh)." } },
  { path: `${I}/riyadh-to-doha`, section: 2, related: `${I}/doha-to-riyadh`, text: { en: "Details for this direction, including Hamad airport pickups, are on [Doha to Riyadh](services/intercity-transfers/doha-to-riyadh).", ar: "وتفاصيل هذا الاتجاه، ومنها الاستلام من مطار حمد، في صفحة [من الدوحة إلى الرياض](services/intercity-transfers/doha-to-riyadh)." } },
  { path: `${I}/dammam-to-kuwait-city`, section: 2, related: `${I}/kuwait-to-dammam`, text: { en: "See also [Kuwait to Dammam, Al Khobar and Jubail](services/intercity-transfers/kuwait-to-dammam).", ar: "وراجع أيضًا [من الكويت إلى الدمام والخبر والجبيل](services/intercity-transfers/kuwait-to-dammam)." } },
  { path: `${I}/riyadh-to-kuwait-city`, section: 2, related: `${I}/kuwait-to-riyadh`, text: { en: "The inbound trip is covered on [Kuwait to Riyadh](services/intercity-transfers/kuwait-to-riyadh).", ar: "وتغطي صفحة [من الكويت إلى الرياض](services/intercity-transfers/kuwait-to-riyadh) رحلة القدوم." } },
  { path: `${I}/riyadh-to-dubai`, section: 2, related: `${I}/dubai-to-riyadh`, text: { en: "Planning the trip back? See [Dubai to Riyadh](services/intercity-transfers/dubai-to-riyadh).", ar: "تخطط لرحلة العودة؟ راجع [من دبي إلى الرياض](services/intercity-transfers/dubai-to-riyadh)." } },
];

/** Country hubs list the inbound routes next to the outbound ones. */
const hubRoutes: Record<string, Record<Locale, string[]>> = {
  [`${X}/bahrain`]: { en: ["[Bahrain airport to Al Khobar and Dammam](services/intercity-transfers/bahrain-to-dammam)", "[Bahrain to Riyadh](services/intercity-transfers/bahrain-to-riyadh)"], ar: ["[من مطار البحرين إلى الخبر والدمام](services/intercity-transfers/bahrain-to-dammam)", "[من البحرين إلى الرياض](services/intercity-transfers/bahrain-to-riyadh)"] },
  [`${X}/qatar`]: { en: ["[Doha to Riyadh](services/intercity-transfers/doha-to-riyadh), including Hamad airport pickups"], ar: ["[من الدوحة إلى الرياض](services/intercity-transfers/doha-to-riyadh)، ومنها الاستلام من مطار حمد"] },
  [`${X}/kuwait`]: { en: ["[Kuwait to Dammam, Al Khobar and Jubail](services/intercity-transfers/kuwait-to-dammam)", "[Kuwait to Riyadh](services/intercity-transfers/kuwait-to-riyadh)"], ar: ["[من الكويت إلى الدمام والخبر والجبيل](services/intercity-transfers/kuwait-to-dammam)", "[من الكويت إلى الرياض](services/intercity-transfers/kuwait-to-riyadh)"] },
  [`${X}/uae`]: { en: ["[Dubai to Riyadh](services/intercity-transfers/dubai-to-riyadh), with Abu Dhabi pickups"], ar: ["[من دبي إلى الرياض](services/intercity-transfers/dubai-to-riyadh)، مع الاستلام من أبوظبي"] },
};

/**
 * Outbound pages that now have their own return page stop advertising both directions (tests/seo-growth.test.ts):
 * eyebrow arrow becomes one-way and descriptions lead with the outbound trip, so the two pages do not compete.
 */
const outbound: Record<string, Partial<Record<Locale, string>>> = {
  [`${I}/riyadh-to-doha`]: { en: "Private car with driver from Riyadh to Doha via Salwa, about 583 km and 7 hours. GMC, Suburban or Staria on request, for your party only. Written quote.", ar: "سيارة خاصة مع سائق من الرياض إلى الدوحة عبر منفذ سلوى، نحو 583 كم و7 ساعات. جمس أو سوبربان أو ستاريا عند الطلب، لمجموعتك فقط وبعرض سعر مكتوب." },
  [`${I}/riyadh-to-kuwait-city`]: { en: "Private car with driver from Riyadh to Kuwait City via Al Khafji, about 639 km and 8 hours of driving. Your party only, with a written quotation.", ar: "سيارة خاصة مع سائق من الرياض إلى مدينة الكويت عبر منفذ الخفجي، نحو 639 كم و8 ساعات قيادة. لمجموعتك فقط وبعرض سعر مكتوب." },
  [`${I}/riyadh-to-dubai`]: { en: "Private car with driver from Riyadh to Dubai via Al Batha and Ghuwaifat, about 1,054 km. GMC or Suburban on request for families. Written quote.", ar: "سيارة خاصة مع سائق من الرياض إلى دبي عبر البطحاء والغويفات، نحو 1054 كم. جمس أو سوبربان عند الطلب للعائلات، بعرض سعر مكتوب." },
  [`${I}/dammam-to-bahrain`]: {},
  [`${I}/dammam-to-kuwait-city`]: {},
  [`${I}/riyadh-to-manama`]: {},
};
const trim: [string, string][] = [[", and back. Get a quotation.", ". Get a quotation."], ["، والعودة أيضًا. استلم عرض سعر.", ". استلم عرض سعر."], [", about 422 km, and back. Written quote.", ", about 422 km. Written quote."], ["، نحو 422 كم، وبالعكس. عرض سعر مكتوب.", "، نحو 422 كم. عرض سعر مكتوب."]];

export function applyCrossBorderReverse(pages: ServicePage[]) {
  const get = (path: string) => {
    const p = pages.find((x) => x.path === path);
    if (!p) throw new Error(`cross-border-reverse: unknown page ${path}`);
    return p;
  };
  for (const b of backlinks) {
    const p = get(b.path);
    for (const l of ["en", "ar"] as Locale[]) {
      const s = p.copy[l].sections[b.section];
      if (!s) throw new Error(`cross-border-reverse: no section ${b.section} on ${b.path}/${l}`);
      s.p = [...s.p.slice(0, -1), `${s.p[s.p.length - 1]} ${b.text[l]}`];
    }
    if (!p.related.includes(b.related)) p.related.push(b.related);
  }
  for (const [path, items] of Object.entries(hubRoutes)) {
    const p = get(path);
    for (const l of ["en", "ar"] as Locale[]) {
      // The "Routes to …" section added in ./cross-border.ts has a list; inbound routes join it.
      const s = p.copy[l].sections.find((x) => x.list && x.list.some((li) => li.includes("services/intercity-transfers/")));
      if (!s?.list) throw new Error(`cross-border-reverse: no route list on ${path}/${l}`);
      s.list.push(...items[l]);
    }
  }
  // Hub: the "Choose your route" list gets an inbound line per country.
  const hub = get(X);
  const inbound: Record<Locale, string> = {
    en: "Into Saudi Arabia: [Bahrain airport to Khobar and Dammam](services/intercity-transfers/bahrain-to-dammam), [Bahrain to Riyadh](services/intercity-transfers/bahrain-to-riyadh), [Doha to Riyadh](services/intercity-transfers/doha-to-riyadh), [Kuwait to Dammam](services/intercity-transfers/kuwait-to-dammam), [Kuwait to Riyadh](services/intercity-transfers/kuwait-to-riyadh), [Dubai to Riyadh](services/intercity-transfers/dubai-to-riyadh)",
    ar: "إلى السعودية: [من مطار البحرين إلى الخبر والدمام](services/intercity-transfers/bahrain-to-dammam)، [من البحرين إلى الرياض](services/intercity-transfers/bahrain-to-riyadh)، [من الدوحة إلى الرياض](services/intercity-transfers/doha-to-riyadh)، [من الكويت إلى الدمام](services/intercity-transfers/kuwait-to-dammam)، [من الكويت إلى الرياض](services/intercity-transfers/kuwait-to-riyadh)، [من دبي إلى الرياض](services/intercity-transfers/dubai-to-riyadh)",
  };
  for (const l of ["en", "ar"] as Locale[]) hub.copy[l].sections[0].list?.push(inbound[l]);
  for (const p of crossBorderReversePages) if (!hub.related.includes(p.path)) hub.related.push(p.path);
  for (const [path, desc] of Object.entries(outbound)) {
    const p = get(path);
    for (const l of ["en", "ar"] as Locale[]) {
      const c = p.copy[l];
      c.eyebrow = c.eyebrow.replace("⇄", l === "ar" ? "←" : "→");
      c.description = desc[l] ?? trim.reduce((d, [a, b]) => d.replace(a, b), c.description);
    }
    p.updated = U;
  }
}
