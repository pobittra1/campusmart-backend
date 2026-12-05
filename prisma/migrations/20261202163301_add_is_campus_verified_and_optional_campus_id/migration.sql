-- DropForeignKey
ALTER TABLE "user" DROP CONSTRAINT "user_campusId_fkey";

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "isCampusVerified" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "campusId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_campusId_fkey" FOREIGN KEY ("campusId") REFERENCES "campuses"("id") ON DELETE SET NULL ON UPDATE CASCADE;
