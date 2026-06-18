import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { publicService } from '../api';
import { useCart } from '../CartContext';

const RestaurantDetails = () => {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [menu, setMenu] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const history = useHistory();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resRest, resMenu] = await Promise.all([
                    publicService.getRestaurants().then(r => r.data.find(x => x.id === parseInt(id))),
                    publicService.getRestaurantMenu(id)
                ]);
                setRestaurant(resRest);
                setMenu(resMenu.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) return <div className="p-20 text-center animate-pulse text-brand-500 font-bold">Loading Menu...</div>;
    if (!restaurant) return <div className="p-20 text-center text-red-500">Restaurant not found</div>;

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="mb-10 animate-fade-in">
                <h1 className="text-4xl font-black text-gray-900 mb-2">{restaurant.name}</h1>
                <p className="text-gray-600 text-lg mb-4">{restaurant.description}</p>
                <div className="inline-flex items-center px-3 py-1 bg-green-50 text-green-700 text-sm font-bold rounded-full border border-green-100">
                    Open Now
                </div>
            </div>

            <h2 className="text-2xl font-black text-gray-900 mb-6 pb-2 border-b-4 border-brand-100 inline-block">Menu</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menu.map(item => (
                    <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-start hover:shadow-md transition-shadow">
                        <div className="flex-1 pr-4">
                            <div className="flex items-center mb-1">
                                <span className={`w-3 h-3 rounded-full mr-2 ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                            </div>
                            <p className="text-gray-500 text-sm mb-3">{item.description}</p>
                            <p className="text-xl font-black text-brand-600">₹{item.price}</p>
                        </div>
                        <button
                            onClick={() => { addToCart(item, 'FOOD'); }}
                            className="px-6 py-2 bg-white text-brand-500 border-2 border-brand-500 rounded-xl font-black hover:bg-brand-500 hover:text-white transition-all transform active:scale-95"
                        >
                            ADD
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RestaurantDetails;
