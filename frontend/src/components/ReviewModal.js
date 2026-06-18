import React, { useState } from 'react';
import { reviewService } from '../api';
import { useAuth } from '../AuthContext';

const ReviewModal = ({ product, onClose }) => {
    const { user } = useAuth();
    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return;
        
        setLoading(true);
        try {
            await reviewService.addReview({
                productId: product.id,
                userId: user.id,
                rating: rating,
                review: reviewText
            });
            setSubmitted(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (err) {
            console.error("Error submitting review", err);
            alert("Failed to submit review. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={onClose}></div>
            
            <div className="bg-white rounded-[2.5rem] w-full max-w-lg relative z-10 overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                <div className="p-10">
                    <button 
                        onClick={onClose}
                        className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {submitted ? (
                        <div className="text-center py-10 space-y-6 animate-in fade-in duration-500">
                            <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto text-brand-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-3xl font-black text-gray-900 mb-2">Thank You!</h2>
                                <p className="text-gray-500 font-bold">Your review has been submitted successfully.</p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mb-8">
                                <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-1">Rate Transaction</p>
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight">{product.name}</h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-4">
                                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest">How was your experience?</p>
                                    <div className="flex space-x-3">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className={`text-4xl transition-all transform hover:scale-110 active:scale-95 ${star <= rating ? 'text-yellow-400' : 'text-gray-200'}`}
                                            >
                                                ⭐
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest text-center">Write a short review</p>
                                    <textarea
                                        required
                                        value={reviewText}
                                        onChange={(e) => setReviewText(e.target.value)}
                                        placeholder="Food quality was excellent and delivery was quick..."
                                        className="w-full h-32 px-6 py-5 rounded-3xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all font-bold text-gray-900 placeholder-gray-300 resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-5 bg-brand-500 hover:bg-brand-600 text-white rounded-[1.5rem] font-black text-lg transition-all shadow-xl shadow-brand-500/20 active:scale-95 disabled:opacity-50"
                                >
                                    {loading ? 'Submitting...' : 'Submit Feedback'}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReviewModal;
