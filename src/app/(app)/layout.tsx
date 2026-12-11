import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { getLang } from "@/lib/i18n";
import { requireUser } from "@/lib/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [user, lang] = await Promise.all([requireUser(), getLang()]);
  return (
    <div className="mx-auto max-w-[1600px] px-6 py-5">
      <Topbar lang={lang} user={user} />
      <div className="mt-6 grid grid-cols-[248px_minmax(0,1fr)] gap-6">
        <aside className="sticky top-5 self-start">
          <Sidebar lang={lang} />
        </aside>
        <main className="min-w-0 space-y-6 pb-12">{children}</main>
      </div>
    </div>
  );
}
