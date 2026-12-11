-- CreateEnum
CREATE TYPE "ClientStatus" AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'ACTIVE', 'SUSPENDED', 'INACTIVE');

-- CreateEnum
CREATE TYPE "Industry" AS ENUM ('BANKING', 'AIRLINE', 'RETAIL', 'FNB', 'INSURANCE', 'FINTECH', 'OTHER');

-- CreateEnum
CREATE TYPE "OperatingModel" AS ENUM ('CLIENT_SELF', 'TENANT_MANAGED', 'HYBRID');

-- CreateEnum
CREATE TYPE "CampaignApproval" AS ENUM ('INHERIT', 'REQUIRED', 'NONE');

-- CreateEnum
CREATE TYPE "BillingMode" AS ENUM ('PREPAID', 'POSTPAID');

-- CreateEnum
CREATE TYPE "ClientBillingCycle" AS ENUM ('PER_FUNDING', 'MONTHLY', 'QUARTERLY');

-- CreateEnum
CREATE TYPE "SpendPolicy" AS ENUM ('PLATFORM_TENANT', 'CLIENT_CUSTOM');

-- CreateEnum
CREATE TYPE "OverspendPolicy" AS ENUM ('HARD_BLOCK', 'SOFT_WARN', 'APPROVAL');

-- CreateEnum
CREATE TYPE "ContractType" AS ENUM ('MASTER_SERVICE_AGREEMENT', 'ORDER_FORM', 'REWARD', 'CO_FUNDING');

-- CreateEnum
CREATE TYPE "ContactType" AS ENUM ('PRIMARY', 'FINANCE', 'TECHNICAL', 'SETTLEMENT');

-- AlterEnum
ALTER TYPE "UserRole" ADD VALUE 'CLIENT_ADMIN';

-- AlterTable
ALTER TABLE "AuditLog" ADD COLUMN     "clientId" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "clientId" TEXT;

-- CreateTable
CREATE TABLE "Client" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "status" "ClientStatus" NOT NULL DEFAULT 'DRAFT',
    "statusReason" TEXT,
    "industry" "Industry",
    "markets" TEXT[],
    "locales" TEXT[],
    "defaultLocale" TEXT NOT NULL DEFAULT 'vi-VN',
    "currency" TEXT NOT NULL DEFAULT 'VND',
    "timezone" TEXT NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
    "businessRoles" TEXT[],
    "productTiers" JSONB,
    "operatingModel" "OperatingModel" NOT NULL DEFAULT 'CLIENT_SELF',
    "permissions" JSONB,
    "campaignApproval" "CampaignApproval" NOT NULL DEFAULT 'REQUIRED',
    "capabilities" TEXT[],
    "billingMode" "BillingMode" NOT NULL DEFAULT 'PREPAID',
    "billingCycle" "ClientBillingCycle" NOT NULL DEFAULT 'PER_FUNDING',
    "creditLimit" BIGINT,
    "financeEffectiveAt" TIMESTAMP(3),
    "walletName" TEXT,
    "spendPolicy" "SpendPolicy" NOT NULL DEFAULT 'PLATFORM_TENANT',
    "requireAllocation" BOOLEAN NOT NULL DEFAULT true,
    "reservation" BOOLEAN NOT NULL DEFAULT true,
    "overspend" "OverspendPolicy" NOT NULL DEFAULT 'HARD_BLOCK',
    "createdByEmail" TEXT,
    "submittedByEmail" TEXT,
    "submittedAt" TIMESTAMP(3),
    "approvedByEmail" TEXT,
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalEntity" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "taxId" TEXT NOT NULL,
    "regAddress" TEXT NOT NULL,
    "billingAddress" TEXT,
    "country" TEXT NOT NULL DEFAULT 'VN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LegalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Contract" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "legalEntityId" TEXT,
    "number" TEXT NOT NULL,
    "type" "ContractType" NOT NULL,
    "effectiveFrom" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3),
    "documentName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Contract_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClientContact" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "type" "ContactType" NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,

    CONSTRAINT "ClientContact_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Client_code_key" ON "Client"("code");

-- CreateIndex
CREATE INDEX "Client_tenantId_status_idx" ON "Client"("tenantId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "Contract_clientId_number_key" ON "Contract"("clientId", "number");

-- CreateIndex
CREATE INDEX "AuditLog_clientId_createdAt_idx" ON "AuditLog"("clientId", "createdAt");

-- AddForeignKey
ALTER TABLE "Client" ADD CONSTRAINT "Client_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalEntity" ADD CONSTRAINT "LegalEntity_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contract" ADD CONSTRAINT "Contract_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contract" ADD CONSTRAINT "Contract_legalEntityId_fkey" FOREIGN KEY ("legalEntityId") REFERENCES "LegalEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClientContact" ADD CONSTRAINT "ClientContact_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE SET NULL ON UPDATE CASCADE;
