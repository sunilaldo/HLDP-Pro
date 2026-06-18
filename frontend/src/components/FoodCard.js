import React from 'react';
import SafeImage from './SafeImage';

const FoodCard = ({ item, onAddToCart, onViewDetails }) => {
    const handleAddClick = () => {
        const cartItem = {
            ...item,
            selected_quantity: item.unit,
            unit_price: item.price,
            total_price: item.price,
            quantity: 1 
        };
        onAddToCart(cartItem);
    };

    return (
        <div 
            onClick={() => onViewDetails(item)}
            className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col h-full relative cursor-pointer"
        >
            <div className="relative h-56 overflow-hidden bg-gray-50">
                <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-900 shadow-sm">
                    {item.category}
                </div>
                <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                    <div className="flex items-center bg-brand-500/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold transform translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1 fill-current" viewBox="0 0 24 24"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
                        {item.rating}
                    </div>
                    <div className={`flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase text-white ${item.isVeg ? 'bg-green-500' : 'bg-red-500'} transform translate-y-12 group-hover:translate-y-0 transition-transform duration-300 delay-75 shadow-sm`}>
                        {item.isVeg ? (
                            <><span className="w-2 h-2 rounded-full bg-white mr-1 inline-block"></span> Veg</>
                        ) : (
                            <><span className="w-2 h-2 rounded-full border border-white mr-1 inline-block"></span> Non</>
                        )}
                    </div>
                </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-500 transition-colors line-clamp-1">
                        {item.name}
                    </h3>
                    <p className="text-[13px] text-gray-500 mt-[2px] font-medium">{item.unit}</p>
                </div>
                {item.description && (
                    <p className="text-xs text-gray-400 line-clamp-2 mb-2 leading-relaxed">
                        {item.description}
                    </p>
                )}
                <p className="text-gray-500 text-xs mb-4 flex items-center line-clamp-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
                    </svg>
                    {item.restaurant}
                </p>

                <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-xl font-black text-gray-900">₹{item.price}</span>
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAddClick();
                        }}
                        className="bg-gray-100 text-brand-600 px-6 py-2.5 rounded-xl font-black hover:bg-brand-500 hover:text-white hover:shadow-lg hover:shadow-brand-500/20 active:scale-95 transition-all duration-300 flex items-center shadow-sm border border-gray-200"
                    >
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
