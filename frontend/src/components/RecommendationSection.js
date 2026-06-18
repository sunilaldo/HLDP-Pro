import React, { useState, useEffect } from 'react';
import { aiService } from '../api';
import { useAuth } from '../AuthContext';
import { useCart } from '../CartContext';

const RecommendationSection = () => {
    const { user } = useAuth();
    const { addToCart } = useCart();
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                const response = await aiService.getRecommendations();
                setRecommendations(response.data);
            } catch (err) {
                console.error("Error fetching recommendations", err);
            } finally {
                setLoading(false);
            }
        };

        fetchRecommendations();
    }, [user]);

    if (loading) return null;
    if (recommendations.length === 0) return null;

    return (
        <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                    {user ? "Recommended for You" : "Popular Right Now"}
                </h2>
                <div className="h-1 flex-grow mx-8 bg-brand-100 rounded-full"></div>
            </div>

            <div className="flex overflow-x-auto pb-6 space-x-6 scrollbar-hide">
                {recommendations.map((item) => (
                    <div key={item.id} className="min-w-[280px] bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all p-5 flex flex-col group">
                        <div className="relative h-40 rounded-2xl overflow-hidden mb-4 bg-gray-50">
                            {item.imageUrl && (
                                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onError={(e)=>{e.target.src="https://via.placeholder.com/400x300?text=Product"}} />
                            )}
                            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-black text-brand-500 uppercase">
                                Recommended
                            </div>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{item.name}</h3>
                        <p className="text-gray-500 text-xs mb-3 line-clamp-2 h-8">{item.description}</p>
                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-lg font-black text-brand-600">₹{item.price}</span>
                            <button 
                                onClick={() => addToCart(item, 'FOOD')}
                                className="w-10 h-10 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center font-bold text-2xl hover:bg-brand-500 hover:text-white transition-all transform active:scale-90"
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecommendationSection;
