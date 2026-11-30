"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  analyticsBucket, asksHydraulic, AVAILABILITY, AVAILABILITY_LABEL, CATEGORY_LABEL, CITIES, CITY_LABEL, COMPANY_TYPES, CONDITION_LABEL, CONDITIONS,
  DOC_LABEL, DOC_TYPES, emptyPartner, emptyVehicle, HEAVY_CATEGORIES, isHeavy, isTrailer, LANGUAGE_LABEL, LANGUAGES, LOADING, LOADING_LABEL, MAX_VEHICLES,
  OWNERSHIP, OWNERSHIP_LABEL, PARTNER_TYPE_LABEL, PARTNER_TYPES, PASSENGER_CATEGORIES, PHOTO_TYPES, RATE_LABEL, RATE_MODELS, RECOVERY_LABEL,
  RECOVERY_TYPES, REGISTRATION_LABEL, REGISTRATION_TYPES, stepOf, TRIP_LABEL, TRIP_TYPES, UPLOAD, validatePartner, VAT, VAT_LABEL,
  type DocType, type PartnerErrors, type PartnerInput, type Track, type VehicleInput,
} from "@/lib/partner";
import { partnerFormCopy } from "@/content/partner-form-copy";
import { track } from "@/lib/analytics";
import { readAttribution } from "@/lib/attribution";

type Lang = "en" | "ar";
type FileItem = { id: string; file: File; docType: DocType; vehicle: number; status: "ready" | "uploading" | "done" | "failed"; error?: string };

const STEPS = 7;
const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

/** Resize photos to max 1920 px JPEG in the browser: smaller uploads, and EXIF data (GPS, device) is dropped. PDFs pass through. */
async function prepareFile(file: File): Promise<Blob> {
  if (file.type === "application/pdf" || !file.type.startsWith("image/")) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1920 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    return blob && blob.size < file.size * 1.2 ? blob : file;
  } catch {
    return file;
  }
}

export function PartnerForm({ trackKey, locale, waHref, privacyHref }: { trackKey: Track; locale: Lang; waHref: string; privacyHref: string }) {
  const t = partnerFormCopy[locale];
  const [d, setD] = useState<PartnerInput>(() => emptyPartner(trackKey, locale));
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<PartnerErrors>({});
  const [files, setFiles] = useState<FileItem[]>([]);
  const [fileError, setFileError] = useState("");
  const [phase, setPhase] = useState<"form" | "sending" | "uploading" | "done">("form");
  const [result, setResult] = useState<{ reference: string; duplicate: boolean; failed: number } | null>(null);
  const [failure, setFailure] = useState("");
  const [progress, setProgress] = useState(0);
  const [begun, setBegun] = useState(false);
  const startedAt = useRef(0);
  const top = useRef<HTMLDivElement>(null);
  const idem = useRef(uid());

  useEffect(() => {
    startedAt.current = Date.now();
    const onPreset = (e: Event) => {
      const company = (e as CustomEvent<string>).detail === "company";
      setD((x) => (x.partnerType ? x : { ...x, partnerType: company ? "transport_company" : "individual_owner" }));
    };
    window.addEventListener("partner-preset", onPreset);
    return () => window.removeEventListener("partner-preset", onPreset);
  }, []);

  const L = (m: Record<string, { en: string; ar: string }>, v: string) => m[v]?.[locale] ?? v;
  const begin = () => {
    if (!begun) { setBegun(true); track("partner_form_start", { track: trackKey }); }
  };
  const set = <K extends keyof PartnerInput>(k: K, v: PartnerInput[K]) => {
    begin();
    setD((x) => ({ ...x, [k]: v }));
    setErrors((e) => { const n = { ...e }; delete n[k as string]; return n; });
  };
  const setV = (i: number, k: keyof VehicleInput, v: string) => {
    setD((x) => ({ ...x, vehicles: x.vehicles.map((veh, j) => (j === i ? { ...veh, [k]: v } : veh)) }));
    setErrors((e) => { const n = { ...e }; delete n[`vehicles.${i}.${k}`]; return n; });
  };

  const selected = useMemo(() => new Set(d.vehicles.map((v) => v.category)), [d.vehicles]);
  const toggleCategory = (c: string) => {
    begin();
    setD((x) => {
      if (x.vehicles.some((v) => v.category === c)) return { ...x, vehicles: x.vehicles.filter((v) => v.category !== c) };
      if (x.vehicles.length >= MAX_VEHICLES) return x;
      track("partner_category_select", { category: c, track: trackKey });
      return { ...x, vehicles: [...x.vehicles, emptyVehicle(c)] };
    });
    setErrors((e) => { const n = { ...e }; delete n.vehicles; return n; });
  };
  const addSame = (i: number) => setD((x) => (x.vehicles.length >= MAX_VEHICLES ? x : { ...x, vehicles: [...x.vehicles.slice(0, i + 1), emptyVehicle(x.vehicles[i].category), ...x.vehicles.slice(i + 1)] }));
  const removeVehicle = (i: number) => {
    setD((x) => ({ ...x, vehicles: x.vehicles.filter((_, j) => j !== i) }));
    setFiles((f) => f.map((it) => (it.vehicle === i ? { ...it, vehicle: -1 } : it.vehicle > i ? { ...it, vehicle: it.vehicle - 1 } : it)));
  };

  const photoCount = files.filter((f) => PHOTO_TYPES.includes(f.docType)).length;
  const stepErrors = (s: number): PartnerErrors => {
    const all = validatePartner(d);
    const out: PartnerErrors = Object.fromEntries(Object.entries(all).filter(([k]) => stepOf(k) === s));
    return out;
  };
  const scrollTop = () => top.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = () => {
    if (step === 6) {
      if (photoCount === 0) { setFileError(t.photoRequired); return; }
    } else {
      const e = stepErrors(step);
      if (Object.keys(e).length) {
        setErrors(e);
        setTimeout(() => document.querySelector<HTMLElement>('.pform [aria-invalid="true"]')?.focus(), 60);
        return;
      }
    }
    track("partner_form_step_complete", { step, step_name: partnerFormCopy.en.steps[step - 1], track: trackKey });
    setStep((s) => Math.min(STEPS, s + 1));
    scrollTop();
  };
  const back = () => { setStep((s) => Math.max(1, s - 1)); scrollTop(); };

  const addFiles = (list: FileList | null) => {
    setFileError("");
    if (!list) return;
    const incoming = [...list];
    const room = UPLOAD.maxFiles - files.length;
    if (incoming.length > room) setFileError(t.tooMany);
    const ok: FileItem[] = [];
    for (const f of incoming.slice(0, Math.max(room, 0))) {
      const typeOk = ["image/jpeg", "image/png", "image/webp", "application/pdf"].includes(f.type);
      if (!typeOk) { setFileError(t.fileType); continue; }
      // Images are resized before upload, so only PDFs (and huge originals) are checked against the limit here.
      if (f.type === "application/pdf" && f.size > UPLOAD.maxBytes) { setFileError(t.fileTooBig); continue; }
      if (f.size > 40 * 1024 * 1024) { setFileError(t.fileTooBig); continue; }
      ok.push({ id: uid(), file: f, docType: f.type === "application/pdf" ? "registration" : "vehicle_photo", vehicle: d.vehicles.length === 1 ? 0 : -1, status: "ready" });
    }
    setFiles((x) => [...x, ...ok]);
  };

  async function submit() {
    const all = validatePartner(d);
    if (Object.keys(all).length) {
      setErrors(all);
      setStep(Math.min(...Object.keys(all).map(stepOf)));
      setFailure(t.fixStep);
      scrollTop();
      return;
    }
    setFailure("");
    setPhase("sending");
    let res: Response;
    let body: { ok?: boolean; reference?: string; uploadToken?: string; vehicleIds?: string[]; duplicate?: boolean; error?: string; fields?: PartnerErrors } = {};
    try {
      res = await fetch("/api/partner-application", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...d, startedAt: startedAt.current, source: window.location.pathname, idempotencyKey: idem.current, attribution: readAttribution() }),
      });
      body = await res.json().catch(() => ({}));
    } catch {
      setPhase("form");
      setFailure(t.failed);
      track("partner_form_error", { reason: "network", track: trackKey });
      return;
    }
    if (!res.ok || !body.ok || !body.reference) {
      setPhase("form");
      if (res.status === 422 && body.fields) {
        setErrors(body.fields);
        setStep(Math.min(...Object.keys(body.fields).map(stepOf)));
        setFailure(t.fixStep);
      } else setFailure(res.status === 429 ? t.rateLimited : t.failed);
      track("partner_form_error", { reason: String(res.status), track: trackKey });
      scrollTop();
      return;
    }

    // Counted only now: the server has committed the application.
    if (!body.duplicate) {
      track("partner_form_submit", { track: trackKey, vehicles: d.vehicles.length, partner_type: d.partnerType });
      for (const b of new Set(d.vehicles.map((v) => analyticsBucket(v.category)))) track(`${b}_partner_submission`, { track: trackKey });
    } else track("partner_form_duplicate", { track: trackKey });

    let failed = 0;
    if (files.length && body.uploadToken) {
      setPhase("uploading");
      for (let i = 0; i < files.length; i++) {
        const it = files[i];
        setProgress(i + 1);
        setFiles((x) => x.map((f) => (f.id === it.id ? { ...f, status: "uploading" } : f)));
        try {
          const blob = await prepareFile(it.file);
          if (blob.size > UPLOAD.maxBytes) throw new Error("size");
          const fd = new FormData();
          fd.set("token", body.uploadToken);
          fd.set("docType", it.docType);
          const vid = it.vehicle >= 0 ? body.vehicleIds?.[it.vehicle] : undefined;
          if (vid) fd.set("vehicleId", vid);
          fd.set("file", blob, blob === it.file ? it.file.name : "photo.jpg");
          const up = await fetch("/api/partner-application/upload", { method: "POST", body: fd });
          if (!up.ok) throw new Error(String(up.status));
          track("partner_document_upload", { doc_type: it.docType, track: trackKey });
          setFiles((x) => x.map((f) => (f.id === it.id ? { ...f, status: "done" } : f)));
        } catch {
          failed++;
          setFiles((x) => x.map((f) => (f.id === it.id ? { ...f, status: "failed" } : f)));
        }
      }
    }
    setResult({ reference: body.reference, duplicate: !!body.duplicate, failed });
    setPhase("done");
    scrollTop();
  }

  const err = (k: string) => (errors[k] ? <span className="field__error" id={`pe-${k}`}>{t.errors[errors[k]] ?? t.errors.required}</span> : null);
  const inv = (k: string) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `pe-${k}` } : {});

  if (phase === "done" && result) {
    const waRef = `${waHref}${encodeURIComponent(` (${result.reference})`)}`;
    return (
      <div className="form pform pform--done" ref={top} role="status" aria-live="polite">
        <h3 className="form__title">{t.successH}</h3>
        <p className="pform__ref" dir="ltr">{result.reference}</p>
        <p>{result.duplicate ? t.duplicate(result.reference) : t.success(result.reference)}</p>
        {result.failed > 0 && <p className="form__summary">{t.uploadFailed(result.failed)}</p>}
        {(result.failed > 0 || files.length === 0) && <a className="btn btn--primary" href={waRef} target="_blank" rel="noopener noreferrer">{t.sendOnWa}</a>}
      </div>
    );
  }

  const Select = ({ k, label, options, map, hint }: { k: keyof PartnerInput; label: string; options: readonly string[]; map: Record<string, { en: string; ar: string }>; hint?: string }) => (
    <div className="field">
      <label htmlFor={`p-${k}`}>{label}</label>
      <select id={`p-${k}`} value={String(d[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} {...inv(k)}>
        <option value="">{t.select}</option>
        {options.map((o) => <option key={o} value={o}>{L(map, o)}</option>)}
      </select>
      {hint && <span className="field__hint">{hint}</span>}
      {err(k)}
    </div>
  );
  const Text = ({ k, label, hint, type = "text", wide, ...rest }: { k: keyof PartnerInput; label: string; hint?: string; type?: string; wide?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className={`field${wide ? " field--wide" : ""}`}>
      <label htmlFor={`p-${k}`}>{label}</label>
      <input id={`p-${k}`} type={type} value={String(d[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} {...inv(k)} {...rest} />
      {hint && <span className="field__hint">{hint}</span>}
      {err(k)}
    </div>
  );
  const Area = ({ k, label, hint }: { k: keyof PartnerInput; label: string; hint?: string }) => (
    <div className="field field--wide">
      <label htmlFor={`p-${k}`}>{label}</label>
      <textarea id={`p-${k}`} rows={3} value={String(d[k] ?? "")} onChange={(e) => set(k, e.target.value as never)} maxLength={1500} />
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  );
  const Radios = ({ k, label, options }: { k: keyof PartnerInput; label: string; options: [string, string][] }) => (
    <fieldset className="field pform__radios" {...(errors[k] ? { "aria-describedby": `pe-${k}` } : {})}>
      <legend className="pform__q">{label}</legend>
      <div className="pform__chips">
        {options.map(([v, l]) => (
          <label key={v} className={`chip${d[k] === v ? " chip--on" : ""}`}>
            <input type="radio" name={`p-${k}`} value={v} checked={d[k] === v} onChange={() => set(k, v as never)} {...(errors[k] ? { "aria-invalid": true } : {})} />
            {l}
          </label>
        ))}
      </div>
      {err(k)}
    </fieldset>
  );
  const yesNo: [string, string][] = [["yes", t.yes], ["no", t.no]];

  const VField = ({ i, k, label, hint, type = "text", inputMode, wide }: { i: number; k: keyof VehicleInput; label: string; hint?: string; type?: string; inputMode?: "decimal" | "numeric"; wide?: boolean }) => {
    const key = `vehicles.${i}.${k}`;
    return (
      <div className={`field${wide ? " field--wide" : ""}`}>
        <label htmlFor={`p-${key}`}>{label}</label>
        <input id={`p-${key}`} type={type} inputMode={inputMode} value={d.vehicles[i][k]} onChange={(e) => setV(i, k, e.target.value)} {...inv(key)} />
        {hint && <span className="field__hint">{hint}</span>}
        {err(key)}
      </div>
    );
  };
  const VSelect = ({ i, k, label, options, map }: { i: number; k: keyof VehicleInput; label: string; options: readonly string[]; map: Record<string, { en: string; ar: string }> }) => {
    const key = `vehicles.${i}.${k}`;
    return (
      <div className="field">
        <label htmlFor={`p-${key}`}>{label}</label>
        <select id={`p-${key}`} value={d.vehicles[i][k]} onChange={(e) => setV(i, k, e.target.value)} {...inv(key)}>
          <option value="">{t.select}</option>
          {options.map((o) => <option key={o} value={o}>{L(map, o)}</option>)}
        </select>
        {err(key)}
      </div>
    );
  };

  const groups: [string, readonly string[]][] = trackKey === "heavy"
    ? [[t.heavyGroup, HEAVY_CATEGORIES], [t.passengerGroup, PASSENGER_CATEGORIES]]
    : [[t.passengerGroup, PASSENGER_CATEGORIES], [t.heavyGroup, HEAVY_CATEGORIES]];
  const company = COMPANY_TYPES.includes(d.partnerType);
  const busy = phase === "sending" || phase === "uploading";

  return (
    <div className="form pform" ref={top}>
      <div className="pform__progress" aria-hidden>
        <span style={{ width: `${(step / STEPS) * 100}%` }} />
      </div>
      <p className="pform__stepof">{t.stepOf(step, STEPS)} · <b>{t.steps[step - 1]}</b></p>
      <ol className="pform__steps" aria-label={t.stepOf(step, STEPS)}>
        {t.steps.map((s, i) => <li key={s} aria-current={i + 1 === step ? "step" : undefined} className={i + 1 < step ? "done" : undefined}>{s}</li>)}
      </ol>
      {failure && <p className="form__summary" role="alert">{failure} {failure === t.failed && <a href={waHref} target="_blank" rel="noopener noreferrer">{t.waFallback}</a>}</p>}

      <form onSubmit={(e) => { e.preventDefault(); if (step < STEPS) next(); else void submit(); }} noValidate>
        <div className="hp" aria-hidden>
          <label htmlFor="p-website">Website</label>
          <input id="p-website" tabIndex={-1} autoComplete="off" value={d.website} onChange={(e) => setD((x) => ({ ...x, website: e.target.value }))} />
        </div>

        {step === 1 && (
          <fieldset>
            <legend>{t.steps[0]}</legend>
            <div className="grid">
              {Radios({ k: "partnerType", label: t.partnerType, options: PARTNER_TYPES.map((p) => [p, L(PARTNER_TYPE_LABEL, p)]) })}
              {Text({ k: "fullName", label: t.fullName, autoComplete: "name", maxLength: 120 })}
              {Text({ k: "companyName", label: company ? t.companyRequired : t.companyName, autoComplete: "organization", maxLength: 160 })}
              {company && Text({ k: "crNumber", label: t.crNumber, hint: t.crHint, inputMode: "numeric", maxLength: 20 })}
              {Text({ k: "whatsapp", label: t.whatsapp, hint: t.whatsappHint, type: "tel", autoComplete: "tel", inputMode: "tel", dir: "ltr", maxLength: 24 })}
              {Text({ k: "altPhone", label: `${t.altPhone} (${t.optional})`, type: "tel", inputMode: "tel", dir: "ltr", maxLength: 24 })}
              {Text({ k: "email", label: `${t.email} (${t.optional})`, hint: t.emailHint, type: "email", autoComplete: "email", dir: "ltr", maxLength: 160 })}
              {Text({ k: "city", label: t.city, autoComplete: "address-level2", maxLength: 80 })}
              {Select({ k: "language", label: t.language, options: LANGUAGES, map: LANGUAGE_LABEL })}
              {Radios({ k: "operatingCard", label: t.operatingCard, options: [["yes", t.opYes], ["no", t.opNo], ["not_sure", t.opNotSure]] })}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend>{t.categoriesH}</legend>
            <p className="field__hint">{t.categoriesHint}</p>
            {groups.map(([h, cats]) => (
              <div key={h} className="pform__group">
                <p className="pform__q">{h}</p>
                <div className="pform__chips">
                  {cats.map((c) => (
                    <label key={c} className={`chip${selected.has(c) ? " chip--on" : ""}`}>
                      <input type="checkbox" checked={selected.has(c)} onChange={() => toggleCategory(c)} />
                      {L(CATEGORY_LABEL, c)}
                    </label>
                  ))}
                </div>
              </div>
            ))}
            {err("vehicles")}
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend>{t.steps[2]}</legend>
            {d.vehicles.map((v, i) => (
              <section key={i} className="pform__vehicle" aria-label={`${t.vehicle(i + 1)}: ${L(CATEGORY_LABEL, v.category)}`}>
                <div className="pform__vhead">
                  <h4>{t.vehicle(i + 1)} · {L(CATEGORY_LABEL, v.category)}</h4>
                  <div>
                    {d.vehicles.length < MAX_VEHICLES && <button type="button" className="linkbtn" onClick={() => addSame(i)}>+ {t.addSame}</button>}
                    {d.vehicles.length > 1 && <button type="button" className="linkbtn" onClick={() => removeVehicle(i)}>{t.remove}</button>}
                  </div>
                </div>
                <div className="grid">
                  {VField({ i, k: "make", label: isHeavy(v.category) ? t.makeHeavy : t.make, hint: t.makeHint })}
                  {VField({ i, k: "model", label: isHeavy(v.category) ? `${t.modelHeavy} (${t.optional})` : t.model })}
                  {VField({ i, k: "year", label: t.year, inputMode: "numeric" })}
                  {VField({ i, k: "quantity", label: t.quantity, inputMode: "numeric" })}
                  {VSelect({ i, k: "condition", label: t.condition, options: CONDITIONS, map: CONDITION_LABEL })}
                  {VSelect({ i, k: "ownership", label: t.ownership, options: OWNERSHIP, map: OWNERSHIP_LABEL })}
                  {VSelect({ i, k: "registrationType", label: t.registrationType, options: REGISTRATION_TYPES, map: REGISTRATION_LABEL })}
                  {VField({ i, k: "registrationExpiry", label: `${t.registrationExpiry} (${t.optional})`, type: "date" })}
                  {VField({ i, k: "plate", label: `${t.plate} (${t.optional})`, hint: t.plateHint })}
                  {!isHeavy(v.category) && VField({ i, k: "seats", label: `${t.seats} (${t.optional})`, inputMode: "numeric" })}
                  {isTrailer(v.category) && <>
                    {VField({ i, k: "payload", label: t.payload, inputMode: "decimal" })}
                    {VField({ i, k: "deckLength", label: `${t.deckLength} (${t.optional})`, inputMode: "decimal" })}
                    {VField({ i, k: "deckWidth", label: `${t.deckWidth} (${t.optional})`, inputMode: "decimal" })}
                    {VField({ i, k: "axles", label: `${t.axles} (${t.optional})`, inputMode: "numeric" })}
                  </>}
                  {asksHydraulic(v.category) && VSelect({ i, k: "hydraulic", label: t.hydraulic, options: ["yes", "no"], map: { yes: { en: "Yes", ar: "نعم" }, no: { en: "No", ar: "لا" } } })}
                  {v.category === "recovery_truck" && VSelect({ i, k: "recoveryType", label: t.recoveryType, options: RECOVERY_TYPES, map: RECOVERY_LABEL })}
                  {v.category === "car_carrier" && VField({ i, k: "carCapacity", label: t.carCapacity, inputMode: "numeric" })}
                  {isHeavy(v.category) && VSelect({ i, k: "loading", label: `${t.loading} (${t.optional})`, options: LOADING, map: LOADING_LABEL })}
                  {isHeavy(v.category) && VField({ i, k: "attachments", label: `${t.attachments} (${t.optional})`, hint: t.attachmentsHint, wide: true })}
                  {VField({ i, k: "specs", label: `${t.specs} (${t.optional})`, wide: true })}
                </div>
              </section>
            ))}
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend>{t.steps[3]}</legend>
            <div className="field field--wide">
              <p className="pform__q">{t.areasH}</p>
              <span className="field__hint">{t.areasHint}</span>
              <label className={`chip chip--wide${d.nationwide ? " chip--on" : ""}`}>
                <input type="checkbox" checked={d.nationwide} onChange={(e) => set("nationwide", e.target.checked)} />
                {t.nationwide}
              </label>
              <div className="pform__chips">
                {CITIES.map((c) => (
                  <label key={c} className={`chip${d.areas.includes(c) ? " chip--on" : ""}`}>
                    <input type="checkbox" checked={d.areas.includes(c)} onChange={(e) => set("areas", e.target.checked ? [...d.areas, c] : d.areas.filter((a) => a !== c))} />
                    {L(CITY_LABEL, c)}
                  </label>
                ))}
              </div>
              {err("areas")}
            </div>
            <div className="grid">
              {Text({ k: "otherAreas", label: `${t.otherAreas} (${t.optional})`, wide: true, maxLength: 300 })}
              {Area({ k: "routes", label: `${t.routes} (${t.optional})`, hint: t.routesHint })}
              {Radios({ k: "intercity", label: t.intercity, options: yesNo })}
              {Radios({ k: "tripTypes", label: t.tripTypes, options: TRIP_TYPES.map((x) => [x, L(TRIP_LABEL, x)]) })}
              {Select({ k: "availability", label: t.availability, options: AVAILABILITY, map: AVAILABILITY_LABEL })}
              {Radios({ k: "urgent", label: t.urgent, options: yesNo })}
            </div>
          </fieldset>
        )}

        {step === 5 && (
          <fieldset>
            <legend>{t.steps[4]}</legend>
            <p className="field__hint">{t.ratesIntro}</p>
            <div className="grid">
              {Select({ k: "rateModel", label: t.rateModel, options: RATE_MODELS, map: RATE_LABEL })}
              {Select({ k: "vat", label: t.vat, options: VAT, map: VAT_LABEL })}
              {Text({ k: "pricePerKm", label: `${t.pricePerKm} (${t.optional})`, inputMode: "decimal", maxLength: 10 })}
              {Text({ k: "minCharge", label: `${t.minCharge} (${t.optional})`, inputMode: "decimal", maxLength: 10 })}
              {Area({ k: "cityRates", label: `${t.cityRates} (${t.optional})`, hint: t.cityRatesHint })}
              {Text({ k: "returnPricing", label: `${t.returnPricing} (${t.optional})`, maxLength: 300 })}
              {Text({ k: "loadingCharges", label: `${t.loadingCharges} (${t.optional})`, maxLength: 300 })}
              {Text({ k: "waitingCharges", label: `${t.waitingCharges} (${t.optional})`, maxLength: 300 })}
              {Text({ k: "lowestQuote", label: `${t.lowestQuote} (${t.optional})`, maxLength: 300 })}
              {Radios({ k: "invoice", label: t.invoice, options: yesNo })}
              {Area({ k: "commercialNotes", label: `${t.commercialNotes} (${t.optional})` })}
            </div>
          </fieldset>
        )}

        {step === 6 && (
          <fieldset>
            <legend>{t.steps[5]}</legend>
            <p className="field__hint">{t.docsIntro}</p>
            {d.vehicles.some((v) => isHeavy(v.category)) && <p className="field__hint"><b>{t.docsHeavyNote}</b></p>}
            <label className="btn btn--dark pform__add">
              {t.addFiles}
              <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
            </label>
            {fileError && <p className="field__error" role="alert">{fileError}</p>}
            {files.length > 0 && (
              <ul className="pform__files">
                {files.map((f) => (
                  <li key={f.id}>
                    <span className="pform__fname" dir="ltr">{f.file.name}</span>
                    <select aria-label={t.docType} value={f.docType} onChange={(e) => setFiles((x) => x.map((it) => (it.id === f.id ? { ...it, docType: e.target.value as DocType } : it)))}>
                      {DOC_TYPES.map((dt) => <option key={dt} value={dt}>{L(DOC_LABEL, dt)}</option>)}
                    </select>
                    {d.vehicles.length > 1 && (
                      <select aria-label={t.forVehicle} value={f.vehicle} onChange={(e) => setFiles((x) => x.map((it) => (it.id === f.id ? { ...it, vehicle: Number(e.target.value) } : it)))}>
                        <option value={-1}>{t.allVehicles}</option>
                        {d.vehicles.map((v, i) => <option key={i} value={i}>{t.vehicle(i + 1)}: {L(CATEGORY_LABEL, v.category)}</option>)}
                      </select>
                    )}
                    <button type="button" className="linkbtn" onClick={() => setFiles((x) => x.filter((it) => it.id !== f.id))}>{t.remove}</button>
                  </li>
                ))}
              </ul>
            )}
            <p className="field__hint">{t.docsPrivate}</p>
          </fieldset>
        )}

        {step === 7 && (
          <fieldset>
            <legend>{t.confirmH}</legend>
            <div className="pform__summary">
              <p><b>{d.companyName || d.fullName}</b> · {L(PARTNER_TYPE_LABEL, d.partnerType)} · <bdi dir="ltr">{d.whatsapp}</bdi></p>
              <ul>{d.vehicles.map((v, i) => <li key={i}>{L(CATEGORY_LABEL, v.category)}: {[v.make, v.model, v.year].filter(Boolean).join(" ")}{Number(v.quantity) > 1 ? ` × ${v.quantity}` : ""}</li>)}</ul>
              <p>{d.nationwide ? t.nationwide : d.areas.map((a) => L(CITY_LABEL, a)).join(locale === "ar" ? "، " : ", ")} · {t.filesCount(files.length)}</p>
            </div>
            {([
              ["confirmOwner", t.confirmOwner], ["confirmAccurate", t.confirmAccurate], ["confirmVerification", t.confirmVerification],
              ["confirmPrivacy", t.confirmPrivacy], ["confirmContact", t.confirmContact],
            ] as [keyof PartnerInput, string][]).map(([k, label]) => (
              <div key={k} className="check field--wide">
                <input id={`p-${k}`} type="checkbox" checked={d[k] as boolean} onChange={(e) => set(k, e.target.checked as never)} {...inv(k)} />
                <label htmlFor={`p-${k}`}>{label}{k === "confirmPrivacy" && <> <a href={privacyHref} target="_blank" rel="noopener">{t.privacyLink}</a></>}</label>
                {err(k)}
              </div>
            ))}
            <p className="field__hint">{t.noGuarantee}</p>
          </fieldset>
        )}

        <div className="pform__nav">
          {step > 1 && <button type="button" className="btn btn--ghost-dark" onClick={back} disabled={busy}>{t.back}</button>}
          {step < STEPS
            ? <button type="submit" className="btn btn--primary">{t.next}</button>
            : <button type="submit" className="btn btn--primary btn--lg" disabled={busy}>
              {phase === "sending" ? t.submitting : phase === "uploading" ? t.uploading(progress, files.length) : t.submit}
            </button>}
        </div>
      </form>
    </div>
  );
}
