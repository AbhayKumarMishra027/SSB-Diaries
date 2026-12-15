BEGIN;

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "service_branch" AS ENUM ('ARMY', 'NAVY', 'AIR_FORCE');

-- CreateTable
CREATE TABLE "academies" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "short_name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "services" "service_branch"[] NOT NULL,
    "established_year" INTEGER,
    "short_description" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "history" TEXT NOT NULL,
    "training_overview" TEXT NOT NULL,
    "official_url" TEXT,
    "is_published" BOOLEAN NOT NULL DEFAULT false,
    "display_order" INTEGER NOT NULL,
    "last_verified_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "academies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academy_media" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "academy_id" UUID NOT NULL,
    "asset_path" TEXT NOT NULL,
    "alt_text" TEXT NOT NULL,
    "caption" TEXT,
    "source_url" TEXT NOT NULL,
    "attribution" TEXT NOT NULL,
    "license" TEXT NOT NULL,
    "license_url" TEXT,
    "display_order" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "academy_media_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "academy_sources" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "academy_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "publisher" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "supported_fields" TEXT[] NOT NULL,
    "last_verified_at" TIMESTAMPTZ(3) NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "academy_sources_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "academies_slug_key" ON "academies"("slug");

-- CreateIndex
CREATE INDEX "academies_is_published_display_order_id_idx" ON "academies"("is_published", "display_order", "id");

-- CreateIndex
CREATE INDEX "academies_services_idx" ON "academies" USING GIN ("services");

-- CreateIndex
CREATE INDEX "academy_media_academy_id_display_order_idx" ON "academy_media"("academy_id", "display_order");

-- CreateIndex
CREATE INDEX "academy_sources_academy_id_idx" ON "academy_sources"("academy_id");

-- AddForeignKey
ALTER TABLE "academy_media" ADD CONSTRAINT "academy_media_academy_id_fkey" FOREIGN KEY ("academy_id") REFERENCES "academies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "academy_sources" ADD CONSTRAINT "academy_sources_academy_id_fkey" FOREIGN KEY ("academy_id") REFERENCES "academies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

COMMIT;
