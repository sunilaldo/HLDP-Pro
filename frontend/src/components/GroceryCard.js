import React from 'react';
import SafeImage from './SafeImage';

const GroceryCard = ({ item, onAddToCart, onViewDetails }) => {

    const handleAddClick = () => {
        const cartItem = {
            ...item,
            selected_quantity: item.unit,
            unit_price: item.price,
            total_price: item.price,
            quantity: 1,
            price: item.price 
        };
        onAddToCart(cartItem);
    };

    return (
        <div 
            onClick={() => onViewDetails(item)}
            className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1.5 flex flex-col h-full relative cursor-pointer"
        >
            <div className="relative h-48 overflow-hidden bg-gray-50">
                <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black shadow-sm uppercase tracking-wider text-gray-900">
                    {item.category}
                </div>
            </div>
            
            <div className="p-5 flex flex-col flex-grow">
                <div className="mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#3b8f03] transition-colors line-clamp-1">
                        {item.name}
                    </h3>
                    <p className="text-[13px] text-gray-500 mt-[2px] font-medium">{item.unit}</p>
                </div>
                {item.description && (
                    <p className="text-xs text-gray-400 line-clamp-2 mb-3 leading-relaxed">
                        {item.description}
                    </p>
                )}

                <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-xl font-black text-gray-900">₹{item.price}</span>
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAddClick();
                        }}
                        className="bg-[#f0f9ed] text-[#3b8f03] px-6 py-2 rounded-xl border border-[#3b8f03]/30 font-black hover:bg-[#3b8f03] hover:text-white active:scale-95 transition-all duration-300 flex items-center shadow-sm"
                    >
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GroceryCard;
