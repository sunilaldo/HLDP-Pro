import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (item, type) => {
        setCart((prev) => {
            const sq = item.selected_quantity || "1 unit";
            const qty = item.quantity || 1;
            const price = item.price || 0;
            
            const existing = prev.find((i) => i.id === item.id && i.type === type && (i.selected_quantity || "1 unit") === sq);
            if (existing) {
                return prev.map((i) =>
                    i.id === item.id && i.type === type && (i.selected_quantity || "1 unit") === sq 
                        ? { ...i, quantity: i.quantity + qty } 
                        : i
                );
            }
            return [...prev, { ...item, type, selected_quantity: sq, quantity: qty, price: price }];
        });
    };

    const removeFromCart = (itemId, type, selectedQuantity) => {
        setCart((prev) => prev.filter((i) => !(i.id === itemId && i.type === type && i.selected_quantity === selectedQuantity)));
    };

    const updateQuantity = (itemId, type, selectedQuantity, delta) => {
        setCart((prev) =>
            prev.map((i) =>
                i.id === itemId && i.type === type && i.selected_quantity === selectedQuantity
                    ? { ...i, quantity: Math.max(1, i.quantity + delta) }
                    : i
            )
        );
    };

    const clearCart = () => setCart([]);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
