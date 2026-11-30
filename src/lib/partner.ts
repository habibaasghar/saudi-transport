/**
 * Transport partner applications (vehicle owners, operators and fleets), 2026-11-30.
 * Shared by the client form (UX) and the API (authority). This is a B2B subcontractor registration,
 * never a driver job: every application must declare at least one vehicle the applicant owns or is authorised to operate.
 *
 * Labels are kept here in both languages so the form, the admin pages, the alert email and the CSV never drift.
 */

type L = { en: string; ar: string };
const l = (en: string, ar: string): L => ({ en, ar });

export const TRACKS = ["heavy", "passenger"] as const;
export type Track = (typeof TRACKS)[number];

export const PARTNER_TYPES = ["individual_owner", "independent_operator", "transport_company", "fleet_owner", "authorized_manager"] as const;
export const PARTNER_TYPE_LABEL: Record<(typeof PARTNER_TYPES)[number], L> = {
  individual_owner: l("Individual vehicle owner", "مالك مركبة (فرد)"),
  independent_operator: l("Independent transport operator", "مشغّل نقل مستقل"),
  transport_company: l("Transport company", "شركة نقل"),
  fleet_owner: l("Fleet owner", "مالك أسطول"),
  authorized_manager: l("Authorised fleet manager", "مدير أسطول مفوَّض"),
};
/** These types must name the company or establishment. */
export const COMPANY_TYPES: readonly string[] = ["transport_company", "fleet_owner", "authorized_manager"];

/** Heavy categories, in the owner's acquisition priority (lowbed first). */
export const HEAVY_CATEGORIES = [
  "lowbed", "hydraulic_lowbed", "flatbed", "equipment_carrier", "excavator_transport", "bulldozer_transport",
  "wheel_loader_transport", "crane_transport", "machinery_transport", "car_carrier", "recovery_truck", "other_heavy",
] as const;
export const PASSENGER_CATEGORIES = [
  "gmc_yukon", "chevrolet_tahoe", "chevrolet_suburban", "premium_suv", "luxury", "hyundai_staria", "toyota_hiace",
  "toyota_camry", "sedan", "other_passenger",
] as const;
export const CATEGORIES = [...HEAVY_CATEGORIES, ...PASSENGER_CATEGORIES] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABEL: Record<Category, L> = {
  lowbed: l("Lowbed / low loader", "لوبد (لو لودر)"),
  hydraulic_lowbed: l("Hydraulic lowbed", "لوبد هيدروليك"),
  flatbed: l("Flatbed truck / trailer", "تريلا سطحة (فلات بد)"),
  equipment_carrier: l("Heavy equipment carrier", "ناقلة معدات ثقيلة"),
  excavator_transport: l("Excavator transport", "نقل حفارات (بوكلين)"),
  bulldozer_transport: l("Bulldozer transport", "نقل بلدوزرات (دركتل)"),
  wheel_loader_transport: l("Wheel loader transport", "نقل شيولات"),
  crane_transport: l("Crane transport", "نقل رافعات (كرينات)"),
  machinery_transport: l("Machinery transport", "نقل مكائن ومعدات صناعية"),
  car_carrier: l("Car carrier", "ناقلة سيارات"),
  recovery_truck: l("Recovery truck (satha / tow)", "سطحة سحب سيارات / ونش"),
  other_heavy: l("Other heavy transport", "نقل ثقيل آخر"),
  gmc_yukon: l("GMC Yukon", "جمس يوكن"),
  chevrolet_tahoe: l("Chevrolet Tahoe", "شفروليه تاهو"),
  chevrolet_suburban: l("Chevrolet Suburban / GMC Yukon XL", "شفروليه سوبربان / جمس يوكن XL"),
  premium_suv: l("Other premium SUV", "سيارة دفع رباعي فاخرة أخرى"),
  luxury: l("Luxury car (sedan or SUV)", "سيارة فارهة"),
  hyundai_staria: l("Hyundai Staria", "هيونداي ستاريا"),
  toyota_hiace: l("Toyota Hiace", "تويوتا هايس"),
  toyota_camry: l("Toyota Camry", "تويوتا كامري"),
  sedan: l("Other sedan", "سيارة سيدان أخرى"),
  other_passenger: l("Other passenger vehicle", "مركبة ركاب أخرى"),
};

export const isHeavy = (c: string) => (HEAVY_CATEGORIES as readonly string[]).includes(c);
/** Trailer-type equipment: payload and deck size are what a machinery quote depends on. */
const TRAILERS: readonly string[] = [
  "lowbed", "hydraulic_lowbed", "flatbed", "equipment_carrier", "excavator_transport", "bulldozer_transport",
  "wheel_loader_transport", "crane_transport", "machinery_transport", "other_heavy",
];
export const isTrailer = (c: string) => TRAILERS.includes(c);
export const asksHydraulic = (c: string) => ["lowbed", "hydraulic_lowbed", "equipment_carrier", "excavator_transport", "bulldozer_transport", "wheel_loader_transport", "crane_transport", "machinery_transport"].includes(c);

/** GA4 category bucket for `<bucket>_partner_submission` (no personal data). */
export function analyticsBucket(c: string): string {
  if (["lowbed", "hydraulic_lowbed"].includes(c)) return "lowbed";
  if (c === "flatbed") return "flatbed";
  if (["car_carrier", "recovery_truck"].includes(c)) return "recovery";
  if (isHeavy(c)) return "heavy_machinery";
  if (["gmc_yukon", "chevrolet_tahoe", "chevrolet_suburban", "premium_suv", "luxury"].includes(c)) return "gmc";
  if (["hyundai_staria", "toyota_hiace"].includes(c)) return "van";
  return "sedan";
}

export const REGISTRATION_TYPES = ["private", "private_transport", "public_transport", "heavy_equipment", "other"] as const;
export const REGISTRATION_LABEL: Record<(typeof REGISTRATION_TYPES)[number], L> = {
  private: l("Private (khususi)", "خصوصي"),
  private_transport: l("Private transport (naql khas)", "نقل خاص"),
  public_transport: l("Public transport (naql aam)", "نقل عام"),
  heavy_equipment: l("Heavy equipment", "معدات ثقيلة"),
  other: l("Other / not sure", "أخرى / غير متأكد"),
};

export const OWNERSHIP = ["owned", "owned_financed", "company_owned", "leased", "authorized_operator"] as const;
export const OWNERSHIP_LABEL: Record<(typeof OWNERSHIP)[number], L> = {
  owned: l("I own it outright", "ملكي بالكامل"),
  owned_financed: l("I own it (on finance)", "ملكي (بالتقسيط / تمويل)"),
  company_owned: l("Owned by my company", "مملوك لشركتي / مؤسستي"),
  leased: l("Leased to me / my company", "مستأجر لي أو لشركتي"),
  authorized_operator: l("I am authorised by the owner to operate it", "مفوَّض من المالك بتشغيله"),
};

export const CONDITIONS = ["excellent", "good", "fair"] as const;
export const CONDITION_LABEL: Record<(typeof CONDITIONS)[number], L> = {
  excellent: l("Excellent", "ممتازة"), good: l("Good", "جيدة"), fair: l("Fair (works, shows wear)", "مقبولة (تعمل وعليها استهلاك)"),
};

export const LOADING = ["ramps", "hydraulic_ramps", "winch", "crane_assist", "none"] as const;
export const LOADING_LABEL: Record<(typeof LOADING)[number], L> = {
  ramps: l("Loading ramps", "مطالع (رامبات)"),
  hydraulic_ramps: l("Hydraulic ramps / tilting deck", "مطالع هيدروليك / صندوق قلاب"),
  winch: l("Winch", "ونش سحب"),
  crane_assist: l("Own crane / HIAB", "رافعة مركّبة (هياب)"),
  none: l("No loading equipment (customer loads)", "بدون معدات تحميل (التحميل على العميل)"),
};

export const RECOVERY_TYPES = ["flatbed_satha", "sliding_hydraulic", "wheel_lift", "heavy_wrecker"] as const;
export const RECOVERY_LABEL: Record<(typeof RECOVERY_TYPES)[number], L> = {
  flatbed_satha: l("Flatbed satha", "سطحة عادية"),
  sliding_hydraulic: l("Sliding / hydraulic satha", "سطحة هيدروليك منزلقة"),
  wheel_lift: l("Wheel-lift tow truck", "ونش رفع عجلات"),
  heavy_wrecker: l("Heavy wrecker (trucks, buses)", "ونش ثقيل للشاحنات والحافلات"),
};

export const CITIES = [
  "riyadh", "jeddah", "makkah", "madinah", "dammam", "al_khobar", "jubail", "taif", "abha", "tabuk", "yanbu", "alula", "neom",
] as const;
export const CITY_LABEL: Record<(typeof CITIES)[number], L> = {
  riyadh: l("Riyadh", "الرياض"), jeddah: l("Jeddah", "جدة"), makkah: l("Makkah", "مكة المكرمة"), madinah: l("Madinah", "المدينة المنورة"),
  dammam: l("Dammam", "الدمام"), al_khobar: l("Al Khobar", "الخبر"), jubail: l("Jubail", "الجبيل"), taif: l("Taif", "الطائف"),
  abha: l("Abha", "أبها"), tabuk: l("Tabuk", "تبوك"), yanbu: l("Yanbu", "ينبع"), alula: l("AlUla", "العلا"), neom: l("NEOM", "نيوم"),
};

export const LANGUAGES = ["ar", "en", "ur", "hi", "bn", "other"] as const;
export const LANGUAGE_LABEL: Record<(typeof LANGUAGES)[number], L> = {
  ar: l("Arabic", "العربية"), en: l("English", "الإنجليزية"), ur: l("Urdu", "الأردية"), hi: l("Hindi", "الهندية"),
  bn: l("Bengali", "البنغالية"), other: l("Other", "أخرى"),
};

export const TRIP_TYPES = ["one_way", "return", "both"] as const;
export const TRIP_LABEL: Record<(typeof TRIP_TYPES)[number], L> = {
  one_way: l("One-way", "ذهاب فقط"), return: l("Return trips", "ذهاب وعودة"), both: l("Both", "الاثنان"),
};

export const AVAILABILITY = ["now", "week", "month", "occasional"] as const;
export const AVAILABILITY_LABEL: Record<(typeof AVAILABILITY)[number], L> = {
  now: l("Available now", "متاح الآن"), week: l("Within a week", "خلال أسبوع"), month: l("Within a month", "خلال شهر"),
  occasional: l("Occasionally, between my own jobs", "أحياناً، بين أعمالي الخاصة"),
};

export const RATE_MODELS = ["per_trip", "per_km", "per_day", "per_hour", "per_tonne", "quote_per_job"] as const;
export const RATE_LABEL: Record<(typeof RATE_MODELS)[number], L> = {
  per_trip: l("Fixed price per trip", "سعر ثابت للمشوار"), per_km: l("Per kilometre", "بالكيلومتر"), per_day: l("Per day", "باليوم"),
  per_hour: l("Per hour", "بالساعة"), per_tonne: l("Per tonne", "بالطن"), quote_per_job: l("I quote each job separately", "أسعّر كل طلب على حدة"),
};

export const VAT = ["included", "excluded", "not_registered"] as const;
export const VAT_LABEL: Record<(typeof VAT)[number], L> = {
  included: l("My prices include VAT", "أسعاري شاملة الضريبة"), excluded: l("My prices exclude VAT", "أسعاري غير شاملة الضريبة"),
  not_registered: l("Not VAT registered", "غير مسجّل في ضريبة القيمة المضافة"),
};

export const YES_NO = ["yes", "no"] as const;
export const OPERATING_CARD = ["yes", "no", "not_sure"] as const;

export const DOC_TYPES = ["vehicle_photo", "equipment_photo", "registration", "company_document", "permit", "vat_certificate", "other"] as const;
export type DocType = (typeof DOC_TYPES)[number];
export const DOC_LABEL: Record<DocType, L> = {
  vehicle_photo: l("Vehicle photo", "صورة المركبة"),
  equipment_photo: l("Equipment / deck photo", "صورة المعدة أو الصندوق"),
  registration: l("Vehicle registration (istimara)", "استمارة المركبة"),
  company_document: l("Commercial registration / company document", "السجل التجاري / مستند المنشأة"),
  permit: l("Transport permit or operating card", "تصريح نقل أو بطاقة تشغيل"),
  vat_certificate: l("VAT certificate", "شهادة ضريبة القيمة المضافة"),
  other: l("Other document", "مستند آخر"),
};
export const PHOTO_TYPES: readonly DocType[] = ["vehicle_photo", "equipment_photo"];

/** Upload rules, checked in the browser and again (by content, not by name) on the server. */
export const UPLOAD = {
  maxFiles: 15,
  /** Vercel functions accept ~4.5 MB per request: one file per request, images are resized in the browser first. */
  maxBytes: 4 * 1024 * 1024,
  mimes: ["image/jpeg", "image/png", "image/webp", "application/pdf"] as const,
  /** Upload window after the application is stored. */
  tokenTtlMs: 6 * 3600_000,
};

/* ------------------------------------------------------------------ statuses (admin) */

export const PARTNER_STATUSES = ["new", "pending_review", "documents_required", "under_verification", "approved", "rejected", "suspended"] as const;
export type PartnerStatus = (typeof PARTNER_STATUSES)[number];
export const STATUS_LABEL: Record<PartnerStatus, string> = {
  new: "New application", pending_review: "Pending review", documents_required: "Documents required",
  under_verification: "Under verification", approved: "Approved", rejected: "Rejected", suspended: "Suspended",
};
/** The separate verification checkpoints. None is ever set by the applicant or by an upload: staff tick each one. */
export const CHECKS = ["contact", "documents", "vehicle"] as const;
export type Check = (typeof CHECKS)[number];
export const CHECK_LABEL: Record<Check, string> = {
  contact: "Contact verified (spoke on WhatsApp / phone)",
  documents: "Documents reviewed",
  vehicle: "Vehicle / equipment verified",
};

/* ------------------------------------------------------------------ input */

export type VehicleInput = {
  category: string;
  make: string;
  model: string;
  year: string;
  quantity: string;
  registrationType: string;
  registrationExpiry: string;
  ownership: string;
  plate: string;
  condition: string;
  seats: string;
  /** tonnes */
  payload: string;
  /** metres */
  deckLength: string;
  deckWidth: string;
  axles: string;
  hydraulic: string;
  loading: string;
  recoveryType: string;
  carCapacity: string;
  attachments: string;
  specs: string;
};

export type PartnerInput = {
  track: Track;
  partnerType: string;
  fullName: string;
  companyName: string;
  crNumber: string;
  whatsapp: string;
  altPhone: string;
  email: string;
  city: string;
  language: string;
  operatingCard: string;
  vehicles: VehicleInput[];
  areas: string[];
  otherAreas: string;
  routes: string;
  nationwide: boolean;
  intercity: string;
  tripTypes: string;
  availability: string;
  urgent: string;
  rateModel: string;
  pricePerKm: string;
  cityRates: string;
  minCharge: string;
  returnPricing: string;
  loadingCharges: string;
  waitingCharges: string;
  vat: string;
  invoice: string;
  lowestQuote: string;
  commercialNotes: string;
  confirmOwner: boolean;
  confirmAccurate: boolean;
  confirmVerification: boolean;
  confirmPrivacy: boolean;
  confirmContact: boolean;
  locale: "en" | "ar";
  source: string;
  attribution: Record<string, string>;
  idempotencyKey: string;
  website: string;
  startedAt: number;
};

export const MAX_VEHICLES = 10;

export const emptyVehicle = (category = ""): VehicleInput => ({
  category, make: "", model: "", year: "", quantity: "1", registrationType: "", registrationExpiry: "", ownership: "", plate: "",
  condition: "", seats: "", payload: "", deckLength: "", deckWidth: "", axles: "", hydraulic: "", loading: "", recoveryType: "",
  carCapacity: "", attachments: "", specs: "",
});

export const emptyPartner = (track: Track, locale: "en" | "ar"): PartnerInput => ({
  track, partnerType: "", fullName: "", companyName: "", crNumber: "", whatsapp: "", altPhone: "", email: "", city: "",
  language: locale, operatingCard: "", vehicles: [], areas: [], otherAreas: "", routes: "", nationwide: false, intercity: "",
  tripTypes: "", availability: "", urgent: "", rateModel: "", pricePerKm: "", cityRates: "", minCharge: "", returnPricing: "",
  loadingCharges: "", waitingCharges: "", vat: "", invoice: "", lowestQuote: "", commercialNotes: "", confirmOwner: false,
  confirmAccurate: false, confirmVerification: false, confirmPrivacy: false, confirmContact: false, locale, source: "",
  attribution: {}, idempotencyKey: "", website: "", startedAt: 0,
});

/* ------------------------------------------------------------------ phone */

const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

/**
 * WhatsApp number in E.164 (+9665XXXXXXXX for Saudi mobiles), or null when it cannot be a WhatsApp number.
 * Accepts 05XXXXXXXX, 5XXXXXXXX, 9665..., 009665..., +9665... and other countries' +<code><number>.
 * A Saudi landline (+9661...) is refused: it cannot receive WhatsApp.
 */
export function normalizePhone(raw: string): string | null {
  let d = toLatinDigits(raw).replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(d)) return null;
  if (d.startsWith("00")) d = `+${d.slice(2)}`;
  if (/^05\d{8}$/.test(d)) return `+966${d.slice(1)}`;
  if (/^5\d{8}$/.test(d)) return `+966${d}`;
  if (/^9665\d{8}$/.test(d)) return `+${d}`;
  if (/^\+9665\d{8}$/.test(d)) return d;
  if (d.startsWith("+966") || d.startsWith("966")) return null;
  if (/^\+[1-9]\d{7,14}$/.test(d)) return d;
  return null;
}

/* ------------------------------------------------------------------ validation */

export type ErrorCode = "required" | "invalid" | "phone" | "email" | "number" | "year" | "date" | "consent" | "min" | "samePhone";
export type PartnerErrors = Record<string, ErrorCode>;

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
const DEC_RE = /^\d{1,5}([.,]\d{1,2})?$/;
const INT_RE = /^\d{1,4}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const has = (list: readonly string[], v: string) => list.includes(v);

export function validateVehicle(v: VehicleInput, i: number, now = new Date()): PartnerErrors {
  const e: PartnerErrors = {};
  const k = (f: string) => `vehicles.${i}.${f}`;
  if (!has(CATEGORIES, v.category)) { e[k("category")] = "required"; return e; }
  if (!v.make.trim()) e[k("make")] = "required";
  if (!isHeavy(v.category) && !v.model.trim()) e[k("model")] = "required";
  const year = Number(v.year);
  if (!v.year.trim()) e[k("year")] = "required";
  else if (!/^\d{4}$/.test(v.year.trim()) || year < 1975 || year > now.getFullYear() + 1) e[k("year")] = "year";
  if (!INT_RE.test(v.quantity.trim()) || Number(v.quantity) < 1 || Number(v.quantity) > 500) e[k("quantity")] = "number";
  if (!has(REGISTRATION_TYPES, v.registrationType)) e[k("registrationType")] = "required";
  if (!has(OWNERSHIP, v.ownership)) e[k("ownership")] = "required";
  if (!has(CONDITIONS, v.condition)) e[k("condition")] = "required";
  if (v.registrationExpiry && !DATE_RE.test(v.registrationExpiry)) e[k("registrationExpiry")] = "date";
  if (isTrailer(v.category)) {
    if (!v.payload.trim()) e[k("payload")] = "required";
    for (const f of ["payload", "deckLength", "deckWidth"] as const) if (v[f].trim() && !DEC_RE.test(v[f].trim())) e[k(f)] = "number";
    if (v.axles.trim() && !INT_RE.test(v.axles.trim())) e[k("axles")] = "number";
  }
  if (v.category === "car_carrier") {
    if (!v.carCapacity.trim()) e[k("carCapacity")] = "required";
    else if (!INT_RE.test(v.carCapacity.trim())) e[k("carCapacity")] = "number";
  }
  if (v.category === "recovery_truck" && !has(RECOVERY_TYPES, v.recoveryType)) e[k("recoveryType")] = "required";
  if (!isHeavy(v.category) && v.seats.trim() && !INT_RE.test(v.seats.trim())) e[k("seats")] = "number";
  return e;
}

export function validatePartner(d: PartnerInput, now = new Date()): PartnerErrors {
  const e: PartnerErrors = {};
  // Step 1: applicant
  if (!has(PARTNER_TYPES, d.partnerType)) e.partnerType = "required";
  if (d.fullName.trim().length < 3) e.fullName = "required";
  if (COMPANY_TYPES.includes(d.partnerType) && !d.companyName.trim()) e.companyName = "required";
  const wa = normalizePhone(d.whatsapp);
  if (!d.whatsapp.trim()) e.whatsapp = "required";
  else if (!wa) e.whatsapp = "phone";
  if (d.altPhone.trim()) {
    const alt = normalizePhone(d.altPhone);
    if (!alt && !/^\+?[0-9\s\-()]{7,20}$/.test(d.altPhone.trim())) e.altPhone = "phone";
    else if (alt && alt === wa) e.altPhone = "samePhone";
  }
  if (d.email.trim() && !EMAIL_RE.test(d.email.trim())) e.email = "email";
  if (!d.city.trim()) e.city = "required";
  if (!has(LANGUAGES, d.language)) e.language = "required";
  // Step 2-3: vehicles
  if (d.vehicles.length === 0) e.vehicles = "min";
  d.vehicles.forEach((v, i) => Object.assign(e, validateVehicle(v, i, now)));
  // Step 4: coverage
  if (!d.nationwide && d.areas.length === 0 && !d.otherAreas.trim()) e.areas = "required";
  if (!has(AVAILABILITY, d.availability)) e.availability = "required";
  if (!has(TRIP_TYPES, d.tripTypes)) e.tripTypes = "required";
  if (!has(YES_NO, d.intercity)) e.intercity = "required";
  if (!has(YES_NO, d.urgent)) e.urgent = "required";
  // Step 5: commercial
  if (!has(RATE_MODELS, d.rateModel)) e.rateModel = "required";
  if (!has(VAT, d.vat)) e.vat = "required";
  if (!has(YES_NO, d.invoice)) e.invoice = "required";
  if (d.pricePerKm.trim() && !DEC_RE.test(d.pricePerKm.trim())) e.pricePerKm = "number";
  if (d.minCharge.trim() && !DEC_RE.test(d.minCharge.trim())) e.minCharge = "number";
  // Step 7: declarations
  for (const k of ["confirmOwner", "confirmAccurate", "confirmVerification", "confirmPrivacy", "confirmContact"] as const) if (!d[k]) e[k] = "consent";
  return e;
}

/** Which form step owns an error key (1-7), so the client can jump to the first step with a problem. */
export function stepOf(key: string): number {
  if (key === "vehicles") return 2;
  if (key.startsWith("vehicles.")) return key.endsWith(".category") ? 2 : 3;
  if (["areas", "availability", "tripTypes", "intercity", "urgent", "routes", "otherAreas"].includes(key)) return 4;
  if (["rateModel", "vat", "invoice", "pricePerKm", "minCharge"].includes(key)) return 5;
  if (key.startsWith("confirm")) return 7;
  return 1;
}

/* ------------------------------------------------------------------ sanitising */

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max) : "";
const pick = (v: string, list: readonly string[]) => (list.includes(v) ? v : "");

function sanitizeVehicle(raw: unknown): VehicleInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const s = (k: string, max = 80) => clean(r[k], max);
  const category = pick(s("category", 40), CATEGORIES);
  const trailer = isTrailer(category);
  const heavy = isHeavy(category);
  return {
    category, make: s("make"), model: s("model"), year: s("year", 4), quantity: s("quantity", 4) || "1",
    registrationType: pick(s("registrationType", 30), REGISTRATION_TYPES), registrationExpiry: s("registrationExpiry", 10),
    ownership: pick(s("ownership", 30), OWNERSHIP), plate: s("plate", 20), condition: pick(s("condition", 20), CONDITIONS),
    // Fields that do not apply to the category never survive, so stale values never reach the CRM.
    seats: heavy ? "" : s("seats", 3),
    payload: trailer ? s("payload", 8) : "", deckLength: trailer ? s("deckLength", 8) : "", deckWidth: trailer ? s("deckWidth", 8) : "",
    axles: trailer ? s("axles", 3) : "", hydraulic: asksHydraulic(category) ? pick(s("hydraulic", 3), YES_NO) : "",
    loading: heavy ? pick(s("loading", 20), LOADING) : "",
    recoveryType: category === "recovery_truck" ? pick(s("recoveryType", 30), RECOVERY_TYPES) : "",
    carCapacity: category === "car_carrier" ? s("carCapacity", 3) : "",
    attachments: heavy ? s("attachments", 300) : "", specs: s("specs", 600),
  };
}

export function sanitizePartner(raw: unknown): PartnerInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const s = (k: string, max = 160) => clean(r[k], max);
  const att: Record<string, string> = {};
  if (r.attribution && typeof r.attribution === "object") {
    for (const [k, v] of Object.entries(r.attribution as Record<string, unknown>).slice(0, 12)) {
      if (typeof v === "string" && /^[a-z_]{2,20}$/.test(k)) att[k] = clean(v, 200);
    }
  }
  const vehicles = Array.isArray(r.vehicles) ? r.vehicles.slice(0, MAX_VEHICLES).map(sanitizeVehicle) : [];
  const areas = Array.isArray(r.areas) ? [...new Set(r.areas.filter((a): a is string => typeof a === "string" && has(CITIES, a)))] : [];
  return {
    track: r.track === "passenger" ? "passenger" : "heavy",
    partnerType: pick(s("partnerType", 40), PARTNER_TYPES), fullName: s("fullName", 120), companyName: s("companyName", 160),
    crNumber: s("crNumber", 20).replace(/[^\d]/g, ""), whatsapp: s("whatsapp", 24), altPhone: s("altPhone", 24), email: s("email", 160),
    city: s("city", 80), language: pick(s("language", 6), LANGUAGES), operatingCard: pick(s("operatingCard", 10), OPERATING_CARD),
    vehicles, areas, otherAreas: s("otherAreas", 300), routes: s("routes", 1000), nationwide: r.nationwide === true,
    intercity: pick(s("intercity", 3), YES_NO), tripTypes: pick(s("tripTypes", 10), TRIP_TYPES),
    availability: pick(s("availability", 12), AVAILABILITY), urgent: pick(s("urgent", 3), YES_NO),
    rateModel: pick(s("rateModel", 20), RATE_MODELS), pricePerKm: s("pricePerKm", 10), cityRates: s("cityRates", 1500),
    minCharge: s("minCharge", 10), returnPricing: s("returnPricing", 300), loadingCharges: s("loadingCharges", 300),
    waitingCharges: s("waitingCharges", 300), vat: pick(s("vat", 20), VAT), invoice: pick(s("invoice", 3), YES_NO),
    lowestQuote: s("lowestQuote", 300), commercialNotes: s("commercialNotes", 1500),
    confirmOwner: r.confirmOwner === true, confirmAccurate: r.confirmAccurate === true, confirmVerification: r.confirmVerification === true,
    confirmPrivacy: r.confirmPrivacy === true, confirmContact: r.confirmContact === true,
    locale: r.locale === "ar" ? "ar" : "en", source: s("source", 200), attribution: att,
    idempotencyKey: /^[a-z0-9-]{8,64}$/i.test(s("idempotencyKey", 64)) ? s("idempotencyKey", 64) : "",
    website: s("website", 100), startedAt: typeof r.startedAt === "number" ? r.startedAt : 0,
  };
}

/** Decimal as typed ("1,5" or "1.5") to a numeric string for Postgres, or null. */
export const toDecimal = (v: string) => (v.trim() && DEC_RE.test(v.trim()) ? v.trim().replace(",", ".") : null);
export const toInt = (v: string) => (v.trim() && INT_RE.test(v.trim()) ? Number(v.trim()) : null);

/** One readable English line per vehicle for the alert email and admin lists. */
export function vehicleLine(v: Pick<VehicleInput, "category" | "make" | "model" | "year" | "quantity" | "payload" | "deckLength" | "carCapacity" | "seats">): string {
  const cat = CATEGORY_LABEL[v.category as Category]?.en ?? v.category;
  const q = Number(v.quantity) > 1 ? `${v.quantity} x ` : "";
  const spec = [v.payload ? `${v.payload} t payload` : "", v.deckLength ? `${v.deckLength} m deck` : "", v.carCapacity ? `${v.carCapacity} cars` : "", v.seats ? `${v.seats} seats` : ""].filter(Boolean).join(", ");
  return `${q}${cat}: ${[v.make, v.model].filter(Boolean).join(" ")}${v.year ? ` (${v.year})` : ""}${spec ? `, ${spec}` : ""}`;
}

/** Magic-byte check: the browser's declared type and file name are never trusted. */
export function sniffMime(b: Uint8Array): (typeof UPLOAD.mimes)[number] | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return "application/pdf";
  return null;
}
