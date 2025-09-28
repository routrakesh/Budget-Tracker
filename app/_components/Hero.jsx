import React from 'react'
import Image from 'next/image'
const Hero = () => {
  return (
<section className="bg-gray-80 flex flex-col items-center justify-center">
  <div className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
    <div className="mx-auto max-w-prose text-center">
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
        Manage Your Expense
        <p className="text-indigo-600">Control Your Money</p>
      </h1>

      <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
        Take control of your finances with BudgetBee. Track your expenses, set budgets, and achieve your financial goals with ease.
      </p>

      <div className="mt-4 flex justify-center gap-4 sm:mt-6">
        <a
          className="inline-block rounded-md border border-indigo-600 bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
          href="/sign-in"
        >
          Get Started
        </a>
      </div>
    </div>
  </div>
  <Image src={'/harshaali in red.jpg'} height={700} width={1000} className='rounded-md' alt='myHarshaali'/>
</section>

  )
}

export default Hero
