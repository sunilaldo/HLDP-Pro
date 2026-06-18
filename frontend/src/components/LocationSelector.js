import React, { useState } from 'react';
import { useAuth } from '../AuthContext';

const LocationSelector = () => {
    const { setLocation } = useAuth();
    const [manualCity, setManualCity] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const cities = [
        'Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 
        'Kolkata', 'Pune', 'Ahmedabad', 'Thanjavur', 'Mannargudi'
    ];

    const handleSelect = (city) => {
        setLocation(city);
    };

    const detectLocation = () => {
        setLoading(true);
        setError('');
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    // In a real app, we would use reverse geocoding here.
                    // For now, we simulate detecting a city.
                    setTimeout(() => {
                        setLocation('Chennai (Detected)');
                        setLoading(false);
                    }, 1000);
                } catch (err) {
                    setError('Failed to detect location');
                    setLoading(false);
                }
            },
            () => {
                setError('Unable to retrieve your location');
                setLoading(false);
            }
        );
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="p-8">
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Delivery Location</h2>
                    <p className="text-gray-500 mb-8 font-medium">Select your city to see available food and groceries</p>

                    <button
                        onClick={detectLocation}
                        disabled={loading}
                        className="w-full mb-6 flex items-center justify-center space-x-3 bg-brand-50 hover:bg-brand-100 text-brand-500 py-4 rounded-2xl transition-all font-bold border-2 border-brand-100 group"
                    >
                        {loading ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-500"></div>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>Use my current location</span>
                            </>
                        )}
                    </button>

                    {error && <p className="text-red-500 text-sm mb-4 text-center font-medium">{error}</p>}

                    <div className="relative mb-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-100"></div>
                        </div>
                        <div className="relative flex justify-center text-sm uppercase">
                            <span className="bg-white px-4 text-gray-400 font-bold">or select manually</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                        {cities.map(city => (
                            <button
                                key={city}
                                onClick={() => handleSelect(city)}
                                className="text-left px-4 py-3 rounded-xl border border-gray-100 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600 transition-all font-semibold text-gray-700 text-sm"
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="bg-gray-50 p-6 border-t border-gray-100">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Enter area or city manually..."
                            className="w-full pl-4 pr-12 py-4 rounded-2xl border-2 border-gray-100 focus:border-brand-500 focus:outline-none transition-all font-medium"
                            value={manualCity}
                            onChange={(e) => setManualCity(e.target.value)}
                        />
                        <button 
                            onClick={() => manualCity && handleSelect(manualCity)}
                            className="absolute right-2 top-2 bottom-2 bg-brand-500 text-white px-4 rounded-xl font-bold hover:bg-brand-600 transition-colors"
                        >
                            Go
                        </button>
                    </div>
                </div>
            </div>
            
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #cbd5e1;
                }
            `}</style>
        </div>
    );
};

export default LocationSelector;
