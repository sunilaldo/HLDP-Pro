import React from 'react';
import { useLocation, useHistory, Link } from 'react-router-dom';

const OrderSuccess = () => {
    const location = useLocation();
    const history = useHistory();
    const orderData = location.state || {
        orderId: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        address: 'N/A',
        deliveryTime: '30 minutes'
    };

    return (
        <div className="bg-[#f5f7f4] min-h-screen flex items-center justify-center p-6">
            <div className="bg-white rounded-[3.5rem] p-12 shadow-2xl border border-gray-100 w-full max-w-2xl text-center relative overflow-hidden group">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-50 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-brand-100 transition-all duration-1000"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-50 rounded-full -ml-32 -mb-32 blur-3xl group-hover:bg-brand-100 transition-all duration-1000"></div>

                <div className="relative z-10">
                    <div className="w-24 h-24 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-brand-500/40 animate-in zoom-in duration-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">Order Fixed!</h1>
                    <p className="text-gray-500 text-xl font-bold mb-12">Your food and groceries are on the way.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 text-left">
                        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Order ID</span>
                            <span className="text-xl font-black text-gray-900">{orderData.orderId}</span>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Estimated Delivery</span>
                            <span className="text-xl font-black text-brand-600">{orderData.deliveryTime}</span>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 md:col-span-2">
                            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Delivery Address</span>
                            <span className="text-lg font-bold text-gray-700 leading-tight">{orderData.address}</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/orders" className="w-full sm:w-auto bg-gray-900 text-white px-10 py-5 rounded-[1.25rem] font-black text-lg transition-all hover:scale-105 active:scale-95 shadow-xl shadow-gray-200">
                            Track Order
                        </Link>
                        <Link to="/" className="w-full sm:w-auto bg-white text-brand-500 border-2 border-brand-500 px-10 py-5 rounded-[1.25rem] font-black text-lg transition-all hover:bg-brand-50 hover:scale-105 active:scale-95">
                            Keep Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
