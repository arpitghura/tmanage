-- Add explicit workspace ownership to tasks while preserving existing data.
ALTER TABLE "Task"
  ADD COLUMN "dueDate" TIMESTAMP(3),
  ADD COLUMN "personalOwnerId" TEXT,
  ADD COLUMN "organizationId" TEXT;

-- Existing team tasks inherit their organization's scope. Tasks without a team
-- become personal tasks owned by their creator.
UPDATE "Task" AS task
SET "organizationId" = team."organizationId"
FROM "Team" AS team
WHERE task."teamId" = team."id";

UPDATE "Task"
SET "personalOwnerId" = "createdById"
WHERE "teamId" IS NULL;

ALTER TABLE "Task"
  ADD CONSTRAINT "Task_personalOwnerId_fkey"
    FOREIGN KEY ("personalOwnerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT "Task_organizationId_fkey"
    FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT "Task_workspace_scope_check"
    CHECK (("personalOwnerId" IS NOT NULL) <> ("organizationId" IS NOT NULL));

CREATE INDEX "Task_dueDate_idx" ON "Task"("dueDate");
CREATE INDEX "Task_personalOwnerId_idx" ON "Task"("personalOwnerId");
CREATE INDEX "Task_organizationId_idx" ON "Task"("organizationId");
CREATE INDEX "Task_organizationId_teamId_idx" ON "Task"("organizationId", "teamId");
