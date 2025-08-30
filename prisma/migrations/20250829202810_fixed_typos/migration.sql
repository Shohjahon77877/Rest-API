/*
  Warnings:

  - You are about to drop the column `patientsId` on the `appointments` table. All the data in the column will be lost.
  - You are about to drop the column `workersId` on the `appointments` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."appointments" DROP CONSTRAINT "appointments_patientsId_fkey";

-- DropForeignKey
ALTER TABLE "public"."appointments" DROP CONSTRAINT "appointments_workersId_fkey";

-- AlterTable
ALTER TABLE "public"."appointments" DROP COLUMN "patientsId",
DROP COLUMN "workersId",
ADD COLUMN     "patientId" INTEGER,
ADD COLUMN     "workerId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."appointments" ADD CONSTRAINT "appointments_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "public"."patients"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."appointments" ADD CONSTRAINT "appointments_workerId_fkey" FOREIGN KEY ("workerId") REFERENCES "public"."workers"("id") ON DELETE SET NULL ON UPDATE CASCADE;
