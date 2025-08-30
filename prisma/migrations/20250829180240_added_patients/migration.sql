-- CreateTable
CREATE TABLE "public"."patients" (
    "id" SERIAL NOT NULL,
    "full_name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "phone_number" INTEGER NOT NULL,

    CONSTRAINT "patients_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "patients_phone_number_key" ON "public"."patients"("phone_number");
