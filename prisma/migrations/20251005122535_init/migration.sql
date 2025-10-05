/*
  Warnings:

  - The primary key for the `VisitRequest` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "public"."VisitRequest" DROP CONSTRAINT "VisitRequest_pkey",
ADD CONSTRAINT "VisitRequest_pkey" PRIMARY KEY ("propertyId", "userId", "visitedDate");
