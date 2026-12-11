/**
 * Seed dữ liệu nền:
 *  - Luôn chạy: danh mục gói (Plan) và năng lực (FeatureDef); tài khoản Platform Admin từ biến môi trường.
 *  - SEED_DEMO=true: thêm 5 tenant mẫu theo prototype (email giả @example.com — KHÔNG phải dữ liệu thật).
 */
import { PrismaClient, type SubscriptionStatus, type TenantStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import { FEATURES, PLANS, planDefaultFeatures, type FeatureCode, type PlanCode } from "../src/lib/catalog";

const db = new PrismaClient();

async function main() {
  for (const [i, p] of PLANS.entries()) {
    await db.plan.upsert({
      where: { code: p.code },
      update: { name: p.name, tagline: p.tagline, taglineVi: p.taglineVi, priceUsd: p.priceUsd, defaultSeat: p.defaultSeat, sortOrder: i },
      create: { code: p.code, name: p.name, tagline: p.tagline, taglineVi: p.taglineVi, priceUsd: p.priceUsd, defaultSeat: p.defaultSeat, sortOrder: i },
    });
  }
  for (const [i, f] of FEATURES.entries()) {
    const data = { module: f.module, limitLabel: f.limitLabel ?? null, defaultLimit: f.defaultLimit != null ? BigInt(f.defaultLimit) : null, sortOrder: i };
    await db.featureDef.upsert({ where: { feature: f.feature }, update: data, create: { feature: f.feature, ...data } });
  }
  console.log(`✓ ${PLANS.length} plans, ${FEATURES.length} features`);

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    if (adminPassword.length < 12) throw new Error("SEED_ADMIN_PASSWORD phải có ít nhất 12 ký tự");
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await db.user.upsert({
      where: { email: adminEmail },
      update: { passwordHash, status: "ACTIVE", role: "PLATFORM_ADMIN" },
      create: { email: adminEmail, name: process.env.SEED_ADMIN_NAME || "Platform Admin", passwordHash, role: "PLATFORM_ADMIN", status: "ACTIVE" },
    });
    console.log(`✓ platform admin ${adminEmail}`);
  } else {
    console.log("· bỏ qua tạo admin (thiếu SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD)");
  }

  if (process.env.SEED_DEMO === "true") await seedDemo();
}

type Demo = {
  code: string; name: string; plan: PlanCode; status: TenantStatus; sub: SubscriptionStatus; region: string;
  seats: [number, number]; clients: [number, number]; mrr: number; accent: string;
  term?: [string, string]; trialEnds?: string; reason?: string; createdAt: string; off?: FeatureCode[]; on?: FeatureCode[];
  orgType: "SME" | "ENTERPRISE" | "FINANCIAL_INSTITUTION" | "AGGREGATOR" | "OTHER"; structure?: "SINGLE_CLIENT" | "MULTI_CLIENT";
};

// Theo proto-data.js của prototype LoyalCore v3
const DEMO: Demo[] = [
  { code: "ABC_BANK", name: "Bank ABC", plan: "ENTERPRISE", status: "ACTIVE", sub: "ACTIVE", region: "Asia / Ho Chi Minh", seats: [41, 50], clients: [2, 20], mrr: 12800, accent: "#c0392b", term: ["2027-01-01", "2027-12-31"], createdAt: "2026-03-12", orgType: "FINANCIAL_INSTITUTION", structure: "MULTI_CLIENT" },
  { code: "TENANT_TCB", name: "Techcombank", plan: "ENTERPRISE", status: "ACTIVE", sub: "ACTIVE", region: "Asia / Ho Chi Minh", seats: [34, 50], clients: [1, 20], mrr: 12000, accent: "#c0341c", term: ["2027-01-01", "2027-12-31"], createdAt: "2025-01-08", orgType: "FINANCIAL_INSTITUTION", structure: "MULTI_CLIENT" },
  { code: "TENANT_VISA", name: "Visa Vietnam", plan: "PROFESSIONAL", status: "ACTIVE", sub: "ACTIVE", region: "Asia / Singapore", seats: [22, 25], clients: [1, 3], mrr: 4500, accent: "#1a1f71", term: ["2027-03-15", "2028-03-14"], createdAt: "2025-05-21", on: ["DATA_PLATFORM", "EVENT_STREAM", "DECISION_PLATFORM", "CUSTOMER_VALUE"], orgType: "ENTERPRISE" },
  { code: "TENANT_VNA", name: "Vietnam Airlines", plan: "ESSENTIAL", status: "TRIAL", sub: "TRIALING", region: "Asia / Ho Chi Minh", seats: [6, 10], clients: [1, 1], mrr: 0, accent: "#0d6b4f", trialEnds: "2026-12-20", createdAt: "2025-09-03", on: ["DATA_PLATFORM", "CUSTOMER_VALUE"], orgType: "ENTERPRISE" },
  { code: "TENANT_MC", name: "Mastercard", plan: "PROFESSIONAL", status: "SUSPENDED", sub: "PAST_DUE", region: "Asia / Singapore", seats: [18, 25], clients: [0, 3], mrr: 4500, accent: "#eb001b", reason: "Quá hạn thanh toán · Payment overdue", createdAt: "2026-02-17", on: ["ANALYTICS_PRO", "DATA_PLATFORM", "EVENT_STREAM", "DECISION_PLATFORM", "CUSTOMER_VALUE"], orgType: "ENTERPRISE" },
];

async function seedDemo() {
  for (const d of DEMO) {
    const on = new Set<FeatureCode>([...planDefaultFeatures(d.plan), ...(d.on ?? [])]);
    const slug = d.code.toLowerCase().replace(/^tenant_/, "");
    await db.tenant.upsert({
      where: { code: d.code },
      update: {},
      create: {
        code: d.code, name: d.name, planCode: d.plan, status: d.status, subscriptionStatus: d.sub, region: d.region,
        seatsUsed: d.seats[0], seatsCap: d.seats[1], clientsUsed: d.clients[0], clientsCap: d.clients[1], mrrUsd: d.mrr, accent: d.accent,
        termStart: d.term ? new Date(d.term[0]) : null, termEnd: d.term ? new Date(d.term[1]) : null,
        trialEndsAt: d.trialEnds ? new Date(d.trialEnds) : null, statusReason: d.reason ?? null,
        createdAt: new Date(d.createdAt), activatedAt: new Date(d.createdAt),
        ownerOrganization: d.name, organizationType: d.orgType,
        dataRegion: d.region === "Asia / Singapore" ? "AP_SOUTHEAST_1" : "VN_HCM",
        timezone: d.region === "Asia / Singapore" ? "Asia/Singapore" : "Asia/Ho_Chi_Minh",
        contactEmail: `contact@${slug}.example.com`,
        structureMode: d.structure ?? "SINGLE_CLIENT",
        defaultClientPolicy: (d.structure ?? "SINGLE_CLIENT") === "SINGLE_CLIENT" ? "AUTO_CREATE_DEFAULT_CLIENT" : "MANUAL_CLIENT_CREATION",
        subscriptionType: d.status === "TRIAL" ? "TRIAL" : "PAID",
        billingCycle: d.status === "TRIAL" ? null : "ANNUAL",
        entitlements: {
          create: FEATURES.map((f) => ({
            feature: f.feature,
            enabled: on.has(f.feature),
            limit: on.has(f.feature) && f.defaultLimit ? BigInt(f.defaultLimit) : null,
          })),
        },
        users: { create: { email: `admin@${slug}.example.com`, name: `${d.name} Admin`, role: "TENANT_ADMIN", status: "ACTIVE" } },
        auditLogs: { create: { actorEmail: "seed", action: "tenant.create", entityType: "Tenant", entityId: d.code, data: { demo: true } } },
      },
    });
  }
  console.log(`✓ ${DEMO.length} demo tenants`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
