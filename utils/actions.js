"use server";

import { db } from "@/utils/dbConfig";
import { Budgets, Expenses } from "@/utils/schema";
import { revalidatePath } from "next/cache";
import { eq, getTableColumns, sql, desc } from "drizzle-orm";

/**
 * Creates a new budget in the database.
 */
export const createBudget = async ({ name, amount, icon, createdBy }) => {
    try {
        if (!name || !amount || !createdBy) {
            throw new Error("Missing required fields");
        }

        const result = await db.insert(Budgets).values({
            name: name,
            amount: amount,
            icon: icon,
            createdBy: createdBy,
        }).returning({ insertedId: Budgets.id });

        if (result) {
            revalidatePath('/dashboard/budgets');
            return { success: true, data: result[0] };
        }
    } catch (error) {
        console.error("Server Action Error (createBudget):", error);
        return { success: false, error: "Failed to create budget." };
    }
};

/**
 * Fetches the list of all budgets for a given user.
 */
export const getBudgetList = async (email) => {
    try {
        if (!email) {
            throw new Error("User email is required to fetch budgets.");
        }

        const result = await db.select({
            ...getTableColumns(Budgets),
            totalSpend: sql`sum(${Expenses.amount})`.mapWith(Number),
            totalItems: sql`count(${Expenses.id})`.mapWith(Number),
        }).from(Budgets)
        .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
        .where(eq(Budgets.createdBy, email))
        .groupBy(Budgets.id)
        .orderBy(desc(Budgets.id));

        const budgets = result.map(b => ({ ...b, totalSpend: b.totalSpend || 0 }));
        
        return { success: true, data: budgets };

    } catch (error) {
        console.error("Server Action Error (getBudgetList):", error);
        return { success: false, error: "Failed to fetch budget list." };
    }
};

/**
 * Fetches the details for a single budget by its ID for a given user.
 */
export const getBudgetInfo = async ({ budgetId, email }) => {
    try {
        if (!budgetId || !email) {
            throw new Error("Budget ID and user email are required.");
        }

        const result = await db.select({
            ...getTableColumns(Budgets),
            totalSpend: sql`sum(${Expenses.amount})`.mapWith(Number),
            totalItems: sql`count(${Expenses.id})`.mapWith(Number)
        }).from(Budgets)
            .leftJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
            .where(eq(Budgets.createdBy, email))
            .where(eq(Budgets.id, budgetId))
            .groupBy(Budgets.id);

        if (result.length === 0) {
            return { success: false, error: "Budget not found or access denied." };
        }
        
        const budget = { ...result[0], totalSpend: result[0].totalSpend || 0 };
        
        return { success: true, data: budget };

    } catch (error) {
        console.error("Server Action Error (getBudgetInfo):", error);
        return { success: false, error: "Failed to fetch budget information." };
    }
};

