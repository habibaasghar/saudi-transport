import { redirect } from "next/navigation";

/** /admin has no page of its own: send staff to the dashboard (which redirects to login when signed out). */
export default function AdminIndex() {
  redirect("/admin/dashboard");
}
