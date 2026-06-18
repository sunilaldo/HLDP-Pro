import React from 'react';
import { foodRescueCenters } from '../data/foodRescueCenters';

const FoodRescue = () => {
    return (
        <div className="bg-[#f5f7f4] min-h-screen pb-20">
            {/* Header Section */}
            <div className="bg-brand-500 text-white pt-[60px] pb-[80px] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-900 rounded-full blur-3xl"></div>
                </div>
                
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-[48px] font-bold mb-4 tracking-tight animate-in fade-in slide-in-from-top-6 duration-1000">
                        Food Rescue – Chennai
                    </h1>
                    <p className="text-[18px] text-white/80 max-w-[700px] mx-auto font-bold mb-6 animate-in fade-in slide-in-from-top-8 duration-1000 leading-relaxed">
                        Help reduce food wastage by donating excess food to verified orphanages, trusts, and homes near you.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-30">
                {/* Organizations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {foodRescueCenters.map(center => (
                        <div 
                            key={center.id}
                            className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="bg-brand-50 text-brand-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                                    {center.type}
                                </div>
                                <div className="text-brand-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
                                    </svg>
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-brand-500 transition-colors">
                                {center.name}
                            </h3>

                            <div className="space-y-3 mb-8 flex-grow">
                                <p className="text-gray-500 flex items-start text-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-brand-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <strong>Address:</strong> <span className="ml-1">{center.address}</span>
                                </p>
                                <p className="text-gray-500 flex items-center text-sm font-bold">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <strong>Phone:</strong> <span className="ml-1">{center.phone}</span>
                                </p>
                                <p className="text-gray-500 flex items-center text-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <strong>Contact:</strong> <span className="ml-1 font-bold text-gray-700">{center.contact}</span>
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-auto">
                                <a 
                                    href={`tel:${center.phone === 'N/A' ? '' : center.phone}`}
                                    className={`py-3.5 rounded-2xl font-black text-sm flex items-center justify-center space-x-2 transition-all ${center.phone === 'N/A' ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-brand-500 text-white hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/20 active:scale-95'}`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span>Call Now</span>
                                </a>
                                <a 
                                    href={`https://www.google.com/maps/search/${encodeURIComponent(center.name)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-gray-100 text-gray-700 py-3.5 rounded-2xl font-black text-sm hover:bg-gray-200 active:scale-95 transition-all flex items-center justify-center space-x-2 border border-gray-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>View Location</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FoodRescue;
