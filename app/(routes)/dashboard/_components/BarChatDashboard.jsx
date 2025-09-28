import React from 'react'
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const BarChatDashboard = ({budgetList}) => {
  return (
    <div className='border rounded-lg p-5'>
      <h2 className='font-bold text-xl'>Activity</h2>
      <ResponsiveContainer width={"100%"} height={350}>
      <BarChart 
      data={budgetList}
      margin={{
        top:7
      }}
      >
        <XAxis dataKey='name'/>
        <YAxis/>
        <Tooltip/>
        <Legend/>
        <Bar dataKey='totalSpend' stackId='a' fill='#4845d2'/>
        <Bar dataKey='amount' stackId='a' fill='#C3C2FF'/>
      </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default BarChatDashboard
