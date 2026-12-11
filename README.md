# LoyalCore Portal

Portal quản trị **SaaS Control Plane** của nền tảng UrBox LoyalCore, xây từ prototype *LoyalCore Platform v3*.

## Phạm vi hiện tại (Phase 0 + Phase 1: Tenant & Client)

| Khu vực | Trạng thái |
|---|---|
| Đăng nhập (email + mật khẩu, phiên 8 giờ), phân quyền `PLATFORM_ADMIN` / `TENANT_ADMIN` | ✅ |
| **Tenant**: danh sách, tìm kiếm, lọc theo trạng thái | ✅ |
| **Tạo tenant**: 6 bước (Tenant → Gói → Quyền → Hạn mức → Quản trị → Kích hoạt), kiểm trùng mã trên server | ✅ |
| ↳ Danh tính tenant: tổ chức sở hữu, loại tổ chức, vùng dữ liệu (VN-HCM / Singapore, có cảnh báo Nghị định 13), múi giờ, ngôn ngữ, liên hệ | ✅ |
| ↳ Mô hình vận hành: cấu trúc một/nhiều tổ chức, Partner- / LoyalCore-managed, cấp phát Default Client | ✅ |
| ↳ Đăng ký gói: loại (Trả phí / Dùng thử / Nội bộ), hiệu lực, kết thúc, gia hạn, chu kỳ thanh toán, mã tham chiếu | ✅ |
| ↳ Quản trị viên bổ sung, gửi lời mời, uỷ quyền operator LoyalCore (phạm vi + số ngày) | ✅ |
| **Chi tiết tenant**: Định danh, Mô hình vận hành & vòng đời, Đăng ký gói, quyền & hạn mức (bật/tắt), người dùng, nhật ký kiểm toán | ✅ |
| Tạm ngưng (bắt buộc lý do) / kích hoạt lại tenant | ✅ |
| **Control Tower**: KPI, danh sách cần xử lý, hoạt động gần đây | ✅ |
| **Gói & Danh mục**: giá gói, ma trận năng lực mặc định | ✅ |
| Song ngữ VI / EN, font Be Vietnam Pro, logo LoyalCore, màu brand UrBox `#842EDA` | ✅ |
| Nhật ký kiểm toán cho mọi thao tác ghi | ✅ |
| **Client Management — danh bạ**: tìm kiếm, lọc theo tenant/trạng thái, mức sẵn sàng, banner số client chờ duyệt | ✅ |
| **Onboard client**: 8 bước (Hồ sơ → Pháp lý & HĐ → Tài chính → Vận hành → Năng lực → Ví → Quản trị → Xem lại) | ✅ |
| ↳ Ngân hàng: hạng thẻ + BIN (6–8 số / dải), chỉ lưu BIN — không lưu số thẻ | ✅ |
| ↳ Chỉ cấp năng lực tenant đang có; kiểm hạn mức số client theo gói; Trả trước / Trả sau (hạn mức tín dụng) | ✅ |
| ↳ Mời Client Admin mới hoặc gán Tenant Admin sẵn có; liên hệ chính | ✅ |
| **Duyệt client (maker-checker)**: người gửi không tự duyệt; Duyệt / Trả về (lý do) / Tạm ngưng / Kích hoạt lại / Ngừng hoạt động | ✅ |
| ↳ Client bị trả về hoặc Default Client tự tạo → "Hoàn thiện onboarding" (điền sẵn dữ liệu cũ) | ✅ |
| **Chi tiết client**: Tổng quan + checklist sẵn sàng, Pháp nhân, Hợp đồng, Tài chính & chính sách ví, Năng lực & quyền, Người dùng & liên hệ, Nhật ký | ✅ |
| Tab Client trên chi tiết tenant; client chờ duyệt hiện ở Control Tower | ✅ |
| **Sửa client có duyệt** (client Hoạt động / Tạm ngưng): 7 nhóm — Hồ sơ, Pháp nhân, Hợp đồng, Liên hệ, Tài chính & ví, Năng lực & quyền, Client Admin | ✅ |
| ↳ Mỗi nhóm 1 yêu cầu chờ duyệt; xem trước diff; bắt buộc lý do; người tạo không tự duyệt, chỉ được huỷ | ✅ |
| ↳ Chặn ghi đè: khi duyệt, nếu dữ liệu đã đổi so với lúc tạo yêu cầu → báo "dữ liệu đã thay đổi"; kiểm lại quy tắc theo dữ liệu hiện tại | ✅ |
| ↳ Pháp nhân / hợp đồng không xoá (chấm dứt bằng ngày hết hạn); gỡ Client Admin = vô hiệu hoá, email không đổi | ✅ |
| Billing, Reward Hub, Co-funding, Wallet, Integration Hub, Analytics… | ⏳ Phase 2: đang hiển thị trang "Sắp có" |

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

## Khác biệt có chủ đích so với prototype

- **Font:** prototype dùng Manrope; portal dùng **Be Vietnam Pro** theo quy định thiết kế của UrBox.
- **Default Client:** khi tenant chọn "Tự tạo Default Client", hệ thống tạo client ở trạng thái **Nháp**; operator hoàn thiện hồ sơ rồi gửi duyệt.
- **Client — mô hình vận hành:** MVP chỉ mở *Client Self-Service*; *Tenant Managed* / *Hybrid* hiển thị "Sắp có".
- **Client — ví & tài liệu:** mới lưu chính sách ví (ví thật thuộc module Wallet); hợp đồng chỉ lưu tên/mã tài liệu, chưa upload file.
- **Client — năng lực:** không cấp Co-funding ở bước onboard (thuộc module Co-funding).
- **Gửi lời mời:** lựa chọn được lưu (`invitedAt`), email thật chưa gửi.
- **Luồng duyệt thay đổi tenant** ("Yêu cầu thay đổi đang chờ duyệt", "Lịch sử chỉnh sửa") chưa làm.

## Việc tiếp theo đề xuất

1. Gửi email mời và luồng đặt mật khẩu cho Tenant Admin.
2. MFA (TOTP) cho Platform Admin; rate-limit đăng nhập.
3. Vai trò duyệt chuyên trách (Finance duyệt nhóm Tài chính, Legal duyệt Pháp nhân/Hợp đồng) — hiện mọi Platform Admin khác người tạo đều duyệt được.
4. Test tự động (Playwright) cho luồng tạo tenant & onboard client, chạy trong CI.
5. Module Wallet (ví thật theo chính sách đã cấu hình khi onboard).
