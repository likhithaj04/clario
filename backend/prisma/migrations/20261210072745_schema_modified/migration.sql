/*
  Warnings:

  - Changed the type of `fileSize` on the `DataSet` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "DataSet" DROP COLUMN "fileSize",
ADD COLUMN     "fileSize" BIGINT NOT NULL;
