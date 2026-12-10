import { writeFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sqlClient } from "@/server/db/client";
import { driverMessage, driverDetailsForCustomer, quoteWhatsApp, waLink } from "@/lib/messages";
import { crmSettingsInput, DEFAULT_SETTINGS } from "@/lib/crm-settings";
import { quotationInput, quoteTerms, STAGE_STATUS, stageOf, STATUS_GROUPS, INQUIRY_STATUSES } from "@/lib/quotation";
import { receiptEmail, thankYouEmail } from "@/server/email/crm-emails";
import { renderReceiptPdf, type ReceiptPdfData } from "@/server/pdf/receipt";
import { completeTrip, createManualBooking, dashboardData, getReceipt, listBoard, listCustomers, listReceipts, saveDriver, searchAll, setFollowUp, updateBooking, voidReceipt } from "@/server/services/bookings";
import { createQuotation, getInquiry } from "@/server/services/crm";
import { cleanup } from "./helpers";

const booking = { reference: "RS-2612-0025", pickup: "Riyadh", dropoff: "Dubai", pickupDate: "2026-12-08", pickupTime: "09:00", tripType: "one_way", adults: 1, children: 0, largeBags: 2, smallBags: 0, vehiclePref: "SUV", locale: "ar" };
const customer = { name: "Bader Anazi", phone: "+966 50 280 5006", email: "bader@example.com" };
const cashQuote = { amount: "3000", currency: "SAR", vehicle: "SUV", paymentMethod: "cash", reference: "QT-2612-0001" };

describe("messages", () => {
  it("driver message has the job but never a margin, and says cash only when cash is due", () => {
    const m = driverMessage(booking, customer, cashQuote);
    expect(m).toContain("NEW BOOKING - RS-2612-0025");
    expect(m).toContain("Riyadh to Dubai (one way)");
    expect(m).toContain("3,000 SAR CASH ON PICKUP");
    expect(m).toContain("+966 50 280 5006");
    expect(m).not.toMatch(/margin|vendor/i);
    expect(driverMessage(booking, customer, { ...cashQuote, paymentMethod: "link" })).toContain("Do not collect cash");
  });
  it("builds wa.me links only for usable numbers", () => {
    expect(waLink("+966 53 854 7672", "hi")).toBe("https://wa.me/966538547672?text=hi");
    expect(waLink("123", "hi")).toBeNull();
    expect(quoteWhatsApp(booking, customer, cashQuote)).toContain("ريال");
    expect(driverDetailsForCustomer({ ...booking, driverName: "Ali", driverPhone: "0500000000", vehicleModel: "GMC", vehiclePlate: "ABC 123" }, customer)).toContain("Ali");
  });
});

describe("quotation + settings rules", () => {
  it("payment line follows the payment method", () => {
    expect(quoteTerms("cash").at(-1)).toBe("Payment: cash on pickup.");
    expect(quoteTerms("stc_pay").at(-1)).toContain("STC Pay");
    expect(quoteTerms(undefined).at(-1)).toContain("cash");
    expect(quotationInput.parse({ vehicle: "SUV", amount: "3000", validUntil: "2026-12-08" }).paymentMethod).toBe("cash");
    expect(quotationInput.safeParse({ vehicle: "SUV", amount: "3000", validUntil: "2026-12-08", paymentMethod: "paypal" }).success).toBe(false);
  });
  it("every status belongs to exactly one stage and board drops map back to their stage", () => {
    for (const s of INQUIRY_STATUSES) expect(Object.values(STATUS_GROUPS).filter((g) => (g as readonly string[]).includes(s))).toHaveLength(1);
    for (const g of Object.keys(STAGE_STATUS) as (keyof typeof STAGE_STATUS)[]) expect(stageOf(STAGE_STATUS[g])).toBe(g);
  });
  it("settings accept only https links and valid emails", () => {
    expect(crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, thankYouLinkUrl: "https://link.trustwallet.com/x" }).success).toBe(true);
    expect(crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, thankYouLinkUrl: "javascript:alert(1)" }).success).toBe(false);
    expect(crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, thankYouLinkUrl: "http://x.com" }).success).toBe(false);
    expect(crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, bccEmails: "a@b.com, nope" }).success).toBe(false);
    expect(crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, bccEmails: "a@b.com, c@d.org" }).success).toBe(true);
  });
});

describe("customer emails", () => {
  it("thank-you email shows the link button only when a link is set, and escapes text", () => {
    const withLink = thankYouEmail({ name: "<b>Bader</b>", bookingRef: "RS-1", locale: "ar", link: { url: "https://link.trustwallet.com/x", label: "Trust Wallet" } });
    expect(withLink.html).toContain('href="https://link.trustwallet.com/x"');
    expect(withLink.html).toContain("Trust Wallet");
    expect(withLink.html).not.toContain("<b>Bader</b>");
    expect(withLink.text).toContain("https://link.trustwallet.com/x");
    expect(withLink.html).toContain("شكرًا");
    const none = thankYouEmail({ name: "Sara", bookingRef: "RS-2", locale: "en", link: null });
    expect(none.html).not.toContain("background:#0B1F3A;color:#ffffff;padding:12px");
    expect(none.subject).toBe("Thank you from RideSaudi");
  });
  it("receipt email carries reference, amount and method", () => {
    const m = receiptEmail({ name: "Bader", receiptRef: "RC-2612-0001", bookingRef: "RS-2612-0025", pickup: "Riyadh", dropoff: "Dubai", amount: "SAR 3,000", method: "Cash", locale: "en" });
    expect(m.subject).toContain("RC-2612-0001");
    expect(m.text).toContain("SAR 3,000");
    expect(m.html).toContain("PAID");
  });
});

describe("receipt PDF", () => {
  it("renders a PDF", async () => {
    const d: ReceiptPdfData = {
      receipt: { reference: "RC-2612-0001", amount: "3000", currency: "SAR", method: "cash", paidAt: new Date("2026-12-08T09:00:00Z"), note: "Thank you.", quotationRef: "QT-2612-0001" },
      inquiry: { ...booking, children: 0, infants: 0, smallBags: 0, flightNo: null },
      customer, vehicle: "SUV",
    };
    const buf = await renderReceiptPdf(d);
    expect(buf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(buf.length).toBeGreaterThan(5000);
    if (process.env.PDF_OUT) writeFileSync(`${process.env.PDF_OUT}/receipt.pdf`, buf);
  });
});

// Needs migration 0003 applied; run with CRM_PRO_DB=1. Uses only tagged rows and cleans up after itself.
describe.skipIf(!process.env.CRM_PRO_DB)("manual booking -> quotation -> payment -> receipt", () => {
  const TAG = "vitest-pro-" + Date.now();
  let actor: { id: string; email: string };
  beforeAll(async () => {
    const [row] = await sqlClient()`insert into admin_users (email, name, role, active) values (${TAG + "-admin@example.com"}, 'Vitest', 'staff', false) returning id, email`;
    actor = row as typeof actor;
  });
  afterAll(async () => {
    await cleanup(TAG);
    await sqlClient()`delete from admin_users where email = ${TAG + "-admin@example.com"}`;
  });

  it("runs the whole flow", async () => {
    const r = await createManualBooking({ name: "Pro Test", phone: "+966 50 000 0003", email: `${TAG}@example.com`, pickup: "Riyadh " + TAG, dropoff: "Dubai", pickupDate: "2030-05-02", pickupTime: "09:00", customerNotes: TAG, pastedText: "pasted " + TAG }, actor);
    expect(r.duplicate).toBe(false);
    const q = await createQuotation(r.id, { vehicle: "SUV", amount: "3000", currency: "SAR", validUntil: "2030-05-01", paymentMethod: "cash", inclusions: "", exclusions: "", notes: "" }, actor);
    let d = (await getInquiry(r.id))!;
    expect(d.inquiry.source).toBe("manual");
    expect(d.notes.some((n) => n.body.includes("pasted"))).toBe(true);
    expect(d.quotes[0].paymentMethod).toBe("cash");

    await updateBooking(r.id, { name: "Pro Test Edited", email: `${TAG}@example.com`, phone: "+966 50 000 0003", pickup: "Riyadh " + TAG, dropoff: "Abu Dhabi", pickupDate: "2030-05-03", pickupTime: "10:30", tripType: "one_way", returnDate: null, returnTime: null, adults: 2, children: 0, largeBags: 1, smallBags: 1, vehiclePref: "SUV", flightNo: null, customerNotes: TAG }, actor);
    await setFollowUp(r.id, "2030-05-01", actor);
    await saveDriver(r.id, { driverName: "Ali", driverPhone: "+966 50 000 0004", vehicleModel: "GMC", vehiclePlate: "ABC 123" }, actor);

    const rc = await completeTrip(r.id, { amount: "3000", currency: "SAR", method: "cash", paidAt: new Date(), note: null, quotationId: q.id }, actor);
    expect(rc.reference).toMatch(/^RC-\d{4}-\d{4}$/);
    d = (await getInquiry(r.id))!;
    expect(d.inquiry.status).toBe("completed");
    expect(d.inquiry.completedAt).not.toBeNull();
    expect(d.inquiry.followUpAt).toBeNull();
    expect(d.inquiry.driverName).toBe("Ali");
    expect(d.quotes[0].status).toBe("accepted");
    const b = (await getReceipt(rc.id))!;
    expect(b.customer.name).toBe("Pro Test Edited");
    expect(b.quotationRef).toBe(q.reference);

    expect((await listReceipts({ q: rc.reference })).rows).toHaveLength(1);
    expect((await listBoard()).some((c) => c.id === r.id)).toBe(true);
    expect((await listCustomers({ q: TAG })).rows[0].spent).toBe("3000.00");
    expect((await searchAll(TAG)).bookings.length).toBeGreaterThan(0);
    const dash = await dashboardData();
    expect(dash.revenue.receipts).toBeGreaterThan(0);

    await voidReceipt(rc.id, actor);
    expect((await listCustomers({ q: TAG })).rows[0].spent).toBe("0");
  });
});
