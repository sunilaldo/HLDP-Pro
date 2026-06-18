import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';

const initialVendors = [
  { id: 'VND-001', name: 'Burger King', type: 'Restaurant', contact: '+1 999 888 7777', email: 'contact@bk.com', location: 'Downtown', date: '2026-03-01', status: 'Pending' },
  { id: 'VND-002', name: 'Fresh Mart', type: 'Grocery', contact: '+1 444 333 2222', email: 'hello@freshmart.local', location: 'Westside', date: '2026-02-15', status: 'Approved' },
  { id: 'VND-003', name: 'Sushi Bliss', type: 'Restaurant', contact: '+1 222 111 0000', email: 'info@sushibliss.com', location: 'Eastend', date: '2026-03-10', status: 'Rejected' },
];

const AdminVendorBookings = () => {
  const [vendors, setVendors] = useState(initialVendors);

  const handleStatusChange = (id, newStatus) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, status: newStatus } : v));
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Vendor Registrations</h2>
          <p className="text-gray-500">Manage new restaurant and grocery store onboarding.</p>
        </div>
      </div>

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Vendor ID</th>
              <th>Vendor Name</th>
              <th>Business Type</th>
              <th>Contact Info</th>
              <th>Location</th>
              <th>Reg. Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor, index) => (
              <tr key={index}>
                <td className="font-semibold">{vendor.id}</td>
                <td className="font-medium text-gray-900">{vendor.name}</td>
                <td>
                  <span className={`px-2 py-1 text-xs rounded ${vendor.type === 'Restaurant' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}`}>
                    {vendor.type}
                  </span>
                </td>
                <td>
                  <div className="text-sm">{vendor.contact}</div>
                  <div className="text-xs text-gray-500">{vendor.email}</div>
                </td>
                <td>{vendor.location}</td>
                <td>{vendor.date}</td>
                <td>
                  <span className={`status-badge ${vendor.status.toLowerCase()}`}>
                    {vendor.status}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    {vendor.status === 'Pending' && (
                      <>
                        <button 
                          onClick={() => handleStatusChange(vendor.id, 'Approved')}
                          className="bg-green-100 text-green-700 p-1 rounded hover:bg-green-200"
                          title="Approve Vendor"
                        >
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleStatusChange(vendor.id, 'Rejected')}
                          className="bg-red-100 text-red-700 p-1 rounded hover:bg-red-200"
                          title="Reject Vendor"
                        >
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </>
                    )}
                    <button className="bg-blue-100 text-blue-700 p-1 rounded hover:bg-blue-200" title="View Profile">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default AdminVendorBookings;
