"use client";

export default function Topbar() {
  const openSidebar = () => {
    window.dispatchEvent(new CustomEvent("sidebar-open"));
  };

  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-white border-b z-40 flex items-center justify-between px-4 sm:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile toggle */}
        <button
          onClick={openSidebar}
          className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          aria-label="Open sidebar"
        >
          ☰
        </button>

        <input
          type="text"
          placeholder="Search..."
          className="hidden sm:block px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-md hover:bg-gray-100">
          🔔
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold">
            A
          </div>
          <span className="hidden sm:block text-sm font-medium">
            Admin
          </span>
        </div>
      </div>
    </header>
  );
}
