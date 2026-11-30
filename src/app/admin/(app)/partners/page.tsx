import { listPartners, partnerCounts } from "@/server/services/partners";
import { getAdmin, hasRole } from "@/server/auth/session";
import {
  CATEGORIES, CATEGORY_LABEL, CITIES, CITY_LABEL, PARTNER_STATUSES, PARTNER_TYPES, PARTNER_TYPE_LABEL, RATE_LABEL, STATUS_LABEL, VAT_LABEL,
  type Category,
} from "@/lib/partner";

const PAGE = 25;
const lbl = (map: Record<string, { en: string }>, v: string | null) => (v ? map[v]?.en ?? v : "—");

export default async function Partners({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const page = Math.max(Number(sp.page) || 1, 1);
  const only = <T extends string>(v: string | undefined, list: readonly T[]) => (list as readonly string[]).includes(v ?? "") ? (v as T) : undefined;
  const f = {
    q: sp.q?.trim().slice(0, 80) || undefined,
    status: only(sp.status, PARTNER_STATUSES),
    category: only(sp.category, CATEGORIES),
    city: only(sp.city, CITIES),
    type: only(sp.type, PARTNER_TYPES),
    track: only(sp.track, ["heavy", "passenger"] as const),
  };
  const rates = sp.view === "rates";
  const [{ rows, total }, counts, me] = await Promise.all([listPartners({ ...f, limit: PAGE, offset: (page - 1) * PAGE }), partnerCounts(), getAdmin()]);
  const qs = (p: Record<string, string | undefined>) =>
    `?${new URLSearchParams(Object.entries({ ...f, view: rates ? "rates" : undefined, page: "1", ...p }).filter(([, v]) => v) as [string, string][])}`;
  const all = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <>
      <div className="top">
        <h1>Transport partners ({total})</h1>
        {me && hasRole(me, "admin") && <a className="btn ghost-dark" href={`/api/admin/partners/export?status=${f.status ?? "approved"}`}>Export {STATUS_LABEL[f.status ?? "approved"].toLowerCase()} (CSV)</a>}
      </div>
      <nav className="tabs" aria-label="Partner status">
        <a href={qs({ status: undefined })} aria-current={!f.status ? "page" : undefined}>All ({all})</a>
        {PARTNER_STATUSES.map((s) => <a key={s} href={qs({ status: s })} aria-current={f.status === s ? "page" : undefined}>{STATUS_LABEL[s]} ({counts[s] ?? 0})</a>)}
      </nav>
      <form className="filters" method="get">
        {f.status && <input type="hidden" name="status" value={f.status} />}
        <input name="q" placeholder="Name, company, phone, PA- reference" defaultValue={f.q ?? ""} aria-label="Search" />
        <select name="category" defaultValue={f.category ?? ""} aria-label="Vehicle category">
          <option value="">Any vehicle</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c].en}</option>)}
        </select>
        <select name="city" defaultValue={f.city ?? ""} aria-label="Operating area">
          <option value="">Any area</option>
          {CITIES.map((c) => <option key={c} value={c}>{CITY_LABEL[c].en}</option>)}
        </select>
        <select name="type" defaultValue={f.type ?? ""} aria-label="Partner type">
          <option value="">Any partner type</option>
          {PARTNER_TYPES.map((t) => <option key={t} value={t}>{PARTNER_TYPE_LABEL[t].en}</option>)}
        </select>
        <select name="track" defaultValue={f.track ?? ""} aria-label="Track">
          <option value="">Heavy + passenger</option>
          <option value="heavy">Heavy transport</option>
          <option value="passenger">Passenger</option>
        </select>
        <select name="view" defaultValue={rates ? "rates" : ""} aria-label="View">
          <option value="">Applications view</option>
          <option value="rates">Compare rates</option>
        </select>
        <button className="btn">Filter</button>
      </form>
      <p className="hint">City filter includes partners who declared nationwide coverage. Rates are self-declared until checked on a real job.</p>
      {rows.length === 0 ? <div className="card empty">No applications match.</div> : rates ? (
        <div className="scroll"><table>
          <thead><tr><th>Ref</th><th>Partner</th><th>Vehicles</th><th>Rate model</th><th>SAR / km</th><th>Minimum (SAR)</th><th>VAT</th><th>Status</th></tr></thead>
          <tbody>{[...rows].sort((a, b) => (Number(a.pricePerKm ?? 1e9) - Number(b.pricePerKm ?? 1e9))).map((r) => (
            <tr key={r.id}>
              <td><a href={`/admin/partners/${r.id}/`}><b>{r.reference}</b></a></td>
              <td>{r.companyName || r.fullName}<br /><small>{r.city}</small></td>
              <td>{(r.vehicles ?? "").split(", ").map((v) => { const [c, q] = v.split(" x"); return lbl(CATEGORY_LABEL, c as Category) + (q ? ` ×${q}` : ""); }).join(", ")}</td>
              <td>{lbl(RATE_LABEL, r.rateModel)}</td>
              <td>{r.pricePerKm ?? "—"}</td>
              <td>{r.minCharge ?? "—"}</td>
              <td>{lbl(VAT_LABEL, r.vat)}</td>
              <td><span className={`badge p-${r.status}`}>{STATUS_LABEL[r.status]}</span></td>
            </tr>))}</tbody>
        </table></div>
      ) : (
        <div className="scroll"><table>
          <thead><tr><th>Ref</th><th>Applicant</th><th>Vehicles</th><th>Base / areas</th><th>Checks</th><th>Docs</th><th>Status</th><th>Received (KSA)</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><a href={`/admin/partners/${r.id}/`}><b>{r.reference}</b></a><br /><small>{r.track === "heavy" ? "Heavy" : "Passenger"}</small></td>
              <td>{r.fullName}{r.companyName && <><br /><small>{r.companyName}</small></>}<br /><small>{lbl(PARTNER_TYPE_LABEL, r.partnerType)} · {r.whatsapp}</small>{r.submissionCount > 1 && <><br /><small className="err">Applied {r.submissionCount}×</small></>}</td>
              <td>{(r.vehicles ?? "").split(", ").map((v) => { const [c, q] = v.split(" x"); return lbl(CATEGORY_LABEL, c as Category) + (q ? ` ×${q}` : ""); }).join(", ")}</td>
              <td>{r.city}{r.nationwide && <><br /><small>Nationwide</small></>}</td>
              <td title="Contact / documents / vehicle">{[r.contactVerifiedAt, r.documentsReviewedAt, r.vehicleVerifiedAt].map((x, i) => <span key={i} className={`dot${x ? " on" : ""}`} aria-label={x ? "done" : "open"} />)}</td>
              <td>{r.docs}</td>
              <td><span className={`badge p-${r.status}`}>{STATUS_LABEL[r.status]}</span></td>
              <td>{r.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "short", timeStyle: "short" })}</td>
            </tr>))}</tbody>
        </table></div>)}
      <div className="pager">
        {page > 1 && <a href={qs({ page: String(page - 1) })}>← Prev</a>}
        <span>Page {page} of {Math.max(Math.ceil(total / PAGE), 1)}</span>
        {page * PAGE < total && <a href={qs({ page: String(page + 1) })}>Next →</a>}
      </div>
    </>
  );
}
