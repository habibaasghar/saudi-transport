import "server-only";
import { Document, Image, Page, renderToBuffer, Text, View } from "@react-pdf/renderer";
import { CONTACT } from "@/config/contact";
import { money, paymentReceiptLabel } from "@/lib/quotation";
import { bagText, fmtDate, lines, logoData, registerFonts, Row, s } from "./quotation";
import type { ReceiptBundle } from "../services/bookings";

/**
 * Receipt PDF (A4, English) with a green PAID stamp. Same look as the quotation so customers see one brand.
 * Only created for money that was really received (staff record the payment first), so the stamp is always true.
 */
export type ReceiptPdfData = {
  receipt: { reference: string; amount: string; currency: string; method: string; paidAt: Date; note?: string | null; quotationRef?: string | null };
  inquiry: {
    reference: string; pickup: string; dropoff: string; pickupDate: string; pickupTime: string; tripType: string;
    returnDate?: string | null; returnTime?: string | null; adults: number; children: number; infants: number;
    largeBags: number; smallBags: number; flightNo?: string | null;
  };
  customer: { name: string; email?: string | null; phone?: string | null };
  vehicle?: string | null;
};

const GREEN = "#15803d";

export function ReceiptDoc({ d }: { d: ReceiptPdfData }) {
  const { receipt: r, inquiry: i, customer: c } = d;
  const pax = [i.adults ? `${i.adults} adult${i.adults === 1 ? "" : "s"}` : "", i.children ? `${i.children} ${i.children === 1 ? "child" : "children"}` : "", i.infants ? `${i.infants} infant${i.infants === 1 ? "" : "s"}` : ""].filter(Boolean).join(", ");
  const riyadh = (x: Date) => x.toLocaleDateString("en-GB", { timeZone: "Asia/Riyadh", day: "numeric", month: "long", year: "numeric" });
  return (
    <Document title={`RideSaudi receipt ${r.reference}`} author="RideSaudi" subject={`Receipt for booking ${i.reference}`}>
      <Page size="A4" style={s.page}>
        <View style={s.head}>
          {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image has no alt */}
          {logoData() ? <Image src={{ data: logoData()!, format: "png" }} style={s.logo} /> : <Text style={s.title}>RideSaudi</Text>}
          <View style={s.headRight}>
            <Text style={s.title}>RECEIPT</Text>
            <Text style={s.sub}>{r.reference}</Text>
          </View>
        </View>
        <View style={s.body}>
          <View style={s.meta}>
            <View style={s.metaBox}>
              <Text style={s.label}>Customer</Text>
              <Text style={s.value}>{c.name}</Text>
              {c.email ? <Text>{c.email}</Text> : null}
              {c.phone ? <Text>{c.phone}</Text> : null}
            </View>
            <View style={[s.metaBox, { alignItems: "flex-end" }]}>
              <Text style={s.label}>Payment date</Text>
              <Text style={s.value}>{riyadh(r.paidAt)}</Text>
              <Text style={[s.label, { marginTop: 4 }]}>Booking reference</Text>
              <Text>{i.reference}</Text>
              {r.quotationRef ? <><Text style={[s.label, { marginTop: 4 }]}>Quotation</Text><Text>{r.quotationRef}</Text></> : null}
            </View>
          </View>

          <Text style={s.h}>Journey</Text>
          <Row k="Pickup" v={i.pickup} />
          <Row k="Destination" v={i.dropoff} />
          <Row k="Travel date" v={`${fmtDate(i.pickupDate)}${i.pickupTime ? `, ${i.pickupTime}` : ""}`} />
          <Row k="Trip type" v={i.tripType === "round_trip" ? "Round trip" : "One way"} />
          {i.tripType === "round_trip" ? <Row k="Return" v={`${fmtDate(i.returnDate)}${i.returnTime ? `, ${i.returnTime}` : ""}`} /> : null}
          <Row k="Flight" v={i.flightNo} />
          <Row k="Passengers" v={pax} />
          <Row k="Luggage" v={bagText(i.largeBags, i.smallBags)} />
          <Row k="Vehicle" v={d.vehicle} />

          <View style={s.price} wrap={false}>
            <View>
              <Text style={s.label}>Amount paid · {paymentReceiptLabel(r.method)}</Text>
              <Text style={{ color: "#5b6678", fontSize: 9 }}>Total for the journey, private vehicle with driver</Text>
            </View>
            <Text style={s.priceAmt}>{money(r.amount, r.currency)}</Text>
          </View>

          <View wrap={false} style={{ alignSelf: "flex-end", marginTop: 22, marginRight: 24, transform: "rotate(-10deg)", borderWidth: 4, borderColor: GREEN, borderRadius: 8, paddingHorizontal: 24, paddingVertical: 6, opacity: 0.88 }}>
            <Text style={{ color: GREEN, fontSize: 38, fontWeight: 700, letterSpacing: 4 }}>PAID</Text>
          </View>

          {lines(r.note).length ? <><Text style={s.h}>Notes</Text>{lines(r.note).map((x, k) => <Text key={k} style={{ marginBottom: 3 }}>{x}</Text>)}</> : null}
          <Text style={{ marginTop: 14, color: "#5b6678" }}>Thank you for travelling with RideSaudi.</Text>
        </View>
        <View style={s.foot} fixed>
          <Text>RideSaudi · {CONTACT.website.replace(/^https?:\/\//, "").replace(/\/$/, "")} · {CONTACT.email} · WhatsApp {CONTACT.whatsappDisplay}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}

export async function renderReceiptPdf(d: ReceiptPdfData): Promise<Buffer> {
  registerFonts();
  return renderToBuffer(<ReceiptDoc d={d} />);
}

export const receiptFilename = (ref: string) => `RideSaudi-Receipt-${ref}.pdf`;

/** Maps a receipt row (joined with its booking and customer) to what the PDF needs. */
export function receiptPdfData(b: ReceiptBundle): ReceiptPdfData {
  const { receipt: r, inquiry: i, customer: c } = b;
  return {
    receipt: { reference: r.reference, amount: r.amount, currency: r.currency, method: r.method, paidAt: r.paidAt, note: r.note, quotationRef: b.quotationRef },
    inquiry: i, customer: c, vehicle: b.quotationVehicle ?? i.vehiclePref,
  };
}
