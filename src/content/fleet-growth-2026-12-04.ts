import type { Locale } from "@/i18n/routing";
import type { ServicePage } from "./types";
import type { VehicleRoutes, VehicleRoute } from "./vehicle-pages";
import { SUBURBAN, TAHOE, SEDAN, DAMMAM_MAKKAH, DAMMAM_MADINAH, MED_MAKKAH, MADINAH_TAIF, HAIL_ALULA, YANBU_ALULA } from "./growth-2026-12-04";

/**
 * Vehicle pages for the Chevrolet Suburban, Chevrolet Tahoe and sedans (owner request 4 Dec 2026: "GMC, Tahoe,
 * Suburban"). All three are owner-confirmed categories in src/content/fleet.ts (2026-11-21). Competitors
 * (saudiacabs.com, easytaxiksa.com) have one page per vehicle; RideSaudi had pages only for the GMC Yukon and Staria.
 *
 * Each page answers a different buyer question so they do not compete with the GMC Yukon page:
 *  - Suburban: the long-body SUV, chosen when luggage is the problem (Umrah families, long roads, delegations).
 *  - Tahoe: the shorter body, chosen for city work, hotel drop-offs and mountain roads.
 *  - Sedan: one to three travellers, the most common airport and city request.
 * No seat or luggage number is published (fleet.ts capacity is null for these classes): the quotation confirms it.
 * Body-length comparisons are general model facts (Suburban is the long-wheelbase version of the Tahoe; the Yukon and
 * Yukon XL are the GMC twins), never a promise about a specific partner vehicle.
 * Route rows reuse the figures already published on each route page.
 */
const U = "2026-12-04";
const S = "services";
const I = `${S}/intercity-transfers`;
const UM = `${S}/umrah-transport`;
const A = `${S}/airport-transfers`;
const GMC = "fleet/gmc-yukon-with-driver";
const STARIA = "fleet/hyundai-staria-with-driver";
type L = Record<Locale, string>;

const r = (path: string, kmEn: string, kmAr: string, timeEn: string, timeAr: string): VehicleRoute => ({
  path, km: { en: kmEn, ar: kmAr } as L, time: { en: timeEn, ar: timeAr } as L,
});

export const moreVehicleRoutes: Record<string, VehicleRoutes> = {
  [SUBURBAN]: {
    vehicle: "gmc",
    formValue: "Chevrolet Suburban",
    routes: [
      r(DAMMAM_MAKKAH, "about 1,279 km", "نحو 1279 كم", "about 12 h 47 min", "نحو 12 س 47 د"),
      r(DAMMAM_MADINAH, "about 1,227 km", "نحو 1227 كم", "about 11 h 55 min", "نحو 11 س 55 د"),
      r(`${I}/riyadh-to-jeddah`, "about 955 km", "نحو 955 كم", "about 9 h 48 min", "نحو 9 س 48 د"),
      r(`${I}/riyadh-to-makkah`, "about 871 km", "نحو 871 كم", "about 9 h 03 min", "نحو 9 س 03 د"),
      r(MED_MAKKAH, "about 457 km", "نحو 457 كم", "about 4 h 22 min", "نحو 4 س 22 د"),
      r(`${I}/makkah-to-madinah`, "about 436 km", "نحو 436 كم", "about 4 h 20 min", "نحو 4 س 20 د"),
      r(`${UM}/jeddah-airport-to-madinah`, "about 395 km", "نحو 395 كم", "about 3 h 49 min", "نحو 3 س 49 د"),
    ],
  },
  [TAHOE]: {
    vehicle: "gmc",
    formValue: "Chevrolet Tahoe",
    routes: [
      r(`${UM}/jeddah-airport-to-makkah`, "about 94 km", "نحو 94 كم", "about 1 h 09 min", "نحو 1 س 09 د"),
      r(`${I}/makkah-to-taif`, "about 89 km", "نحو 89 كم", "about 1 h 19 min", "نحو 1 س 19 د"),
      r(`${I}/riyadh-to-dammam`, "about 410 km", "نحو 410 كم", "about 3 h 55 min", "نحو 3 س 55 د"),
      r(`${I}/madinah-to-alula`, "about 338 km", "نحو 338 كم", "about 3 h 42 min", "نحو 3 س 42 د"),
      r(YANBU_ALULA, "about 359 km", "نحو 359 كم", "about 4 h 39 min", "نحو 4 س 39 د"),
      r(HAIL_ALULA, "about 428 km", "نحو 428 كم", "about 5 h 11 min", "نحو 5 س 11 د"),
      r(MADINAH_TAIF, "about 478 km", "نحو 478 كم", "about 5 h 11 min", "نحو 5 س 11 د"),
    ],
  },
  [SEDAN]: {
    vehicle: "sedan",
    formValue: "Sedan",
    routes: [
      r(`${UM}/jeddah-airport-to-makkah`, "about 94 km", "نحو 94 كم", "about 1 h 09 min", "نحو 1 س 09 د"),
      r(`${I}/makkah-to-taif`, "about 89 km", "نحو 89 كم", "about 1 h 19 min", "نحو 1 س 19 د"),
      r(`${I}/jeddah-to-taif`, "about 171 km", "نحو 171 كم", "about 1 h 55 min", "نحو 1 س 55 د"),
      r(`${I}/riyadh-to-dammam`, "about 410 km", "نحو 410 كم", "about 3 h 55 min", "نحو 3 س 55 د"),
      r(`${I}/jeddah-to-madinah`, "about 404 km", "نحو 404 كم", "about 4 h 07 min", "نحو 4 س 07 د"),
      r(`${I}/makkah-to-madinah`, "about 436 km", "نحو 436 كم", "about 4 h 20 min", "نحو 4 س 20 د"),
    ],
  },
};

export const moreVehiclePages: ServicePage[] = [
  // ---------------------------------------------------------------- Chevrolet Suburban
  {
    path: SUBURBAN,
    parent: "fleet",
    variant: "luxury",
    service: "intercity",
    related: [GMC, TAHOE, STARIA, "luxury-transportation/vip-delegation-transport", `${A}/vip-airport-transfer`, `${UM}/family-umrah-transport`],
    updated: U,
    copy: {
      en: {
        nav: "Chevrolet Suburban with driver",
        title: "Chevrolet Suburban with Driver in Saudi Arabia",
        description: "Book a Chevrolet Suburban with a driver for Umrah families, airport pickups with heavy luggage, delegations and long roads such as Dammam to Makkah. Quote on WhatsApp.",
        h1: "Chevrolet Suburban with a driver: the long-body SUV for big luggage and long roads",
        eyebrow: "Fleet · Long-body SUV",
        answer: "You can book a Chevrolet Suburban with a driver through RideSaudi's transport partners for airport pickups, Umrah trips and long intercity roads in Saudi Arabia. The Suburban is the long-body version of the Tahoe, so it keeps more luggage behind the last row. Families choose it when suitcases and Zamzam cartons, not seats, are the problem. Seats and bags are confirmed in your quotation.",
        summary: "A Chevrolet Suburban with a driver: the long-body SUV for families with heavy luggage and long roads.",
        sections: [
          {
            h: "Why ask for a Suburban and not any SUV?",
            p: [
              "Because of the luggage. The Suburban shares its front half with the Chevrolet Tahoe, but its body is longer, and all of that extra length is behind the rear wheels. In practice that means the space behind the third row can take suitcases that would not fit in a Tahoe or a standard Yukon with all seats in use. Its GMC twin is the Yukon XL. If you are travelling with every seat taken and a full set of bags, this is the model to name in your enquiry.",
            ],
          },
          {
            h: "Who books a Suburban with a driver?",
            p: ["In Saudi Arabia the black Suburban is a familiar sight outside airports, hotels and ministries. The requests we see most:"],
            list: [
              "Umrah families flying in with large suitcases and flying home with Zamzam water",
              "Long roads where the family wants one vehicle for everything, such as [Dammam to Makkah](services/intercity-transfers/dammam-to-makkah) or Riyadh to Jeddah",
              "Companies meeting guests or delegations with luggage at King Khalid, King Abdulaziz or King Fahd airport",
              "Wedding and event hosts moving guests and their bags between hotels and venues",
            ],
          },
          {
            h: "Suburban, Yukon or Tahoe: which one?",
            p: [
              "All three are the same class of full-size SUV, and partners supply all three. The difference is length. The [GMC Yukon](fleet/gmc-yukon-with-driver) and the [Chevrolet Tahoe](fleet/chevrolet-tahoe-with-driver) are the standard body, easier in tight hotel lanes in Makkah and Madinah. The Suburban and Yukon XL are the long body, better when the boot is the limit. If your preferred model is not available on your date, the quotation names the equivalent vehicle before you confirm anything.",
            ],
          },
          {
            h: "How many people and bags fit?",
            p: [
              "We do not print one number. The seat layout varies: a second row with two captain's chairs seats one person fewer than a bench. Send the number of adults and children and every bag by size, and the quotation confirms a vehicle that takes all of it. If the count is close to the limit, we will say so and suggest a [Hyundai Staria](fleet/hyundai-staria-with-driver), which takes up to 7 passengers with 10 or more bags, or two vehicles.",
            ],
          },
          {
            h: "Near the Haram",
            p: [
              "Vehicle access around Masjid al-Haram and the Prophet's Mosque is restricted at prayer times and in busy seasons, and a long vehicle is no exception. The drop-off is at the nearest point a car may reach at that hour, often your hotel entrance. Give the hotel name and the gate you use.",
            ],
          },
          {
            h: "Booking it for a day or a whole trip",
            p: [
              "A Suburban can be booked for one transfer, a full day by the hour, or a trip through several cities with the same driver. Delegations and senior guests are usually booked through [VIP delegation transport](luxury-transportation/vip-delegation-transport). Send the programme in order and it is quoted as one booking.",
            ],
          },
        ],
        checklist: { h: "What to send when you ask for a Suburban", items: ["Route, date and pickup time", "Adults, children and infants", "Bags by size, including Zamzam cartons and pushchairs", "Whether you need the long body (Suburban or Yukon XL) or any full-size SUV", "Hotel names and any miqat or prayer stops", "One way, return, a full day or a multi-city trip"] },
        faqs: [
          { q: "Can I book a Chevrolet Suburban with a driver in Saudi Arabia?", a: "Yes. Choose Chevrolet Suburban in the enquiry form or say so on WhatsApp. It is supplied with a driver by RideSaudi's transport partners, subject to availability on your date." },
          { q: "What is the difference between a Suburban and a Tahoe?", a: "The Suburban is the long-body version of the Tahoe. The extra length is behind the rear wheels, so it keeps more luggage behind the last row." },
          { q: "Is a Suburban the same as a GMC Yukon XL?", a: "They are twins from the same maker group, both long-body full-size SUVs. Either can be offered when you ask for a long-body SUV." },
          { q: "Is the Suburban good for Umrah families?", a: "Yes, especially for families flying in with large suitcases or going home with Zamzam water. A family of six or seven with many bags may fit better in a Staria." },
          { q: "How do I get a price for a Suburban with a driver?", a: "Send the route, date, passengers and bags on WhatsApp or through the form. The price depends on distance, date, waiting time and stops, and is confirmed before you book." },
        ],
      },
      ar: {
        nav: "شيفروليه سوبربان مع سائق",
        title: "سوبربان مع سائق في السعودية",
        description: "احجز شيفروليه سوبربان مع سائق لعائلات العمرة، والاستقبال من المطار مع حقائب كثيرة، والوفود، والطرق الطويلة مثل الدمام إلى مكة. عرض السعر على واتساب.",
        h1: "شيفروليه سوبربان مع سائق: الدفع الرباعي الطويلة للحقائب الكثيرة والطرق الطويلة",
        eyebrow: "الأسطول · دفع رباعي طويلة",
        answer: "يمكنك حجز شيفروليه سوبربان مع سائق عبر شركاء النقل لدى رايد سعودي للاستقبال من المطار ورحلات العمرة والطرق الطويلة بين المدن في السعودية. السوبربان هي النسخة الطويلة من تاهو، فتتسع لحقائب أكثر خلف الصف الأخير. تختارها العائلات حين تكون المشكلة الحقائب وكراتين زمزم لا المقاعد. ويؤكد عرض السعر المقاعد والحقائب.",
        summary: "شيفروليه سوبربان مع سائق: الدفع الرباعي الطويلة للعائلات ذات الحقائب الكثيرة والطرق الطويلة.",
        sections: [
          {
            h: "لماذا تطلب سوبربان لا أي دفع رباعي؟",
            p: [
              "بسبب الحقائب. السوبربان تشترك مع شيفروليه تاهو في نصفها الأمامي، لكن جسمها أطول، وكل هذا الطول الإضافي خلف العجلات الخلفية. وعمليًا يعني ذلك أن المساحة خلف الصف الثالث تتسع لحقائب لا تدخل في تاهو أو يوكن العادية حين تكون كل المقاعد مشغولة. ونظيرتها من جمس هي يوكن XL. فإن كنت مسافرًا بكل المقاعد مشغولة ومعك حقائب كاملة، فهذا الطراز الذي تذكره في طلبك.",
            ],
          },
          {
            h: "من يحجز سوبربان مع سائق؟",
            p: ["في السعودية السوبربان السوداء مشهد مألوف أمام المطارات والفنادق والوزارات. وأكثر الطلبات التي نراها:"],
            list: [
              "عائلات العمرة القادمة بحقائب كبيرة والعائدة بماء زمزم",
              "الطرق الطويلة التي تريد فيها العائلة سيارة واحدة لكل شيء، مثل [من الدمام إلى مكة](services/intercity-transfers/dammam-to-makkah) أو من الرياض إلى جدة",
              "الشركات التي تستقبل ضيوفًا أو وفودًا مع أمتعتهم في مطار الملك خالد أو الملك عبدالعزيز أو الملك فهد",
              "أصحاب الأعراس والمناسبات الذين ينقلون الضيوف وحقائبهم بين الفنادق والقاعات",
            ],
          },
          {
            h: "سوبربان أم يوكن أم تاهو؟",
            p: [
              "الثلاث من فئة الدفع الرباعي الكبيرة نفسها، ويوفرها الشركاء جميعًا. الفرق في الطول: [جمس يوكن](fleet/gmc-yukon-with-driver) و[شيفروليه تاهو](fleet/chevrolet-tahoe-with-driver) بالجسم العادي، وهما أسهل في ممرات الفنادق الضيقة في مكة والمدينة، أما سوبربان ويوكن XL فبالجسم الطويل، وهما أفضل حين يكون الصندوق هو الحد. وإن لم يتوفر طرازك المفضل في موعدك، يذكر عرض السعر السيارة المكافئة قبل أن تؤكد أي شيء.",
            ],
          },
          {
            h: "كم شخصًا وحقيبة تتسع؟",
            p: [
              "لا ننشر رقمًا واحدًا، لأن ترتيب المقاعد يختلف: الصف الثاني بمقعدين منفصلين يتسع لشخص أقل من المقعد الكامل. أرسل عدد البالغين والأطفال وكل حقيبة بحجمها، ويؤكد عرض السعر سيارة تتسع لكل ذلك. وإن كان العدد قريبًا من الحد سنخبرك ونقترح [هيونداي ستاريا](fleet/hyundai-staria-with-driver) التي تتسع لسبعة ركاب مع عشر حقائب أو أكثر، أو سيارتين.",
            ],
          },
          {
            h: "قرب الحرم",
            p: [
              "تُقيَّد حركة السيارات حول المسجد الحرام والمسجد النبوي في أوقات الصلاة والمواسم، والسيارة الطويلة لا تُستثنى. يكون النزول عند أقرب نقطة تصلها السيارة في تلك الساعة، وغالبًا عند مدخل فندقك. أرسل اسم الفندق والباب الذي تستخدمه.",
            ],
          },
          {
            h: "حجزها ليوم أو لرحلة كاملة",
            p: [
              "يمكن حجز السوبربان لمشوار واحد، أو ليوم كامل بالساعة، أو لرحلة بين عدة مدن مع السائق نفسه. وتُحجز الوفود وكبار الضيوف عادة عبر [نقل الوفود وكبار الشخصيات](luxury-transportation/vip-delegation-transport). أرسل البرنامج بالترتيب ويُسعَّر حجزًا واحدًا.",
            ],
          },
        ],
        checklist: { h: "ماذا ترسل حين تطلب سوبربان", items: ["المسار والتاريخ ووقت الاستلام", "عدد البالغين والأطفال والرضع", "الحقائب بأحجامها، ومنها كراتين زمزم وعربات الأطفال", "هل تحتاج الجسم الطويل (سوبربان أو يوكن XL) أم أي دفع رباعي كبيرة", "أسماء الفنادق وأي توقف عند الميقات أو للصلاة", "ذهاب فقط، أو ذهاب وعودة، أو يوم كامل، أو رحلة بين عدة مدن"] },
        faqs: [
          { q: "هل يمكنني حجز شيفروليه سوبربان مع سائق في السعودية؟", a: "نعم. اختر شيفروليه سوبربان في نموذج الطلب أو اذكرها على واتساب. يوفرها شركاء النقل لدى رايد سعودي مع سائق حسب التوفر في موعدك." },
          { q: "ما الفرق بين سوبربان وتاهو؟", a: "السوبربان هي النسخة الطويلة من تاهو، والطول الإضافي خلف العجلات الخلفية، فتتسع لحقائب أكثر خلف الصف الأخير." },
          { q: "هل السوبربان مثل جمس يوكن XL؟", a: "هما توأمان من مجموعة الصانع نفسها، وكلاهما دفع رباعي كبيرة بجسم طويل، ويمكن أن تُعرض أي منهما حين تطلب دفعًا رباعيًا طويلة." },
          { q: "هل السوبربان مناسبة لعائلات العمرة؟", a: "نعم، خاصة للعائلات القادمة بحقائب كبيرة أو العائدة بماء زمزم. أما العائلة من ستة أو سبعة أفراد مع حقائب كثيرة فقد تناسبها ستاريا أكثر." },
          { q: "كيف أحصل على سعر سوبربان مع سائق؟", a: "أرسل المسار والتاريخ وعدد الركاب والحقائب على واتساب أو عبر النموذج. يعتمد السعر على المسافة والتاريخ ووقت الانتظار والتوقفات، ويُؤكَّد قبل الحجز." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Chevrolet Tahoe
  {
    path: TAHOE,
    parent: "fleet",
    variant: "luxury",
    service: "intercity",
    related: [GMC, SUBURBAN, STARIA, "luxury-transportation/luxury-suv", `${S}/chauffeur-services/business-chauffeur`, `${S}/tourism-transport/alula`],
    updated: U,
    copy: {
      en: {
        nav: "Chevrolet Tahoe with driver",
        title: "Chevrolet Tahoe with Driver in Saudi Arabia",
        description: "Book a Chevrolet Tahoe with a driver for city days, airport pickups, hotel drop-offs near the Haram, AlUla and mountain roads to Taif. Quote on WhatsApp.",
        h1: "Chevrolet Tahoe with a driver: a full-size SUV that is easy in the city and sure on the road",
        eyebrow: "Fleet · Full-size SUV",
        answer: "You can book a Chevrolet Tahoe with a driver through RideSaudi's transport partners for airport pickups, full days in the city and intercity roads in Saudi Arabia. The Tahoe is the standard-length full-size SUV, the twin of the GMC Yukon, and shorter than the Suburban. People choose it for comfort and a high seat on roads such as Makkah to Taif or Madinah to AlUla. Seats and bags are confirmed in your quotation.",
        summary: "A Chevrolet Tahoe with a driver: the standard full-size SUV for city days, airports and mountain or desert roads.",
        sections: [
          {
            h: "Why a Tahoe?",
            p: [
              "The Tahoe gives the space and high seating of a full-size SUV in a body short enough to handle hotel driveways, old-town lanes and busy drop-off points easily. That makes it a good choice for days with many stops: meetings across Riyadh, a [business chauffeur](services/chauffeur-services/business-chauffeur) day in Jeddah, or a ziyarat tour in Makkah or Madinah. On the road it is just as comfortable as its longer sister, the Suburban.",
            ],
          },
          {
            h: "Tahoe, Yukon or Suburban?",
            p: [
              "The Tahoe and the [GMC Yukon](fleet/gmc-yukon-with-driver) are twins: same size, same class, different badge and trim. The [Chevrolet Suburban](fleet/chevrolet-suburban-with-driver) is the long-body version, with more room behind the last row. If every seat is taken and you carry full-size suitcases, ask for the Suburban. If you have a few bags or fewer passengers, a Tahoe or Yukon is enough. If your preferred model is not available on your date, the quotation names the equivalent before you confirm.",
            ],
          },
          {
            h: "Mountain and desert roads",
            p: ["A full-size SUV is a common request on roads where the drive itself is part of the trip:"],
            list: [
              "The climb from Makkah to Taif and Al Hada, about 89 km",
              "AlUla, where hotels and sites are spread across a wide valley: from Madinah, from [Hail](services/intercity-transfers/hail-to-alula) or from Yanbu",
              "Abha, Al Baha and the southern highlands",
              "Long days on the desert roads between Riyadh and the Eastern Province",
            ],
          },
          {
            h: "How many people and bags fit?",
            p: [
              "We do not print one number. It depends on the seat layout and on how much luggage you carry. Send the number of adults and children and every bag by size, and the quotation confirms a vehicle that takes all of it. If it is tight, we suggest a Suburban, or a [Hyundai Staria](fleet/hyundai-staria-with-driver), which takes up to 7 passengers with 10 or more bags.",
            ],
          },
          {
            h: "Booking by the hour, day or trip",
            p: [
              "A Tahoe with a driver can be booked for a single transfer, by the hour or day, or for several days through several cities. For a premium vehicle for senior guests, see [luxury SUV with driver](luxury-transportation/luxury-suv). Send the programme in order and it is quoted as one booking.",
            ],
          },
        ],
        checklist: { h: "What to send when you ask for a Tahoe", items: ["Route or programme, date and pickup time", "Adults, children and infants", "Bags by size", "Preferred model: Tahoe, Yukon or any full-size SUV", "Hotel names and stops", "One way, return, by the hour or several days"] },
        faqs: [
          { q: "Can I book a Chevrolet Tahoe with a driver in Saudi Arabia?", a: "Yes. Choose Chevrolet Tahoe in the enquiry form or say so on WhatsApp. It is supplied with a driver by RideSaudi's transport partners, subject to availability on your date." },
          { q: "Is a Tahoe the same as a GMC Yukon?", a: "They are twins of the same size and class with different badges and trim. Either can be offered when you ask for a standard full-size SUV." },
          { q: "Should I book a Tahoe or a Suburban?", a: "Book the Suburban when every seat is taken and you carry full-size suitcases; it has more room behind the last row. For fewer bags, a Tahoe is enough and easier in tight hotel lanes." },
          { q: "Can I keep a Tahoe with a driver for a full day?", a: "Yes. Book it by the hour or day for meetings, shopping, ziyarat or sightseeing, and send the stops in order." },
          { q: "How do I get a price for a Tahoe with a driver?", a: "Send the route or programme, date, passengers and bags on WhatsApp or through the form. The price is confirmed before you book." },
        ],
      },
      ar: {
        nav: "شيفروليه تاهو مع سائق",
        title: "تاهو مع سائق في السعودية",
        description: "احجز شيفروليه تاهو مع سائق ليوم في المدينة، والاستقبال من المطار، والنزول عند الفنادق قرب الحرم، والعلا، والطرق الجبلية إلى الطائف. عرض السعر على واتساب.",
        h1: "شيفروليه تاهو مع سائق: دفع رباعي كبيرة سهلة في المدينة وواثقة على الطريق",
        eyebrow: "الأسطول · دفع رباعي كبيرة",
        answer: "يمكنك حجز شيفروليه تاهو مع سائق عبر شركاء النقل لدى رايد سعودي للاستقبال من المطار والأيام الكاملة في المدينة والطرق بين المدن في السعودية. التاهو هي الدفع الرباعي الكبيرة بالطول العادي، توأم جمس يوكن وأقصر من السوبربان. يختارها الناس للراحة والجلسة العالية في طرق مثل مكة إلى الطائف والمدينة إلى العلا. ويؤكد عرض السعر المقاعد والحقائب.",
        summary: "شيفروليه تاهو مع سائق: الدفع الرباعي الكبيرة العادية لأيام المدينة والمطارات والطرق الجبلية والصحراوية.",
        sections: [
          {
            h: "لماذا تاهو؟",
            p: [
              "تعطيك التاهو مساحة الدفع الرباعي الكبيرة وجلستها العالية بجسم قصير بما يكفي لمداخل الفنادق وأزقة الأحياء القديمة ونقاط النزول المزدحمة بسهولة. لذلك هي اختيار جيد للأيام كثيرة التوقفات: اجتماعات في أنحاء الرياض، أو يوم مع [سائق لرجال الأعمال](services/chauffeur-services/business-chauffeur) في جدة، أو جولة زيارات في مكة أو المدينة. وعلى الطريق هي مريحة مثل أختها الأطول السوبربان.",
            ],
          },
          {
            h: "تاهو أم يوكن أم سوبربان؟",
            p: [
              "التاهو و[جمس يوكن](fleet/gmc-yukon-with-driver) توأمان: الحجم نفسه والفئة نفسها، والفرق في الشعار والتجهيز. أما [شيفروليه سوبربان](fleet/chevrolet-suburban-with-driver) فهي النسخة الطويلة بمساحة أكبر خلف الصف الأخير. إن كانت كل المقاعد مشغولة ومعك حقائب كبيرة فاطلب السوبربان، وإن كانت حقائبك قليلة أو ركابك أقل فتكفي تاهو أو يوكن. وإن لم يتوفر طرازك المفضل في موعدك يذكر عرض السعر البديل المكافئ قبل أن تؤكد.",
            ],
          },
          {
            h: "الطرق الجبلية والصحراوية",
            p: ["الدفع الرباعي الكبيرة طلب شائع في الطرق التي يكون فيها المشوار نفسه جزءًا من الرحلة:"],
            list: [
              "الصعود من مكة إلى الطائف والهدا، نحو 89 كم",
              "العلا، حيث الفنادق والمواقع موزعة في وادٍ واسع: من المدينة أو من [حائل](services/intercity-transfers/hail-to-alula) أو من ينبع",
              "أبها والباحة ومرتفعات الجنوب",
              "الأيام الطويلة على الطرق الصحراوية بين الرياض والمنطقة الشرقية",
            ],
          },
          {
            h: "كم شخصًا وحقيبة تتسع؟",
            p: [
              "لا ننشر رقمًا واحدًا، فذلك يعتمد على ترتيب المقاعد وكمية الحقائب. أرسل عدد البالغين والأطفال وكل حقيبة بحجمها، ويؤكد عرض السعر سيارة تتسع لكل ذلك. وإن كان العدد ضيقًا نقترح السوبربان، أو [هيونداي ستاريا](fleet/hyundai-staria-with-driver) التي تتسع لسبعة ركاب مع عشر حقائب أو أكثر.",
            ],
          },
          {
            h: "الحجز بالساعة أو باليوم أو للرحلة",
            p: [
              "يمكن حجز التاهو مع سائق لمشوار واحد، أو بالساعة أو باليوم، أو لعدة أيام بين عدة مدن. ولسيارة فاخرة لكبار الضيوف راجع [دفع رباعي فاخر مع سائق](luxury-transportation/luxury-suv). أرسل البرنامج بالترتيب ويُسعَّر حجزًا واحدًا.",
            ],
          },
        ],
        checklist: { h: "ماذا ترسل حين تطلب تاهو", items: ["المسار أو البرنامج والتاريخ ووقت الاستلام", "عدد البالغين والأطفال والرضع", "الحقائب بأحجامها", "الطراز المفضل: تاهو أو يوكن أو أي دفع رباعي كبيرة", "أسماء الفنادق والتوقفات", "ذهاب فقط، أو ذهاب وعودة، أو بالساعة، أو عدة أيام"] },
        faqs: [
          { q: "هل يمكنني حجز شيفروليه تاهو مع سائق في السعودية؟", a: "نعم. اختر شيفروليه تاهو في نموذج الطلب أو اذكرها على واتساب. يوفرها شركاء النقل لدى رايد سعودي مع سائق حسب التوفر في موعدك." },
          { q: "هل التاهو مثل جمس يوكن؟", a: "هما توأمان بالحجم والفئة نفسيهما مع اختلاف الشعار والتجهيز، ويمكن أن تُعرض أي منهما حين تطلب دفعًا رباعيًا كبيرة عادية." },
          { q: "هل أحجز تاهو أم سوبربان؟", a: "احجز السوبربان حين تكون كل المقاعد مشغولة ومعك حقائب كبيرة، ففيها مساحة أكبر خلف الصف الأخير. ومع حقائب أقل تكفي التاهو وهي أسهل في ممرات الفنادق الضيقة." },
          { q: "هل أحجز تاهو مع سائق ليوم كامل؟", a: "نعم. احجزها بالساعة أو باليوم للاجتماعات أو التسوق أو الزيارات أو السياحة، وأرسل التوقفات بالترتيب." },
          { q: "كيف أحصل على سعر تاهو مع سائق؟", a: "أرسل المسار أو البرنامج والتاريخ وعدد الركاب والحقائب على واتساب أو عبر النموذج، ويُؤكَّد السعر قبل الحجز." },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- Sedan
  {
    path: SEDAN,
    parent: "fleet",
    variant: "default",
    service: "airport",
    related: [GMC, STARIA, `${A}/jeddah-airport`, `${A}/riyadh-airport`, `${UM}/jeddah-airport-to-makkah`, `${S}/chauffeur-services/business-chauffeur`],
    updated: U,
    copy: {
      en: {
        nav: "Sedan with driver",
        title: "Private Sedan with Driver: Camry, Sonata, Taurus",
        description: "Book a private sedan with a driver in Saudi Arabia: Toyota Camry, Hyundai Sonata or Ford Taurus for airport pickups, Jeddah to Makkah and intercity trips. WhatsApp quote.",
        h1: "Private sedan with a driver: Camry, Sonata or Taurus for one to three travellers",
        eyebrow: "Fleet · Sedan",
        answer: "A private sedan with a driver, such as a Toyota Camry, Hyundai Sonata or Ford Taurus, is the simplest way for one to three travellers with light luggage to get from the airport to the hotel or between cities in Saudi Arabia. You book the whole car, not a seat, and the driver takes only your party. The quotation confirms the model and the price before you book.",
        summary: "A Camry, Sonata or Taurus with a driver for one to three travellers: airports, Umrah trips and city-to-city roads.",
        sections: [
          {
            h: "When a sedan is the right choice",
            p: [
              "For individuals, couples and small families with one or two suitcases each. Most airport pickups are this size: a business traveller landing at King Khalid in Riyadh, a couple arriving at Jeddah for Umrah, a student going home for the holidays. A sedan is also the usual choice for shorter intercity roads such as Jeddah to Makkah or [Makkah to Taif](services/intercity-transfers/makkah-to-taif), where an SUV adds little. If you have more people or more bags, see the [GMC Yukon](fleet/gmc-yukon-with-driver) or the Staria instead.",
            ],
          },
          {
            h: "Camry, Sonata or Taurus?",
            p: [
              "All three are mid-size or large sedans supplied through RideSaudi's partners. The Toyota Camry is the one of the most common in Saudi Arabia. The Hyundai Sonata is similar in size. The Ford Taurus is a larger sedan with more rear legroom, often requested for business travellers. You can name the model you prefer; if it is not available on your date, the quotation names the sedan you will get before you confirm.",
            ],
          },
          {
            h: "Private car or taxi?",
            p: [
              "A private sedan with a driver is booked in advance for your trip only: the pickup time, the route and the price are agreed before you travel, and the driver meets you at arrivals or your hotel. A street taxi or ride-hailing car is found on the spot, and on long roads such as [Jeddah to Madinah](services/intercity-transfers/jeddah-to-madinah) many drivers will not take the trip at all. For Umrah travellers, a booked car also means the driver knows about the miqat stop and the hotel drop-off near the Haram in advance.",
            ],
          },
          {
            h: "Airport pickups",
            p: [
              "Give the flight number and arrival time. The driver follows the flight, so a delay moves the pickup rather than cancelling it, and meets you at the arrivals area agreed in the quotation. For Jeddah, see [Jeddah airport transfers](services/airport-transfers/jeddah-airport), where a sedan suits one or two travellers with light bags.",
            ],
          },
          {
            h: "How many people and bags?",
            p: [
              "We do not publish one number, because the boot and the rear seat differ between models. As a guide, a sedan is for one to three adults with one large suitcase and a cabin bag each. Send the exact count, and if it does not fit, the quotation offers a larger vehicle instead.",
            ],
          },
        ],
        checklist: { h: "What to send when you ask for a sedan", items: ["Route, date and pickup time, or your flight number", "Number of adults and children", "Bags by size", "Preferred model, if any: Camry, Sonata or Taurus", "Hotel names and any stops", "One way, return or by the hour"] },
        faqs: [
          { q: "Can I book a private sedan with a driver in Saudi Arabia?", a: "Yes. Choose Sedan, Toyota Camry, Hyundai Sonata or Ford Taurus in the enquiry form, or say so on WhatsApp. It is supplied with a driver by RideSaudi's transport partners." },
          { q: "How many people fit in a sedan with a driver?", a: "As a guide, one to three adults with light luggage. Send the exact count of people and bags and the quotation confirms a vehicle that fits." },
          { q: "Can I book a Camry from Jeddah airport to Makkah?", a: "Yes. It is one of the most common sedan trips, about 94 km from Terminal 1 to the Haram. Send the flight number and your hotel." },
          { q: "Is a private sedan more expensive than a taxi?", a: "It is quoted per car for your trip only, agreed before you travel, with the driver meeting you. Send your route on WhatsApp to get the price." },
          { q: "Can I keep the sedan and driver for a few hours?", a: "Yes. Book it by the hour or day for meetings, shopping or ziyarat, and list the stops in order." },
        ],
      },
      ar: {
        nav: "سيدان مع سائق",
        title: "سيدان خاصة مع سائق: كامري وسوناتا وتوروس",
        description: "احجز سيدان خاصة مع سائق في السعودية: تويوتا كامري أو هيونداي سوناتا أو فورد توروس للاستقبال من المطار ومن جدة إلى مكة والرحلات بين المدن. عرض السعر على واتساب.",
        h1: "سيدان خاصة مع سائق: كامري أو سوناتا أو توروس لراكب إلى ثلاثة ركاب",
        eyebrow: "الأسطول · سيدان",
        answer: "السيدان الخاصة مع سائق، مثل تويوتا كامري أو هيونداي سوناتا أو فورد توروس، أبسط طريقة لراكب إلى ثلاثة ركاب بحقائب خفيفة للوصول من المطار إلى الفندق أو التنقل بين المدن في السعودية. تحجز السيارة كاملة لا مقعدًا، ولا يركب مع السائق إلا مجموعتك. ويؤكد عرض السعر الطراز والسعر قبل الحجز.",
        summary: "كامري أو سوناتا أو توروس مع سائق لراكب إلى ثلاثة: المطارات ورحلات العمرة والتنقل بين المدن.",
        sections: [
          {
            h: "متى تكون السيدان الاختيار الصحيح؟",
            p: [
              "للأفراد والأزواج والعائلات الصغيرة بحقيبة أو اثنتين لكل شخص. أكثر طلبات الاستقبال من المطار بهذا الحجم: رجل أعمال يهبط في مطار الملك خالد بالرياض، وزوجان يصلان إلى جدة للعمرة، وطالب عائد إلى أهله في الإجازة. والسيدان أيضًا الاختيار المعتاد للطرق القصيرة بين المدن مثل جدة إلى مكة أو [من مكة إلى الطائف](services/intercity-transfers/makkah-to-taif)، حيث لا تضيف الدفع الرباعي الكثير. وإن كان عددكم أو حقائبكم أكثر فراجع [جمس يوكن](fleet/gmc-yukon-with-driver) أو ستاريا.",
            ],
          },
          {
            h: "كامري أم سوناتا أم توروس؟",
            p: [
              "الثلاث سيارات سيدان متوسطة أو كبيرة يوفرها شركاء رايد سعودي. تويوتا كامري من أكثرها انتشارًا في السعودية، وهيونداي سوناتا قريبة منها في الحجم، أما فورد توروس فسيدان أكبر بمساحة أوسع للأرجل في الخلف، وتُطلب كثيرًا لرجال الأعمال. يمكنك ذكر الطراز الذي تفضله، وإن لم يتوفر في موعدك يذكر عرض السعر السيدان التي ستحصل عليها قبل أن تؤكد.",
            ],
          },
          {
            h: "سيارة خاصة أم تاكسي؟",
            p: [
              "السيدان الخاصة مع سائق تُحجز مسبقًا لرحلتك وحدها: وقت الاستلام والمسار والسعر متفق عليها قبل السفر، ويستقبلك السائق في صالة الوصول أو عند فندقك. أما سيارة الأجرة من الشارع أو التطبيقات فتجدها في اللحظة، وفي الطرق الطويلة مثل [من جدة إلى المدينة](services/intercity-transfers/jeddah-to-madinah) يرفض كثير من السائقين المشوار أصلًا. وللمعتمرين تعني السيارة المحجوزة أن السائق يعرف مسبقًا بالتوقف عند الميقات وبمكان النزول قرب الحرم.",
            ],
          },
          {
            h: "الاستقبال من المطار",
            p: [
              "أرسل رقم الرحلة ووقت الوصول. يتابع السائق الرحلة، فالتأخير يؤجل الاستقبال ولا يلغيه، ويستقبلك في مكان الوصول المتفق عليه في عرض السعر. ولجدة راجع [التوصيل من مطار جدة وإليه](services/airport-transfers/jeddah-airport)، حيث تناسب السيدان راكبًا أو اثنين بحقائب خفيفة.",
            ],
          },
          {
            h: "كم شخصًا وحقيبة؟",
            p: [
              "لا ننشر رقمًا واحدًا لأن الصندوق والمقعد الخلفي يختلفان بين الطرازات. وكدليل عام، السيدان لراكب إلى ثلاثة بالغين مع حقيبة كبيرة وحقيبة يد لكل منهم. أرسل العدد بالتحديد، وإن لم يتسع يقترح عرض السعر سيارة أكبر.",
            ],
          },
        ],
        checklist: { h: "ماذا ترسل حين تطلب سيدان", items: ["المسار والتاريخ ووقت الاستلام، أو رقم رحلتك", "عدد البالغين والأطفال", "الحقائب بأحجامها", "الطراز المفضل إن وجد: كامري أو سوناتا أو توروس", "أسماء الفنادق وأي توقفات", "ذهاب فقط، أو ذهاب وعودة، أو بالساعة"] },
        faqs: [
          { q: "هل يمكنني حجز سيدان خاصة مع سائق في السعودية؟", a: "نعم. اختر سيدان أو تويوتا كامري أو هيونداي سوناتا أو فورد توروس في نموذج الطلب، أو اذكر ذلك على واتساب. يوفرها شركاء النقل لدى رايد سعودي مع سائق." },
          { q: "كم شخصًا تتسع السيدان مع سائق؟", a: "كدليل عام، من راكب إلى ثلاثة بالغين بحقائب خفيفة. أرسل العدد الدقيق للأشخاص والحقائب ويؤكد عرض السعر سيارة مناسبة." },
          { q: "هل أحجز كامري من مطار جدة إلى مكة؟", a: "نعم. هو من أكثر مشاوير السيدان، نحو 94 كم من الصالة 1 إلى الحرم. أرسل رقم الرحلة واسم فندقك." },
          { q: "هل السيدان الخاصة أغلى من التاكسي؟", a: "تُسعَّر للسيارة لرحلتك وحدها ويُتفق على السعر قبل السفر، ويستقبلك السائق. أرسل مسارك على واتساب لتحصل على السعر." },
          { q: "هل أحتفظ بالسيدان والسائق بضع ساعات؟", a: "نعم. احجزها بالساعة أو باليوم للاجتماعات أو التسوق أو الزيارات، واذكر التوقفات بالترتيب." },
        ],
      },
    },
  },
];
