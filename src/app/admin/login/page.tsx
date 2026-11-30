import { redirect } from "next/navigation";
import { getAdmin } from "@/server/auth/session";
import { authConfigured } from "@/server/auth/supabase";
import { LoginForm } from "./form";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin/dashboard");
  return (
    <main className="login">
      <h1 style={{ marginBottom: 16 }}>RideSaudi CRM</h1>
      {authConfigured() ? (
        <LoginForm />
      ) : (
        <p role="alert">CRM sign-in is not configured on this deployment. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel (Production and Preview), then redeploy. Website enquiries are still saved to the database and emailed.</p>
      )}
    </main>
  );
}
