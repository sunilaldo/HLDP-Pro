import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { chefService } from '../api';
import { fallbackChefs } from '../data/chefData';

const ChefProfile = () => {
    const { id } = useParams();
    const history = useHistory();
    const { user } = useAuth();
    const [chef, setChef] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const [bookingData, setBookingData] = useState({
        userName: user?.name || '',
        phone: '',
        address: '',
        bookingDate: '',
        bookingTime: '',
        numberOfPeople: 1,
        specialRequest: ''
    });
    
    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChefDetail = async () => {
            try {
                const res = await chefService.getChefById(id);
                setChef(res.data);
            } catch (err) {
                console.log("Chef not found in DB or error loading API, trying fallback");
                const numId = parseInt(id, 10);
                const fbChef = fallbackChefs.find(c => c.id === numId);
                if (fbChef) {
                    setChef(fbChef);
                } else {
                    history.push('/book-chef');
                }
            } finally {
                setLoading(false);
            }
        };
        fetchChefDetail();
        
        // Ensure redirect to login if not authenticated
        if (!user && isModalOpen) {
            history.push('/login');
        }
    }, [id, history, user, isModalOpen]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setBookingData(prev => ({ ...prev, [name]: value }));
    };

    const handleBookSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            history.push('/login');
            return;
        }
        
        setSubmitting(true);
        try {
            const payload = {
                chef_id: chef.id || 101, // Guarantee a chef_id is present
                chef_name: chef.name,
                customer_name: bookingData.userName,
                phone: bookingData.phone,
                address: bookingData.address,
                booking_date: bookingData.bookingDate,
                booking_time: bookingData.bookingTime,
                guests: parseInt(bookingData.numberOfPeople),
                instructions: bookingData.specialRequest
            };
            
            await chefService.createBooking(payload);
            setSuccessMessage('Chef booking confirmed successfully. You can track it in your Orders page.');
            setTimeout(() => {
                setIsModalOpen(false);
                history.push('/orders');
            }, 3000);
        } catch (error) {
            console.error('Failed to book chef', error);
            alert('Failed to book chef. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading || !chef) return <div className="p-20 text-center text-brand-500 font-bold animate-pulse text-xl">Loading chef details...</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                
                {/* Back Link */}
                <button 
                    onClick={() => history.push('/book-chef')}
                    className="flex items-center text-gray-500 hover:text-brand-500 font-bold mb-8 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Back to Chefs
                </button>

                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row">
                    {/* Chef Image */}
                    <div className="md:w-2/5 h-80 md:h-auto relative">
                        <img 
                            src={chef.imageUrl} 
                            alt={chef.name} 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                            <span className="bg-brand-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                                {chef.cuisine}
                            </span>
                        </div>
                    </div>
                    
                    {/* Chef Details */}
                    <div className="md:w-3/5 p-8 md:p-10 flex flex-col">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-2">{chef.name}</h1>
                                <p className="text-brand-500 font-bold flex items-center">
                                    <span className="bg-brand-50 p-1.5 rounded-lg mr-2">🍳</span> 
                                    Specialty: {chef.specialDish}
                                </p>
                            </div>
                        </div>
                        
                        <div className="prose prose-sm text-gray-600 mb-8 leading-relaxed">
                            <p>{chef.description}</p>
                            <p className="font-bold text-gray-900 mt-4 mb-2">Dishes They Can Cook:</p>
                            <div className="flex flex-wrap gap-2">
                                {(chef.knownDishes || '').split(',').map((dish, i) => (
                                    <span key={i} className="bg-gray-100 text-gray-700 font-medium px-3 py-1 rounded-full text-xs border border-gray-200">
                                        {dish.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>
                        
                        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Experience</span>
                                <span className="text-lg font-bold text-gray-900">{chef.experienceYears} Years</span>
                            </div>
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                className="w-full sm:w-auto bg-gray-900 text-white px-8 py-3.5 rounded-xl font-black text-sm hover:bg-brand-500 transition-all shadow-xl shadow-gray-200 active:scale-95"
                            >
                                Book {chef.name}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="bg-gray-900 p-6 flex justify-between items-center text-white">
                            <div>
                                <h3 className="text-xl font-black">Book {chef.name}</h3>
                                <p className="text-xs text-gray-400 font-medium mt-1">Please fill in your cooking requirements.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            </button>
                        </div>
                        
                        <div className="p-6">
                            {successMessage ? (
                                <div className="bg-green-50 border-2 border-green-500 rounded-2xl p-6 text-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                    <p className="text-green-800 font-bold">{successMessage}</p>
                                </div>
                            ) : (
                                <form onSubmit={handleBookSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Your Name <span className="text-red-500">*</span></label>
                                            <input required name="userName" value={bookingData.userName} onChange={handleInputChange} className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium outline-none transition-all" placeholder="John Doe" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Phone No <span className="text-red-500">*</span></label>
                                            <input required name="phone" value={bookingData.phone} onChange={handleInputChange} className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium outline-none transition-all" placeholder="9876543210" />
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500 uppercase">Address <span className="text-red-500">*</span></label>
                                        <input required name="address" value={bookingData.address} onChange={handleInputChange} className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium outline-none transition-all" placeholder="Full house address" />
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Date <span className="text-red-500">*</span></label>
                                            <input required type="date" name="bookingDate" value={bookingData.bookingDate} onChange={handleInputChange} className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-3 py-2.5 text-sm font-medium outline-none transition-all" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Time <span className="text-red-500">*</span></label>
                                            <input required type="time" name="bookingTime" value={bookingData.bookingTime} onChange={handleInputChange} className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-3 py-2.5 text-sm font-medium outline-none transition-all" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-gray-500 uppercase">Guests <span className="text-red-500">*</span></label>
                                            <input required type="number" min="1" name="numberOfPeople" value={bookingData.numberOfPeople} onChange={handleInputChange} className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium outline-none transition-all" placeholder="2" />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500 uppercase">Special Instructions / Dish Requests</label>
                                        <textarea name="specialRequest" value={bookingData.specialRequest} onChange={handleInputChange} rows="2" className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all resize-none" placeholder="e.g. Any specific spice level, allergy notes, or specific dishes from their list..."></textarea>
                                    </div>

                                    <div className="pt-2">
                                        <button 
                                            type="submit" 
                                            disabled={submitting}
                                            className="w-full bg-brand-500 text-white rounded-xl py-3.5 font-black hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/30 flex items-center justify-center disabled:opacity-70"
                                        >
                                            {submitting ? 'Confirming Booking...' : 'Confirm Booking'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ChefProfile;
