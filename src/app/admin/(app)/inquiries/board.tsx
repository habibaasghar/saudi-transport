"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { STAGES, stageOf, type StatusGroup } from "@/lib/quotation";
import { moveCard } from "./actions";
import { toast } from "../../_ui/ui";

export type BoardItem = {
  id: string; reference: string; status: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; adults: number;
  vehiclePref: string | null; followUpAt: string | null; name: string; phone: string | null; quoted: string | null; paid: string | null;
};

const money = (n: string | null) => (n ? `SAR ${Number(n).toLocaleString("en-US")}` : "");

export function Board({ items: initial, today }: { items: BoardItem[]; today: string }) {
  const [items, setItems] = useState(initial);
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<StatusGroup | null>(null);
  const [, start] = useTransition();

  const drop = (stage: StatusGroup) => {
    const id = dragId;
    setDragId(null); setOver(null);
    if (!id) return;
    const card = items.find((c) => c.id === id);
    if (!card || stageOf(card.status) === stage) return;
    const before = items;
    // Optimistic: the card moves at once; it jumps back if the server refuses.
    setItems((all) => all.map((c) => (c.id === id ? { ...c, status: stage === "pending" ? "preparing_quotation" : stage === "quoted" ? "quotation_sent" : stage === "confirmed" ? "booked" : stage } : c)));
    start(async () => {
      const r = await moveCard(id, stage);
      if (!r.ok) { setItems(before); toast(r.error ?? "Could not move the booking.", "err"); }
      else toast(`${card.reference} moved to ${STAGES.find((s) => s.key === stage)?.label}.`, "ok");
    });
  };

  return (
    <div className="board" aria-label="Pipeline board">
      {STAGES.map((st) => {
        const cards = items.filter((c) => stageOf(c.status) === st.key);
        return (
          <section key={st.key} className={`lane${over === st.key ? " over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOver(st.key); }} onDragLeave={() => setOver((o) => (o === st.key ? null : o))} onDrop={() => drop(st.key)}>
            <h3><span title={st.hint}>{st.label}</span><i>{cards.length}</i></h3>
            {cards.length === 0 && <p className="hint" style={{ textAlign: "center", padding: "18px 4px" }}>{st.key === "completed" ? "Completed trips show here (last 30 days)." : "Drop a booking here"}</p>}
            {cards.map((c, n) => (
              <Link key={c.id} href={`/admin/inquiries/${c.id}/`} draggable className={`bcard rise${dragId === c.id ? " drag" : ""}${st.key === "confirmed" && c.pickupDate < today ? " late" : ""}`}
                style={{ "--i": n } as React.CSSProperties} onDragStart={() => setDragId(c.id)} onDragEnd={() => { setDragId(null); setOver(null); }}>
                <b>{c.name}</b>
                <div className="rt">{c.pickup} → {c.dropoff}</div>
                <div className="meta"><span>{c.pickupDate === today ? "Today" : c.pickupDate} {c.pickupTime}</span><span>{c.adults} pax</span>{c.vehiclePref && <span>{c.vehiclePref}</span>}</div>
                <div className="meta"><span>{c.reference}</span>{c.paid ? <span style={{ color: "#15803d", fontWeight: 700 }}>Paid {money(c.paid)}</span> : c.quoted ? <span>Quoted {money(c.quoted)}</span> : null}{c.followUpAt && c.followUpAt <= today && st.key !== "completed" && <span style={{ color: "#b91c1c", fontWeight: 700 }}>Follow up!</span>}</div>
              </Link>
            ))}
          </section>
        );
      })}
    </div>
  );
}
