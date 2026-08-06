-- CreateTable
CREATE TABLE "SpecialistCategory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "nameKa" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Psychologist" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "photoUrl" TEXT,
    "title" TEXT,
    "shortIntro" TEXT NOT NULL,
    "about" TEXT NOT NULL,
    "myApproach" TEXT,
    "whoIWorkWith" TEXT,
    "howSessions" TEXT,
    "introVideoUrl" TEXT,
    "education" TEXT,
    "specialties" TEXT NOT NULL DEFAULT '[]',
    "languages" TEXT NOT NULL DEFAULT '[]',
    "approaches" TEXT NOT NULL DEFAULT '[]',
    "gender" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'PSYCHOLOGIST',
    "specialization" TEXT,
    "serviceTags" TEXT NOT NULL DEFAULT '[]',
    "sessionMode" TEXT NOT NULL DEFAULT 'ONLINE',
    "yearsExperience" INTEGER NOT NULL DEFAULT 0,
    "sessionPrice" INTEGER NOT NULL DEFAULT 0,
    "sessionLength" INTEGER NOT NULL DEFAULT 50,
    "rating" REAL NOT NULL DEFAULT 0,
    "reviewsCount" INTEGER NOT NULL DEFAULT 0,
    "onlineOnly" BOOLEAN NOT NULL DEFAULT true,
    "isProfileComplete" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Psychologist_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Psychologist" ("about", "approaches", "createdAt", "education", "gender", "howSessions", "id", "introVideoUrl", "isProfileComplete", "languages", "myApproach", "onlineOnly", "photoUrl", "rating", "reviewsCount", "sessionLength", "sessionMode", "sessionPrice", "shortIntro", "specialties", "title", "updatedAt", "userId", "whoIWorkWith", "yearsExperience") SELECT "about", "approaches", "createdAt", "education", "gender", "howSessions", "id", "introVideoUrl", "isProfileComplete", "languages", "myApproach", "onlineOnly", "photoUrl", "rating", "reviewsCount", "sessionLength", "sessionMode", "sessionPrice", "shortIntro", "specialties", "title", "updatedAt", "userId", "whoIWorkWith", "yearsExperience" FROM "Psychologist";
DROP TABLE "Psychologist";
ALTER TABLE "new_Psychologist" RENAME TO "Psychologist";
CREATE UNIQUE INDEX "Psychologist_userId_key" ON "Psychologist"("userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "SpecialistCategory_key_key" ON "SpecialistCategory"("key");
