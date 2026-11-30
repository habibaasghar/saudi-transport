import type { Locale } from "@/i18n/routing";
import type { Track } from "@/lib/partner";
import { HT } from "./heavy/shared";

/**
 * Two partner-acquisition landing pages (2026-11-30). Search intent: vehicle owners, operators and transport companies
 * looking for subcontract work, which is distinct from the customer-facing heavy transport and chauffeur pages.
 * Truthful by design: no partner counts, earnings, job volumes, reviews or licences are claimed. No JobPosting schema:
 * this is a subcontractor registration, not employment (see SEO-RULES.md and docs/partners/PARTNER_SYSTEM_REPORT.md).
 */

export const PARTNER_PATHS: Record<Track, string> = {
  heavy: "heavy-transport-partner-registration",
  passenger: "transport-partner-registration",
};
export const PARTNERS_UPDATED = "2026-11-30";

export type PartnerCard = { h: string; p: string; href?: string; image?: string };
export type PartnerPageCopy = {
  nav: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  answerLabel: string;
  answer: string;
  /** Short facts under the hero: what applicants should know before starting. */
  facts: string[];
  whoH: string;
  whoIntro: string;
  who: PartnerCard[];
  modelH: string;
  model: { h: string; p: string }[];
  needH: string;
  need: string[];
  stepsH: string;
  steps: { h: string; p: string }[];
  verifyH: string;
  verifyIntro: string;
  verify: { h: string; p: string }[];
  promiseH: string;
  promise: string[];
  servicesH: string;
  servicesIntro: string;
  services: { href: string; label: string }[];
  otherPage: { text: string; label: string };
  faqH: string;
  faqs: { q: string; a: string }[];
  formH: string;
  formIntro: string;
  waMessage: string;
  heroAlt: string;
};

const L = (p: string) => `/${HT}/${p}`;

export const partnerPages: Record<Track, Record<Locale, PartnerPageCopy>> = {
  heavy: {
    en: {
      nav: "Heavy transport partners",
      title: "Lowbed & Heavy Transport Partners: Register Your Truck",
      description: "Own a lowbed, flatbed, equipment carrier or recovery truck in Saudi Arabia? Register your equipment, areas and rates to be considered for RideSaudi jobs.",
      eyebrow: "Partner network · Heavy transport",
      h1: "Own a Lowbed, Flatbed or Heavy Transport Truck? Become a RideSaudi Partner",
      intro: "Connect with potential heavy equipment, machinery and cargo transportation opportunities across Saudi Arabia. Submit your equipment details, operating areas and commercial rates for consideration.",
      ctaPrimary: "Register your equipment",
      ctaSecondary: "Register your transport company",
      answerLabel: "In short",
      answer: "RideSaudi receives requests from customers who need lowbeds, flatbeds, equipment carriers and recovery trucks in Saudi Arabia. Owners and companies with their own equipment can apply to be offered suitable jobs. Every application is verified by hand, you quote your own price for each job, and the commercial terms are agreed before any work. There is no fee to apply and no guaranteed volume.",
      facts: [
        "For owners and companies with real equipment, not job seekers",
        "Independent owners and multi-truck fleets are both welcome",
        "Every application is checked before any job is offered",
        "No fee to apply. No guaranteed jobs or income",
      ],
      whoH: "Who we want to hear from",
      whoIntro: "We give priority to owners and companies who operate the equipment below, keep it in working order and can quote competitively.",
      who: [
        { h: "Lowbed and low loader owners", p: "Two to six-axle lowbeds, including hydraulic and extendable decks, for excavators, bulldozers, loaders, cranes and generators. Tell us the payload, deck length and loading method.", href: L("lowbed-transport"), image: L("lowbed-transport") },
        { h: "Heavy equipment carriers", p: "Companies moving construction and mining machinery between sites, yards and ports, with or without escort arrangements.", href: L("heavy-equipment-transport"), image: L("heavy-equipment-transport") },
        { h: "Flatbed and heavy cargo operators", p: "Flatbed trailers for steel, containers, structures and project cargo. Tell us your deck size and the loads you usually carry.", href: L("flatbed-trailer-transport"), image: L("flatbed-trailer-transport") },
        { h: "Excavator, bulldozer and loader movers", p: "Owners who regularly move excavators, bulldozers, wheel loaders, rollers and forklifts and know how to secure them.", href: L("excavator-transport"), image: L("wheel-loader-transport") },
        { h: "Crane and machinery transport", p: "Operators who carry mobile cranes, crane parts or factory machinery, including relocation work.", href: L("crane-transport"), image: L("crane-transport") },
        { h: "Car carriers and recovery trucks", p: "Satha flatbeds, sliding hydraulic sathas, tow trucks and multi-car carriers for breakdowns and city-to-city car moves.", href: L("satha-car-recovery"), image: L("car-transport-between-cities") },
      ],
      modelH: "How the partnership works",
      model: [
        { h: "Customers come to RideSaudi", p: "Contractors, companies and individuals ask us to move machinery, cargo or vehicles. We collect the load details, route and timing." },
        { h: "We offer the job to suitable partners", p: "When a request matches your equipment, payload and operating area, we contact you with the job details. You can accept or decline." },
        { h: "You quote, terms are agreed first", p: "You give your price for the job. Our commission or margin and the payment terms are agreed with you before the job is confirmed, never afterwards." },
        { h: "You do the job with your own equipment", p: "You stay independent: your truck, your crew and your permits. We coordinate with the customer and expect safe, on-time work." },
      ],
      needH: "What you need before applying",
      need: [
        "Ownership of the equipment, or written authorisation from the owner or fleet company to operate it",
        "A valid vehicle registration (istimara) for each truck and trailer",
        "Real, current photos of the truck, the deck and the equipment you load with",
        "The payload in tonnes and the deck length and width for lowbeds and flatbeds",
        "The cities and routes you can serve, and when you are available",
        "Your rate model: per trip, per kilometre, per day or per tonne, with or without VAT",
      ],
      stepsH: "How to apply",
      steps: [
        { h: "Fill in the application", p: "About 10 minutes. Add each type of truck you operate; fleets can enter one line per model with a quantity." },
        { h: "Upload photos and documents", p: "Photos of the actual equipment, plus the istimara and company papers if you have them. Files go to private storage, never to a public page." },
        { h: "We check your details", p: "We call or message you on WhatsApp, review your documents and confirm the equipment matches what you entered." },
        { h: "You receive suitable job offers", p: "Approved partners are offered jobs that match their equipment and area, when customers need them." },
      ],
      verifyH: "How we verify partners",
      verifyIntro: "Submitting documents does not make an application verified. A member of our team checks each step separately:",
      verify: [
        { h: "Contact verified", p: "We speak to you on the WhatsApp number you gave." },
        { h: "Documents reviewed", p: "Registration, company papers and permits are checked for validity and matching names." },
        { h: "Equipment verified", p: "Photos, plate and specifications must match the truck you will use." },
        { h: "Approved partner", p: "Only after all three checks. We may ask for more information or decline an application." },
      ],
      promiseH: "What we do not promise",
      promise: [
        "This is not a job vacancy, salary or employment contract.",
        "We do not guarantee a number of jobs, kilometres or income.",
        "Jobs depend on customer demand, your location, your equipment and your price.",
        "We do not charge an application fee and do not ask for payment to join.",
      ],
      servicesH: "The kind of work RideSaudi handles",
      servicesIntro: "These are the services customers request from us. Reading them shows what a typical job involves.",
      services: [
        { href: L("lowbed-transport"), label: "Lowbed transport" },
        { href: L("heavy-equipment-transport"), label: "Heavy equipment transport" },
        { href: L("excavator-transport"), label: "Excavator transport" },
        { href: L("wheel-loader-transport"), label: "Wheel loader transport" },
        { href: L("crane-transport"), label: "Crane transport" },
        { href: L("flatbed-trailer-transport"), label: "Flatbed trailer transport" },
        { href: L("oversized-load-transport"), label: "Oversized load transport" },
        { href: L("industrial-machinery-relocation"), label: "Industrial machinery relocation" },
        { href: L("satha-car-recovery"), label: "Satha car recovery" },
        { href: L("car-transport-between-cities"), label: "Car transport between cities" },
      ],
      otherPage: { text: "Own a GMC, Staria, sedan or other passenger vehicle instead?", label: "Register as a passenger transport partner" },
      faqH: "Questions from equipment owners",
      faqs: [
        { q: "Is this a driver job?", a: "No. This is for owners and companies who operate their own lowbeds, flatbeds, carriers or recovery trucks, or are authorised to operate them. If you do not have equipment, we cannot accept the application." },
        { q: "Does it cost anything to register?", a: "No. There is no application or membership fee. If you are offered a job, the price, our commission or margin and the payment terms are agreed with you before the job is confirmed." },
        { q: "How many jobs will I get?", a: "We cannot promise any number. Jobs are offered when a customer request matches your equipment, payload, area and availability, and when your price is competitive." },
        { q: "I own one lowbed. Can I apply?", a: "Yes. Independent owners with a single truck are welcome, as are fleets. A single well-maintained lowbed with accurate specifications and photos is a strong application." },
        { q: "Which details matter most for a lowbed?", a: "The maximum payload in tonnes, the deck length and width, the number of axles, whether the deck or ramps are hydraulic, and recent photos of the truck and trailer. These decide which machines you can be offered." },
        { q: "Who can see my documents and plate number?", a: "Only authorised RideSaudi staff. Files are kept in private storage, are never published and are not shared with customers. See the privacy policy for details." },
        { q: "Do I need a commercial registration?", a: "Not to apply. Tell us honestly what you have. Some customers ask for an invoice from a registered establishment, so having a commercial registration and VAT number can make you suitable for more jobs." },
        { q: "How long does verification take?", a: "It depends on how complete your application is. Clear photos, a valid istimara and a reachable WhatsApp number make it faster. We contact you if anything is missing." },
      ],
      formH: "Heavy transport partner application",
      formIntro: "Takes about 10 minutes. Fields marked * are required. Your details are only used to assess and contact you about partnership.",
      waMessage: "Hello RideSaudi, I own heavy transport equipment and want to ask about becoming a partner.",
      heroAlt: "Lowbed truck carrying heavy machinery on a Saudi highway",
    },
    ar: {
      nav: "شركاء النقل الثقيل",
      title: "سجّل لوبد أو سطحة أو ناقلة معدات كشريك نقل في السعودية",
      description: "تملك لوبد أو سطحة أو ناقلة معدات أو ونش سحب في السعودية؟ سجّل معداتك ومدن عملك وأسعارك لنعرض عليك طلبات نقل مناسبة عبر RideSaudi.",
      eyebrow: "شبكة الشركاء · النقل الثقيل",
      h1: "تملك لوبد أو سطحة أو شاحنة نقل ثقيل؟ انضم إلى شركاء RideSaudi",
      intro: "تواصل مع فرص نقل المعدات الثقيلة والمكائن والبضائع في مختلف مناطق المملكة. أرسل بيانات معداتك ومناطق عملك وأسعارك التجارية لندرسها.",
      ctaPrimary: "سجّل معداتك",
      ctaSecondary: "سجّل شركة النقل",
      answerLabel: "باختصار",
      answer: "تصل إلى RideSaudi طلبات من عملاء يحتاجون لوبدات وسطحات وناقلات معدات وونشات سحب داخل المملكة. يمكن لملاك المعدات وشركات النقل التقديم ليُعرض عليهم ما يناسبهم من هذه الطلبات. نراجع كل طلب يدوياً، وتسعّر أنت كل مشوار بنفسك، ونتفق على الشروط التجارية قبل أي عمل. لا توجد رسوم للتسجيل ولا يوجد عدد طلبات مضمون.",
      facts: [
        "لملاك المعدات والشركات، وليس للباحثين عن وظيفة",
        "نرحب بمالك الشاحنة الواحدة وبأصحاب الأساطيل",
        "نتحقق من كل طلب قبل عرض أي عمل",
        "التسجيل مجاني، ولا نضمن عدد أعمال أو دخلاً",
      ],
      whoH: "من نبحث عنهم",
      whoIntro: "الأولوية لملاك وشركات تشغّل المعدات التالية، وتحافظ عليها بحالة جيدة، وتقدّم أسعاراً منافسة.",
      who: [
        { h: "ملاك اللوبدات واللو لودر", p: "لوبدات من محورين إلى ستة، ومنها الهيدروليك والممتدة، لنقل البوكلينات والدركترات والشيولات والكرينات والمولدات. أخبرنا بالحمولة وطول الصندوق وطريقة التحميل.", href: L("lowbed-transport"), image: L("lowbed-transport") },
        { h: "ناقلات المعدات الثقيلة", p: "شركات تنقل معدات البناء والتعدين بين المواقع والساحات والموانئ، مع ترتيبات المرافقة أو بدونها.", href: L("heavy-equipment-transport"), image: L("heavy-equipment-transport") },
        { h: "التريلات السطحة والبضائع الثقيلة", p: "تريلات سطحة للحديد والحاويات والهياكل وبضائع المشاريع. أخبرنا بمقاس الصندوق ونوع الحمولات المعتادة.", href: L("flatbed-trailer-transport"), image: L("flatbed-trailer-transport") },
        { h: "نقل البوكلين والدركتل والشيول", p: "ملاك ينقلون الحفارات والبلدوزرات والشيولات والمداحل والرافعات الشوكية بانتظام ويعرفون تثبيتها بأمان.", href: L("excavator-transport"), image: L("wheel-loader-transport") },
        { h: "نقل الكرينات والمكائن", p: "مشغلون ينقلون الرافعات المتحركة وأجزاءها ومكائن المصانع، بما فيها أعمال نقل المصانع.", href: L("crane-transport"), image: L("crane-transport") },
        { h: "ناقلات السيارات والسطحات", p: "سطحات عادية وهيدروليك ونشات سحب وناقلات سيارات متعددة لأعطال الطريق ونقل السيارات بين المدن.", href: L("satha-car-recovery"), image: L("car-transport-between-cities") },
      ],
      modelH: "كيف تعمل الشراكة",
      model: [
        { h: "العملاء يتواصلون مع RideSaudi", p: "يطلب منا مقاولون وشركات وأفراد نقل معدات أو بضائع أو سيارات، ونجمع تفاصيل الحمولة والمسار والموعد." },
        { h: "نعرض الطلب على الشريك المناسب", p: "عندما يناسب الطلب معداتك وحمولتك ومنطقة عملك نتواصل معك بالتفاصيل، ولك أن تقبل أو تعتذر." },
        { h: "تسعّر أنت ونتفق على الشروط أولاً", p: "تعطينا سعرك للمشوار، ونتفق معك على عمولتنا أو هامشنا وطريقة الدفع قبل تأكيد العمل، وليس بعده." },
        { h: "تنفّذ العمل بمعداتك", p: "تبقى مستقلاً بشاحنتك وطاقمك وتصاريحك، ونحن ننسّق مع العميل ونتوقع عملاً آمناً وفي موعده." },
      ],
      needH: "ما تحتاجه قبل التقديم",
      need: [
        "ملكية المعدة، أو تفويض مكتوب من المالك أو شركة الأسطول بتشغيلها",
        "استمارة سارية لكل شاحنة وتريلا",
        "صور حقيقية وحديثة للشاحنة والصندوق ومعدات التحميل",
        "الحمولة بالطن وطول الصندوق وعرضه للوبدات والسطحات",
        "المدن والطرق التي تعمل عليها، ومتى تكون متاحاً",
        "طريقة تسعيرك: بالمشوار أو بالكيلومتر أو باليوم أو بالطن، شاملة الضريبة أو غير شاملة",
      ],
      stepsH: "خطوات التقديم",
      steps: [
        { h: "عبّئ نموذج الطلب", p: "حوالي 10 دقائق. أضف كل نوع شاحنة تشغّله، ويمكن للأسطول إدخال سطر لكل موديل مع العدد." },
        { h: "ارفع الصور والمستندات", p: "صور المعدة الفعلية، والاستمارة وأوراق المنشأة إن وُجدت. تُحفظ الملفات في تخزين خاص ولا تُنشر أبداً." },
        { h: "نتحقق من بياناتك", p: "نتواصل معك عبر واتساب، ونراجع المستندات، ونتأكد أن المعدة تطابق ما أدخلته." },
        { h: "تصلك طلبات مناسبة", p: "يُعرض على الشركاء المعتمدين ما يناسب معداتهم ومنطقتهم من طلبات العملاء عند توفرها." },
      ],
      verifyH: "كيف نتحقق من الشركاء",
      verifyIntro: "رفع المستندات وحده لا يعني أن الطلب موثّق. يراجع فريقنا كل خطوة على حدة:",
      verify: [
        { h: "التحقق من التواصل", p: "نتحدث معك على رقم الواتساب الذي أدخلته." },
        { h: "مراجعة المستندات", p: "نتأكد من سريان الاستمارة وأوراق المنشأة والتصاريح وتطابق الأسماء." },
        { h: "التحقق من المعدة", p: "يجب أن تطابق الصور واللوحة والمواصفات الشاحنة التي ستعمل بها." },
        { h: "شريك معتمد", p: "بعد اكتمال الخطوات الثلاث فقط. وقد نطلب معلومات إضافية أو نعتذر عن قبول الطلب." },
      ],
      promiseH: "ما لا نعد به",
      promise: [
        "هذه ليست وظيفة ولا راتباً ولا عقد عمل.",
        "لا نضمن عدداً من الطلبات أو الكيلومترات أو الدخل.",
        "تعتمد الأعمال على طلب العملاء وموقعك ومعداتك وسعرك.",
        "لا نأخذ رسوم تسجيل ولا نطلب أي مبلغ للانضمام.",
      ],
      servicesH: "نوع الأعمال التي تصلنا",
      servicesIntro: "هذه الخدمات التي يطلبها منا العملاء، وتوضح لك طبيعة المشاوير المعتادة.",
      services: [
        { href: L("lowbed-transport"), label: "نقل لوبد" },
        { href: L("heavy-equipment-transport"), label: "نقل المعدات الثقيلة" },
        { href: L("excavator-transport"), label: "نقل البوكلين" },
        { href: L("wheel-loader-transport"), label: "نقل الشيول" },
        { href: L("crane-transport"), label: "نقل الكرينات" },
        { href: L("flatbed-trailer-transport"), label: "نقل بالتريلا السطحة" },
        { href: L("oversized-load-transport"), label: "نقل الحمولات الكبيرة" },
        { href: L("industrial-machinery-relocation"), label: "نقل المكائن والمصانع" },
        { href: L("satha-car-recovery"), label: "سطحة نقل سيارات" },
        { href: L("car-transport-between-cities"), label: "نقل السيارات بين المدن" },
      ],
      otherPage: { text: "تملك جمس أو ستاريا أو سيدان أو مركبة ركاب أخرى؟", label: "سجّل كشريك في نقل الركاب" },
      faqH: "أسئلة ملاك المعدات",
      faqs: [
        { q: "هل هذه وظيفة سائق؟", a: "لا. هذا لملاك وشركات يشغّلون لوبداتهم أو سطحاتهم أو ناقلاتهم أو ونشاتهم، أو المفوَّضين بتشغيلها. إذا لم تكن لديك معدة فلا يمكننا قبول الطلب." },
        { q: "هل التسجيل برسوم؟", a: "لا توجد رسوم تسجيل أو اشتراك. وعند عرض عمل عليك نتفق معك على السعر وعمولتنا أو هامشنا وطريقة الدفع قبل تأكيده." },
        { q: "كم طلباً سيصلني؟", a: "لا يمكننا وعدك بعدد. تُعرض الأعمال عندما يناسب طلب العميل معداتك وحمولتك ومنطقتك ووقتك، ويكون سعرك منافساً." },
        { q: "أملك لوبد واحد، هل أستطيع التقديم؟", a: "نعم. نرحب بمالك الشاحنة الواحدة كما نرحب بالأساطيل. لوبد واحد بحالة جيدة مع مواصفات دقيقة وصور واضحة طلب قوي." },
        { q: "ما أهم بيانات اللوبد؟", a: "أقصى حمولة بالطن، وطول الصندوق وعرضه، وعدد المحاور، وهل الصندوق أو المطالع هيدروليك، وصور حديثة للرأس والتريلا. هذه تحدد المعدات التي يمكن أن تُعرض عليك." },
        { q: "من يرى مستنداتي ورقم اللوحة؟", a: "موظفو RideSaudi المخوَّلون فقط. تُحفظ الملفات في تخزين خاص، ولا تُنشر، ولا تُعطى للعملاء. التفاصيل في سياسة الخصوصية." },
        { q: "هل أحتاج سجلاً تجارياً؟", a: "ليس للتقديم. أخبرنا بما لديك بصدق. بعض العملاء يطلبون فاتورة من منشأة مسجلة، لذلك يجعلك السجل التجاري والرقم الضريبي مناسباً لأعمال أكثر." },
        { q: "كم يستغرق التحقق؟", a: "يعتمد على اكتمال طلبك. الصور الواضحة والاستمارة السارية ورقم واتساب متاح تسرّع المراجعة، وسنتواصل معك إذا نقص شيء." },
      ],
      formH: "طلب الانضمام لشركاء النقل الثقيل",
      formIntro: "يستغرق حوالي 10 دقائق. الحقول المعلّمة بـ * مطلوبة. نستخدم بياناتك فقط لتقييم طلبك والتواصل معك بشأن الشراكة.",
      waMessage: "السلام عليكم RideSaudi، أملك معدات نقل ثقيل وأرغب بالاستفسار عن الانضمام كشريك.",
      heroAlt: "شاحنة لوبد تنقل معدة ثقيلة على طريق سريع في السعودية",
    },
  },
  passenger: {
    en: {
      nav: "Transport partners",
      title: "Transport Partner Registration for Vehicle Owners in KSA",
      description: "Own a GMC Yukon, Staria, Camry or a fleet in Saudi Arabia? Register your vehicles, areas and rates to be considered for private transfer jobs with RideSaudi.",
      eyebrow: "Partner network · Private transport",
      h1: "Partner With RideSaudi: Get Access to Transport Opportunities Across Saudi Arabia",
      intro: "Are you an independent vehicle owner, heavy transport operator or established transport company? Register your fleet, share your competitive rates and connect with suitable private transport and logistics opportunities through RideSaudi.",
      ctaPrimary: "Register your vehicle",
      ctaSecondary: "Register your transport company",
      answerLabel: "In short",
      answer: "RideSaudi arranges private airport, intercity and Umrah transfers in Saudi Arabia. Owners and companies with suitable vehicles, such as a GMC Yukon, Hyundai Staria or a sedan, can apply to be offered matching trips. Every application is verified by hand, you quote your own price, and the commercial terms are agreed before any trip. There is no fee to apply and no guaranteed number of trips.",
      facts: [
        "For vehicle owners and companies, not job seekers without a car",
        "Single-vehicle owners and fleets are both welcome",
        "Every application is checked before any trip is offered",
        "No fee to apply. No guaranteed trips or income",
      ],
      whoH: "Vehicles we look for",
      whoIntro: "Customers mostly ask for comfortable, clean vehicles with room for luggage. Priority goes to owners who keep them in very good condition.",
      who: [
        { h: "GMC Yukon and full-size SUVs", p: "GMC Yukon, Chevrolet Tahoe and Suburban for families, executives and VIP guests travelling with luggage.", href: "/fleet/gmc-yukon-with-driver", image: "fleet/gmc-yukon-with-driver" },
        { h: "Hyundai Staria and people carriers", p: "Hyundai Staria and Toyota Hiace for families and small groups on airport, Umrah and intercity trips.", href: "/fleet/hyundai-staria-with-driver", image: "fleet/hyundai-staria-with-driver" },
        { h: "Sedans", p: "Toyota Camry and similar sedans for business travellers, couples and airport transfers.", href: "/services/airport-transfers" },
        { h: "Premium and luxury cars", p: "Recent premium SUVs and luxury sedans for VIP, wedding and corporate bookings.", href: "/luxury-transportation" },
        { h: "Companies with several vehicles", p: "Licensed transport companies and fleet owners who can cover more trips, more cities or larger groups.", href: "/services/group-transportation" },
        { h: "Heavy transport owners", p: "Lowbeds, flatbeds, equipment carriers and recovery trucks have their own application page.", href: "/heavy-transport-partner-registration" },
      ],
      modelH: "How the partnership works",
      model: [
        { h: "Customers book through RideSaudi", p: "Travellers ask us for airport pickups, city-to-city trips, Umrah transport and chauffeur days." },
        { h: "We offer the trip to a suitable partner", p: "When a request matches your vehicle, seats, area and time, we send you the details. You can accept or decline." },
        { h: "You quote, terms are agreed first", p: "You give your price. Our commission or margin and the payment terms are agreed with you before the trip is confirmed." },
        { h: "You drive your own vehicle", p: "You stay independent with your own car and licence. We coordinate with the customer and expect punctual, polite service." },
      ],
      needH: "What you need before applying",
      need: [
        "Ownership of the vehicle, or written authorisation from the owner or company to operate it for transport",
        "A valid vehicle registration (istimara) and the permits your vehicle needs for paid passenger transport",
        "Clean, recent photos of the outside and the inside of the vehicle",
        "The cities you work in, and whether you take intercity and airport trips",
        "Your rate model and your typical prices, with or without VAT",
      ],
      stepsH: "How to apply",
      steps: [
        { h: "Fill in the application", p: "About 8 minutes. Fleets can add several vehicle models with a quantity for each." },
        { h: "Upload photos and documents", p: "Photos of the actual vehicle, plus the istimara and company papers if you have them. Files go to private storage only." },
        { h: "We check your details", p: "We message you on WhatsApp, review the documents and confirm the vehicle matches what you entered." },
        { h: "You receive suitable trip offers", p: "Approved partners are offered trips that match their vehicle and area, when customers need them." },
      ],
      verifyH: "How we verify partners",
      verifyIntro: "Submitting documents does not make an application verified. A member of our team checks each step separately:",
      verify: [
        { h: "Contact verified", p: "We speak to you on the WhatsApp number you gave." },
        { h: "Documents reviewed", p: "Registration, permits and company papers are checked for validity and matching names." },
        { h: "Vehicle verified", p: "Photos, plate, year and condition must match the vehicle you will use." },
        { h: "Approved partner", p: "Only after all three checks. We may ask for more information or decline an application." },
      ],
      promiseH: "What we do not promise",
      promise: [
        "This is not a driver job, salary or employment contract.",
        "We do not guarantee a number of trips or any income.",
        "Trips depend on customer demand, your location, your vehicle and your price.",
        "We do not charge an application fee and do not ask for payment to join.",
      ],
      servicesH: "The kind of trips RideSaudi handles",
      servicesIntro: "These are the services customers request from us. They show what a typical trip involves.",
      services: [
        { href: "/services/airport-transfers", label: "Airport transfers" },
        { href: "/services/intercity-transfers", label: "Intercity transfers" },
        { href: "/services/umrah-transport", label: "Umrah transport" },
        { href: "/services/chauffeur-services", label: "Chauffeur services" },
        { href: "/services/group-transportation", label: "Group transportation" },
        { href: "/luxury-transportation", label: "Luxury transportation" },
        { href: "/fleet", label: "Our vehicle types" },
      ],
      otherPage: { text: "Own a lowbed, flatbed, equipment carrier or recovery truck?", label: "Register as a heavy transport partner" },
      faqH: "Questions from vehicle owners",
      faqs: [
        { q: "I do not have a car. Can I apply as a driver?", a: "No. RideSaudi does not hire drivers. This registration is only for people and companies who own a suitable vehicle or are authorised to operate one." },
        { q: "Does it cost anything to register?", a: "No. There is no application or membership fee. If a trip is offered to you, the price, our commission or margin and the payment terms are agreed before the trip is confirmed." },
        { q: "How many trips will I get?", a: "We cannot promise any number. Trips are offered when a customer request matches your vehicle, area and availability, and your price is competitive." },
        { q: "Which vehicles are most requested?", a: "Customers often ask for a GMC Yukon or similar full-size SUV, a Hyundai Staria for families, or a sedan for one or two travellers. Condition and cleanliness matter as much as the model." },
        { q: "Can my company register several vehicles?", a: "Yes. Choose transport company or fleet owner, then add each model with the number of vehicles. We may ask to see some of them before approval." },
        { q: "Who can see my documents and plate number?", a: "Only authorised RideSaudi staff. Files are kept in private storage, are never published and are not shared with customers." },
        { q: "Do I need a permit for paid passenger transport?", a: "Paid passenger transport in Saudi Arabia is regulated. Tell us honestly which registration and permits your vehicle has; we check them during verification and only offer trips your vehicle is allowed to do." },
      ],
      formH: "Transport partner application",
      formIntro: "Takes about 8 minutes. Fields marked * are required. Your details are only used to assess and contact you about partnership.",
      waMessage: "Hello RideSaudi, I own a vehicle and want to ask about becoming a transport partner.",
      heroAlt: "GMC Yukon full-size SUV, a vehicle type requested for private transfers",
    },
    ar: {
      nav: "شركاء النقل",
      title: "تسجيل شركاء النقل لملاك السيارات والأساطيل في السعودية",
      description: "تملك جمس يوكن أو ستاريا أو كامري أو أسطولاً في السعودية؟ سجّل مركباتك ومدنك وأسعارك لنعرض عليك مشاوير نقل خاص مناسبة عبر RideSaudi.",
      eyebrow: "شبكة الشركاء · النقل الخاص",
      h1: "كن شريكاً لـ RideSaudi واحصل على فرص نقل في مختلف مناطق المملكة",
      intro: "هل أنت مالك مركبة مستقل أو مشغّل نقل ثقيل أو شركة نقل قائمة؟ سجّل أسطولك، وشاركنا أسعارك المنافسة، وتواصل مع فرص النقل الخاص والخدمات اللوجستية المناسبة عبر RideSaudi.",
      ctaPrimary: "سجّل مركبتك",
      ctaSecondary: "سجّل شركة النقل",
      answerLabel: "باختصار",
      answer: "تنسّق RideSaudi مشاوير خاصة من المطارات وبين المدن ورحلات العمرة داخل المملكة. يمكن لملاك المركبات المناسبة وشركات النقل، مثل جمس يوكن أو هيونداي ستاريا أو سيدان، التقديم ليُعرض عليهم ما يناسبهم من مشاوير. نراجع كل طلب يدوياً، وتسعّر أنت بنفسك، ونتفق على الشروط قبل أي مشوار. التسجيل مجاني ولا يوجد عدد مشاوير مضمون.",
      facts: [
        "لملاك المركبات والشركات، وليس لمن يبحث عن وظيفة بدون سيارة",
        "نرحب بمالك المركبة الواحدة وبأصحاب الأساطيل",
        "نتحقق من كل طلب قبل عرض أي مشوار",
        "التسجيل مجاني، ولا نضمن عدد مشاوير أو دخلاً",
      ],
      whoH: "المركبات التي نبحث عنها",
      whoIntro: "يطلب العملاء غالباً مركبات مريحة ونظيفة وتتسع للأمتعة، والأولوية لمن يحافظ على مركبته بحالة ممتازة.",
      who: [
        { h: "جمس يوكن والسيارات الكبيرة", p: "جمس يوكن وشفروليه تاهو وسوبربان للعائلات ورجال الأعمال وكبار الضيوف مع أمتعتهم.", href: "/fleet/gmc-yukon-with-driver", image: "fleet/gmc-yukon-with-driver" },
        { h: "هيونداي ستاريا والعائلية", p: "هيونداي ستاريا وتويوتا هايس للعائلات والمجموعات الصغيرة في مشاوير المطار والعمرة وبين المدن.", href: "/fleet/hyundai-staria-with-driver", image: "fleet/hyundai-staria-with-driver" },
        { h: "سيارات السيدان", p: "تويوتا كامري وما يماثلها لرجال الأعمال والأزواج ومشاوير المطار.", href: "/services/airport-transfers" },
        { h: "السيارات الفاخرة", p: "سيارات دفع رباعي وسيدان فاخرة حديثة لحجوزات كبار الشخصيات والأفراح والشركات.", href: "/luxury-transportation" },
        { h: "الشركات متعددة المركبات", p: "شركات نقل مرخّصة وملاك أساطيل يغطون مشاوير أكثر أو مدناً أكثر أو مجموعات أكبر.", href: "/services/group-transportation" },
        { h: "ملاك معدات النقل الثقيل", p: "للوبدات والسطحات وناقلات المعدات والونشات صفحة تسجيل خاصة.", href: "/heavy-transport-partner-registration" },
      ],
      modelH: "كيف تعمل الشراكة",
      model: [
        { h: "العملاء يحجزون عبر RideSaudi", p: "يطلب منا المسافرون استقبالاً من المطار ومشاوير بين المدن ونقلاً للعمرة وسائقاً بالساعة أو اليوم." },
        { h: "نعرض المشوار على الشريك المناسب", p: "عندما يناسب الطلب مركبتك وعدد مقاعدها ومنطقتك ووقتك نرسل لك التفاصيل، ولك أن تقبل أو تعتذر." },
        { h: "تسعّر أنت ونتفق على الشروط أولاً", p: "تعطينا سعرك، ونتفق معك على عمولتنا أو هامشنا وطريقة الدفع قبل تأكيد المشوار." },
        { h: "تقود مركبتك أنت", p: "تبقى مستقلاً بمركبتك ورخصتك، ونحن ننسّق مع العميل ونتوقع خدمة دقيقة في المواعيد ولبقة." },
      ],
      needH: "ما تحتاجه قبل التقديم",
      need: [
        "ملكية المركبة، أو تفويض مكتوب من المالك أو الشركة بتشغيلها في النقل",
        "استمارة سارية والتصاريح اللازمة لنقل الركاب بأجر",
        "صور حديثة وواضحة للمركبة من الخارج والداخل",
        "المدن التي تعمل فيها، وهل تقبل مشاوير بين المدن والمطارات",
        "طريقة تسعيرك وأسعارك المعتادة، شاملة الضريبة أو غير شاملة",
      ],
      stepsH: "خطوات التقديم",
      steps: [
        { h: "عبّئ نموذج الطلب", p: "حوالي 8 دقائق. يمكن للأسطول إضافة عدة موديلات مع عدد كل منها." },
        { h: "ارفع الصور والمستندات", p: "صور المركبة الفعلية، والاستمارة وأوراق المنشأة إن وُجدت. تُحفظ الملفات في تخزين خاص فقط." },
        { h: "نتحقق من بياناتك", p: "نراسلك عبر واتساب، ونراجع المستندات، ونتأكد أن المركبة تطابق ما أدخلته." },
        { h: "تصلك مشاوير مناسبة", p: "يُعرض على الشركاء المعتمدين ما يناسب مركباتهم ومناطقهم من طلبات العملاء عند توفرها." },
      ],
      verifyH: "كيف نتحقق من الشركاء",
      verifyIntro: "رفع المستندات وحده لا يعني أن الطلب موثّق. يراجع فريقنا كل خطوة على حدة:",
      verify: [
        { h: "التحقق من التواصل", p: "نتحدث معك على رقم الواتساب الذي أدخلته." },
        { h: "مراجعة المستندات", p: "نتأكد من سريان الاستمارة والتصاريح وأوراق المنشأة وتطابق الأسماء." },
        { h: "التحقق من المركبة", p: "يجب أن تطابق الصور واللوحة وسنة الصنع والحالة المركبة التي ستعمل بها." },
        { h: "شريك معتمد", p: "بعد اكتمال الخطوات الثلاث فقط. وقد نطلب معلومات إضافية أو نعتذر عن قبول الطلب." },
      ],
      promiseH: "ما لا نعد به",
      promise: [
        "هذه ليست وظيفة سائق ولا راتباً ولا عقد عمل.",
        "لا نضمن عدداً من المشاوير أو أي دخل.",
        "تعتمد المشاوير على طلب العملاء وموقعك ومركبتك وسعرك.",
        "لا نأخذ رسوم تسجيل ولا نطلب أي مبلغ للانضمام.",
      ],
      servicesH: "نوع المشاوير التي تصلنا",
      servicesIntro: "هذه الخدمات التي يطلبها منا العملاء، وتوضح لك طبيعة المشاوير المعتادة.",
      services: [
        { href: "/services/airport-transfers", label: "التوصيل من وإلى المطار" },
        { href: "/services/intercity-transfers", label: "التنقل بين المدن" },
        { href: "/services/umrah-transport", label: "نقل المعتمرين" },
        { href: "/services/chauffeur-services", label: "سيارة مع سائق" },
        { href: "/services/group-transportation", label: "نقل المجموعات" },
        { href: "/luxury-transportation", label: "النقل الفاخر" },
        { href: "/fleet", label: "أنواع المركبات" },
      ],
      otherPage: { text: "تملك لوبد أو سطحة أو ناقلة معدات أو ونش سحب؟", label: "سجّل كشريك في النقل الثقيل" },
      faqH: "أسئلة ملاك المركبات",
      faqs: [
        { q: "لا أملك سيارة، هل أستطيع التقديم كسائق؟", a: "لا. RideSaudi لا توظّف سائقين. هذا التسجيل فقط للأفراد والشركات الذين يملكون مركبة مناسبة أو مفوَّضين بتشغيلها." },
        { q: "هل التسجيل برسوم؟", a: "لا توجد رسوم تسجيل أو اشتراك. وعند عرض مشوار عليك نتفق على السعر وعمولتنا أو هامشنا وطريقة الدفع قبل تأكيده." },
        { q: "كم مشواراً سيصلني؟", a: "لا يمكننا وعدك بعدد. تُعرض المشاوير عندما يناسب طلب العميل مركبتك ومنطقتك ووقتك، ويكون سعرك منافساً." },
        { q: "ما المركبات الأكثر طلباً؟", a: "يطلب العملاء كثيراً جمس يوكن أو سيارة كبيرة مماثلة، وهيونداي ستاريا للعائلات، وسيدان لراكب أو راكبين. والحالة والنظافة مهمة بقدر الموديل." },
        { q: "هل تستطيع شركتي تسجيل عدة مركبات؟", a: "نعم. اختر شركة نقل أو مالك أسطول، ثم أضف كل موديل مع عدد المركبات. قد نطلب رؤية بعضها قبل الاعتماد." },
        { q: "من يرى مستنداتي ورقم اللوحة؟", a: "موظفو RideSaudi المخوَّلون فقط. تُحفظ الملفات في تخزين خاص، ولا تُنشر، ولا تُعطى للعملاء." },
        { q: "هل أحتاج تصريحاً لنقل الركاب بأجر؟", a: "نقل الركاب بأجر في المملكة نشاط منظَّم. أخبرنا بصدق بنوع تسجيل مركبتك وتصاريحها؛ نراجعها أثناء التحقق ولا نعرض إلا المشاوير المسموح لمركبتك بها." },
      ],
      formH: "طلب الانضمام لشركاء النقل",
      formIntro: "يستغرق حوالي 8 دقائق. الحقول المعلّمة بـ * مطلوبة. نستخدم بياناتك فقط لتقييم طلبك والتواصل معك بشأن الشراكة.",
      waMessage: "السلام عليكم RideSaudi، أملك مركبة وأرغب بالاستفسار عن الانضمام كشريك نقل.",
      heroAlt: "جمس يوكن، من أنواع المركبات المطلوبة في المشاوير الخاصة",
    },
  },
};

/** Small partner CTA shown at the end of customer-facing service pages (customer intent stays primary). */
export function partnerCtaFor(path: string, heavyService?: string): { track: Track; en: string; ar: string; linkEn: string; linkAr: string } | null {
  const heavy = (en: string, ar: string) => ({ track: "heavy" as const, en, ar, linkEn: "Apply to become a RideSaudi partner", linkAr: "قدّم طلب الانضمام كشريك" });
  if (path.startsWith(HT)) {
    const s = heavyService ?? "";
    if (["lowbed", "heavy_machinery", "excavator", "wheel_loader", "crane", "oversized", "machinery_relocation", "forklift"].includes(s) || path === HT)
      return heavy("Own a lowbed or heavy transport truck? Register your equipment as a RideSaudi partner.", "تملك لوبد أو شاحنة نقل ثقيل؟ سجّل معداتك كشريك لـ RideSaudi.");
    if (s === "flatbed") return heavy("Operate a flatbed or machinery transport fleet? Register your equipment.", "تشغّل تريلات سطحة أو أسطول نقل مكائن؟ سجّل معداتك معنا.");
    if (["satha", "hydraulic_satha", "towing", "truck_recovery", "car_transport"].includes(s))
      return heavy("Own a satha, tow truck or car carrier? Apply to join our recovery partner network.", "تملك سطحة أو ونش سحب أو ناقلة سيارات؟ قدّم للانضمام إلى شبكة شركائنا.");
    return null;
  }
  if (path === "fleet" || path.startsWith("fleet/")) {
    return { track: "passenger", en: "Are you a vehicle owner? Explore transport partnership opportunities.", ar: "تملك مركبة؟ تعرّف على فرص الشراكة في النقل.", linkEn: "Register your vehicle", linkAr: "سجّل مركبتك" };
  }
  return null;
}
