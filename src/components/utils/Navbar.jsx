"use client";
import React from 'react'
import { ExpandedTabs } from "@/components/ui/expanded-tabs";
import { Home, Palette, Settings, HelpCircle, Shield, LogOut } from "lucide-react";

export function Navbar() {
    const tabs = [
        { title: "Dashboard", icon: Home ,link:"/dashboard"},
        { title: "Canvas", icon: Palette ,link:"/canvas" },
        { type: "separator" },
        { title: "Settings", icon: Settings ,link:"/setting"},
        { title: "Support", icon: HelpCircle ,link:"/support" },
        { title: "Logout", icon: LogOut,link:"/" },
      ];
  return (
    <div className='w-fit h-fit px-5 py-2'>
      <ExpandedTabs tabs={tabs} />
    </div>
  )
}


