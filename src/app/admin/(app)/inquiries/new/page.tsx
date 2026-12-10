import Link from "next/link";
import type { Metadata } from "next";
import { fleetCategories } from "@/content/fleet";
import { getSettings } from "@/server/services/settings";
import { NewBookingForm } from "./form";

export const metadata: Metadata = { title: "Add booking" };

export default async function NewBooking() {
  const s = await getSettings();
  return (
    <>
      <Link href="/admin/inquiries/" className="crumb">← All bookings</Link>
      <div className="page-head"><div><h1>Add a booking</h1><p className="sub">For requests that came by WhatsApp, phone or email. Paste the text or fill the form by hand.</p></div></div>
      <NewBookingForm vehicles={["SUV", ...fleetCategories.map((v) => v.value)]} defaultPayment={s.defaultPayment} />
    </>
  );
}
