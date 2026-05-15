import { pgTable, text, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const exitQuestionnaireSubmissionsTable = pgTable(
  "exit_questionnaire_submissions",
  {
    id: serial("id").primaryKey(),
    variant: text("variant").notNull(),
    answers: jsonb("answers").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  }
);

export const insertExitQuestionnaireSubmissionSchema = createInsertSchema(
  exitQuestionnaireSubmissionsTable
).omit({ id: true, createdAt: true });

export type InsertExitQuestionnaireSubmission = z.infer<
  typeof insertExitQuestionnaireSubmissionSchema
>;
export type ExitQuestionnaireSubmission =
  typeof exitQuestionnaireSubmissionsTable.$inferSelect;
