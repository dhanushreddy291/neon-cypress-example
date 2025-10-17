import { pgTable, text, bigint, boolean, timestamp } from 'drizzle-orm/pg-core';

export const todos = pgTable('todos', {
    id: bigint('id', { mode: 'bigint' }).primaryKey().generatedByDefaultAsIdentity(),
    task: text('task').notNull(),
    isComplete: boolean('is_complete').notNull().default(false),
    createdAt: timestamp('created_at').notNull().defaultNow(),
});

export type Todo = typeof todos.$inferSelect;