import { describe, expect, it } from "vitest";
import { normalizePhone, parseBooking } from "@/lib/booking-parser";

const TODAY = "2026-12-06"; // a Sunday

const CHAT = `[12/5, 5:31 PM] +966 50 280 5006: مرحبًا RideSaudi، أرسلت للتو طلبًا (المرجع RS-2612-0025) لخدمة توصيل عبر الحدود: من الرياض إلى دبي بتاريخ 2026-12-06 الساعة 09:00 لعدد 1 راكب و2 حقيبة. ذهاب فقط. السيارة: سيدان. يرجى تأكيد التوفر وإرسال عرض السعر.
[12/5, 5:35 PM] RideSaudi: مرحبًا، نوفر خدمة النقل الخاص من الرياض إلى دبي بسيارة GMC Suburban أو ما يماثلها من فئة SUV.

السعر للاتجاه الواحد: 3,000 ريال سعودي.
[12/5, 5:40 PM] +966 50 280 5006: فى سيارة اصغر ؟
[12/6, 10:33 PM] +966 50 280 5006: ممكن نحجز السيارة يوم الثلاثاء الساعه ٩ صباحا`;

describe("parseBooking", () => {
  it("reads the site's Arabic WhatsApp message and a later weekday change", () => {
    const p = parseBooking(CHAT, TODAY);
    expect(p.phone).toBe("+966 50 280 5006");
    expect(p.reference).toBe("RS-2612-0025");
    expect(p.pickup).toBe("الرياض");
    expect(p.dropoff).toBe("دبي");
    expect(p.adults).toBe(1);
    expect(p.bags).toBe(2);
    expect(p.tripType).toBe("one_way");
    expect(p.date).toBe("2026-12-08"); // Tuesday overrides the first date
    expect(p.time).toBe("09:00");
    expect(p.price).toBe("3000");
    expect(p.vehicle).toBeTruthy();
  });

  it("reads an English message", () => {
    const p = parseBooking("Hi, my name is Bader Anazi. I need a GMC Yukon from Riyadh to Dubai on 10 December at 6:30 pm for 3 passengers and 4 bags. Email bader.anazi@mbc.net", TODAY);
    expect(p).toMatchObject({ name: "Bader Anazi", pickup: "Riyadh", dropoff: "Dubai", date: "2026-12-10", time: "18:30", adults: 3, bags: 4, vehicle: "GMC Yukon", email: "bader.anazi@mbc.net" });
  });

  it("reads labelled lines and day-first dates", () => {
    const p = parseBooking("Name: Sara Ali\nPhone: 0501234567\nPickup: King Khalid Airport\nDrop-off: Hilton Riyadh\nDate: 15/01/2027\nTime: 14:05\nround trip", TODAY);
    expect(p).toMatchObject({ name: "Sara Ali", phone: "+966 50 123 4567", pickup: "King Khalid Airport", dropoff: "Hilton Riyadh", date: "2027-01-15", time: "14:05", tripType: "round_trip" });
  });

  it("handles Arabic-Indic digits and relative days", () => {
    const p = parseBooking("من جدة الى مكة غدا الساعة ٧ مساء لعدد ٤ ركاب", TODAY);
    expect(p).toMatchObject({ pickup: "جدة", dropoff: "مكة", date: "2026-12-07", time: "19:00", adults: 4 });
  });

  it("returns nothing for empty or unrelated text", () => {
    expect(parseBooking("", TODAY).found).toEqual([]);
    expect(parseBooking("thanks, ok", TODAY).found).toEqual([]);
  });
});

describe("normalizePhone", () => {
  it("formats Saudi and international numbers", () => {
    expect(normalizePhone("0538547672")).toBe("+966 53 854 7672");
    expect(normalizePhone("00966538547672")).toBe("+966 53 854 7672");
    expect(normalizePhone("+971 50 123 4567")).toBe("+971501234567");
    expect(normalizePhone("12345")).toBeUndefined();
  });
});
