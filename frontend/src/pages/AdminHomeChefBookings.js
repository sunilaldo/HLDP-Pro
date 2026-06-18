import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { chefService } from '../api';

const AdminHomeChefBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await chefService.getAllBookings();
      setBookings(res.data);
    } catch (err) {
      console.error('Failed to fetch chef bookings', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await chefService.updateBookingStatus(id, newStatus);
      fetchBookings(); // refresh
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Failed to update status.');
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">HomeChef Bookings</h2>
          <p className="text-gray-500">Manage private chef bookings for events.</p>
        </div>
      </div>

      <div className="admin-card overflow-x-auto">
        {loading ? (
          <div className="p-10 text-center text-gray-500 font-bold animate-pulse">Loading chef bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="p-10 text-center text-gray-400 font-bold">No chef bookings found.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Chef Name</th>
                <th>Customer Info</th>
                <th>People / Request</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr key={booking.id || index}>
                  <td className="font-semibold">{booking.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                    <div className="text-sm text-gray-900 font-bold">{booking.customer_name}</div>
                    <div className="text-sm text-gray-500">{booking.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                    <div>Guests: {booking.guests}</div>
                    {booking.instructions && <div className="text-xs text-brand-600 truncate max-w-xs">{booking.instructions}</div>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap whitespace-normal">
                    <div className="text-sm text-gray-900">{booking.booking_date}</div>
                    <div className="text-sm text-gray-500 font-mono">{booking.booking_time}</div>
                  </td>
                  <td>
                    <span className={`status-badge ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      {booking.status === 'PENDING' && (
                        <>
                          <button 
                            onClick={() => handleStatusChange(booking.id, 'CONFIRMED')}
                            className="bg-green-100 text-green-700 p-1.5 rounded hover:bg-green-200 shadow-sm"
                            title="Confirm"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => handleStatusChange(booking.id, 'CANCELLED')}
                            className="bg-red-100 text-red-700 p-1.5 rounded hover:bg-red-200 shadow-sm"
                            title="Cancel"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </>
                      )}
                      {booking.status === 'CONFIRMED' && (
                        <button 
                          onClick={() => handleStatusChange(booking.id, 'COMPLETED')}
                          className="bg-blue-100 text-blue-700 p-1.5 rounded hover:bg-blue-200 shadow-sm"
                          title="Mark Completed"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminHomeChefBookings;
