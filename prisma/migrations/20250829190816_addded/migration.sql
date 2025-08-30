/*
  Warnings:

  - The values [MANAGER,GUARD,OTHER] on the enum `Roles` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."Roles_new" AS ENUM ('Doctor', 'NURSE', 'SUPPORT');
ALTER TABLE "public"."workers" ALTER COLUMN "role" TYPE "public"."Roles_new" USING ("role"::text::"public"."Roles_new");
ALTER TYPE "public"."Roles" RENAME TO "Roles_old";
ALTER TYPE "public"."Roles_new" RENAME TO "Roles";
DROP TYPE "public"."Roles_old";
COMMIT;
