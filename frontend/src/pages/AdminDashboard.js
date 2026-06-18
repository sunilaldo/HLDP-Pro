import React from 'react';
import AdminLayout from '../components/AdminLayout';
import '../Admin.css';

const summaryData = [
  { title: 'Total Orders', value: '1,245', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z', color: 'bg-blue-500' },
  { title: 'Total Food Orders', value: '840', icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4', color: 'bg-orange-500' },
  { title: 'Total Grocery Orders', value: '405', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', color: 'bg-green-500' },
  { title: 'HomeChef Bookings', value: '156', icon: 'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z', color: 'bg-purple-500' },
  { title: 'Vendor Bookings', value: '42', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', color: 'bg-indigo-500' },
  { title: 'Total Users', value: '8,432', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', color: 'bg-pink-500' }
];

const mockRecentOrders = [
  { id: 'ORD-1029', name: 'John Doe', items: 'Burger, Fries, Coke', price: '$24.50', status: 'Pending', date: '2026-03-20' },
  { id: 'ORD-1028', name: 'Jane Smith', items: 'Milk, Bread, Eggs', price: '$12.00', status: 'Preparing', date: '2026-03-20' },
  { id: 'ORD-1027', name: 'Alice Johnson', items: 'Pizza, Wings', price: '$35.00', status: 'Out for Delivery', date: '2026-03-20' },
  { id: 'ORD-1026', name: 'Bob Brown', items: 'Fresh Produce Basket', price: '$45.00', status: 'Delivered', date: '2026-03-19' },
  { id: 'ORD-1025', name: 'Charlie Davis', items: 'Sushi Platter', price: '$52.00', status: 'Cancelled', date: '2026-03-19' },
];

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
        <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {summaryData.map((item, index) => (
          <div key={index} className="admin-card flex items-center p-6 border-l-4" style={{ borderColor: 'var(--admin-primary)' }}>
            <div className={`p-4 rounded-full ${item.color} text-white mr-4 shadow-md`}>
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
              </svg>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-semibold uppercase">{item.title}</p>
              <h3 className="text-3xl font-bold text-gray-800">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="admin-card overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Recent Orders</h3>
          <button className="text-sm text-[#3b8f03] font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Items</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>Order Date</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentOrders.map((order, index) => (
                <tr key={index}>
                  <td className="font-medium">{order.id}</td>
                  <td>{order.name}</td>
                  <td className="text-gray-500 truncate max-w-xs">{order.items}</td>
                  <td className="font-semibold">{order.price}</td>
                  <td>
                    <span className={`status-badge ${order.status.toLowerCase().replace(/ /g, '')}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="text-gray-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
