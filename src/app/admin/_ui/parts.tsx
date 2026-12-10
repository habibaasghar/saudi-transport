import Link from "next/link";
import { statusLabel } from "@/lib/quotation";

/** Shared server-side building blocks for the CRM pages. */
export const ksa = (d: Date | string | null | undefined) =>
  d ? new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" }) : "";
export const ksaDate = (d: Date | string | null | undefined) =>
  d ? new Date(d).toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", day: "numeric", month: "short", year: "numeric" }) : "";
export const sar = (n: number | string | null | undefined) => `SAR ${Number(n ?? 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export function dayLabel(ymd: string, today: string): string {
  if (ymd === today) return "Today";
  const d = new Date(`${ymd}T00:00:00Z`);
  const t = new Date(`${today}T00:00:00Z`);
  const diff = Math.round((d.getTime() - t.getTime()) / 86400000);
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  return `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })}`;
}

export function StatusBadge({ status, big }: { status: string; big?: boolean }) {
  return <span className={`badge ${status}${big ? " big" : ""}`}>{statusLabel(status)}</span>;
}

type TripLike = { id: string; reference: string; status: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; name: string };
export function TripRow({ t, today, note }: { t: TripLike; today: string; note?: string }) {
  return (
    <Link href={`/admin/inquiries/${t.id}/`} className="row">
      <span><b>{t.pickup} → {t.dropoff}</b><small>{t.name} · {t.reference}{note ? ` · ${note}` : ""}</small></span>
      <span className="when">{dayLabel(t.pickupDate, today)}<br /><small>{t.pickupTime}</small></span>
    </Link>
  );
}

export function Sparkline({ points }: { points: { d: string; v: number }[] }) {
  const w = 300, h = 46, max = Math.max(...points.map((p) => p.v), 1);
  const xy = points.map((p, i) => [(i / Math.max(points.length - 1, 1)) * w, h - 4 - (p.v / max) * (h - 10)] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Revenue, last 14 days">
      <defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0ea5e9" stopOpacity=".35" /><stop offset="1" stopColor="#0ea5e9" stopOpacity="0" /></linearGradient></defs>
      <path className="area" d={`${line} L${w},${h} L0,${h} Z`} />
      <path className="line" d={line} />
    </svg>
  );
}

export function Pager({ page, total, per, qs }: { page: number; total: number; per: number; qs: (p: string) => string }) {
  const pages = Math.max(Math.ceil(total / per), 1);
  if (pages <= 1) return null;
  return (
    <div className="pager">
      {page > 1 && <Link href={qs(String(page - 1))}>← Prev</Link>}
      <span>Page {page} of {pages}</span>
      {page < pages && <Link href={qs(String(page + 1))}>Next →</Link>}
    </div>
  );
}
