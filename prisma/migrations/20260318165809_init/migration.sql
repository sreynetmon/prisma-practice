-- CreateTable
CREATE TABLE "user_td" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "user_td_id_key" ON "user_td"("id");

-- CreateIndex
CREATE UNIQUE INDEX "user_td_email_key" ON "user_td"("email");
