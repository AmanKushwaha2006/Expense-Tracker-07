
/*"use client"

import React from 'react'
import SideNav from './_components/SideNav'
import DashboardHeader from './_components/DashboardHeader'

import { useUser } from '@clerk/nextjs'
import { db } from '@/utils/dbConfig';

import { Budgets } from '@/utils/schema';
import { useRouter } from 'next/navigation'


function DashboardLayout({children}) {
  
  const {user}=useUser();

  useEffect(()=>{
    user&&checkUserBudgets();
  },[user])
  
  const checkUserBudgets=async()=>{
    const result=await db.select()
    .from(Budgets)
    .where(eq(Budgets.createdBy,user?.primaryEmailAddress?.emailAddress))


    console.log(result);
    if(result?.length==0)
    {
      
    }
  }
  return (
    <div>
      <div className='fixed md:w-64 hidden md:block bg-gray-50'>
        <SideNav/>
        </div>
        <div className='md:ml-64' >
          <DashboardHeader/>
        {children}</div>
        </div>
  )
}

export default DashboardLayout */
/*"use client";

import React, { useEffect } from "react";
import SideNav from "./_components/SideNav";
import DashboardHeader from "./_components/DashboardHeader";

import { useUser } from "@clerk/nextjs";
import { db } from "../../../utils/dbconfig";

import { Budgets } from "../../../utils/schema";
import { eq } from "drizzle-orm"; // ✅ import eq for where condition
import { useRouter } from "next/navigation";

function DashboardLayout({ children }) {
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user) checkUserBudgets();
  }, [user]);

  const checkUserBudgets = async () => {
    try {
      const result = await db
        .select()
        .from(Budgets)
        .where(eq(Budgets.createdBy, user?.primaryEmailAddress?.emailAddress));

      console.log("Budget check:", result);

      if (result?.length === 0) {
        console.log("No budgets found for user.");
        // Example: redirect to a create-budget page (optional)
        // router.push("/create-budget");
      }
    } catch (error) {
      console.error("Error checking budgets:", error);
    }
  };

  return (
    <div className="flex">
      
      <div className="fixed hidden md:block md:w-64 bg-gray-50">
        <SideNav />
      </div>

      
      <div className="flex-1 md:ml-64">
        <DashboardHeader />
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;

*/
"use client";

import React, { useEffect } from 'react';
import SideNav from './_components/SideNav';
import DashboardHeader from './_components/DashboardHeader';
import { useUser } from '@clerk/nextjs';
import { getUserBudgets } from './actions';


export default function DashboardLayout({ children }) {
  const { user } = useUser();

  useEffect(() => {
    const load = async () => {
      if (user) {
        const result = await getUserBudgets(user.primaryEmailAddress.emailAddress);
        console.log(result);
      }
    };
    load();
  }, [user]);

  return (
    <div>
      <div className="fixed md:w-64 hidden md:block bg-gray-50">
        <SideNav />
      </div>
      <div className="md:ml-64">
        <DashboardHeader />
        {children}
      </div>
    </div>
  );
}

