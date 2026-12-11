# LoyalCore Portal

Portal quản trị **SaaS Control Plane** của nền tảng UrBox LoyalCore, xây từ prototype *LoyalCore Platform v3*.

## Phạm vi hiện tại (Phase 0 + một phần Phase 1)

| Khu vực | Trạng thái |
|---|---|
| Đăng nhập (email + mật khẩu, phiên 8 giờ), phân quyền `PLATFORM_ADMIN` / `TENANT_ADMIN` | ✅ |
| **Tenant**: danh sách, tìm kiếm, lọc theo trạng thái | ✅ |
| **Tạo tenant**: 6 bước (Tenant → Gói → Quyền → Hạn mức → Quản trị → Kích hoạt), kiểm trùng mã trên server | ✅ |
| **Chi tiết tenant**: tổng quan, quyền & hạn mức (bật/tắt), người dùng, nhật ký kiểm toán | ✅ |
| Tạm ngưng (bắt buộc lý do) / kích hoạt lại tenant | ✅ |
| **Control Tower**: KPI, danh sách cần xử lý, hoạt động gần đây | ✅ |
| **Gói & Danh mục**: giá gói, ma trận năng lực mặc định | ✅ |
| Song ngữ VI / EN, font Be Vietnam Pro, theme glass tím của LoyalCore | ✅ |
| Nhật ký kiểm toán cho mọi thao tác ghi | ✅ |
| Client Management, Billing, Reward Hub, Co-funding, Integration Hub, Analytics… | ⏳ Phase 2: đang hiển thị trang "Sắp có" |

## Stack

Next.js 15 (App Router, Server Actions) · TypeScript · Tailwind CSS v4 · PostgreSQL + Prisma 6 · Auth.js v5 · Zod

```
prisma/              schema, migrations, seed
src/app/(app)/       các trang cần đăng nhập (tenants, control-tower, plans, …)
src/app/actions/     server actions: mọi thao tác ghi đều kiểm quyền và ghi audit log
src/lib/catalog.ts   danh mục gói và năng lực (nguồn: prototype)
src/auth.ts          cấu hình đăng nhập
```

## Chạy local

Yêu cầu: Node 22, PostgreSQL 14+.

```bash
cp .env.example .env        # điền DATABASE_URL, AUTH_SECRET, SEED_ADMIN_*
npm install
npx prisma migrate deploy
npm run db:seed             # tạo gói, năng lực và tài khoản admin (SEED_DEMO=true để thêm tenant mẫu)
npm run dev                 # http://localhost:3000
```

## Deploy lên Vercel

1. **Database:** tạo một PostgreSQL (Neon, Supabase hoặc Vercel Postgres). Lấy 2 chuỗi kết nối: *pooled* → `DATABASE_URL`, *direct* → `DIRECT_URL`.
   > ⚠️ Xem mục **Lưu ý pháp lý** bên dưới trước khi chọn region.
2. **Vercel:** *Add New → Project → Import* repo này. Framework được tự nhận là Next.js.
3. **Environment Variables** (Production + Preview): `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET` (tạo bằng `openssl rand -base64 32`).
4. **Deploy.** Script `vercel-build` tự chạy `prisma migrate deploy` trước khi build.
5. **Tạo admin đầu tiên** (chạy một lần từ máy có quyền truy cập DB production):
   ```bash
   DATABASE_URL=... DIRECT_URL=... SEED_ADMIN_EMAIL=... SEED_ADMIN_PASSWORD=... npm run db:seed
   ```
   Không bật `SEED_DEMO` trên production.

## ⚠️ Lưu ý pháp lý & bảo mật (chặn trước khi dùng dữ liệu thật)

- **Decree 13/2023/ND-CP:** nếu database đặt ngoài Việt Nam và có dữ liệu cá nhân (email, họ tên quản trị viên tenant, sau này là dữ liệu khách hàng cuối) thì phải lập hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài. **Legal cần chốt region của DB** trước khi nạp dữ liệu thật của ngân hàng.
- **Hợp đồng enterprise:** kiểm tra điều khoản data residency với từng tenant (ngân hàng, card scheme).
- **Trước khi go-live:** security review, bật MFA thật cho Platform Admin (hiện chỉ có cờ `mfaRequired` trên tenant, chưa enforce), rate-limit đăng nhập, quy trình backup/restore, và gửi email mời quản trị viên tenant (đang là TODO).

## Việc tiếp theo đề xuất

1. Gửi email mời và luồng đặt mật khẩu cho Tenant Admin.
2. MFA (TOTP) cho Platform Admin; rate-limit đăng nhập.
3. Client Management (Onboard client theo tenant) theo prototype `client-management-v3`.
4. Test tự động (Playwright) cho luồng tạo tenant, chạy trong CI.
