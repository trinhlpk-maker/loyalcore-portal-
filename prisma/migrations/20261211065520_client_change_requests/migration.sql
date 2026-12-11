-- CreateEnum
CREATE TYPE "ChangeRequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ClientChangeSection" AS ENUM ('PROFILE', 'LEGAL', 'CONTRACTS', 'CONTACTS', 'FINANCE', 'CAPABILITIES', 'ADMINS');

-- CreateTable
CREATE TABLE "ClientChangeRequest" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "section" "ClientChangeSection" NOT NULL,
    "status" "ChangeRequestStatus" NOT NULL DEFAULT 'PENDING',
    "before" JSONB NOT NULL,
    "after" JSONB NOT NULL,
    "reason" TEXT NOT NULL,
    "requestedByEmail" TEXT NOT NULL,
    "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedByEmail" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "reviewNote" TEXT,

    CONSTRAINT "ClientChangeRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ClientChangeRequest_clientId_status_idx" ON "ClientChangeRequest"("clientId", "status");

-- CreateIndex
CREATE INDEX "ClientChangeRequest_status_requestedAt_idx" ON "ClientChangeRequest"("status", "requestedAt");

-- AddForeignKey
ALTER TABLE "ClientChangeRequest" ADD CONSTRAINT "ClientChangeRequest_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE CASCADE ON UPDATE CASCADE;
