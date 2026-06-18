import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { publicService } from '../api';
import LocationSelector from '../components/LocationSelector';
import FoodList from '../components/FoodList';
import GroceryList from '../components/GroceryList';
import SkeletonCard from '../components/SkeletonCard';
import CategorySlider from '../components/CategorySlider';
import RecommendationSection from '../components/RecommendationSection';
import { aiService } from '../api';

const Home = () => {
    const { user, location } = useAuth();
    const [restaurants, setRestaurants] = useState([]);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState('food'); // 'food' or 'grocery'

    const [searchTerm, setSearchTerm] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [uiLoading, setUiLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const foodCategories = [
        { name: "South Indian", image: "https://images.unsplash.com/photo-1630383249896-424e482df921" },
        { name: "North Indian", image: "https://images.unsplash.com/photo-1603893662172-99ed0cea2a08" },
        { name: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c" },
        { name: "Chinese", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246" },
        { name: "Dosa", image: "https://images.unsplash.com/photo-1630383249896-424e482df921" },
        { name: "Desserts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b" },
        { name: "Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
        { name: "Ice Cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
        { name: "Noodles", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841" },
        { name: "Shawarma", image: "https://images.unsplash.com/photo-1625943555419-56a2cb596640" }
    ];

    const groceryCategories = [
        { name: "Fresh Vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655" },
        { name: "Fresh Fruits", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf" },
        { name: "Dairy Bread and Eggs", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b" },
        { name: "Rice Atta and Dals", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c" },
        { name: "Masalas and Dry Fruits", image: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7" },
        { name: "Oils and Ghee", image: "https://images.unsplash.com/photo-1603052875326-f8d63c5d82c8" },
        { name: "Munchies", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56" }
    ];

    useEffect(() => {
        if (!searchTerm.trim()) {
            setSuggestions([]);
            return;
        }

        const fetchSuggestions = async () => {
            try {
                const response = await aiService.getSearchSuggestions(searchTerm);
                setSuggestions(response.data);
            } catch (err) {
                console.error("Error fetching suggestions", err);
            }
        };

        const timeoutId = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timeoutId);
    }, [searchTerm]);

    const handleCategoryClick = (name) => {
        setSearchTerm(name);
        // Automatically switch tab if needed (though search filters both, it's better UX to show items)
        window.scrollTo({ top: 400, behavior: 'smooth' }); // Scroll back up to see filtered results
    };

    useEffect(() => {
        setUiLoading(true);
        const timer = setTimeout(() => setUiLoading(false), 800);
        return () => clearTimeout(timer);
    }, [tab, searchTerm]);

    useEffect(() => {
        if (!location) return;
        
        const fetchData = async () => {
            try {
                const [resRes, resStores] = await Promise.all([
                    publicService.getRestaurants(),
                    publicService.getStores()
                ]);
                setRestaurants(resRes.data);
                setStores(resStores.data);
            } catch (err) {
                console.error("Error fetching data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [location]);

    if (!location) return <LocationSelector />;

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
        </div>
    );

    return (
        <div className="bg-[#f5f7f4] min-h-screen">
            {/* Hero Section */}
            <div className="bg-brand-500 text-white h-[420px] relative overflow-hidden flex flex-col justify-center items-center text-center px-6">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-900 rounded-full blur-3xl"></div>
                </div>
                
                <div className="max-w-[700px] relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-white font-black text-sm mb-4 border border-white/30 animate-in fade-in slide-in-from-top-4 duration-700 mx-auto">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span>Delivering to {location}</span>
                    </div>
                    <h1 className="text-[48px] font-bold mb-4 tracking-tight animate-in fade-in slide-in-from-top-6 duration-1000">
                        Freshness Delivered.
                    </h1>
                    <p className="text-[18px] text-white/80 max-w-[600px] mx-auto font-bold mb-6 animate-in fade-in slide-in-from-top-8 duration-1000 leading-relaxed">
                        Get your daily essentials and favorite restaurant meals delivered in just 30 minutes.
                    </p>

                    {/* Search Bar (Moved Inside Hero) */}
                    <div className="w-[600px] max-w-[90%] mx-auto mt-[25px]">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-focus-within:text-brand-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input 
                                type="text" 
                                placeholder="Search food or groceries..."
                                className="w-full pl-16 pr-8 py-5 rounded-[2rem] bg-white border-none shadow-2xl shadow-brand-500/10 text-lg font-bold placeholder-gray-300 focus:ring-4 focus:ring-brand-500/20 outline-none transition-all text-gray-900"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onFocus={() => setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                            />
                            
                            {/* Smart Search Suggestions */}
                            {showSuggestions && suggestions.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-4 z-[100] animate-in slide-in-from-top-4 duration-300">
                                    {suggestions.map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                setSearchTerm(item.name);
                                                setShowSuggestions(false);
                                            }}
                                            className="w-full text-left px-6 py-4 rounded-2xl hover:bg-brand-50 transition-colors flex items-center justify-between group"
                                        >
                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-lg text-gray-900">
                                                    {item.price < 150 ? '🏷️' : '🍲'}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 group-hover:text-brand-500">{item.name}</p>
                                                    <p className="text-xs text-gray-400 font-medium">₹{item.price} • {item.isVeg ? 'Veg' : 'Non-Veg'}</p>
                                                </div>
                                            </div>
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300 group-hover:text-brand-500 transform group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-16 relative z-30">

                <RecommendationSection />

                {/* Category Toggles */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex bg-white/80 backdrop-blur-xl p-2 rounded-[2.5rem] shadow-xl border border-white/50">
                        <button
                            onClick={() => setTab('food')}
                            className={`px-10 py-4 rounded-[2rem] font-black text-lg transition-all duration-500 flex items-center space-x-3 ${tab === 'food' ? 'bg-brand-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <span>Foods</span>
                        </button>
                        <button
                            onClick={() => setTab('grocery')}
                            className={`px-10 py-4 rounded-[2rem] font-black text-lg transition-all duration-500 flex items-center space-x-3 ${tab === 'grocery' ? 'bg-brand-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <span>Groceries</span>
                        </button>
                    </div>
                </div>

                <div className="animate-in fade-in duration-700 mb-20">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-4xl font-black text-gray-900 tracking-tight">
                            {searchTerm ? `Searching for "${searchTerm}"` : `Latest ${tab === 'food' ? 'Foods' : 'Products'}`}
                        </h2>
                        <div className="h-1 flex-grow mx-8 bg-gray-200/50 rounded-full"></div>
                    </div>
                    
                    {uiLoading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <SkeletonCard key={i} type={tab === 'food' ? 'FOOD' : 'GROCERY'} />)}
                        </div>
                    ) : (
                        tab === 'food' ? <FoodList searchTerm={searchTerm} /> : <GroceryList searchTerm={searchTerm} />
                    )}
                </div>

                {/* New Category Slider Sections */}
                <CategorySlider 
                    title="Order our best food options" 
                    categories={foodCategories} 
                    shape="circle" 
                    onCategoryClick={handleCategoryClick}
                />

                <CategorySlider 
                    title="Shop groceries on Instamart" 
                    categories={groceryCategories} 
                    shape="square" 
                    onCategoryClick={handleCategoryClick}
                />
                
                {!user && (
                    <div className="mb-32 bg-gray-900 rounded-[3.5rem] p-16 text-center text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-brand-500/10 rounded-full -mr-80 -mt-80 blur-[100px] group-hover:bg-brand-500/20 transition-all duration-1000"></div>
                        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-brand-500/5 rounded-full -ml-80 -mb-80 blur-[100px] group-hover:bg-brand-500/10 transition-all duration-1000"></div>
                        
                        <div className="relative z-10">
                            <h2 className="text-5xl font-black mb-6 tracking-tight">Save more with our app!</h2>
                            <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">Join 10,000+ happy customers. Sign in to track orders, save multiple addresses, and get exclusive discounts every week.</p>
                            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                                <Link to="/login" className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white px-12 py-5 rounded-[1.25rem] font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-brand-500/40">
                                    Sign In & Explore
                                </Link>
                                <Link to="/register" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-12 py-5 rounded-[1.25rem] font-black text-xl transition-all border border-white/10 hover:border-white/20">
                                    Create Account
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <footer className="bg-white border-t border-gray-100 py-16 text-center">
                <p className="text-gray-400 font-bold mb-2 uppercase tracking-widest text-xs">HLDP Hyperlocal Delivery</p>
                <p className="text-gray-300 text-sm">© 2026. Made with locally sourced code.</p>
            </footer>
        </div>
    );
};

export default Home;
