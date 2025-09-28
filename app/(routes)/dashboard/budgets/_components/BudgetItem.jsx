import Link from 'next/link'
import React from 'react'

const BudgetItem = ({ budget }) => {
    return (
        <Link href={'/dashboard/expenses/' + budget?.id}>
            <div className='p-4 border-solid border-2 border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-100 transition
    hover:shadow-md cursor-pointer h-[140px]'>
                <div className='flex items-center gap-5 justify-between'>
                    <div className='flex items-center gap-5'>
                        <h2 className='text-2xl p-2'>
                            {budget?.icon}
                        </h2>
                        <div>
                            <h2 className='font-bold'>{budget?.name}</h2>
                            <h2 className='text-sm text-gray-500'>{budget?.tableItems} Item</h2>
                        </div>
                    </div>
                    <h2 className='font-bold text-indigo-600 text-lg'>₹ {budget?.amount}</h2>
                </div>

                <div className='mt-4'>
                    <div className='flex items-center justify-between mb-2'>
                        <h2 className='text-xs text-gray-500 '>₹ {budget?.totalSpend ? budget?.totalSpend : 0} Spend</h2>
                        <h2 className='text-xs text-gray-500 '>₹ {budget?.amount - budget?.totalSpend} Remaining</h2>
                    </div>
                    <div className='w-full h-2 bg-gray-200 rounded-full'>
                        <div className='h-2 bg-indigo-700 rounded-full' style={{ width: `${budget?.amount ? (budget?.totalSpend / budget?.amount) * 100 : 0}%` }}>

                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default BudgetItem
