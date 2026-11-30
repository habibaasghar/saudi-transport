import { notFound } from "next/navigation";
import { getPartner } from "@/server/services/partners";
import { getAdmin, hasRole } from "@/server/auth/session";
import {
  AVAILABILITY_LABEL, CATEGORY_LABEL, CHECKS, CITY_LABEL, CONDITION_LABEL, DOC_LABEL, LANGUAGE_LABEL, LOADING_LABEL, OWNERSHIP_LABEL,
  PARTNER_TYPE_LABEL, RATE_LABEL, RECOVERY_LABEL, REGISTRATION_LABEL, STATUS_LABEL, TRIP_LABEL, VAT_LABEL,
} from "@/lib/partner";
import { CheckToggle, DeletePartner, DocReview, PartnerNoteForm, PartnerStatusForm, WhatsAppButton } from "./forms";

const lbl = (map: Record<string, { en: string }>, v: string | null | undefined) => (v ? map[v]?.en ?? v : "—");
const ksa = (d: Date) => d.toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" });
const yn = (b: boolean | null) => (b == null ? "—" : b ? "Yes" : "No");

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="dl">
      {rows.filter(([, v]) => v !== null && v !== undefined && v !== "").map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="pre">{v}</dd></div>)}
    </dl>
  );
}

export default async function PartnerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [d, me] = await Promise.all([getPartner(id), getAdmin()]);
  if (!d) notFound();
  const p = d.partner;
  const waText = p.preferredLanguage === "ar"
    ? `مرحباً ${p.fullName}، معك فريق RideSaudi بخصوص طلب الشراكة ${p.reference}.`
    : `Hello ${p.fullName}, this is the RideSaudi team about your partner application ${p.reference}.`;
  const wa = `https://wa.me/${p.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(waText)}`;
  const checks = { contact: p.contactVerifiedAt, documents: p.documentsReviewedAt, vehicle: p.vehicleVerifiedAt };
  const photos = d.documents.filter((x) => x.mime.startsWith("image/"));
  const files = d.documents.filter((x) => !x.mime.startsWith("image/"));
  const vName = (vid: string | null) => {
    const i = d.vehicles.findIndex((v) => v.id === vid);
    return i < 0 ? "" : `Vehicle ${i + 1}`;
  };

  return (
    <>
      <div className="top">
        <h1>{p.reference} · {p.companyName || p.fullName}</h1>
        <span className={`badge big p-${p.status}`}>{STATUS_LABEL[p.status]}</span>
      </div>
      {p.submissionCount > 1 && <p className="err">This number applied {p.submissionCount} times (last {ksa(p.lastSubmittedAt)}). The later answers are in the history below.</p>}
      <div className="detail">
        <div className="col">
          <section className="card">
            <h2>Applicant</h2>
            <Rows rows={[
              ["Partner type", lbl(PARTNER_TYPE_LABEL, p.partnerType)],
              ["Track", p.track === "heavy" ? "Heavy transport page" : "Passenger page"],
              ["Full name", p.fullName],
              ["Company", p.companyName],
              ["CR number (self-declared)", p.crNumber],
              ["WhatsApp", <a key="wa" href={wa} target="_blank" rel="noopener noreferrer">{p.whatsapp}</a>],
              ["Other phone", p.altPhone],
              ["Email", p.email],
              ["City", p.city],
              ["Language", lbl(LANGUAGE_LABEL, p.preferredLanguage)],
              ["TGA operating card (self-declared)", p.operatingCard ? { yes: "Yes", no: "No", not_sure: "Not sure" }[p.operatingCard] : null],
              ["Received", ksa(p.createdAt)],
              ["Page", p.sourcePage],
              ["Attribution", p.attribution ? Object.entries(p.attribution).map(([k, v]) => `${k}: ${v}`).join("\n") : null],
            ]} />
          </section>

          {d.vehicles.map((v, i) => (
            <section className="card" key={v.id}>
              <h2>Vehicle {i + 1}: {lbl(CATEGORY_LABEL, v.category)}{v.quantity > 1 ? ` × ${v.quantity}` : ""}</h2>
              <Rows rows={[
                ["Make / model", [v.make, v.model].filter(Boolean).join(" ")],
                ["Year", v.year],
                ["Condition", lbl(CONDITION_LABEL, v.condition)],
                ["Registration type", lbl(REGISTRATION_LABEL, v.registrationType)],
                ["Registration expiry", v.registrationExpiry],
                ["Ownership", lbl(OWNERSHIP_LABEL, v.ownership)],
                ["Plate (restricted)", v.plateNumber],
                ["Seats", v.seats],
                ["Max payload", v.payloadTonnes ? `${v.payloadTonnes} t` : null],
                ["Deck L × W", v.deckLengthM || v.deckWidthM ? `${v.deckLengthM ?? "?"} m × ${v.deckWidthM ?? "?"} m` : null],
                ["Axles", v.axles],
                ["Hydraulic", v.hydraulic == null ? null : yn(v.hydraulic)],
                ["Loading", v.loading ? lbl(LOADING_LABEL, v.loading) : null],
                ["Recovery type", v.recoveryType ? lbl(RECOVERY_LABEL, v.recoveryType) : null],
                ["Cars per load", v.carCapacity],
                ["Attachments / extra equipment", v.attachments],
                ["Other specifications", v.specs],
              ]} />
            </section>
          ))}

          <section className="card">
            <h2>Coverage and availability</h2>
            <Rows rows={[
              ["Areas", p.nationwide ? "Nationwide (declared)" : d.areas.map((a) => lbl(CITY_LABEL, a)).join(", ") || "—"],
              ["Other places", p.otherAreas],
              ["Regular routes", p.routes],
              ["Intercity", yn(p.intercity)],
              ["Trips", lbl(TRIP_LABEL, p.tripTypes)],
              ["Availability", lbl(AVAILABILITY_LABEL, p.availability)],
              ["Urgent jobs", yn(p.urgent)],
            ]} />
          </section>

          {d.pricing.map((r) => (
            <section className="card" key={r.id}>
              <h2>Commercial terms (self-declared)</h2>
              <Rows rows={[
                ["Rate model", lbl(RATE_LABEL, r.rateModel)],
                ["Price per km", r.pricePerKm ? `${r.pricePerKm} SAR` : null],
                ["Minimum charge", r.minCharge ? `${r.minCharge} SAR` : null],
                ["City-to-city rates", r.cityRates],
                ["Return trips", r.returnPricing],
                ["Loading / unloading", r.loadingCharges],
                ["Waiting", r.waitingCharges],
                ["VAT", lbl(VAT_LABEL, r.vatStatus)],
                ["Can issue a business invoice", yn(r.canInvoice)],
                ["Lowest competitive quote", r.lowestQuote],
                ["Conditions / notes", r.notes],
              ]} />
            </section>
          ))}

          <section className="card">
            <h2>Photos ({photos.length})</h2>
            {photos.length === 0 ? <p className="muted">No photos uploaded. Ask for them on WhatsApp before verifying the vehicle.</p> : (
              <ul className="photos">{photos.map((x) => (
                <li key={x.id}>
                  <a href={`/api/admin/partners/documents/${x.id}?open=1`} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/admin/partners/documents/${x.id}`} alt={`${lbl(DOC_LABEL, x.docType)} ${vName(x.vehicleId)}`} loading="lazy" />
                  </a>
                  <small>{lbl(DOC_LABEL, x.docType)} {vName(x.vehicleId)}</small>
                  <DocReview doc={x.id} status={x.verificationStatus} />
                </li>))}
              </ul>)}
            <h3>Documents ({files.length})</h3>
            {files.length === 0 ? <p className="muted">No documents uploaded.</p> : (
              <ul className="plain">{files.map((x) => (
                <li key={x.id} className="inline">
                  <a href={`/api/admin/partners/documents/${x.id}?open=1`} target="_blank" rel="noopener noreferrer">{lbl(DOC_LABEL, x.docType)} {vName(x.vehicleId)}</a>
                  <small className="muted">{Math.round(x.sizeBytes / 1024)} KB · {ksa(x.createdAt)}</small>
                  <DocReview doc={x.id} status={x.verificationStatus} />
                </li>))}
              </ul>)}
          </section>
        </div>

        <div className="col">
          <section className="card">
            <h2>Contact</h2>
            <WhatsAppButton id={p.id} href={wa} />
          </section>
          <section className="card">
            <h2>Verification</h2>
            <p className="hint">Tick each step only after you have checked it yourself. Approval needs all three.</p>
            {CHECKS.map((c) => <CheckToggle key={c} id={p.id} check={c} on={!!checks[c]} meta={checks[c] ? ksa(checks[c]!) : undefined} />)}
          </section>
          <section className="card">
            <h2>Status</h2>
            <PartnerStatusForm id={p.id} status={p.status} category={d.vehicles[0]?.category ?? ""} />
          </section>
          <section className="card">
            <h2>Notes</h2>
            <PartnerNoteForm id={p.id} />
          </section>
          <section className="card">
            <h2>History</h2>
            <ul className="timeline">{d.activities.map((a) => (
              <li key={a.id}><time>{ksa(a.createdAt)}</time>{a.actor ? <b>{a.actor}: </b> : null}<span className="pre">{a.summary}</span></li>
            ))}</ul>
            {d.others.length > 0 && <>
              <h3>Other applications from this number</h3>
              <ul className="plain">{d.others.map((o) => <li key={o.id}><a href={`/admin/partners/${o.id}/`}>{o.reference}</a> · {STATUS_LABEL[o.status]} · {ksa(o.createdAt)}</li>)}</ul>
            </>}
          </section>
          {me && hasRole(me, "owner") && (
            <section className="card">
              <details><summary>Delete (test records / deletion requests)</summary><DeletePartner id={p.id} reference={p.reference} /></details>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
