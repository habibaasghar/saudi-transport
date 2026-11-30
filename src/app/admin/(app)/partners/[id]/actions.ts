"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/server/auth/session";
import { addPartnerNote, deletePartner, logPartnerContact, setDocumentStatus, setPartnerCheck, setPartnerStatus } from "@/server/services/partners";
import { CHECKS, PARTNER_STATUSES } from "@/lib/partner";
import { sendPartnerApprovedEvent } from "@/server/analytics";

/** Every action authorises on its own: server actions are public POST endpoints. */
export type ActionState = { ok?: string; error?: string };

const uuid = z.string().uuid();
const path = (id: string) => `/admin/partners/${id}/`;

export async function changePartnerStatus(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  const status = z.enum(PARTNER_STATUSES).safeParse(form.get("status"));
  const reason = z.string().trim().max(300).safeParse(form.get("reason") ?? "");
  if (!id.success || !status.success || !reason.success) return { error: "Choose a valid status." };
  try {
    const r = await setPartnerStatus(id.data, status.data, me, reason.data || undefined);
    if (!r.ok) return { error: r.error };
  } catch {
    return { error: "Could not update the status." };
  }
  if (status.data === "approved") await sendPartnerApprovedEvent(String(form.get("category") || "")).catch(() => undefined);
  revalidatePath(path(id.data));
  return { ok: "Status updated." };
}

export async function toggleCheck(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  const check = z.enum(CHECKS).safeParse(form.get("check"));
  if (!id.success || !check.success) return { error: "Invalid request." };
  await setPartnerCheck(id.data, check.data, form.get("on") === "1", me);
  revalidatePath(path(id.data));
  return { ok: "Saved." };
}

export async function savePartnerNote(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  const body = z.string().trim().min(1).max(4000).safeParse(form.get("body"));
  if (!id.success || !body.success) return { error: "Write a note first (max 4000 characters)." };
  await addPartnerNote(id.data, body.data, me);
  revalidatePath(path(id.data));
  return { ok: "Note saved." };
}

export async function logWhatsApp(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return { error: "Invalid request." };
  await logPartnerContact(id.data, me);
  revalidatePath(path(id.data));
  return { ok: "Logged. Continue in the WhatsApp tab that opened." };
}

export async function reviewDocument(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const doc = uuid.safeParse(form.get("doc"));
  const status = z.enum(["accepted", "rejected", "pending"]).safeParse(form.get("status"));
  if (!doc.success || !status.success) return { error: "Invalid request." };
  const partnerId = await setDocumentStatus(doc.data, status.data, me);
  if (partnerId) revalidatePath(path(partnerId));
  return { ok: `Marked ${status.data}.` };
}

/** Owner only, typed confirmation: for test records and deletion requests. */
export async function removePartner(_: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin("owner");
  const id = uuid.safeParse(form.get("id"));
  if (!id.success) return { error: "Invalid request." };
  if (String(form.get("confirm") || "").trim() !== String(form.get("reference") || "")) return { error: "Type the reference exactly to confirm." };
  await deletePartner(id.data, me);
  redirect("/admin/partners/");
}
