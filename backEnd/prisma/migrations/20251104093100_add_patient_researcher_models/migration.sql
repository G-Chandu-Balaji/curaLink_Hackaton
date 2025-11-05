/*
  Warnings:

  - The `interests` column on the `Patient` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `interests` column on the `Researcher` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `updatedAt` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Researcher` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "bio" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
DROP COLUMN "interests",
ADD COLUMN     "interests" TEXT[];

-- AlterTable
ALTER TABLE "Researcher" ADD COLUMN     "bio" TEXT,
ADD COLUMN     "credentials" TEXT,
ADD COLUMN     "institution" TEXT,
ADD COLUMN     "orcid" TEXT,
ADD COLUMN     "researchGateProfile" TEXT,
ADD COLUMN     "specialties" TEXT[],
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
DROP COLUMN "interests",
ADD COLUMN     "interests" TEXT[];
