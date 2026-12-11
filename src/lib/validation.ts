import { z } from "zod";
import {
  ADMIN_MODES, BILLING_CYCLES, CLIENT_POLICIES, CURRENCIES, DATA_REGIONS, DELEGATION_SCOPES, FEATURES,
  LOCALES, ORG_TYPES, REGIONS, RENEWAL_POLICIES, STRUCTURE_MODES, SUBSCRIPTION_TYPES, TIMEZONES,
} from "./catalog";

const featureCodes = FEATURES.map((f) => f.feature) as [string, ...string[]];

// Quy tắc giống prototype: tên ≥ 2 ký tự, mã ≥ 3 ký tự, ≥ 1 năng lực, ghế > 0, email hợp lệ
const optText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date");
const email = z.string().trim().toLowerCase().email("email");

export const createTenantSchema = z
  .object({
  name: z.string().trim().min(2, "name"),
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(3, "code")
    .max(40, "code")
    .regex(/^[A-Z0-9_]+$/, "codeFormat"),
  brand: z.string().trim().max(80).optional().or(z.literal("")),
  region: z.enum(REGIONS),
  currency: z.enum(CURRENCIES),
  plan: z.enum(["ESSENTIAL", "PROFESSIONAL", "ENTERPRISE", "CUSTOM"]),
  features: z.array(z.enum(featureCodes)).min(1, "ent"),
  limits: z.record(z.string(), z.coerce.number().int().min(0)).default({}),
  seats: z.coerce.number().int().min(1, "seats").max(100000),
  mfaRequired: z.boolean(),
  adminName: z.string().trim().min(2, "adminName"),
  adminEmail: z.string().trim().toLowerCase().email("adminEmail"),

  // Danh tính tenant
  ownerOrganization: z.string().trim().min(2, "ownerOrganization").max(160),
  organizationType: z.enum(ORG_TYPES),
  dataRegion: z.enum(DATA_REGIONS),
  timezone: z.enum(TIMEZONES.map((t) => t[0]) as [string, ...string[]]),
  defaultLocale: z.enum(LOCALES.map((l) => l[0]) as [string, ...string[]]),
  contactEmail: z.string().trim().toLowerCase().email("contactEmail"),
  contactPhone: optText(30),
  workspaceDisplayName: optText(80),

  // Mô hình vận hành
  structureMode: z.enum(STRUCTURE_MODES),
  administrationMode: z.enum(ADMIN_MODES),
  defaultClientPolicy: z.enum(CLIENT_POLICIES),
  defaultClientName: optText(120),

  // Đăng ký gói
  subscriptionType: z.enum(SUBSCRIPTION_TYPES, { message: "subscriptionType" }),
  effectiveAt: isoDate,
  expiresAt: isoDate.optional().or(z.literal("")),
  renewalPolicy: z.enum(RENEWAL_POLICIES),
  billingCycle: z.enum(BILLING_CYCLES).optional(),
  subscriptionReference: optText(80),
  commercialNotes: optText(1000),

  // Quản trị
  sendInvitation: z.boolean(),
  extraAdmins: z
    .array(z.object({ name: z.string().trim().min(2, "extraAdminName"), email: email }))
    .max(10)
    .default([]),
  delegateOperatorId: z.string().optional().or(z.literal("")),
  delegateScope: z.enum(DELEGATION_SCOPES).optional(),
  delegateDays: z.coerce.number().int().min(1).max(365).optional(),
})
  // Quy tắc chéo trường — giống xErr() của prototype
  .superRefine((f, ctx) => {
    if (f.subscriptionType === "TRIAL" && !f.expiresAt)
      ctx.addIssue({ code: "custom", path: ["expiresAt"], message: "trialEnd" });
    if (f.expiresAt && f.expiresAt < f.effectiveAt)
      ctx.addIssue({ code: "custom", path: ["expiresAt"], message: "endBeforeStart" });
    if (f.structureMode === "SINGLE_CLIENT" && f.defaultClientPolicy !== "AUTO_CREATE_DEFAULT_CLIENT")
      ctx.addIssue({ code: "custom", path: ["defaultClientPolicy"], message: "singleNeedsAuto" });
    if (f.administrationMode === "URBOX_MANAGED" && !f.delegateOperatorId)
      ctx.addIssue({ code: "custom", path: ["delegateOperatorId"], message: "delegateOperator" });
    const emails = [f.adminEmail, ...f.extraAdmins.map((a) => a.email)];
    if (new Set(emails).size !== emails.length)
      ctx.addIssue({ code: "custom", path: ["extraAdmins"], message: "dupAdmin" });
  });

export type CreateTenantInput = z.input<typeof createTenantSchema>;
