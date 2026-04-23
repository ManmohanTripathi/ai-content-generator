"use client"
import React, { useState } from 'react'
import SideNav from './_components/SideNav';
import Header from './_components/Header';
import { TotalUsageContext } from '../(context)/TotalUsageContext';
import { UserSubscriptionContext } from '../(context)/UserSubscriptionContext';
import { UpdateCreditUsage } from '../(context)/UpdateCreditUsage';

function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const [totalUsage,setTotalUsage] = useState<Number>(0);
  const [userSubscription,setUserSubscription] = useState<boolean>(false);
  const [updateCredit,setUpdateCredit] = useState<any>();
  return (
    <TotalUsageContext.Provider value={{totalUsage,setTotalUsage}}>
      <UserSubscriptionContext.Provider value={{userSubscription,setUserSubscription}}>
        <UpdateCreditUsage.Provider value = {{updateCredit,setUpdateCredit}}>
    <div className='bg-slate-100 min-h-screen'>
      <div className='md:w-64 hidden md:block fixed h-screen'>
        <SideNav/>
      </div>
      <div className='md:ml-64'>
        <Header/>
        {children}
      </div>
    </div>
    </UpdateCreditUsage.Provider>
    </UserSubscriptionContext.Provider>
    </TotalUsageContext.Provider>
  )
}

export default layout