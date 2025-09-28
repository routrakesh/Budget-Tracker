import { db } from '@/utils/dbConfig';
import { Expenses } from '@/utils/schema';
import { eq } from 'drizzle-orm';
import { Trash } from 'lucide-react'
import React from 'react'
import { toast } from 'sonner';

const ExpenseListTable = ({ expenseList, refreshData }) => {
    const deleteExpense = async (expense) => {
        const result = await db.delete(Expenses)
            .where(eq(Expenses.id, expense.id));
        if (result) {
            refreshData();
            toast.success("Expense Deleted")
        }
    }
    return (
        <div className='mt-3'>
            <h2 className="font-bold text-lg mb-2">Latest Expenses</h2>

            <div className='grid grid-cols-4 gap-5 p-2 border-2 border-gray-300 pb-2 font-bold bg-gray-300'>
                <h2>Name</h2>
                <h2>Amount</h2>
                <h2>Date</h2>
                <h2>Action</h2>
            </div>
            <div>
                <div>
                    {Array.isArray(expenseList) && expenseList.length > 0 ? (
                        expenseList.map((expense, index) => (
                            <div
                                className="grid grid-cols-4 gap-5 p-2 pb-2 bg-gray-200 odd:bg-gray-100 border-b-2 border-gray-200"
                                key={index}
                            >
                                <h2>{expense.name}</h2>
                                <h2>{expense.amount}</h2>
                                <h2>{expense.createdAt}</h2>
                                <h2 className="pl-3">
                                    <Trash
                                        className="cursor-pointer text-indigo-700 hover:text-indigo-800"
                                        onClick={() => deleteExpense(expense)}
                                    />
                                </h2>
                            </div>
                        ))
                    ) : (
                        <p className="p-2 text-gray-500 flex justify-center mt-10">No expenses found</p>
                    )}
                </div>

            </div>
        </div>
    )
}

export default ExpenseListTable
