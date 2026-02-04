"use client";

import { Menu, Bell, Search } from "lucide-react";

export default function Topbar() {
  const openSidebar = () => {
    window.dispatchEvent(new Event("sidebar-open"));
  };

  return (
    <header
      className="
        fixed top-0 left-0 lg:left-64 right-0 h-16 z-40
        bg-white/75 backdrop-blur-xl
        border-b border-gray-200/70
        shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)]
        flex items-center justify-between
        px-4 sm:px-6
      "
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        {/* Mobile sidebar toggle */}
        <button
          onClick={openSidebar}
          className="
            lg:hidden p-2 rounded-xl
            hover:bg-gray-100
            active:scale-95
            transition
          "
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search employees, reports…"
            className="
              pl-9 pr-4 py-2 w-64
              text-sm rounded-xl
              bg-white/90
              border border-gray-200
              focus:outline-none
              focus:ring-2 focus:ring-blue-500/60
              focus:border-blue-500
              transition
            "
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Notifications */}
        <button
          className="
            relative p-2 rounded-xl
            hover:bg-gray-100
            active:scale-95
            transition
          "
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        {/* Divider */}
        <span className="hidden sm:block h-6 w-px bg-gray-200" />

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div
            className="
              h-9 w-9 rounded-full
              bg-gradient-to-br from-blue-600 to-indigo-600
              flex items-center justify-center
              text-white font-semibold text-sm
              shadow-md
            "
          >
            A
          </div>

          <div className="hidden md:flex flex-col leading-tight">
            <span className="text-sm font-semibold text-gray-800">
              Admin
            </span>
            <span className="text-xs text-gray-500">
              Administrator
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
