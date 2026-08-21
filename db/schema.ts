import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const testResults = sqliteTable(
  "test_results",
  {
    id: text("id").primaryKey(),
    myType: text("my_type").notNull(),
    idealType: text("ideal_type").notNull(),
    answers: text("answers").notNull(),
    axes: text("axes").notNull(),
    createdAt: integer("created_at").notNull(),
  },
  (table) => [
    index("test_results_created_at_idx").on(table.createdAt),
    index("test_results_pair_idx").on(table.myType, table.idealType),
  ],
);
