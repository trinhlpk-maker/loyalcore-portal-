-- CreateEnum
CREATE TYPE "OrganizationType" AS ENUM ('SME', 'ENTERPRISE', 'FINANCIAL_INSTITUTION', 'AGGREGATOR', 'OTHER');

-- CreateEnum
CREATE TYPE "DataRegion" AS ENUM ('VN_HCM', 'AP_SOUTHEAST_1');

-- CreateEnum
CREATE TYPE "StructureMode" AS ENUM ('SINGLE_CLIENT', 'MULTI_CLIENT');

-- CreateEnum
CREATE TYPE "AdministrationMode" AS ENUM ('PARTNER_MANAGED', 'URBOX_MANAGED');

-- CreateEnum
CREATE TYPE "ClientPolicy" AS ENUM ('AUTO_CREATE_DEFAULT_CLIENT', 'MANUAL_CLIENT_CREATION');

-- CreateEnum
CREATE TYPE "SubscriptionType" AS ENUM ('PAID', 'TRIAL', 'INTERNAL');

-- CreateEnum
CREATE TYPE "RenewalPolicy" AS ENUM ('AUTO_RENEW', 'MANUAL_RENEW', 'CONVERT_OR_EXPIRE');

-- CreateEnum
CREATE TYPE "BillingCycle" AS ENUM ('MONTHLY', 'QUARTERLY', 'ANNUAL');

-- CreateEnum
CREATE TYPE "DelegationScope" AS ENUM ('ADMINISTER', 'READ_ONLY');

-- AlterTable
ALTER TABLE "Tenant" ADD COLUMN     "administrationMode" "AdministrationMode" NOT NULL DEFAULT 'PARTNER_MANAGED',
ADD COLUMN     "billingCycle" "BillingCycle",
ADD COLUMN     "commercialNotes" TEXT,
ADD COLUMN     "contactEmail" TEXT,
ADD COLUMN     "contactPhone" TEXT,
ADD COLUMN     "dataRegion" "DataRegion" NOT NULL DEFAULT 'VN_HCM',
ADD COLUMN     "defaultClientName" TEXT,
ADD COLUMN     "defaultClientPolicy" "ClientPolicy" NOT NULL DEFAULT 'AUTO_CREATE_DEFAULT_CLIENT',
ADD COLUMN     "defaultLocale" TEXT NOT NULL DEFAULT 'vi-VN',
ADD COLUMN     "delegateOperatorId" TEXT,
ADD COLUMN     "delegateScope" "DelegationScope",
ADD COLUMN     "delegateUntil" TIMESTAMP(3),
ADD COLUMN     "organizationType" "OrganizationType" NOT NULL DEFAULT 'SME',
ADD COLUMN     "ownerOrganization" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "renewalPolicy" "RenewalPolicy" NOT NULL DEFAULT 'AUTO_RENEW',
ADD COLUMN     "structureMode" "StructureMode" NOT NULL DEFAULT 'SINGLE_CLIENT',
ADD COLUMN     "subscriptionReference" TEXT,
ADD COLUMN     "subscriptionType" "SubscriptionType" NOT NULL DEFAULT 'TRIAL',
ADD COLUMN     "timezone" TEXT NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
ADD COLUMN     "workspaceDisplayName" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "invitedAt" TIMESTAMP(3);

-- AddForeignKey
ALTER TABLE "Tenant" ADD CONSTRAINT "Tenant_delegateOperatorId_fkey" FOREIGN KEY ("delegateOperatorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Backfill: tenant đã có → tổ chức sở hữu = tên tenant; loại đăng ký suy từ trạng thái
UPDATE "Tenant" SET "ownerOrganization" = "name" WHERE "ownerOrganization" = '';
UPDATE "Tenant" SET "subscriptionType" = 'PAID' WHERE "status" <> 'TRIAL';
