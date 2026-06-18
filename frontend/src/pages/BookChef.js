import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chefService } from '../api';
import { fallbackChefs } from '../data/chefData';

const BookChef = () => {
    const [chefs, setChefs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChefs = async () => {
            try {
                const res = await chefService.getChefs();
                if (res.data && res.data.length > 0) {
                    setChefs(res.data);
                } else {
                    console.log("Database returned 0 chefs, using fallback data.");
                    setChefs(fallbackChefs);
                }
            } catch (err) {
                console.error("Failed to load chefs from DB, using fallback data", err);
                setChefs(fallbackChefs);
            } finally {
                setLoading(false);
            }
        };
        fetchChefs();
    }, []);
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Book a Professional Home Chef</h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto md:mx-0">Experience restaurant-quality meals cooked right in your kitchen. Browse our expert chefs and book them for your next meal or small gathering.</p>
                    </div>
                    <Link to="/chef-register" className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg flex-shrink-0">
                        Chef Register
                    </Link>
                </div>

                {loading ? (
                    <div className="p-20 text-center text-brand-500 font-bold animate-pulse text-xl">Loading culinary experts...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {chefs.map((chef) => (
                            <div key={chef.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                                <div className="relative h-64 overflow-hidden">
                                    <img 
                                        src={chef.imageUrl} 
                                        alt={chef.name} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm border border-white/20">
                                        ⭐ Top Rated
                                    </div>
                                </div>
                                
                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <h2 className="text-xl font-black text-gray-900 group-hover:text-brand-500 transition-colors">{chef.name}</h2>
                                        <span className="bg-brand-50 text-brand-600 text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-md">
                                            {chef.cuisine}
                                        </span>
                                    </div>
                                    
                                    <p className="text-sm font-bold text-gray-500 mb-4 h-10">Specialty: {chef.specialDish}</p>
                                    
                                    <p className="text-gray-600 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
                                        {chef.description}
                                    </p>
                                    
                                    <div className="pt-4 border-t border-gray-100 mt-auto flex items-center justify-between">
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{chef.experienceYears} Yrs Exp</span>
                                        <Link 
                                            to={`/chef/${chef.id}`} 
                                            className="inline-flex items-center justify-center bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-brand-500 transition-colors shadow-md active:scale-95"
                                        >
                                            View & Book
                                        </Link>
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

export default BookChef;
