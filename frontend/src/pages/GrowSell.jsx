import React, { useState, useEffect, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { growSellService } from '../api';

const CATEGORIES = ['Vegetable', 'Fruit', 'Herb', 'Other'];

const statusBadge = (status) => {
    if (status === 'approved') {
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-green-100 text-green-700">✅ Approved by Vendor</span>;
    }
    return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-yellow-100 text-yellow-700">⏳ Pending</span>;
};

const GrowSell = () => {
    const { user } = useAuth();
    const history = useHistory();

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!user) {
            history.push('/login');
        }
    }, [user, history]);

    const [form, setForm] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        email: user?.email || '',
        location: '',
        productName: '', category: 'Vegetable', quantity: '', description: ''
    });

    // Keep user fields in sync if user object loads after mount
    useEffect(() => {
        if (user) {
            setForm(prev => ({
                ...prev,
                name: user.name || prev.name,
                phone: user.phone || prev.phone,
                email: user.email || prev.email,
            }));
        }
    }, [user]);

    const [imageFile, setImageFile] = useState(null);
    const [capturedImage, setCapturedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isCameraMode, setIsCameraMode] = useState(false);
    const [stream, setStream] = useState(null);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [myListings, setMyListings] = useState([]);
    const [loadingListings, setLoadingListings] = useState(false);
    const [listingsLoaded, setListingsLoaded] = useState(false);
    const [error, setError] = useState('');

    const startCamera = async () => {
        setCapturedImage(null);
        setImageFile(null);
        setError('');
        try {
            const s = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment' } 
            });
            setStream(s);
            setIsCameraMode(true);
            // Wait for video ref to be available in next render
            setTimeout(() => {
                if (videoRef.current) videoRef.current.srcObject = s;
            }, 100);
        } catch (err) {
            console.error("Camera access failed", err);
            setError("Could not access camera. Please check permissions.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
        setIsCameraMode(false);
    };

    const capturePhoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video && canvas) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            canvas.toBlob((blob) => {
                const file = new File([blob], `capture_${Date.now()}.jpg`, { type: "image/jpeg" });
                setCapturedImage(file);
                setImagePreview(URL.createObjectURL(file));
                stopCamera();
            }, 'image/jpeg');
        }
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCapturedImage(null); // Clear camera capture if gallery used
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        
        try {
            const formData = new FormData();
            
            formData.append('name', form.name);
            formData.append('phone', form.phone);
            formData.append('email', form.email);
            formData.append('location', form.location);
            formData.append('product_name', form.productName);
            formData.append('category', form.category);
            formData.append('quantity', form.quantity);
            formData.append('description', form.description);
            
            // Prioritize capturedImage (camera) over imageFile (gallery)
            if (capturedImage) {
                formData.append('image', capturedImage);
            } else if (imageFile) {
                formData.append('image', imageFile);
            }

            // Debug log to see what's being sent
            console.log("Submitting Listing via fetch to /api/grow-sell/grow-listing");
            for (let pair of formData.entries()) {
                console.log(pair[0] + ': ' + (pair[1] instanceof File ? `File: ${pair[1].name}` : pair[1]));
            }

            const response = await fetch('http://localhost:8080/api/grow-sell/grow-listing', {
                method: 'POST',
                body: formData,
                // Do NOT set Content-Type header, browser will set it with boundary
            });
            
            const resultText = await response.text();
            console.log("Server Response:", resultText);

            if (!response.ok) {
                throw new Error(resultText || 'Failed to submit listing');
            }

            setSubmitSuccess(true);
            if (listingsLoaded) loadMyListings(form.phone);
            setTimeout(() => setSubmitSuccess(false), 4000);
            
            // Reset produce details only, keep contact info
            setForm(prev => ({ ...prev, productName: '', quantity: '', description: '' }));
            setImageFile(null);
            setCapturedImage(null);
            setImagePreview(null);
        } catch (err) {
            console.error("Listing Submission Error:", err);
            setError(err.message || 'Failed to submit listing. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const loadMyListings = async (phone) => {
        const ph = phone || form.phone;
        if (!ph) return;
        setLoadingListings(true);
        try {
            const res = await growSellService.getMyListings(ph);
            setMyListings(res.data);
            setListingsLoaded(true);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingListings(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-12">
            <div className="max-w-5xl mx-auto px-6">

                {/* Hero Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-black mb-6 border border-green-200">
                        <span>🌱</span><span>Home Garden Marketplace</span>
                    </div>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4">
                        Grow & <span className="text-brand-500">Sell</span>
                    </h1>
                    <p className="text-xl text-gray-500 font-bold max-w-2xl mx-auto leading-relaxed">
                        Have extra fruits or vegetables from your home garden? List them here and connect with local vendors.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

                    {/* --- FORM --- */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                            <div className="bg-gradient-to-r from-brand-500 to-emerald-500 p-8">
                                <h2 className="text-2xl font-black text-white mb-1">List Your Produce</h2>
                                <p className="text-white/80 font-bold text-sm">Fill in your details to connect with local buyers</p>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">

                                {/* User Info */}
                                <div>
                                    <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-4">Your Information</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Full Name *
                                                <span className="ml-2 text-[9px] text-brand-400 normal-case font-bold bg-brand-50 px-2 py-0.5 rounded-full">auto-filled</span>
                                            </label>
                                            <input name="name" required value={form.name} readOnly
                                                className="w-full px-4 py-3 rounded-2xl bg-brand-50/50 border border-brand-100 outline-none font-bold text-gray-700 cursor-not-allowed" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Phone Number *
                                                <span className="ml-2 text-[9px] text-brand-400 normal-case font-bold bg-brand-50 px-2 py-0.5 rounded-full">auto-filled</span>
                                            </label>
                                            <input name="phone" required type="tel" value={form.phone} readOnly
                                                className="w-full px-4 py-3 rounded-2xl bg-brand-50/50 border border-brand-100 outline-none font-bold text-gray-700 cursor-not-allowed" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Email
                                                <span className="ml-2 text-[9px] text-brand-400 normal-case font-bold bg-brand-50 px-2 py-0.5 rounded-full">auto-filled</span>
                                            </label>
                                            <input name="email" type="email" value={form.email} readOnly
                                                className="w-full px-4 py-3 rounded-2xl bg-brand-50/50 border border-brand-100 outline-none font-bold text-gray-700 cursor-not-allowed" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Location *</label>
                                            <input name="location" required value={form.location} onChange={handleChange}
                                                placeholder="Chennai, Tamil Nadu"
                                                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none font-bold text-gray-900 placeholder-gray-300 transition-all" />
                                        </div>
                                    </div>
                                </div>

                                {/* Produce Info */}
                                <div>
                                    <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-4">Produce Details</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Produce Name *</label>
                                            <input name="productName" required value={form.productName} onChange={handleChange}
                                                placeholder="Drumsticks"
                                                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none font-bold text-gray-900 placeholder-gray-300 transition-all" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Category</label>
                                            <select name="category" value={form.category} onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none font-bold text-gray-900 transition-all">
                                                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                            </select>
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Quantity (kg / pieces) *</label>
                                            <input name="quantity" required value={form.quantity} onChange={handleChange}
                                                placeholder="5 kg"
                                                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none font-bold text-gray-900 placeholder-gray-300 transition-all" />
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">Description</label>
                                        <textarea name="description" value={form.description} onChange={handleChange}
                                            rows={3} placeholder="Fresh drumsticks from my backyard, organic and pesticide-free..."
                                            className="w-full px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 outline-none font-bold text-gray-900 placeholder-gray-300 resize-none transition-all" />
                                    </div>

                                    {/* Image Upload / Camera */}
                                    <div className="mt-4 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <label className="block text-xs font-black text-gray-400 uppercase tracking-wider">Produce Image</label>
                                            <div className="flex space-x-2">
                                                {!isCameraMode && (
                                                    <button 
                                                        type="button"
                                                        onClick={startCamera}
                                                        className="text-[10px] font-black bg-brand-50 text-brand-600 px-3 py-1 rounded-full border border-brand-100 hover:bg-brand-100 transition-colors"
                                                    >
                                                        📷 Take Photo
                                                    </button>
                                                )}
                                                {isCameraMode && (
                                                    <button 
                                                        type="button"
                                                        onClick={stopCamera}
                                                        className="text-[10px] font-black bg-red-50 text-red-600 px-3 py-1 rounded-full border border-red-100 hover:bg-red-100 transition-colors"
                                                    >
                                                        ✕ Cancel Camera
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {isCameraMode ? (
                                            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border-2 border-brand-500 shadow-xl">
                                                <video 
                                                    ref={videoRef} 
                                                    autoPlay 
                                                    playsInline 
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                                                    <button 
                                                        type="button"
                                                        onClick={capturePhoto}
                                                        className="w-14 h-14 bg-white rounded-full border-4 border-brand-500 flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                                                    >
                                                        <div className="w-10 h-10 bg-brand-500 rounded-full"></div>
                                                    </button>
                                                </div>
                                                <canvas ref={canvasRef} className="hidden" />
                                            </div>
                                        ) : (
                                            <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-200 hover:border-brand-400 rounded-2xl cursor-pointer bg-gray-50 hover:bg-green-50 transition-all px-4 py-6 group">
                                                {imagePreview ? (
                                                    <div className="relative w-full">
                                                        <img src={imagePreview} alt="Preview" className="w-full h-40 object-cover rounded-xl" />
                                                        <div className="absolute top-2 right-2 flex space-x-2">
                                                            {capturedImage && (
                                                                <button 
                                                                    type="button"
                                                                    onClick={startCamera}
                                                                    className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-md text-brand-500 hover:text-brand-600 active:scale-95 transition-all"
                                                                    title="Retake Photo"
                                                                >
                                                                    🔄
                                                                </button>
                                                            )}
                                                        </div>
                                                        <p className="text-center text-xs font-bold text-gray-400 mt-2">
                                                            {capturedImage ? '✨ Photo Captured! Click to change' : 'Click to change image'}
                                                        </p>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <div className="text-4xl mb-2">🖼️</div>
                                                        <p className="font-black text-gray-500 group-hover:text-brand-500 text-sm transition-colors">Click to upload from gallery</p>
                                                        <p className="text-xs text-gray-300 font-bold mt-1">PNG, JPG, JPEG, WEBP</p>
                                                    </>
                                                )}
                                                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                                            </label>
                                        )}
                                    </div>
                                </div>

                                {error && (
                                    <div className="bg-red-50 text-red-600 px-5 py-3 rounded-2xl font-bold text-sm border border-red-100">{error}</div>
                                )}
                                {submitSuccess && (
                                    <div className="bg-green-50 text-green-700 px-5 py-3 rounded-2xl font-bold text-sm border border-green-100 flex items-center space-x-2">
                                        <span>✅</span>
                                        <span>Listing submitted! Vendors will review your produce shortly.</span>
                                    </div>
                                )}

                                <button type="submit" disabled={submitting}
                                    className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-[1.5rem] font-black text-lg transition-all shadow-xl shadow-brand-500/20 active:scale-95 disabled:opacity-50">
                                    {submitting ? 'Submitting...' : '🌿 Submit Listing'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* --- SIDEBAR: My Listings --- */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100">
                                <h2 className="text-xl font-black text-gray-900 mb-1">My Listings</h2>
                                <p className="text-xs text-gray-400 font-bold">Enter your phone number above then click below</p>
                            </div>
                            <div className="p-6">
                                <button onClick={() => loadMyListings()}
                                    disabled={!form.phone || loadingListings}
                                    className="w-full py-3 bg-gray-50 hover:bg-brand-50 border border-gray-200 hover:border-brand-300 text-gray-700 hover:text-brand-600 rounded-2xl font-black text-sm transition-all disabled:opacity-40">
                                    {loadingListings ? 'Loading...' : '🔍 View My Listings'}
                                </button>

                                {listingsLoaded && (
                                    <div className="mt-6 space-y-4">
                                        {myListings.length === 0 ? (
                                            <div className="text-center py-8">
                                                <p className="text-4xl mb-3">🌱</p>
                                                <p className="text-gray-400 font-bold text-sm">No listings yet. Submit your first listing!</p>
                                            </div>
                                        ) : (
                                            myListings.map(listing => (
                                                <div key={listing.id} className="p-4 bg-gray-50 rounded-[1.5rem] border border-gray-100 space-y-3">
                                                    {listing.image_url && (
                                                        <img src={`http://localhost:8080${listing.image_url.startsWith('/') ? listing.image_url : `/${listing.image_url}`}`} alt={listing.product_name}
                                                            className="w-full h-28 object-cover rounded-xl"
                                                            onError={e => e.target.style.display = 'none'} />
                                                    )}
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="font-black text-gray-900">{listing.product_name}</p>
                                                            <p className="text-xs text-gray-400 font-bold">{listing.category} • {listing.quantity}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <p className="text-xs text-gray-400 font-bold">📍 {listing.location}</p>
                                                        {statusBadge(listing.status)}
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* How it works */}
                        <div className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-[2rem] p-6 border border-green-100">
                            <h3 className="font-black text-gray-900 mb-4">How it works</h3>
                            <div className="space-y-3">
                                {[
                                    { icon: '📝', text: 'List your garden produce with a photo' },
                                    { icon: '👀', text: 'Registered vendors browse your listing' },
                                    { icon: '🤝', text: 'First vendor to accept gets your contact' },
                                    { icon: '💬', text: 'Discuss pickup and negotiate price directly' },
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start space-x-3">
                                        <span className="text-2xl">{step.icon}</span>
                                        <p className="text-sm font-bold text-gray-600 pt-1">{step.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrowSell;
