import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="glass rounded-[var(--radius-card)] p-10 text-center">
        <div className="text-[48px] font-semibold text-primary">404</div>
        <p className="mt-2 text-muted">Không tìm thấy trang · Page not found</p>
        <Link href="/tenants" className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-white">LoyalCore</Link>
      </div>
    </main>
  );
}
