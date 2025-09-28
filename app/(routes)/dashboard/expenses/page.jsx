"use client";
import React, { useEffect, useState } from "react";
import { db } from "@/utils/dbConfig";
import { Budgets, Expenses } from "@/utils/schema";
import { eq } from "drizzle-orm";
import { useUser } from "@clerk/nextjs";
import ExpenseListTable from "./_components/ExpenseListTable";
import { Receipt } from "lucide-react";

const ExpensesPage = () => {
  const { user } = useUser();
  const [expensesList, setExpensesList] = useState([]);

  useEffect(() => {
    if (user) {
      getAllExpenses();
    }
  }, [user]);

  const getAllExpenses = async () => {
    const result = await db
      .select({
        id: Expenses.id,
        name: Expenses.name,
        amount: Expenses.amount,
        createdAt: Expenses.createdAt,
      })
      .from(Budgets)
      .rightJoin(Expenses, eq(Budgets.id, Expenses.budgetId))
      .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress));

    setExpensesList(result);
  };

  return (
    <div className="p-7">
      <div className="flex items-center gap-3 mb-6">
        <Receipt className="h-10 w-10 p-2 rounded-full bg-indigo-600 text-white" />
        <div>
          <h2 className="text-2xl font-bold">Your Expenses</h2>
          <p className="text-gray-600">
            Track and manage every rupee you spend 📝
          </p>
        </div>
      </div>
      <div className="border-2 border-gray-200 rounded-lg shadow-sm bg-white p-5 hover:shadow-md transition">
        <h3 className="font-semibold text-lg text-indigo-700 mb-4">
          Expense List
        </h3>
        <ExpenseListTable
          expenseList={expensesList}
          refreshData={getAllExpenses}
        />
      </div>
    </div>
  );
};

export default ExpensesPage;
