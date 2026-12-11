import Link from "next/link";

export default function Forbidden() {
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="glass max-w-md rounded-[var(--radius-card)] p-10 text-center">
        <div className="text-[48px] font-semibold text-primary">403</div>
        <p className="mt-2 text-muted">
          Tài khoản của bạn không có quyền truy cập khu vực này. · Your account cannot access this area.
        </p>
        <Link href="/login" className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-white">Đăng nhập lại · Sign in again</Link>
      </div>
    </main>
  );
}
