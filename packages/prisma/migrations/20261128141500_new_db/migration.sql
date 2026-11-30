/*
  Warnings:

  - A unique constraint covering the columns `[organizationId,email,teamId]` on the table `OrganizationInvitation` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "OrganizationInvitation_organizationId_email_teamId_key" ON "OrganizationInvitation"("organizationId", "email", "teamId");
