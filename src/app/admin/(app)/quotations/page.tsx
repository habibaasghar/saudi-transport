import Link from "next/link";
import type { Metadata } from "next";
import { listQuotations } from "@/server/services/bookings";
import { statusLabel } from "@/lib/quotation";
import { Pager, ksa, sar } from "../../_ui/parts";

export const metadata: Metadata = { title: "Quotations" };
const PER = 30;
const STATUSES = ["draft", "sent", "accepted", "declined", "expired", "cancelled"];

export default async function Quotations({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; page?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const status = STATUSES.includes(sp.status ?? "") ? sp.status : undefined;
  const page = Math.max(Number(sp.page) || 1, 1);
  const { rows, total } = await listQuotations({ q, status, limit: PER, offset: (page - 1) * PER });
  const qs = (p: string, s = status) => `?${new URLSearchParams({ ...(q ? { q } : {}), ...(s ? { status: s } : {}), page: p })}`;
  return (
    <>
      <div className="page-head"><div><h1>Quotations ({total})</h1><p className="sub">Every quotation you created. Open the booking to create, send or revise one.</p></div></div>
      <nav className="tabs"><Link href={qs("1", undefined)} aria-current={!status ? "page" : undefined}>All</Link>{STATUSES.map((s) => <Link key={s} href={qs("1", s)} aria-current={status === s ? "page" : undefined}>{statusLabel(s)}</Link>)}</nav>
      <form className="filters" method="get">{status && <input type="hidden" name="status" value={status} />}<input name="q" placeholder="Search reference or customer" defaultValue={q ?? ""} aria-label="Search" /><button className="btn soft">Search</button></form>
      {rows.length === 0 ? <div className="card empty">No quotations yet.</div> : (
        <div className="scroll"><table>
          <thead><tr><th>Quotation</th><th>Customer</th><th>Route</th><th>Vehicle</th><th className="num">Amount</th><th>Status</th><th>Sent</th><th></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><Link href={`/admin/inquiries/${r.inquiryId}/`}><b>{r.reference}</b></Link><br /><small>{r.bookingRef}</small></td>
              <td>{r.name}</td><td>{r.pickup} → {r.dropoff}</td><td>{r.vehicle}</td>
              <td className="num"><b>{sar(r.amount)}</b></td>
              <td><span className={`badge q-${r.status}`}>{statusLabel(r.status)}</span></td>
              <td>{r.sentAt ? <>{ksa(r.sentAt)}<br /><small>{r.sentTo}</small></> : "—"}</td>
              <td><a className="btn soft sm" href={`/api/admin/quotations/${r.id}/pdf/`} target="_blank" rel="noopener">PDF</a></td>
            </tr>))}</tbody>
        </table></div>)}
      <Pager page={page} total={total} per={PER} qs={(p) => qs(p)} />
    </>
  );
}
