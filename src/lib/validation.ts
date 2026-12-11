import { z } from "zod";
import { CURRENCIES, FEATURES, REGIONS } from "./catalog";

const featureCodes = FEATURES.map((f) => f.feature) as [string, ...string[]];

// Quy tắc giống prototype: tên ≥ 2 ký tự, mã ≥ 3 ký tự, ≥ 1 năng lực, ghế > 0, email hợp lệ
export const createTenantSchema = z.object({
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
});

export type CreateTenantInput = z.infer<typeof createTenantSchema>;
