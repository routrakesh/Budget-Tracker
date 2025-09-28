"use client";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { db } from "@/utils/dbConfig";
import { Budgets, Expenses } from "@/utils/schema";
import { eq } from "drizzle-orm";
import { FileDown, Wallet } from "lucide-react";
import ExpenseListTable from "../expenses/_components/ExpenseListTable";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const DownloadPage = () => {
  const { user } = useUser();
  const [budgetList, setBudgetList] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [expensesList, setExpensesList] = useState([]);

  useEffect(() => {
    if (user) getBudgets();
  }, [user]);

  const getBudgets = async () => {
    const result = await db
      .select()
      .from(Budgets)
      .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress));
    setBudgetList(result);
  };

  const getExpensesForBudget = async (budgetId) => {
    const result = await db
      .select({
        id: Expenses.id,
        name: Expenses.name,
        amount: Expenses.amount,
        createdAt: Expenses.createdAt,
      })
      .from(Expenses)
      .where(eq(Expenses.budgetId, budgetId));
    setExpensesList(result);
  };

  const handleBudgetChange = (e) => {
    const budgetId = e.target.value;
    setSelectedBudget(budgetId);
    if (budgetId) getExpensesForBudget(budgetId);
    else setExpensesList([]);
  };

  const exportToExcel = () => {
    if (!expensesList.length) return;
    const worksheet = XLSX.utils.json_to_sheet(expensesList);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");
    XLSX.writeFile(workbook, "expenses.xlsx");
  };

  const exportToPDF = () => {
    if (!expensesList.length) return;
    const doc = new jsPDF();
    doc.text("Budget Expenses Report", 14, 16);

    autoTable(doc, {
      head: [["Name", "Amount", "Date"]],
      body: expensesList.map((exp) => [
        exp.name || "N/A",
        exp.amount || 0,
        exp.createdAt ? new Date(exp.createdAt).toLocaleDateString() : "N/A",
      ]),
      startY: 20,
    });

    doc.save("expenses.pdf");
  };

  return (
    <div className="p-7">
      <div className="flex items-center gap-3 mb-6">
        <Wallet className="h-10 w-10 p-2 rounded-full bg-indigo-600 text-white" />
        <div>
          <h2 className="text-2xl font-bold">Download Reports</h2>
          <p className="text-gray-600">
            Select a budget to view expenses and export reports 📊
          </p>
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Choose Budget</label>
        <select
          value={selectedBudget}
          onChange={handleBudgetChange}
          className="w-full md:w-1/3 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        >
          <option value="">-- Select Budget --</option>
          {budgetList.map((budget) => (
            <option key={budget.id} value={budget.id}>
              {budget.name} (₹{budget.amount})
            </option>
          ))}
        </select>
      </div>
      {selectedBudget && expensesList.length > 0 && (
        <div className="border-2 border-gray-200 rounded-lg shadow-sm bg-white p-5 mb-5">
          <h3 className="font-semibold text-lg text-indigo-700 mb-4">
            Expenses for this Budget
          </h3>
          <ExpenseListTable
            expenseList={expensesList}
            refreshData={() => getExpensesForBudget(selectedBudget)}
          />
        </div>
      )}
      {selectedBudget && expensesList.length > 0 && (
        <div className="flex gap-4">
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <FileDown className="h-5 w-5" /> Export Excel
          </button>
          <button
            onClick={exportToPDF}
            className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <FileDown className="h-5 w-5" /> Export PDF
          </button>
        </div>
      )}
      {selectedBudget && expensesList.length === 0 && (
        <p className="text-gray-500 mt-4">No expenses found for this budget.</p>
      )}
    </div>
  );
};

export default DownloadPage;
