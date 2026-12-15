-- CreateTable
CREATE TABLE "ClicWhatsapp" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "path" TEXT NOT NULL,
    "visitorId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "dispositivo" TEXT NOT NULL,

    CONSTRAINT "ClicWhatsapp_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ClicWhatsapp_createdAt_idx" ON "ClicWhatsapp"("createdAt");

-- CreateIndex
CREATE INDEX "ClicWhatsapp_path_createdAt_idx" ON "ClicWhatsapp"("path", "createdAt");
