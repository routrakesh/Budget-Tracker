import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { db } from '@/utils/dbConfig';
import { Expenses } from '@/utils/schema';
import { Loader } from 'lucide-react';
import moment from 'moment';
import React, { useState } from 'react'
import { toast } from 'sonner';

const AddExpense = ({ budgetId, user, refreshData }) => {

    const [name, setName] = useState('');    
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);

    const addNewExpense = async () => {
        setLoading(true);
        const numericAmount = Number(amount);

        if (isNaN(numericAmount)) {
            toast.error("Amount must be a number!");
            return;
        }

        const result = await db.insert(Expenses).values({
            name: name,
            amount: numericAmount,
            budgetId: budgetId,
            createdAt: moment().format('YYYY-MM-DD / HH:mm:ss'),
        }).returning({ insertedId: Expenses.id });

        console.log("Add Expense Result:", result);

        if (result) {
            setLoading(false);
            refreshData();
            toast.success("New Expense Added");
            setName('');
            setAmount('');
        }
        setLoading(false);
    }

    return (
        <div className='p-5 border-solid border-2 border-gray-300 rounded-lg hover:border-gray-400 transition hover:shadow-md cursor-pointer'>
            <h2 className='font-bold text-lg text-indigo-700'>Add Expenses</h2>
            <div className='mt-3'>
                <h2 className='text-black font-semibold my-1'>Expense Name</h2>
                <Input 
                    placeholder="e.g. Home Decor" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                />
            </div>
            <div className='mt-3'>
                <h2 className='text-black font-semibold my-1'>Expense Amount</h2>
                <Input 
                    placeholder="e.g. 3000" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                />
            </div>
            <Button 
                disabled={!(name && amount)} 
                onClick={addNewExpense}
                className='mt-4 w-full bg-indigo-700 hover:bg-indigo-800'
            >
                {loading ? <Loader className='animate-spin'/> : "Add New Expense"}
            </Button>
        </div>
    );
}

export default AddExpense;
