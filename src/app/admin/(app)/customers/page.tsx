import Link from "next/link";
import type { Metadata } from "next";
import { listCustomers } from "@/server/services/bookings";
import { Pager, ksaDate, sar } from "../../_ui/parts";
import { waLink } from "@/lib/messages";
import { Icon } from "../../_ui/icons";

export const metadata: Metadata = { title: "Customers" };
const PER = 30;

export default async function Customers({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const page = Math.max(Number(sp.page) || 1, 1);
  const { rows, total } = await listCustomers({ q, limit: PER, offset: (page - 1) * PER });
  const qs = (p: string) => `?${new URLSearchParams({ ...(q ? { q } : {}), page: p })}`;
  return (
    <>
      <div className="page-head"><div><h1>Customers ({total})</h1><p className="sub">Everyone who asked for a ride. Repeat customers show more than one booking.</p></div></div>
      <form className="filters" method="get"><input name="q" placeholder="Search name, email or phone" defaultValue={q ?? ""} aria-label="Search customers" /><button className="btn soft">Search</button></form>
      {rows.length === 0 ? <div className="card empty">No customers match.</div> : (
        <div className="scroll"><table>
          <thead><tr><th>Customer</th><th>Contact</th><th>Bookings</th><th className="num">Paid</th><th>Latest trip</th><th>Since</th></tr></thead>
          <tbody>{rows.map((c) => (
            <tr key={c.id}>
              <td><b>{c.name}</b>{c.bookings > 1 && <> <span className="badge accepted">Repeat</span></>}</td>
              <td>{c.phone && <>{waLink(c.phone, "") ? <a href={waLink(c.phone, "")!} target="_blank" rel="noopener noreferrer"><Icon.whatsapp /> {c.phone}</a> : c.phone}<br /></>}<small>{c.email}</small></td>
              <td>{c.bookings}</td>
              <td className="num">{Number(c.spent) > 0 ? sar(c.spent) : "—"}</td>
              <td>{c.lastBookingId ? <Link href={`/admin/inquiries/${c.lastBookingId}/`}>{c.lastRoute}</Link> : "—"}</td>
              <td>{ksaDate(c.createdAt)}</td>
            </tr>))}</tbody>
        </table></div>)}
      <Pager page={page} total={total} per={PER} qs={qs} />
    </>
  );
}
