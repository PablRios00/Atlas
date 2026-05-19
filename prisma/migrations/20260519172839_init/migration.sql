-- CreateTable
CREATE TABLE "HistoryCache" (
    "id" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "year" INTEGER NOT NULL,
    "locationName" TEXT NOT NULL,
    "narration" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HistoryCache_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SharedMoment" (
    "id" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "year" INTEGER NOT NULL,
    "locationName" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SharedMoment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HistoryCache_year_idx" ON "HistoryCache"("year");

-- CreateIndex
CREATE UNIQUE INDEX "HistoryCache_lat_lng_year_key" ON "HistoryCache"("lat", "lng", "year");

-- CreateIndex
CREATE UNIQUE INDEX "SharedMoment_slug_key" ON "SharedMoment"("slug");

-- CreateIndex
CREATE INDEX "SharedMoment_year_idx" ON "SharedMoment"("year");
