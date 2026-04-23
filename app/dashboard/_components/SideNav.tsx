"use client"
import React, { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FileClock, Home, Settings, Wallet, WalletCards } from 'lucide-react'
import { usePathname } from 'next/navigation'
import UsageTrack from './UsageTrack'

function SideNav() {
    const MenuList =[{
        name:'Home',
        icon:Home,
        path:'/dashboard'
    },
    {
        name:'Hitory',
        icon:FileClock,
        path:'/dashboard/History'
    },
    {
        name:'Billing',
        icon:WalletCards,
        path:'/dashboard/billing'
    },
    {
        name:'Setting',
        icon:Settings,
        path:'/dashboard/settings'   
    }
]
const path = usePathname();
useEffect(()=>{
    console.log(path)
},[])
  return (
    <div className='h-screen relative p-4 shadow-sm border bg-white'> 
        <div className='flex justify-center '>
            <Image 
                src ="/logo.svg" 
                alt='Logo'
                width={100}
                height={100} />
        </div>
        <hr className='mt-6 border' />
        <div className='mt-3'>
            {MenuList.map((menu,index)=>(
                <Link href={menu.path} key={menu.path}>
                <div className={
                    `flex gap-2 mb-2 p-3 hover:bg-primary hover:text-white rounded-lg cursor-pointe
                    ${path ==menu.path && 'bg-primary text-white'}`
                    }>
                    <menu.icon/>
                    <h2>{menu.name}</h2>
                </div></Link>
            ))}
        </div>
        <div className='absolute mb-6 bottom-10  left-0 w-full'>
            <UsageTrack/>
        </div>
    </div>
  )
}

export default SideNav