"use client"
import { UserButton } from '@clerk/nextjs'
import { Download, LayoutGrid, PiggyBank, ReceiptText, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

const SideNav = () => {
  const menuList = [
    {
      id: 1,
      name: 'Dashboard',
      icon: LayoutGrid,
      path: '/dashboard'
    },
    {
      id: 2,
      name: 'Budgets',
      icon: PiggyBank,
      path: '/dashboard/budgets'
    },
    {
      id: 3,
      name: 'Expenses',
      icon: ReceiptText,
      path: '/dashboard/expenses'
    },
    {
      id: 4,
      name: 'Download',
      icon: Download,
      path: '/dashboard/download'
    }
  ]

  const path = usePathname()
  useEffect(
    () => {
      console.log(path)
    }, [path]
  )
  return (
    <div className='p-4 h-screen border shadow-md'>
      <Image src={'/logo.svg'}
        alt='Logo'
        width={200}
        height={150}
      />
      <div className='mt-5'>
        {
          menuList.map((menu) => (
            <Link href={menu.path} key={menu.id}>
              <h2 key={menu.id} className={`flex gap-2 items-center text-gray-500 font-medium my-4 cursor-pointer hover:text-indigo-500 rounded-md p-4 hover:bg-blue-100 ${path === menu.path && 'bg-blue-100 text-indigo-500'}`}>
                <menu.icon className='inline mr-2' />
                {menu.name}
              </h2>
            </Link>
          ))
        }
      </div>
      <div className='mt-10 fixed bottom-10 flex items-center gap-2 text-gray-500 font-medium my-4 cursor-pointer rounded-md p-4'>
        <UserButton />
        Profile
      </div>
    </div>
  )
}

export default SideNav
