"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { LayoutGrid, PiggyBank, ReceiptText, ShieldCheck } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { usePathname, useRouter } from "next/navigation";

function SideNav() {
  const router = useRouter();
  const path = usePathname();

  const menuList = [
    { id: 1, name: "Dashboard", icon: LayoutGrid, path: "/dashboard" },
    { id: 2, name: "Budgets", icon: PiggyBank, path: "/dashboard/budgets" },
    { id: 3, name: "Expenses", icon: ReceiptText, path: "/dashboard/expenses" },
    { id: 4, name: "Upgrade", icon: ShieldCheck, path: "/dashboard/upgrade" },
  ];

  return (
    <div className="h-screen p-5 border shadow-sm">
      <Image src="/logo.svg" alt="logo" width={160} height={100} />
      <div className="mt-5">
        {menuList.map((menu) => (
          <h2
            key={menu.id}
            onClick={() => {
              if (menu.name === "Expenses") return;
              router.push(menu.path);
            }}
            className={`flex gap-2 items-center text-gray-500 font-medium p-5 cursor-pointer rounded-md hover:text-primary hover:bg-gray-200
              ${
                path === menu.path &&
                "text-primary bg-blue-300 shadow-sm"
              }`}
          >
            <menu.icon />
            {menu.name}
          </h2>
        ))}
      </div>

      <div className="fixed bottom-10 p-5 flex gap-2 items-center font-bold">
        <UserButton />
        Profile
      </div>
    </div>
  );
}

export default SideNav;
