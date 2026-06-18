import React, { useState, useEffect, useRef } from 'react';

import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import recipes from '../data/recipes';
import { groceryItems } from '../data/groceryData';

// ── helpers ────────────────────────────────────────────────────────────────
const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const makeMsg = (text, sender, extra = {}) => ({
    id: Date.now() + Math.random(),
    text,
    sender,
    time: formatTime(new Date()),
    ...extra,
});

// ── response engine ────────────────────────────────────────────────────────
const getBotResponse = (query) => {
    const q = query.toLowerCase().trim();

    // ── greetings ──
    const greetings = ['hi', 'hello', 'hii', 'hey', 'helo', 'hiya', 'howdy', 'vanakkam', 'namaste', 'good morning', 'good evening', 'good afternoon', 'good night', 'sup', 'whats up', "what's up"];
    if (greetings.some(g => q === g || q.startsWith(g + ' ') || q.endsWith(' ' + g))) {
        if (q.includes('vanakkam') || q.includes('namaste')) {
            return "Vanakkam! 😊 I'm the HLDP assistant. I can help you find foods, groceries, recipes, and guide you through ordering. How can I help you today?";
        }
        if (q.includes('morning')) return "Good morning! ☀️ Welcome to HLDP. Start your day right — shall I suggest a breakfast recipe or help you order?";
        if (q.includes('evening')) return "Good evening! 🌙 Welcome to HLDP. Craving something for dinner? Let me help!";
        if (q.includes('night')) return "Good night! 🌟 Need a late-night snack recipe or want to browse our menu?";
        const picks = [
            "Hello! 👋 Welcome to HLDP. How can I help you today?",
            "Hi there! 😄 Need help with food orders, groceries, or cooking recipes?",
            "Hey! 👋 I'm your HLDP Assistant. Ask me about food, recipes, groceries, or delivery!",
        ];
        return picks[Math.floor(Math.random() * picks.length)];
    }

    // ── recipe key matching ──
    // 1) Exact substring match against all recipe keys
    const recipeIntent = q.includes('recipe') || q.includes('how to') || q.includes('how do i')
        || q.includes('make') || q.includes('cook') || q.includes('prepare') || q.includes('step');

    if (recipeIntent) {
        for (const [key, recipe] of Object.entries(recipes)) {
            if (q.includes(key)) return { recipe };
        }

        // 2) Alias / partial keyword → first matching recipe key
        const aliases = {
            // South Indian
            'dosa': 'masala dosa', 'rava dosa': 'rava dosa', 'onion dosa': 'onion dosa',
            'ghee roast': 'ghee roast', 'poori': 'poori masala', 'puri': 'poori masala',
            'uttapam': 'tomato uttapam', 'idli': 'idli', 'vada': 'medhu vada',
            'medu vada': 'medhu vada', 'medhu': 'medhu vada', 'pongal': 'pongal',
            'upma': 'upma', 'appam': 'appam', 'idiyappam': 'idiyappam', 'string hoppers': 'idiyappam',
            // Biryani
            'biryani': 'chicken biryani', 'chicken biryani': 'chicken biryani',
            'mutton biryani': 'mutton biryani', 'egg biryani': 'egg biryani',
            'veg biryani': 'veg biryani', 'hyderabadi': 'hyderabadi biryani',
            'paneer biryani': 'paneer biryani',
            // Rice
            'fried rice': 'fried rice', 'chicken fried rice': 'chicken fried rice',
            'egg fried rice': 'egg fried rice', 'veg fried rice': 'fried rice',
            'schezwan rice': 'schezwan fried rice', 'schezwan fried': 'schezwan fried rice',
            'jeera rice': 'jeera rice', 'cumin rice': 'jeera rice',
            'lemon rice': 'lemon rice', 'curd rice': 'curd rice',
            // North Indian
            'butter chicken': 'butter chicken', 'chicken tikka masala': 'chicken tikka masala',
            'tikka masala': 'chicken tikka masala', 'paneer butter masala': 'paneer butter masala',
            'paneer tikka': 'paneer tikka', 'dal tadka': 'dal tadka', 'dal makhani': 'dal makhani',
            'chole bhature': 'chole bhature', 'rajma': 'rajma masala', 'palak paneer': 'palak paneer',
            'tandoori chicken': 'tandoori chicken', 'chicken curry': 'chicken curry',
            'aloo gobi': 'aloo gobi', 'egg curry': 'egg curry',
            // Chinese
            'noodles': 'noodles', 'hakka': 'hakka noodles', 'hakka noodles': 'hakka noodles',
            'schezwan noodles': 'schezwan noodles', 'chicken noodles': 'chicken noodles',
            'veg noodles': 'noodles', 'manchurian': 'gobi manchurian',
            'gobi manchurian': 'gobi manchurian', 'veg manchurian': 'veg manchurian',
            'chicken manchurian': 'chicken manchurian', 'chili chicken': 'chili chicken',
            'chili paneer': 'chili paneer', 'spring rolls': 'spring rolls',
            // Fast Food
            'burger': 'burger', 'veg burger': 'burger', 'chicken burger': 'chicken burger',
            'double cheese burger': 'double cheese burger', 'cheese burger': 'double cheese burger',
            'french fries': 'french fries', 'fries': 'french fries',
            'cheese fries': 'cheese fries', 'nuggets': 'chicken nuggets',
            'chicken nuggets': 'chicken nuggets', 'hot dog': 'hot dog',
            'sandwich': 'sandwich', 'veg sandwich': 'veg sandwich',
            'chicken sandwich': 'chicken sandwich', 'club sandwich': 'club sandwich',
            // Arabian
            'shawarma': 'shawarma', 'shawarma roll': 'shawarma roll',
            'falafel': 'falafel wrap', 'kebab': 'chicken kebab',
            'chicken kebab': 'chicken kebab', 'mutton kebab': 'mutton kebab',
            'seekh kebab': 'mutton kebab', 'grilled chicken': 'grilled chicken',
            'alfaham': 'chicken alfaham',
            // Italian
            'pasta': 'pasta', 'red sauce pasta': 'red sauce pasta',
            'white sauce pasta': 'white sauce pasta', 'penne': 'penne pasta',
            'penne pasta': 'penne pasta', 'alfredo': 'chicken alfredo',
            'chicken alfredo': 'chicken alfredo', 'spaghetti': 'spaghetti',
            'lasagna': 'lasagna', 'pizza': 'pizza', 'veg pizza': 'veg pizza',
            'chicken pizza': 'chicken pizza', 'garlic bread': 'garlic bread',
            'cheese garlic bread': 'cheese garlic bread',
            // Snacks
            'samosa': 'samosa', 'pakoda': 'pakoda', 'pakora': 'pakoda',
            'onion pakoda': 'onion pakoda', 'cutlet': 'cutlet',
            'veg puff': 'veg puff', 'egg puff': 'egg puff', 'chicken puff': 'chicken puff',
            'chicken 65': 'chicken 65', 'gobi 65': 'gobi 65',
            // Desserts
            'gulab jamun': 'gulab jamun', 'rasgulla': 'rasgulla',
            'jalebi': 'jalebi', 'chocolate cake': 'chocolate cake',
            'black forest': 'black forest cake', 'brownie': 'brownie',
            'vanilla ice cream': 'vanilla ice cream', 'chocolate ice cream': 'chocolate ice cream',
            'strawberry ice cream': 'strawberry ice cream', 'ice cream': 'ice cream',
            'falooda': 'falooda',
        };

        for (const [alias, recipeKey] of Object.entries(aliases)) {
            if (q.includes(alias) && recipes[recipeKey]) return { recipe: recipes[recipeKey] };
        }

        // 3) Generic template for any unknown food name
        const dishName = q
            .replace(/recipe|how to make|how to cook|how do i make|how do i cook|prepare|cooking steps for/gi, '')
            .replace(/[?!.]/g, '').trim();
        const named = dishName.length > 2 ? `${dishName.charAt(0).toUpperCase()}${dishName.slice(1)}` : 'this dish';
        return {
            recipe: {
                name: named,
                prepTime: '20 minutes',
                cookTime: '30 minutes',
                serves: '3–4 people',
                ingredients: [
                    'Main protein or vegetable (as needed)',
                    'Onion', 'Tomato', 'Ginger garlic paste',
                    'Spices (turmeric, chili powder, coriander, garam masala)',
                    'Cooking oil', 'Salt', 'Fresh coriander (garnish)',
                ],
                cartIngredients: ['Onion', 'Tomato', 'Cooking Oil'],
                preparation: [
                    'Clean and cut the main ingredient into portions.',
                    'Chop onions and tomatoes.',
                ],
                instructions: [
                    'Heat oil in a pan on medium heat.',
                    'Sauté onions until golden brown.',
                    'Add ginger garlic paste and cook 1 minute.',
                    'Add tomatoes and cook until soft.',
                    'Add spice powders and salt; cook until oil separates.',
                    'Add the main ingredient and cook thoroughly.',
                    'Add water to adjust consistency and simmer 10–15 minutes.',
                    'Garnish with fresh coriander and serve hot.',
                ],
                servingSuggestions: `Serve ${named} with rice or Indian breads like roti and naan.`,
            }
        };
    }


    // ── food recommendations ──
    const hungryWords = ['what should i eat', 'what to eat', 'suggest', 'recommend', 'hungry', 'best food', 'popular food', 'top food', 'what food', 'show food', 'popular dishes', 'what dishes'];
    if (hungryWords.some(w => q.includes(w))) {
        return "Here are some popular dishes on HLDP 🍽️\n\n• 🍗 Chicken Biryani\n• 🥞 Masala Dosa\n• 🧀 Paneer Butter Masala\n• 🍳 Egg Fried Rice\n• 🌮 Chicken Shawarma\n• 🍕 Margherita Pizza\n• 🍜 Gobi Manchurian\n• 🍩 Gulab Jamun\n\nWould you like a recipe or want to order one of these?";
    }

    // ── show recipes list ──
    if (q.includes('show recipe') || q.includes('list recipe') || q.includes('what recipe') || q.includes('all recipe') || q.includes('recipe list')) {
        return "I have detailed recipes for 📖\n\n🇮🇳 South Indian — Idli, Masala Dosa, Plain Dosa, Upma, Pongal, Appam, Idiyappam, Medhu Vada\n🍚 Biryani — Chicken, Mutton, Egg, Veg, Hyderabadi\n🇮🇳 North Indian — Butter Chicken, Paneer Butter Masala, Dal Tadka, Chole Bhature, Rajma Masala, Palak Paneer\n🍜 Chinese — Fried Rice, Chicken Fried Rice, Egg Fried Rice, Noodles, Chicken Noodles, Gobi Manchurian\n🍝 Italian — Red Sauce Pasta, White Sauce Pasta, Chicken Alfredo, Spaghetti, Lasagna\n🍔 Fast Food — Veg Burger, Chicken Burger, French Fries, Sandwich, Pizza\n🥟 Snacks — Samosa, Pakoda, Cutlet, Chicken 65, Gobi 65\n🍨 Desserts — Gulab Jamun, Rasgulla, Chocolate Cake, Brownie, Ice Cream, Falooda\n\nJust ask: 'How to make [dish]' 😊";
    }

    // ── grocery assistant ──
    const groceryWords = ['groceries', 'grocery', 'vegetable', 'vegetables', 'fruits', 'fruit', 'dairy', 'what do you sell', 'sell', 'buy grocery', 'grocery items', 'grocery list', 'fresh produce'];
    if (groceryWords.some(w => q.includes(w))) {
        return "Yes! 🛒 HLDP offers fresh groceries including:\n\n• 🥦 Fresh Vegetables\n• 🍎 Fresh Fruits\n• 🥛 Dairy Products (milk, curd, paneer, ghee)\n• 🌾 Rice & Grains\n• 🫙 Pulses & Dals\n• 🫒 Cooking Oils\n• 🌶️ Masalas & Spices\n• 🍪 Snacks & Packaged Food\n• 🧹 Household Essentials\n\nVisit the 'Groceries' section to browse all items!";
    }

    // ── delivery info ──
    const deliveryWords = ['delivery', 'how long', 'when will', 'deliver', 'delivery time', 'how fast', 'arrive', 'minutes', 'shipping'];
    if (deliveryWords.some(w => q.includes(w))) {
        return "🛵 HLDP delivers food and groceries within approximately **30 minutes** depending on your location.\n\n• Food orders: 20–30 minutes\n• Grocery orders: 25–40 minutes\n• Live order tracking is available in your order history.\n\nNeed help placing an order?";
    }

    // ── ordering help ──
    if (q.includes('order') || q.includes('place order') || q.includes('checkout') || q.includes('cart')) {
        return "🛍️ To place an order on HLDP:\n\n1. Browse items from the Foods or Groceries section\n2. Click 'Add to Cart' on the items you want\n3. Click the 🛒 cart icon at the top\n4. Review your items and click 'Checkout'\n5. Complete payment using UPI, Card, or Cash on Delivery\n\nNeed any more help?";
    }

    // ── payment ──
    if (q.includes('payment') || q.includes('pay') || q.includes('upi') || q.includes('card') || q.includes('cash')) {
        return "💳 HLDP supports multiple payment methods:\n\n• UPI (Google Pay, PhonePe, Paytm)\n• Debit / Credit Cards\n• Net Banking\n• Cash on Delivery\n\nAll payments are 100% secure!";
    }

    // ── account / login ──
    if (q.includes('account') || q.includes('login') || q.includes('signup') || q.includes('register') || q.includes('password') || q.includes('otp')) {
        return "🔐 To create an account:\n\n1. Click 'Create Account' on the Login page\n2. Fill in your details\n3. Verify your email with the OTP sent to you\n4. Login and start ordering!\n\nForgot password? Use the 'Forgot Password' link on the login page.";
    }

    // ── food-general ──
    if (q.includes('food') || q.includes('menu') || q.includes('items') || q.includes('dishes') || q.includes('eat')) {
        return "🍽️ HLDP has a wide range of foods!\n\n• South Indian (Idli, Dosa, Biryani)\n• North Indian (Butter Chicken, Paneer, Dal)\n• Chinese (Fried Rice, Noodles, Manchurian)\n• Italian (Pasta, Pizza, Lasagna)\n• Fast Food (Burgers, Fries, Sandwiches)\n• Snacks & Desserts\n\nCheck the 'Foods' section or ask me for any specific recipe!";
    }

    // ── biryani general ──
    if (q.includes('biryani') && !q.includes('recipe') && !q.includes('how to') && !q.includes('make')) {
        return "🍚 We have several Biryani options on HLDP:\n\n• Chicken Biryani\n• Mutton Biryani\n• Egg Biryani\n• Veg Biryani\n• Hyderabadi Biryani\n\nWant me to show you a recipe? Just ask 'How to make Chicken Biryani'!";
    }

    // ── conversational ──
    if (q.includes('thank') || q.includes('thanks') || q.includes('thx') || q.includes('ty')) {
        return "You're welcome! 😊 Let me know if you need help with anything else.";
    }
    if (q === 'bye' || q.includes('bye') || q.includes('goodbye') || q.includes('good bye') || q.includes('see you') || q.includes('later')) {
        return "Goodbye! 👋 Have a great day and enjoy your meals with HLDP. Come back anytime! 🍽️";
    }
    if (q.includes('good') && (q.includes('great') || q.includes('nice') || q.includes('awesome') || q.includes('cool') || q.includes('excellent'))) {
        return "Glad to hear that! 😄 Let me know if you need anything else from HLDP.";
    }
    if (q === 'ok' || q === 'okay' || q === 'fine' || q === 'alright') {
        return "Sure! Feel free to ask if you need any help. 😊";
    }
    if (q.includes('help')) {
        return "🙋 I'm your HLDP Assistant! Here's what I can help with:\n\n• 🍽️ Food recommendations\n• 📖 Recipes (50+ dishes)\n• 🛒 Grocery information\n• 🛵 Delivery details\n• 💳 Payment methods\n• 🛍️ Placing orders\n\nJust type your question!";
    }

    // ── smart fallback ──
    const fallbacks = [
        "I'm not fully sure about that yet, but I can help with foods, groceries, recipes, and ordering on HLDP! 😊",
        "That's an interesting question! I can assist with food recipes, grocery items, delivery details, and ordering help.",
        "I didn't quite catch that, but I'm here to help! Try asking about a recipe, grocery availability, or delivery info. 🍽️",
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
};

// ── component ──────────────────────────────────────────────────────────────
const ChatBot = () => {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isMaximized, setIsMaximized] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([
        makeMsg("Hi! 👋 I'm HLDP Assistant — your mini food AI. Ask me about recipes, groceries, food recommendations, or delivery. Try: 'How to make Biryani' 🍽️", 'bot'),
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const { addToCart } = useCart();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen, isMaximized, isTyping]);

    if (!user) return null;

    const handleSend = (text = input) => {
        if (!text.trim()) return;
        const userMessage = makeMsg(text, 'user');
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            const response = getBotResponse(text);
            setIsTyping(false);
            if (typeof response === 'string') {
                setMessages(prev => [...prev, makeMsg(response, 'bot')]);
            } else if (response && response.recipe) {
                setMessages(prev => [...prev, { ...makeMsg('', 'bot'), recipe: response.recipe }]);
            }
        }, 900);
    };

    const checkMatch = (ingredient, groceryName) => {
        const ing = ingredient.toLowerCase();
        const gName = groceryName.toLowerCase();
        if (ing.includes(gName) || gName.includes(ing)) return true;
        if (ing.includes('rice') && gName.includes('rice')) return true;
        if (ing.includes('oil') && gName.includes('oil')) return true;
        if ((ing.includes('chili') || ing.includes('chilies')) && gName.includes('chili')) return true;
        return false;
    };

    const handleAddToCart = (recipe) => {
        let addedCount = 0;
        let missingCount = 0;
        recipe.ingredients.forEach(ingName => {
            const item = groceryItems.find(g => checkMatch(ingName, g.name));
            if (item) {
                addToCart(item, 'GROCERY');
                addedCount++;
            } else {
                missingCount++;
            }
        });
        
        let msg = "";
        if (addedCount > 0 && missingCount === 0) {
            msg = "Available ingredients have been added to your cart.";
        } else if (addedCount > 0 && missingCount > 0) {
            msg = "Available ingredients have been added to your cart.\n\nSome ingredients were not found in the grocery store.";
        } else {
            msg = "Some ingredients were not found in the grocery store.";
        }
        setMessages(prev => [...prev, makeMsg(msg, 'bot')]);
    };

    const quickButtons = [
        { label: '🍽️ Popular Foods', query: 'suggest popular foods' },
        { label: '🛒 View Groceries', query: 'what groceries do you have' },
        { label: '📖 Show Recipes', query: 'show recipes list' },
        { label: '🛵 Delivery Info', query: 'delivery time' },
        { label: '🙋 Help', query: 'help' },
    ];

    const windowClasses = isMaximized
        ? 'mb-4 w-[90vw] md:w-[680px] h-[85vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden transition-all duration-300'
        : 'mb-4 w-[360px] h-[540px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden transition-all duration-300';

    return (
        <div className="fixed bottom-[25px] right-[25px] z-[9999] flex flex-col items-end">
            {/* ── Chat Window ── */}
            {isOpen && (
                <div className={windowClasses}>
                    {/* Header */}
                    <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 text-white flex justify-between items-center shrink-0">
                        <div className="flex items-center space-x-3">
                            <div className="w-9 h-9 bg-brand-500 rounded-full flex items-center justify-center font-black text-xs shadow-lg">🤖</div>
                            <div>
                                <h3 className="font-black text-sm leading-tight">HLDP Assistant</h3>
                                <div className="flex items-center space-x-1 mt-0.5">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                    <span className="text-[10px] font-semibold text-gray-400">Online • AI Powered</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button onClick={() => setIsMaximized(!isMaximized)} className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg" title={isMaximized ? 'Minimize' : 'Maximize'}>
                                {isMaximized ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 011-1h4a1 1 0 110 2h-1.586l2.293 2.293a1 1 0 11-1.414 1.414L14 6.414V8a1 1 0 11-2 0V5zM3 12a1 1 0 011 1v1.586l2.293-2.293a1 1 0 111.414 1.414L5.414 14H7a1 1 0 110 2H3v-4zm12.707 3.293a1 1 0 01-1.414-1.414L14.586 14H13a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0v-1.586z" clipRule="evenodd" /></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H5.414l5.293 5.293a1 1 0 01-1.414 1.414L4 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 11-2 0V6.414l-5.293 5.293a1 1 0 01-1.414-1.414L14.586 5H13a1 1 0 110-2zM3 12a1 1 0 011 1v1.586l5.293-5.293a1 1 0 111.414 1.414L5.414 14H7a1 1 0 110 2H3v-4zm9.293-2.707a1 1 0 011.414 0L19 14.586V13a1 1 0 112 0v4a1 1 0 01-1 1h-4a1 1 0 110-2h1.586l-5.293-5.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                                )}
                            </button>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            </button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-grow p-4 overflow-y-auto bg-gray-50/50 space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                {msg.recipe ? (
                                    <div className={`bg-white text-gray-800 shadow-sm border border-gray-100 rounded-2xl rounded-tl-none p-4 space-y-3 ${isMaximized ? 'w-[95%]' : 'w-[95%]'}`}>
                                        <div className="border-b border-gray-100 pb-2">
                                            <h4 className="font-black text-brand-600 text-base">📖 Recipe: {msg.recipe.name}</h4>
                                            <div className="flex flex-wrap gap-2 mt-1">
                                                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">⏱ Prep: {msg.recipe.prepTime}</span>
                                                <span className="bg-orange-50 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full">🔥 Cook: {msg.recipe.cookTime}</span>
                                                <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">👥 Serves: {msg.recipe.serves}</span>
                                            </div>
                                        </div>

                                        <div className={isMaximized ? 'grid md:grid-cols-2 gap-4' : 'space-y-3'}>
                                            <div>
                                                <h5 className="font-black text-xs uppercase tracking-wider text-gray-400 mb-1.5">Ingredients</h5>
                                                <ul className="text-sm space-y-1">
                                                    {msg.recipe.ingredients.map((ing, i) => (
                                                        <li key={i} className="flex items-start space-x-1.5">
                                                            <span className="text-brand-500 mt-0.5">•</span>
                                                            <span>{ing}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <h5 className="font-black text-xs uppercase tracking-wider text-gray-400 mb-1.5">Preparation</h5>
                                                <ul className="text-sm space-y-1">
                                                    {msg.recipe.preparation.map((step, i) => (
                                                        <li key={i} className="flex items-start space-x-1.5">
                                                            <span className="font-bold text-gray-400 shrink-0">{i + 1}.</span>
                                                            <span>{step}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div>
                                            <h5 className="font-black text-xs uppercase tracking-wider text-gray-400 mb-1.5">Cooking Steps</h5>
                                            <ul className={`text-sm space-y-2 ${isMaximized ? 'grid md:grid-cols-2 gap-2' : ''}`}>
                                                {msg.recipe.instructions.map((step, i) => (
                                                    <li key={i} className="flex items-start space-x-2 bg-gray-50 p-2 rounded-lg">
                                                        <span className="bg-brand-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">{i + 1}</span>
                                                        <span className="leading-relaxed">{step}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {msg.recipe.servingSuggestions && (
                                            <div className="bg-brand-50 p-3 rounded-xl border border-brand-100">
                                                <h5 className="font-black text-xs uppercase tracking-wider text-brand-600 mb-1">🍽️ Serving Suggestion</h5>
                                                <p className="text-sm text-brand-800 leading-snug">{msg.recipe.servingSuggestions}</p>
                                            </div>
                                        )}

                                        <div className="mt-2 text-sm">
                                            {(() => {
                                                const availableProps = msg.recipe.ingredients
                                                    .map(ing => {
                                                        const item = groceryItems.find(g => {
                                                            const i = ing.toLowerCase();
                                                            const gName = g.name.toLowerCase();
                                                            if (i.includes(gName) || gName.includes(i)) return true;
                                                            if (i.includes('rice') && gName.includes('rice')) return true;
                                                            if (i.includes('oil') && gName.includes('oil')) return true;
                                                            if ((i.includes('chili') || i.includes('chilies')) && gName.includes('chili')) return true;
                                                            return false;
                                                        });
                                                        return item ? { displayName: item.name } : null;
                                                    })
                                                    .filter(Boolean);
                                                    
                                                const available = Array.from(new Set(availableProps.map(a => a.displayName)));

                                                const notAvailable = msg.recipe.ingredients.filter(ing => {
                                                    return !groceryItems.find(g => {
                                                        const i = ing.toLowerCase();
                                                        const gName = g.name.toLowerCase();
                                                        if (i.includes(gName) || gName.includes(i)) return true;
                                                        if (i.includes('rice') && gName.includes('rice')) return true;
                                                        if (i.includes('oil') && gName.includes('oil')) return true;
                                                        if ((i.includes('chili') || i.includes('chilies')) && gName.includes('chili')) return true;
                                                        return false;
                                                    });
                                                });

                                                return (
                                                    <div className="grid grid-cols-2 gap-3 pb-2">
                                                        {available.length > 0 && (
                                                            <div className="bg-green-50 p-3 rounded-xl border border-green-100 h-full">
                                                                <h5 className="font-black text-xs uppercase tracking-wider text-green-700 mb-1.5 flex items-center">Available in HLDP Grocery</h5>
                                                                <ul className="text-xs text-green-800 space-y-1 font-medium pb-1">
                                                                    {available.map((item, i) => (
                                                                        <li key={i} className="flex items-start break-words"><span className="mr-1.5 shrink-0">•</span><span className="break-words max-w-full">{item}</span></li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                        {notAvailable.length > 0 && (
                                                            <div className="bg-red-50 p-3 rounded-xl border border-red-100 h-full">
                                                                <h5 className="font-black text-xs uppercase tracking-wider text-red-700 mb-1.5 flex items-center">Not Available</h5>
                                                                <ul className="text-xs text-red-800 space-y-1 font-medium pb-1">
                                                                    {notAvailable.map((item, i) => (
                                                                        <li key={i} className="flex items-start break-words"><span className="mr-1.5 shrink-0">•</span><span className="capitalize break-words max-w-full">{item}</span></li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })()}
                                        </div>

                                        <button
                                            onClick={() => handleAddToCart(msg.recipe)}
                                            className="w-full bg-gray-900 text-white py-3 rounded-xl font-black text-sm hover:bg-brand-500 transition-all flex items-center justify-center space-x-2 shadow-lg active:scale-95"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                            <span>Add Ingredients to Cart</span>
                                        </button>
                                        <p className="text-[10px] text-gray-400 text-right">{msg.time}</p>
                                    </div>
                                ) : (
                                    <div className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-sm font-medium whitespace-pre-line ${
                                        msg.sender === 'user'
                                            ? 'bg-brand-500 text-white rounded-tr-none shadow-md'
                                            : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                                    }`}>
                                        {msg.text}
                                    </div>
                                )}
                                {!msg.recipe && (
                                    <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
                                )}
                            </div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <div className="flex items-start">
                                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Action Buttons */}
                    <div className="px-3 py-2 border-t border-gray-100 bg-white flex space-x-2 overflow-x-auto shrink-0" style={{ scrollbarWidth: 'none' }}>
                        {quickButtons.map((btn, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSend(btn.query)}
                                className="px-3 py-1.5 bg-gray-100 hover:bg-brand-50 text-gray-600 hover:text-brand-600 rounded-full text-xs font-bold transition-all border border-transparent hover:border-brand-100 whitespace-nowrap flex-shrink-0"
                            >
                                {btn.label}
                            </button>
                        ))}
                    </div>

                    {/* Input Area */}
                    <form
                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        className="p-3 bg-white border-t border-gray-100 flex items-center space-x-2 shrink-0"
                    >
                        <input
                            type="text"
                            placeholder="Ask me anything about food, recipes..."
                            className="flex-grow p-2.5 pl-4 bg-gray-100 rounded-full text-sm font-medium outline-none border-2 border-transparent focus:border-brand-500/30 transition-all placeholder:text-gray-400"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-brand-500 transition-all active:scale-90 shrink-0"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
                        </button>
                    </form>
                </div>
            )}

            {/* Bubble Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 transform active:scale-90 ${
                    isOpen ? 'bg-gray-900 rotate-90' : 'bg-brand-500 hover:bg-brand-600 hover:scale-110'
                }`}
            >
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                )}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
                    </span>
                )}
            </button>
        </div>
    );
};

export default ChatBot;
