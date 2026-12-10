/* eslint-disable @next/next/no-html-link-for-pages -- CSV export is a file download, not a page */
import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/server/auth/session";
import { dashboardData } from "@/server/services/bookings";
import { partnerCounts } from "@/server/services/partners";
import { STATUS_GROUPS } from "@/lib/quotation";
import { Icon } from "../../_ui/icons";
import { Sparkline, TripRow, ksa, sar } from "../../_ui/parts";
import { CountUp } from "../../_ui/ui";

export const metadata: Metadata = { title: "Dashboard" };

function greeting() {
  const h = Number(new Date().toLocaleString("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", hour12: false }));
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function Dashboard() {
  const me = await requireAdmin();
  const [d, pc] = await Promise.all([dashboardData(), partnerCounts().catch(() => ({} as Record<string, number>))]);
  const sum = (g: keyof typeof STATUS_GROUPS) => STATUS_GROUPS[g].reduce((a, s) => a + (d.byStatus[s] ?? 0), 0);
  const delta = d.revenue.last > 0 ? Math.round(((d.revenue.month - d.revenue.last) / d.revenue.last) * 100) : null;
  const attention = d.followUps.length + d.overdue.length + d.awaiting.length;
  const dateText = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  let i = 0;
  const r = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <>
      <div className="page-head">
        <div><h1>{greeting()}, {me.name.split(" ")[0]}</h1><p className="sub">{dateText} · Saudi time</p></div>
        <Link href="/admin/inquiries/new/" className="btn"><Icon.plus />Add booking</Link>
      </div>

      <div className="kpis">
        <div className="card kpi green rise" style={r()}>
          <span className="k-ico"><Icon.receipt /></span><span>Revenue this month</span>
          <b><CountUp value={d.revenue.month} prefix="SAR " /></b>
          <small>{delta === null ? `${d.revenue.receipts} receipts all time` : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta)}% vs last month`}</small>
          <Sparkline points={d.spark} />
        </div>
        <Link href="/admin/inquiries/?group=new" className="card kpi hover rise" style={r()}>
          <span className="k-ico"><Icon.bell /></span><span>New requests</span><b><CountUp value={sum("new")} /></b><small>Reply to these first</small>
        </Link>
        <Link href="/admin/inquiries/?group=quoted" className="card kpi amber hover rise" style={r()}>
          <span className="k-ico"><Icon.quote /></span><span>Waiting for customer</span><b><CountUp value={sum("quoted")} /></b><small>{d.awaiting.length ? `${d.awaiting.length} quiet for 1+ day` : "Quotations sent"}</small>
        </Link>
        <Link href="/admin/inquiries/?group=confirmed" className="card kpi violet hover rise" style={r()}>
          <span className="k-ico"><Icon.car /></span><span>Confirmed trips</span><b><CountUp value={sum("confirmed")} /></b><small>{d.todays.length} today · {d.upcoming.length} this week</small>
        </Link>
      </div>

      {attention > 0 && (
        <section className="card rise" style={{ ...r(), marginBottom: 18, borderColor: "#fcd34d" }}>
          <h2><Icon.bell />Needs your attention <span className="badge q-sent">{attention}</span></h2>
          <div className="grid3">
            {d.overdue.length > 0 && <div><h3>Trip date passed: record payment</h3><ul className="list">{d.overdue.map((t) => <li key={t.id}><TripRow t={t} today={d.today} /></li>)}</ul></div>}
            {d.followUps.length > 0 && <div><h3>Follow-ups due</h3><ul className="list">{d.followUps.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={`reminder ${t.followUpAt}`} /></li>)}</ul></div>}
            {d.awaiting.length > 0 && <div><h3>Quoted, no reply yet</h3><ul className="list">{d.awaiting.map((t) => <li key={t.id}><TripRow t={t} today={d.today} /></li>)}</ul></div>}
          </div>
        </section>
      )}

      <div className="grid2">
        <section className="card rise" style={r()}>
          <h2><Icon.clock />Today</h2>
          {d.todays.length === 0 ? <p className="muted">No trips today.</p> : <ul className="list">{d.todays.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={t.driverName ? `driver ${t.driverName}` : "no driver yet"} /></li>)}</ul>}
          <h3>Next 7 days</h3>
          {d.upcoming.length === 0 ? <p className="muted">Nothing confirmed yet.</p> : <ul className="list">{d.upcoming.map((t) => <li key={t.id}><TripRow t={t} today={d.today} /></li>)}</ul>}
        </section>
        <section className="card rise" style={r()}>
          <h2><Icon.spark />New requests</h2>
          {d.fresh.length === 0 ? <p className="muted">Nothing new. 🎉</p> : <ul className="list">{d.fresh.map((t) => <li key={t.id}><TripRow t={t} today={d.today} note={`received ${ksa(t.createdAt)}`} /></li>)}</ul>}
        </section>
      </div>

      <div className="grid2" style={{ marginTop: 16 }}>
        <section className="card rise" style={r()}>
          <h2>Latest activity</h2>
          {d.recent.length === 0 ? <p className="muted">No activity yet.</p> : (
            <ul className="timeline">{d.recent.map((a) => <li key={a.id}><time>{ksa(a.createdAt)}</time> <Link href={`/admin/inquiries/${a.inquiryId}/`}><b>{a.reference}</b></Link> {a.summary}</li>)}</ul>
          )}
        </section>
        <section className="card rise" style={r()}>
          <h2>Money &amp; partners</h2>
          <dl className="dl">
            <div><dt>This month</dt><dd>{sar(d.revenue.month)}</dd></div>
            <div><dt>Last month</dt><dd>{sar(d.revenue.last)}</dd></div>
            <div><dt>All time</dt><dd>{sar(d.revenue.all)} · {d.revenue.receipts} receipts</dd></div>
            <div><dt>Completed trips</dt><dd>{sum("completed")}</dd></div>
            <div><dt>Partner applications</dt><dd><Link href="/admin/partners/?status=new">{pc.new ?? 0} new</Link> · <Link href="/admin/partners/?status=under_verification">{pc.under_verification ?? 0} in verification</Link></dd></div>
          </dl>
          <div className="actions"><Link className="btn soft sm" href="/admin/receipts/">Receipts</Link><a className="btn soft sm" href="/api/admin/export/"><Icon.download />Export bookings (CSV)</a></div>
        </section>
      </div>
    </>
  );
}
