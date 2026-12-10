import Link from "next/link";
import type { Metadata } from "next";
import { listReceipts } from "@/server/services/bookings";
import { paymentReceiptLabel } from "@/lib/quotation";
import { Pager, ksa, sar } from "../../_ui/parts";
import { CountUp } from "../../_ui/ui";

export const metadata: Metadata = { title: "Receipts" };
const PER = 30;

export default async function Receipts({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const page = Math.max(Number(sp.page) || 1, 1);
  const { rows, total, sum } = await listReceipts({ q, limit: PER, offset: (page - 1) * PER });
  const qs = (p: string) => `?${new URLSearchParams({ ...(q ? { q } : {}), page: p })}`;
  return (
    <>
      <div className="page-head"><div><h1>Receipts ({total})</h1><p className="sub">Money received. A receipt is created when you complete a trip.</p></div></div>
      <div className="kpis"><div className="card kpi green rise"><span>Total received{q ? " (this search)" : ""}</span><b><CountUp value={sum} prefix="SAR " /></b><small>Void receipts are not counted</small></div></div>
      <form className="filters" method="get"><input name="q" placeholder="Search receipt, booking or customer" defaultValue={q ?? ""} aria-label="Search" /><button className="btn soft">Search</button></form>
      {rows.length === 0 ? <div className="card empty">No receipts yet. Open a booking and use “Mark completed &amp; issue receipt”.</div> : (
        <div className="scroll"><table>
          <thead><tr><th>Receipt</th><th>Customer</th><th>Route</th><th>Paid by</th><th className="num">Amount</th><th>Date</th><th>Emailed</th><th></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id} style={r.voidedAt ? { opacity: 0.5 } : undefined}>
              <td><Link href={`/admin/inquiries/${r.inquiryId}/`}><b>{r.reference}</b></Link><br /><small>{r.bookingRef}{r.voidedAt ? " · VOID" : ""}</small></td>
              <td>{r.name}<br /><small>{r.email}</small></td><td>{r.pickup} → {r.dropoff}</td><td>{paymentReceiptLabel(r.method)}</td>
              <td className="num"><b>{sar(r.amount)}</b></td><td>{ksa(r.paidAt)}</td><td>{r.sentAt ? "Yes" : "No"}</td>
              <td><a className="btn soft sm" href={`/api/admin/receipts/${r.id}/pdf/`} target="_blank" rel="noopener">PDF</a></td>
            </tr>))}</tbody>
        </table></div>)}
      <Pager page={page} total={total} per={PER} qs={qs} />
    </>
  );
}
