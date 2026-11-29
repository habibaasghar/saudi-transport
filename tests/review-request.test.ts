import { describe, expect, it } from "vitest";
import { reviewRequestDue, reviewRequestHref, reviewRequestMessage } from "@/lib/review-request";

describe("review request: when it is due", () => {
  const today = "2026-11-29";
  it("is due for a booked one-way trip on or after the pickup date", () => {
    expect(reviewRequestDue({ status: "booked", pickupDate: "2026-11-29" }, today)).toBe(true);
    expect(reviewRequestDue({ status: "booked", pickupDate: "2026-11-20" }, today)).toBe(true);
  });
  it("waits for a future trip", () => {
    expect(reviewRequestDue({ status: "booked", pickupDate: "2026-11-30" }, today)).toBe(false);
  });
  it("waits for the return leg of a round trip", () => {
    expect(reviewRequestDue({ status: "booked", pickupDate: "2026-11-25", returnDate: "2026-12-02" }, today)).toBe(false);
    expect(reviewRequestDue({ status: "booked", pickupDate: "2026-11-20", returnDate: "2026-11-28" }, today)).toBe(true);
  });
  it("is never due for a trip that was not booked", () => {
    for (const status of ["new", "quotation_sent", "accepted", "lost", "cancelled"])
      expect(reviewRequestDue({ status, pickupDate: "2026-11-01" }, today)).toBe(false);
  });
});

describe("review request: message", () => {
  it("uses the first name and the review link when one is configured", () => {
    const m = reviewRequestMessage({ name: "Fatima Khan", locale: "en", reviewsUrl: "https://example.com/r" });
    expect(m).toContain("RideSaudi, Fatima.");
    expect(m).not.toContain("Khan");
    expect(m).toContain("https://example.com/r");
  });
  it("asks for feedback by reply when there is no review profile yet", () => {
    const m = reviewRequestMessage({ name: "Ali", locale: "en", reviewsUrl: null });
    expect(m).not.toMatch(/https?:/);
    expect(m).toContain("reply here");
  });
  it("writes Arabic for customers who used the Arabic site", () => {
    expect(reviewRequestMessage({ name: "محمد", locale: "ar", reviewsUrl: null })).toContain("شكرًا لسفرك مع RideSaudi يا محمد");
  });
  it("never offers anything in return for a review", () => {
    for (const locale of ["en", "ar"]) for (const reviewsUrl of [null, "https://example.com/r"]) {
      const m = reviewRequestMessage({ name: "Sara", locale, reviewsUrl });
      expect(m).not.toMatch(/discount|free|gift|coupon|خصم|مجان|هدية|كوبون/i);
    }
  });
});

describe("review request: WhatsApp link", () => {
  it("builds a wa.me link from a stored phone number", () => {
    expect(reviewRequestHref("+966 50 123 4567", "Hi")).toBe("https://wa.me/966501234567?text=Hi");
    expect(reviewRequestHref("00966501234567", "Hi there")).toBe("https://wa.me/966501234567?text=Hi%20there");
  });
  it("returns null when the number is unusable", () => {
    expect(reviewRequestHref("", "Hi")).toBeNull();
    expect(reviewRequestHref(null, "Hi")).toBeNull();
    expect(reviewRequestHref("12345", "Hi")).toBeNull();
  });
});
