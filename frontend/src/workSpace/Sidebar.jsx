import React from 'react'
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  
    const menu=[
        {path:"/app/dataset/workspace", label:"spreadsheet"},
        {path:"/app/dataset/workspace/stats", label:"Statistics"},
        {path:"/app/dataset/workspace/categoricalstats", label:"Categorical Analysis"},
        {path:"/app/dataset/workspace/correlationAnalyis", label:"Correlation Analyis"},

    ]

  return (
     <div className="w-40 md:w-64 min-h-full bg-sidebar p-2 md:p-4 border-r-2  flex justify-between flex-col">
      <div className="flex flex-col gap-2 md:gap-3 font-bold">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            // onClick={onNavigate}
            className={({ isActive }) =>
              `flex text-white items-center gap-2 md:gap-3 px-2 md:px-3 py-2 rounded-md transition text-sm md:text-base
              ${isActive ? "bg-[#858de4] text-black" : "hover:bg-[#ddd9f1] hover:text-black"}`
            }
          >
            {item.icon && <span>{item.icon}</span>}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

     
    </div>
  )
}
