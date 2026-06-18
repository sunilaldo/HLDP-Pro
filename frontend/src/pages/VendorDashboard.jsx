import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { vendorService } from '../api';

const CATEGORY_ICONS = {
    'Vegetable': '🥦',
    'Fruit': '🍎',
    'Herb': '🌿',
    'Other': '🌾',
};

const VendorDashboard = () => {
    const { vendor, logout } = useAuth();
    const history = useHistory();
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedListing, setSelectedListing] = useState(null);
    const [approving, setApproving] = useState(null);
    const [approvedContact, setApprovedContact] = useState(null);

    // Step 1: Protect Vendor Dashboard
    useEffect(() => {
        const savedVendor = localStorage.getItem('vendor');
        if (!savedVendor && !vendor) {
            window.location.href = "/login";
        }
    }, [vendor]);

    // Step 1: Fetch Listings (Using http://localhost:8080 URL as per Step 1, but via service is better)
    const fetchListings = async () => {
        setLoading(true);
        try {
            // Using the service which points to /api/vendor/grow-listings
            const res = await vendorService.getGrowListings();
            setListings(res.data || res); // Handle both axios and fetch response formats
        } catch (err) {
            console.error('Error fetching listings', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const v = vendor || JSON.parse(localStorage.getItem('vendor'));
        if (v) {
            fetchListings();
        }
    }, [vendor]);

    // Step 2: Accept Listing Function
    const acceptListing = async (id) => {
        setApproving(id);
        try {
            // Using service which points to PUT /api/vendor/accept/${id}
            await vendorService.acceptListing(id);
            
            // UI Update: Success message and filter out
            setListings(prev => prev.filter(item => item.id !== id));
            setSelectedListing(null);
            
            // To show contact details, we'd need to fetch the single listing or have it returned
            // But the user's Step 2 just says filter it out. 
            // I'll stick to their logic but maybe show a small toast or similar.
        } catch (err) {
            alert('Failed to accept listing. Please try again.');
            console.error(err);
        } finally {
            setApproving(null);
        }
    };

    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        // Ensure leading slash if not present
        const path = url.startsWith('/') ? url : `/${url}`;
        return `http://localhost:8080${path}`;
    };

    const handleLogout = () => {
        logout();
        history.push('/login');
    };

    if (!vendor && !localStorage.getItem('vendor')) return null;
    const currentVendor = vendor || JSON.parse(localStorage.getItem('vendor'));

    return (
        <div className="min-h-screen bg-[#f5f7f4] py-12">

            {/* View Details Modal */}
            {selectedListing && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setSelectedListing(null)}></div>
                    <div className="relative bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        {selectedListing.image_url && (
                            <div className="relative h-52 bg-gray-100">
                                <img src={getImageUrl(selectedListing.image_url)} alt={selectedListing.product_name}
                                    className="w-full h-full object-cover"
                                    onError={e => { e.target.style.display = 'none'; }} />
                            </div>
                        )}
                        <div className="p-8">
                            <button onClick={() => setSelectedListing(null)} className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-500 hover:text-gray-900">✕</button>
                            <div className="mb-6">
                                <span className="text-xs font-black text-brand-500 uppercase tracking-widest">{selectedListing.category}</span>
                                <h2 className="text-3xl font-black text-gray-900">{selectedListing.product_name}</h2>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-50 rounded-2xl p-4">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Quantity</p>
                                    <p className="font-black text-gray-900">{selectedListing.quantity}</p>
                                </div>
                                <div className="bg-gray-50 rounded-2xl p-4">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Location</p>
                                    <p className="font-black text-gray-900">{selectedListing.location}</p>
                                </div>
                            </div>
                            {selectedListing.description && (
                                <p className="text-gray-500 font-bold text-sm mb-6 italic">"{selectedListing.description}"</p>
                            )}
                            <button
                                onClick={() => acceptListing(selectedListing.id)}
                                disabled={approving === selectedListing.id}
                                className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-brand-500/20 active:scale-95 transition-all disabled:opacity-50"
                            >
                                {approving === selectedListing.id ? 'Processing...' : '✅ Accept Listing'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-6xl mx-auto px-6">

                {/* Header */}
                <div className="mb-10">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <div className="inline-flex items-center space-x-2 bg-white px-4 py-1.5 rounded-full text-xs font-black text-brand-500 border border-brand-100 mb-4">
                                <span>🏪</span><span>Vendor Dashboard</span>
                            </div>
                            <h1 className="text-4xl font-black text-gray-900 tracking-tight tracking-tight">Pending Grow Listings</h1>
                            <p className="text-gray-500 font-bold mt-2">Browse listings from home growers. These are offers waiting to be accepted.</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button onClick={fetchListings}
                                className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-2xl font-black text-sm hover:bg-gray-50 transition-all flex items-center space-x-2 shadow-sm">
                                <span>🔄</span><span>Refresh</span>
                            </button>
                            <button onClick={handleLogout}
                                className="px-6 py-3 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-gray-800 transition-all shadow-lg shadow-gray-900/20">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white rounded-[2rem] h-72 animate-pulse border border-gray-100"></div>
                        ))}
                    </div>
                ) : listings.length === 0 ? (
                    <div className="bg-white rounded-[3rem] p-20 text-center border-4 border-dashed border-gray-100">
                        <p className="text-6xl mb-6">🌱</p>
                        <p className="text-2xl font-black text-gray-300 italic">No listings available</p>
                        <p className="text-gray-400 font-bold mt-2">Check back soon for fresh produce from local growers!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {listings.map(item => (
                            <div key={item.id}
                                className="bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group">
                                <div className="relative h-44 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
                                    {item.image_url ? (
                                        <img src={getImageUrl(item.image_url)} alt={item.product_name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            onError={e => { e.target.style.display = 'none'; e.target.parentElement.classList.add('text-6xl'); e.target.parentElement.textContent = CATEGORY_ICONS[item.category] || '🌾'; }} />
                                    ) : (
                                        <span className="text-6xl">{CATEGORY_ICONS[item.category] || '🌾'}</span>
                                    )}
                                    <div className="absolute top-3 left-3">
                                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black text-gray-700">{item.category}</span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-black text-gray-900 mb-3">{item.product_name}</h3>
                                    <div className="space-y-1 mb-4">
                                        <p className="text-sm text-gray-400 font-bold">📦 {item.quantity}</p>
                                        <p className="text-sm text-gray-400 font-bold">📍 {item.location}</p>
                                        {item.description && (
                                            <p className="text-xs text-gray-400 font-bold italic line-clamp-2">"{item.description}"</p>
                                        )}
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => setSelectedListing(item)}
                                            className="flex-1 py-2.5 border border-gray-200 text-gray-700 rounded-xl font-black text-sm hover:border-brand-300 hover:text-brand-500 transition-all"
                                        >
                                            View Details
                                        </button>
                                        <button
                                            onClick={() => acceptListing(item.id)}
                                            disabled={approving === item.id}
                                            className="flex-1 py-2.5 bg-brand-500 text-white rounded-xl font-black text-sm hover:bg-brand-600 transition-all shadow-lg shadow-brand-500/20 disabled:opacity-50"
                                        >
                                            {approving === item.id ? '...' : '✅ Accept'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default VendorDashboard;
