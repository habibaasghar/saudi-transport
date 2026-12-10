import Link from "next/link";
import { logout } from "../login/actions";
import { requireAdmin } from "@/server/auth/session";
import { pulse } from "@/server/services/bookings";
import { Icon } from "../_ui/icons";
import { SideLinks } from "../_ui/nav";
import { CommandPalette, LivePulse, SearchButton, Toaster } from "../_ui/ui";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const me = await requireAdmin();
  const p = await pulse().catch(() => null);
  return (
    <div className="shell">
      <nav className="side" aria-label="Admin">
        <Link href="/admin/dashboard/" className="brand"><span className="logo"><Icon.car /></span><span>RideSaudi<small>CRM</small></span></Link>
        <Link href="/admin/inquiries/new/" className="btn add"><Icon.plus />Add booking</Link>
        <div className="links"><SideLinks /></div>
        <div className="me">
          <div className="avatar" aria-hidden>{me.name.slice(0, 1).toUpperCase()}</div>
          <div><b>{me.name}</b><small>{me.role}</small></div>
          <form action={logout}><button className="icon-btn" title="Sign out" aria-label="Sign out"><Icon.logout /></button></form>
        </div>
      </nav>
      <div className="stage">
        <header className="top-bar">
          <SearchButton />
          <LivePulse initialNew={p?.newCount ?? 0} />
        </header>
        <main className="main">{children}</main>
      </div>
      <CommandPalette />
      <Toaster />
    </div>
  );
}
