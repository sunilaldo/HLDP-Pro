import React, { useRef } from 'react';

const CategorySlider = ({ title, categories, shape = 'circle', onCategoryClick }) => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' 
                ? scrollLeft - clientWidth * 0.7 
                : scrollLeft + clientWidth * 0.7;
            
            scrollRef.current.scrollTo({
                left: scrollTo,
                behavior: 'smooth'
            });
        }
    };

    const isCircle = shape === 'circle';
    const imgSize = isCircle ? 'w-[100px] h-[100px]' : 'w-[120px] h-[120px]';
    const roundedClass = isCircle ? 'rounded-full' : 'rounded-2xl';

    // Duplicate categories for seamless infinite scroll
    const duplicatedCategories = [...categories, ...categories, ...categories];

    return (
        <div className="mb-16 relative overflow-hidden">
            <div className="flex items-center justify-between mb-8 px-2">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
                <div className="flex space-x-2">
                    <button 
                        onClick={() => scroll('left')}
                        className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50 text-gray-600 transition-all border border-gray-100 relative z-20"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button 
                        onClick={() => scroll('right')}
                        className="p-2 rounded-full bg-brand-500 shadow-md hover:bg-brand-600 text-white transition-all shadow-brand-500/20 relative z-20"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="category-scroll-container">
                <div 
                    ref={scrollRef}
                    className="flex gap-8 pb-4 animate-scroll hover:pause-animation overflow-x-auto no-scrollbar"
                >
                    {duplicatedCategories.map((cat, index) => (
                        <div 
                            key={index} 
                            onClick={() => onCategoryClick && onCategoryClick(cat.name)}
                            className="flex-shrink-0 flex flex-col items-center group cursor-pointer"
                        >
                            <div className={`${imgSize} overflow-hidden ${roundedClass} shadow-md group-hover:scale-105 transition-transform duration-300 mb-4 border-2 border-transparent group-hover:border-brand-500/20`}>
                                <img 
                                    src={`${cat.image}?auto=format&fit=crop&q=80&w=300`} 
                                    alt={cat.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.src = "https://via.placeholder.com/120";
                                    }}
                                />
                            </div>
                            <span className="text-sm font-black text-gray-700 group-hover:text-brand-500 transition-colors text-center max-w-[120px]">
                                {cat.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            
            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .category-scroll-container {
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
                @keyframes scrollCategories {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    animation: scrollCategories 40s linear infinite;
                    width: max-content;
                }
                .hover\:pause-animation:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
};

export default CategorySlider;
