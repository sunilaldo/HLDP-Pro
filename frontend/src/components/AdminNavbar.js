import React from 'react';

const AdminNavbar = () => {
  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 fixed right-0 left-64 z-10">
      <div className="flex-1 flex items-center">
        {/* Placeholder for global search or breadcrumbs if needed */}
      </div>
      <div className="ml-4 flex items-center md:ml-6">
        <button className="bg-white p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3b8f03]">
          <span className="sr-only">View notifications</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>

        <div className="ml-3 relative flex items-center">
          <div className="h-8 w-8 rounded-full bg-[#3b8f03] text-white flex items-center justify-center font-bold">
            A
          </div>
          <span className="ml-2 text-sm font-medium text-gray-700">Admin User</span>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
