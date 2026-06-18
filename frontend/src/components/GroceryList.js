import React, { useState, useMemo } from 'react';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { useHistory } from 'react-router-dom';
import { groceryItems } from '../data/groceryData';
import GroceryCard from './GroceryCard';
import ProductDetailsModal from './ProductDetailsModal';

const GroceryList = ({ searchTerm = "" }) => {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const history = useHistory();
    const [showPopup, setShowPopup] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [selectedCategory, setSelectedCategory] = useState("All");
    
    const categories = ["All", ...new Set(groceryItems.map(i => i.category))];

    const filteredItems = useMemo(() => {
        return groceryItems.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.category.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    const handleAddToCart = (item) => {
        if (!user) {
            setShowPopup(true);
            setTimeout(() => setShowPopup(false), 3000);
            return;
        }
        addToCart(item, 'GROCERY');
    };

    return (
        <div className="py-10">
            {showPopup && (
                <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-300">
                    <div className="bg-gray-900/90 backdrop-blur-md text-white px-8 py-4 rounded-2xl shadow-2xl font-bold flex items-center space-x-3 border border-white/10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>Please login to add items to cart.</span>
                    </div>
                </div>
            )}

            <div className="flex items-center mb-8 gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <span className="font-bold text-gray-700">Category:</span>
                <select 
                    className="bg-gray-50 border border-gray-200 text-gray-900 font-bold rounded-xl focus:ring-brand-500 focus:border-brand-500 block w-full sm:w-auto p-2.5 outline-none transition-all"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredItems.map((item) => (
                    <GroceryCard key={item.id} item={item} onAddToCart={handleAddToCart} onViewDetails={setSelectedProduct} />
                ))}
            </div>
            {filteredItems.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm mt-8">
                    <p className="text-gray-400 font-bold text-xl uppercase tracking-widest">No matching products found</p>
                </div>
            )}
            {selectedProduct && <ProductDetailsModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
        </div>
    );
};

export default GroceryList;
