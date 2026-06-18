import React, { useState, useEffect } from 'react';
import { orderService, chefService, reviewService } from '../api';
import { useAuth } from '../AuthContext';
import ReviewModal from '../components/ReviewModal';

const OrderTracking = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    const [chefBookings, setChefBookings] = useState([]);
    const [activeTab, setActiveTab] = useState('orders');

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showReviewModal, setShowReviewModal] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
                setOrders(storedOrders);

                const res = await chefService.getAllBookings(); // Using the new global endpoint as requested
                setChefBookings(res.data);
            } catch (err) {
                console.error("Error loading data", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [user]);

    const handleRateReview = (item) => {
        setSelectedProduct(item);
        setShowReviewModal(true);
    };

    if (loading) return <div className="p-20 text-center text-brand-500 font-bold animate-pulse">Fetching your orders...</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Your Orders</h1>
            <div className="flex space-x-4 mb-8">
                <button
                    onClick={() => setActiveTab('orders')}
                    className={`px-6 py-2.5 rounded-full font-bold text-sm transition-colors ${activeTab === 'orders' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                    Food & Grocery Orders
                </button>
                <button
                    onClick={() => setActiveTab('chef')}
                    className={`px-6 py-2.5 rounded-full font-bold text-sm transition-colors ${activeTab === 'chef' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                    Chef Bookings
                </button>
            </div>

            <div className="space-y-6">
                {activeTab === 'orders' ? (
                    orders.length === 0 ? (
                        <div className="bg-white p-20 rounded-[3rem] border-4 border-dashed border-gray-100 text-center animate-in fade-in zoom-in-95">
                            <div className="text-6xl mb-6">📦</div>
                            <p className="text-2xl text-gray-400 font-black italic">No orders yet. Start your first delivery!</p>
                        </div>
                    ) : (
                        orders.map(order => (
                            <div key={order.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 animate-in slide-in-from-bottom-4">
                                <div className="bg-gray-50 px-10 py-6 flex justify-between items-center border-b border-gray-100">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-[0.2em]">ORDER ID: {order.id}</p>
                                        <p className="text-sm font-bold text-gray-900">{new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}</p>
                                    </div>
                                    <div className="px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                                        {order.status}
                                    </div>
                                </div>
                                <div className="p-10">
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="space-y-4">
                                            <h3 className="text-lg font-black text-gray-900 mb-4 tracking-tight">Items Purchased:</h3>
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="flex flex-col space-y-2">
                                                    <div className="flex items-center space-x-3 text-gray-500 font-bold text-sm">
                                                        <div className="w-1.5 h-1.5 bg-brand-500 rounded-full"></div>
                                                        <span>{item.name} x {item.quantity}</span>
                                                    </div>
                                                    <button 
                                                        onClick={() => handleRateReview(item)}
                                                        className="text-xs font-black text-brand-500 hover:text-brand-600 flex items-center space-x-1 uppercase tracking-wider ml-4 transition-colors"
                                                    >
                                                        <span>⭐ Rate & Review</span>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Paid</p>
                                            <p className="text-4xl font-black text-brand-600 tabular-nums">₹{order.total}</p>
                                        </div>
                                    </div>
                                    <div className="pt-6 border-t border-gray-50 flex items-center text-gray-400 text-sm font-bold">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>{order.address}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )
                ) : (
                    chefBookings.length === 0 ? (
                        <div className="bg-white p-20 rounded-[3rem] border-4 border-dashed border-gray-100 text-center animate-in fade-in zoom-in-95">
                            <div className="text-6xl mb-6">👨‍🍳</div>
                            <p className="text-2xl text-gray-400 font-black italic">No chef bookings yet. Hire a pro for your kitchen!</p>
                        </div>
                    ) : (
                        chefBookings.map(booking => (
                            <div key={booking.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 animate-in slide-in-from-bottom-4">
                                <div className="bg-gray-50 px-10 py-6 flex justify-between items-center border-b border-gray-100">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-[0.2em]">BOOKING ID: {booking.id}</p>
                                        <p className="text-gray-900 font-bold">Chef: {booking.chef_name}</p>
                                        <p className="text-sm text-gray-500 mt-1">Customer: {booking.customer_name}</p>
                                        <p className="text-sm text-gray-500">Contact: {booking.phone}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                                            booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                                            booking.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {booking.status}
                                        </span>
                                        <p className="text-sm text-gray-500 mt-2">Placed: {new Date(booking.createdAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="p-10">
                                    <div className="grid grid-cols-2 gap-8 mb-8">
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Scheduled For</p>
                                                <p className="text-base font-bold text-gray-900">{booking.booking_date} at {booking.booking_time}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Guests</p>
                                                <p className="text-base font-bold text-gray-900">{booking.guests} People</p>
                                            </div>
                                        </div>
                                        <div className="space-y-4 text-right">
                                            {booking.instructions && (
                                                <div>
                                                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Instructions / Dishes</p>
                                                    <p className="text-sm font-bold text-gray-600 line-clamp-2">{booking.instructions}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="pt-6 border-t border-gray-50 flex items-center text-gray-400 text-sm font-bold">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>{booking.address}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )
                )}
            </div>

            {showReviewModal && (
                <ReviewModal 
                    product={selectedProduct} 
                    onClose={() => setShowReviewModal(false)} 
                />
            )}
        </div>
    );
};

export default OrderTracking;
