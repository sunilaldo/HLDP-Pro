import React, { useState, useEffect } from 'react';
import SafeImage from './SafeImage';
import { reviewService } from '../api';

const ProductDetailsModal = ({ product, onClose }) => {
    const [reviews, setReviews] = useState([]);
    const [loadingReviews, setLoadingReviews] = useState(true);

    useEffect(() => {
        if (!product) return;
        const fetchReviews = async () => {
            try {
                const res = await reviewService.getReviews(product.id);
                setReviews(res.data);
            } catch (err) {
                console.error("Error fetching reviews", err);
            } finally {
                setLoadingReviews(false);
            }
        };
        fetchReviews();
    }, [product]);

    if (!product) return null;

    const averageRating = reviews.length > 0
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    const renderNutritionalInfo = () => {
        if (!product.nutrition) return null;

        return (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6">
                <div className="grid grid-cols-2 gap-4">
                    {Object.entries(product.nutrition).map(([key, value]) => {
                        const label = key === 'vitaminC' ? 'Vitamin C' : key.charAt(0).toUpperCase() + key.slice(1);
                        return (
                            <div key={key} className="flex flex-col">
                                <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                                    {label}
                                </span>
                                <span className="text-gray-900 font-bold">{value}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center p-4 sm:p-6 overflow-y-auto pt-[100px]">
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300 my-8">
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full text-gray-900 hover:bg-white hover:scale-110 active:scale-95 transition-all shadow-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </button>

                {/* Header Image */}
                <div className="relative h-64 w-full bg-gray-50">
                    <SafeImage 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover" 
                    />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                        <div className="flex-grow pr-4">
                            <div className="bg-brand-500/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-block mb-2 shadow-sm">
                                {product.category}
                            </div>
                            <h2 className="text-3xl font-black text-white leading-tight drop-shadow-md truncate">
                                {product.name}
                            </h2>
                            {averageRating && (
                                <div className="flex items-center space-x-1 mt-1">
                                    <span className="text-yellow-400 font-bold">⭐ {averageRating}</span>
                                    <span className="text-white/80 text-xs font-bold">({reviews.length} reviews)</span>
                                </div>
                            )}
                        </div>
                        <div className="text-white font-black text-2xl drop-shadow-md whitespace-nowrap">
                            ₹{product.price}
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-6 overflow-y-auto max-h-[60vh] custom-scrollbar">
                    {product.description && (
                        <div className="mb-8">
                            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-3 border-b border-gray-100 pb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed font-medium">
                                {product.description}
                            </p>
                        </div>
                    )}

                    <div>
                        <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Nutritional Information</h3>
                        {renderNutritionalInfo()}
                    </div>

                    <div className="mt-4">
                        <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Customer Reviews</h3>
                        {loadingReviews ? (
                            <div className="text-center py-4 text-gray-400 font-bold animate-pulse">Loading reviews...</div>
                        ) : reviews.length === 0 ? (
                            <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                                <p className="text-gray-400 font-bold text-sm italic">No reviews yet for this product.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {reviews.map((review) => (
                                    <div key={review.id} className="p-4 bg-gray-50 rounded-[1.5rem] border border-gray-100 animate-in fade-in duration-500">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-black text-[10px]">
                                                    {review.userName ? review.userName.charAt(0).toUpperCase() : 'U'}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-black text-gray-900">{review.userName || 'Verified User'}</p>
                                                    <div className="flex text-[10px] text-yellow-400">
                                                        {[...Array(5)].map((_, i) => (
                                                            <span key={i}>{i < review.rating ? '⭐' : '☆'}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <span className="text-[10px] text-gray-400 font-bold">
                                                {new Date(review.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 font-medium leading-relaxed italic">
                                            "{review.review}"
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                
                {/* Footer action */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/20 active:scale-95 transition-all"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsModal;
