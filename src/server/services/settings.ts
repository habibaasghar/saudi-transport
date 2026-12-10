import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "../db/client";
import { crmSettingsInput, DEFAULT_SETTINGS, type CrmSettings } from "@/lib/crm-settings";

const KEY = "crm";

/** Settings merged over the defaults; a bad or missing row never breaks the CRM. */
export async function getSettings(): Promise<CrmSettings> {
  try {
    const [row] = await db().select().from(schema.systemSettings).where(eq(schema.systemSettings.key, KEY)).limit(1);
    const merged = crmSettingsInput.safeParse({ ...DEFAULT_SETTINGS, ...((row?.value as object | undefined) ?? {}) });
    return merged.success ? merged.data : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(s: CrmSettings, actor: { id: string; email: string }) {
  await db().transaction(async (tx) => {
    await tx.insert(schema.systemSettings).values({ key: KEY, value: s })
      .onConflictDoUpdate({ target: schema.systemSettings.key, set: { value: s, updatedAt: new Date() } });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "settings.update", entity: "settings", entityId: KEY, after: s });
  });
}
