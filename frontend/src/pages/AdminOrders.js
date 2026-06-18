import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import '../Admin.css';

const initialOrders = [
  { id: 'ORD-1029', name: 'John Doe', items: 'Burger, Fries', type: 'Food', price: '$24.50', method: 'Card', status: 'Pending', date: '2026-03-20' },
  { id: 'ORD-1028', name: 'Jane Smith', items: 'Milk, Bread, Eggs', type: 'Grocery', price: '$12.00', method: 'Cash', status: 'Preparing', date: '2026-03-20' },
  { id: 'ORD-1027', name: 'Alice Johnson', items: 'Pizza', type: 'Food', price: '$35.00', method: 'Wallet', status: 'Out for Delivery', date: '2026-03-20' },
  { id: 'ORD-1026', name: 'Bob Brown', items: 'Fresh Produce Basket', type: 'Grocery', price: '$45.00', method: 'Card', status: 'Delivered', date: '2026-03-19' },
  { id: 'ORD-1025', name: 'Charlie Davis', items: 'Sushi Platter', type: 'Food', price: '$52.00', method: 'Card', status: 'Cancelled', date: '2026-03-19' },
];

const AdminOrders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const handleStatusChange = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    // Here we'd typically make an API call to update status
    alert(`Order ${id} status updated to ${newStatus}`);
  };

  const filteredOrders = orders.filter(order => {
    const matchSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        order.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = filterType === 'All' || order.type === filterType;
    const matchStatus = filterStatus === 'All' || order.status === filterStatus;
    
    return matchSearch && matchType && matchStatus;
  });

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Food & Grocery Orders</h2>
          <p className="text-gray-500">Manage customer orders and update their delivery status.</p>
        </div>
      </div>

      <div className="admin-card mb-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Search by Order ID or Customer..." 
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#3b8f03]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select 
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#3b8f03]"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Food">Food</option>
              <option value="Grocery">Grocery</option>
            </select>
            <select 
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#3b8f03]"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Preparing">Preparing</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Type</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? filteredOrders.map((order, index) => (
              <tr key={index}>
                <td className="font-semibold">{order.id}</td>
                <td>{order.name}</td>
                <td className="text-gray-500 text-xs max-w-xs truncate" title={order.items}>{order.items}</td>
                <td>
                  <span className={`px-2 py-1 text-xs rounded ${order.type === 'Food' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}`}>
                    {order.type}
                  </span>
                </td>
                <td className="font-medium">{order.price}</td>
                <td className="text-gray-500">{order.method}</td>
                <td>
                  <select 
                    value={order.status} 
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className={`status-badge text-center appearance-none border-none cursor-pointer outline-none ${order.status.toLowerCase().replace(/ /g, '')}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="text-gray-500 whitespace-nowrap">{order.date}</td>
                <td>
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-900" title="View Details">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    {order.status !== 'Cancelled' && (
                      <button 
                        className="text-red-600 hover:text-red-900" 
                        title="Cancel Order"
                        onClick={() => handleStatusChange(order.id, 'Cancelled')}
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="9" className="text-center py-8 text-gray-500">
                  No orders found matching the criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;
