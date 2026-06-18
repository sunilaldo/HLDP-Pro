import React, { useEffect } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';

const AdminLayout = ({ children }) => {
  // Add a class to body specifically for admin routes if needed
  useEffect(() => {
    document.body.classList.add('admin-mode');
    return () => {
      document.body.classList.remove('admin-mode');
    };
  }, []);

  return (
    <div className="flex h-screen bg-[#f5f7f4] overflow-hidden font-sans">
      <AdminSidebar />
      <div className="flex-1 flex flex-col w-full">
        <AdminNavbar />
        <main className="flex-1 overflow-y-auto bg-[#f5f7f4] pl-64 pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
