-- CreateEnum
CREATE TYPE "public"."Roles" AS ENUM ('Doctor', 'MANAGER', 'SUPPORT', 'GUARD', 'OTHER');

-- CreateTable
CREATE TABLE "public"."workers" (
    "id" SERIAL NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "public"."Roles" NOT NULL,
    "hospitalId" INTEGER,

    CONSTRAINT "workers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "workers_email_key" ON "public"."workers"("email");

-- AddForeignKey
ALTER TABLE "public"."workers" ADD CONSTRAINT "workers_hospitalId_fkey" FOREIGN KEY ("hospitalId") REFERENCES "public"."hospital"("id") ON DELETE SET NULL ON UPDATE CASCADE;
