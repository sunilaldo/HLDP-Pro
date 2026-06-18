import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { publicService } from '../api';
import { useCart } from '../CartContext';

const StoreDetails = () => {
    const { id } = useParams();
    const [store, setStore] = useState(null);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const history = useHistory();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resStore, resItems] = await Promise.all([
                    publicService.getStores().then(r => r.data.find(x => x.id === parseInt(id))),
                    publicService.getStoreItems(id)
                ]);
                setStore(resStore);
                setItems(resItems.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) return <div className="p-20 text-center text-brand-500 font-bold">Loading Grocery Store...</div>;
    if (!store) return <div className="p-20 text-center text-red-500">Store not found</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="bg-brand-50 p-10 rounded-3xl mb-12 animate-fade-in border border-brand-100">
                <h1 className="text-5xl font-black text-brand-900 mb-3">{store.name}</h1>
                <p className="text-brand-900/70 text-xl font-medium">{store.description}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {items.map(item => (
                    <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group flex flex-col">
                        <div className="aspect-square bg-gray-50 rounded-xl mb-4 overflow-hidden flex items-center justify-center text-3xl">
                            📦
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-gray-500 text-xs mb-3 flex-grow">{item.category}</p>
                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-xl font-black text-gray-900">₹{item.price}</span>
                            <button
                                onClick={() => { addToCart(item, 'GROCERY'); }}
                                className="w-10 h-10 bg-brand-500 text-white rounded-full flex items-center justify-center font-bold text-2xl hover:bg-brand-600 transition-all transform active:rotate-90"
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StoreDetails;
