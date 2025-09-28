import { PiggyBank, Receipt, Wallet } from 'lucide-react'
import React, { useEffect, useState } from 'react'

function CardInfo({ budgetList }) {
  const [totalBudget, setTotalBudget] = useState()
  const [totalSpend, setTotalSpend] = useState()
  useEffect(() => {
    budgetList && calculateCardInfo()
  }, [budgetList])
  const calculateCardInfo = () => {
    console.log(budgetList)
    let totalBudget_ = 0
    let totalSpend_ = 0
    budgetList.forEach(element => {
      totalBudget_ = totalBudget_ + Number(element.amount)
      totalSpend_ = totalSpend_ + element.totalSpend
    });
    setTotalBudget(totalBudget_)
    setTotalSpend(totalSpend_)
    console.log(totalBudget_, totalSpend_)
  }
  return (
    <div>
      {budgetList?.length > 0 ?

        <div className='mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          <div className='border-2 border-gray-200 rounded-lg p-3.5 flex justify-between items-center'>
            <div>
              <h2 className='text-sm'>Total Budget</h2>
              <h2 className='font-bold text-2xl'>₹ {totalBudget}</h2>
            </div>
            <PiggyBank className='bg-indigo-600 text-white h-12 w-12 rounded-full p-3' />
          </div>
          <div className='border-2 border-gray-200 rounded-lg p-3.5 flex justify-between items-center'>
            <div>
              <h2 className='text-sm'>Total Spent</h2>
              <h2 className='font-bold text-2xl'>₹ {totalSpend}</h2>
            </div>
            <Receipt className='bg-indigo-600 text-white h-12 w-12 rounded-full p-3' />
          </div>
          <div className='border-2 border-gray-200 rounded-lg p-3.5 flex justify-between items-center'>
            <div>
              <h2 className='text-sm'>No. of Budgets</h2>
              <h2 className='font-bold text-2xl'>{budgetList?.length}</h2>
            </div>
            <Wallet className='bg-indigo-600 text-white h-12 w-12 rounded-full p-3' />
          </div>
        </div>
        :
        <div className='mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {
            [1, 2, 3].map((item, index) => (
              <div
                key={index}
                className='rounded-lg w-full h-[110px] bg-gray-200 animate-pulse'>
              </div>
            ))

          }
        </div>

      }
    </div>
  )
}

export default CardInfo
