import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { orderService } from '../api';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
    const { user } = useAuth();
    const history = useHistory();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCheckout = () => {
        if (!user) {
            history.push('/login');
            return;
        }
        history.push('/checkout');
    };

    if (cart.length === 0) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 space-y-4">
            <div className="text-8xl">🛒</div>
            <h2 className="text-3xl font-black text-gray-900">Your cart is empty</h2>
            <p className="text-gray-500 font-medium">Add some items from your favorite stores!</p>
            <Link to="/" className="px-8 py-3 bg-brand-500 text-white rounded-xl font-bold shadow-lg hover:bg-brand-600 transition-all">
                Browse Now
            </Link>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-black text-gray-900 mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cart.map(item => (
                        <div key={`${item.type}-${item.id}-${item.selected_quantity}`} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-2xl border border-gray-100">
                                    {item.type === 'FOOD' ? '🍱' : '🛍️'}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-xs text-gray-500 font-bold mb-1">{item.selected_quantity}</p>
                                    <p className="text-brand-500 font-bold">₹{item.price * item.quantity}</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6">
                                <div className="flex items-center bg-gray-100 p-1 rounded-lg">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.type, item.selected_quantity, -1)}
                                        className="w-8 h-8 flex items-center justify-center font-bold hover:bg-gray-200 rounded-md transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.type, item.selected_quantity, 1)}
                                        className="w-8 h-8 flex items-center justify-center font-bold hover:bg-gray-200 rounded-md transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id, item.type, item.selected_quantity)}
                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    <span className="text-xl">🗑️</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-2xl sticky top-24">
                        <h2 className="text-2xl font-black mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-gray-400 font-medium">
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <div className="flex justify-between text-gray-400 font-medium">
                                <span>Delivery Fee</span>
                                <span>₹40</span>
                            </div>
                            <div className="pt-4 border-t border-gray-800 flex justify-between text-2xl font-black">
                                <span>Total</span>
                                <span>₹{total + 40}</span>
                            </div>
                        </div>

                        {error && <div className="bg-red-900/50 text-red-200 p-3 rounded-lg mb-4 text-xs">{error}</div>}

                        <button
                            onClick={handleCheckout}
                            disabled={loading}
                            className={`w-full py-4 bg-brand-500 text-white rounded-xl font-bold text-lg hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/20 ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? 'Processing...' : `Pay ₹${total + 40}`}
                        </button>
                        {!user && <p className="mt-4 text-xs text-center text-gray-500">Please login to complete your order</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
