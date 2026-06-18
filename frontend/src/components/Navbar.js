import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { useCart } from '../CartContext';

const Navbar = () => {
    const { user, vendor, logout, location } = useAuth();
    const { cart } = useCart();
    const history = useHistory();
    const [toast, setToast] = useState(null);

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    const handleProtectedRoute = (route) => {
        if (!user && !vendor) {
            showToast('Login required to access this feature.');
            setTimeout(() => history.push('/login'), 500);
        } else {
            history.push(route);
        }
    };

    return (
        <>
            {/* Toast Notification */}
            {toast && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-top-2 fade-in duration-300">
                    <div className="bg-gray-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 font-bold text-sm">
                        <span className="text-yellow-400">🔒</span>
                        <span>{toast}</span>
                        <button onClick={() => setToast(null)} className="ml-2 text-gray-400 hover:text-white transition-colors">✕</button>
                    </div>
                </div>
            )}

            <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 z-50 px-8 flex items-center justify-between">
                <div className="flex items-center space-x-8">
                    <Link to="/" className="text-3xl font-black text-brand-500 tracking-tighter">HLDP</Link>
                    
                    {location && (
                        <button 
                            onClick={() => { localStorage.removeItem('location'); window.location.reload(); }}
                            className="hidden md:flex items-center space-x-2 text-gray-500 hover:text-brand-500 transition-colors group"
                        >
                            <div className="flex flex-col items-start leading-tight">
                                <span className="text-[10px] font-black uppercase tracking-widest text-brand-500">Delivery to</span>
                                <div className="flex items-center">
                                    <span className="text-sm font-bold text-gray-900 group-hover:text-brand-500">{location}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transform group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </button>
                    )}
                </div>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-gray-600 hover:text-brand-500 font-bold transition-colors">Browse</Link>
                    
                    <button
                        onClick={() => handleProtectedRoute('/grow-sell')}
                        className="text-gray-600 hover:text-brand-500 font-bold transition-colors flex items-center space-x-1"
                    >
                        <span>🌱</span>
                        <span>Grow &amp; Sell</span>
                    </button>

                    <button
                        onClick={() => handleProtectedRoute('/stay-fit')}
                        className="text-gray-600 hover:text-brand-500 font-bold transition-colors"
                    >
                        Stay Fit
                    </button>

                    <Link to="/food-rescue" className="text-gray-600 hover:text-brand-500 font-bold transition-colors">Food Rescue</Link>
                    <Link to="/book-chef" className="text-gray-600 hover:text-brand-500 font-bold transition-colors">Book Chef</Link>
                    
                    {user || vendor ? (
                        <>
                            {user && (
                                <>
                                    <Link to="/cart" className="relative text-gray-600 hover:text-brand-500 font-bold transition-colors">
                                        Cart
                                        {cartCount > 0 && (
                                            <span className="absolute -top-3 -right-4 bg-brand-500 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center animate-bounce shadow-lg shadow-brand-500/20">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Link>
                                    <Link to="/orders" className="text-gray-600 hover:text-brand-500 font-bold transition-colors">Orders</Link>
                                </>
                            )}
                            {vendor && (
                                <Link to="/vendor-dashboard" className="text-gray-600 hover:text-brand-500 font-bold transition-colors">Dashboard</Link>
                            )}
                            <button
                                onClick={() => { logout(); history.push('/'); }}
                                className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all font-bold text-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="px-8 py-2.5 bg-brand-500 text-white rounded-xl hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/20 transition-all font-black">
                            Login
                        </Link>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Navbar;
