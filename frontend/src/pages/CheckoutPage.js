import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';

const CheckoutPage = () => {
    const { cart, total, clearCart } = useCart();
    const { location } = useAuth();
    const history = useHistory();
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('UPI');
    const [address, setAddress] = useState({
        street: '',
        area: location || '',
        pincode: ''
    });

    const [paymentData, setPaymentData] = useState({
        upiId: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        bank: 'HDFC Bank'
    });

    const banks = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Bank'];

    const completeOrder = () => {
        const newOrder = {
            id: Date.now(),
            items: cart,
            total: total + 40,
            date: new Date(),
            status: "Order Placed",
            address: `${address.street}, ${address.area} - ${address.pincode}`,
            deliveryTime: '30 minutes'
        };

        // Save to localStorage
        const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
        const updatedOrders = [newOrder, ...existingOrders];
        localStorage.setItem("orders", JSON.stringify(updatedOrders));

        // Clear Cart
        clearCart();
        localStorage.removeItem("cart");

        // Redirect to Orders page
        history.push('/orders');
    };

    const handleRazorpayPayment = async () => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/api/payment/create-order?amount=${total + 40}`, {
                method: 'POST'
            });
            const orderData = await res.json();

            const options = {
                key: orderData.key,
                amount: orderData.amount,
                currency: orderData.currency,
                name: "HLDP Platform",
                description: "Test Transaction",
                order_id: orderData.orderId,
                handler: async function (response) {
                    await fetch('http://localhost:8080/api/payment/save', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            payment_id: response.razorpay_payment_id,
                            order_id: response.razorpay_order_id,
                            signature: response.razorpay_signature,
                            amount: total + 40
                        })
                    });
                    completeOrder();
                },
                prefill: {
                    name: "Customer",
                    email: "customer@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#3b8f03"
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', function (response) {
                alert("Payment Failed: " + response.error.description);
                setLoading(false);
            });
            rzp.open();
        } catch (err) {
            console.error("Razorpay Error:", err);
            alert("Error initiating payment");
            setLoading(false);
        }
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        if (paymentMethod === 'COD') {
            setLoading(true);
            try {
                // Simulate API call delay
                await new Promise(resolve => setTimeout(resolve, 1500));
                completeOrder();
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        } else {
            handleRazorpayPayment();
        }
    };

    if (cart.length === 0) {
        history.push('/');
        return null;
    }

    return (
        <div className="bg-[#f5f7f4] min-h-screen py-24">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                {/* Left Side: Address & Payment */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Delivery Address</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Street / House No</label>
                                <input 
                                    type="text" required 
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white outline-none transition-all font-bold"
                                    placeholder="e.g. 42 Wallaby Way"
                                    value={address.street}
                                    onChange={(e) => setAddress({...address, street: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Area / City</label>
                                <input 
                                    type="text" required
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white outline-none transition-all font-bold"
                                    value={address.area}
                                    onChange={(e) => setAddress({...address, area: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Pincode</label>
                                <input 
                                    type="text" required
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-500 focus:bg-white outline-none transition-all font-bold"
                                    placeholder="600001"
                                    value={address.pincode}
                                    onChange={(e) => setAddress({...address, pincode: e.target.value})}
                                />
                            </div>
                        </div>
                    </section>

                    <section className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Payment Method</h2>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 mb-10">
                            {['UPI', 'CARD', 'NET BANKING', 'COD'].map(method => (
                                <button
                                    key={method}
                                    type="button"
                                    onClick={() => setPaymentMethod(method)}
                                    className={`px-6 py-3 rounded-xl font-black text-sm transition-all ${paymentMethod === method ? 'bg-brand-500 text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>

                        <div className="bg-gray-50 p-8 rounded-3xl min-h-[200px] flex flex-col justify-center">
                            {paymentMethod === 'UPI' && (
                                <div className="animate-in fade-in slide-in-from-bottom-2">
                                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Enter UPI ID</label>
                                    <input 
                                        type="text" 
                                        placeholder="username@bank"
                                        className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-brand-500 outline-none transition-all font-bold text-lg"
                                        value={paymentData.upiId}
                                        onChange={(e) => setPaymentData({...paymentData, upiId: e.target.value})}
                                    />
                                    <p className="mt-4 text-xs text-gray-400 font-bold ml-1">Supported by GPay, PhonePe, and more.</p>
                                </div>
                            )}

                            {paymentMethod === 'CARD' && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                                    <div>
                                        <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Card Number</label>
                                        <input 
                                            type="text" 
                                            placeholder="XXXX XXXX XXXX XXXX"
                                            className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-brand-500 outline-none transition-all font-bold"
                                            value={paymentData.cardNumber}
                                            onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Expiry</label>
                                            <input 
                                                type="text" placeholder="MM/YY"
                                                className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-brand-500 outline-none transition-all font-bold"
                                                value={paymentData.expiry}
                                                onChange={(e) => setPaymentData({...paymentData, expiry: e.target.value})}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">CVV</label>
                                            <input 
                                                type="password" placeholder="***"
                                                className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-brand-500 outline-none transition-all font-bold"
                                                value={paymentData.cvv}
                                                onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'NET BANKING' && (
                                <div className="animate-in fade-in slide-in-from-bottom-2">
                                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Select Bank</label>
                                    <select 
                                        className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-brand-500 outline-none transition-all font-bold text-lg appearance-none"
                                        value={paymentData.bank}
                                        onChange={(e) => setPaymentData({...paymentData, bank: e.target.value})}
                                    >
                                        {banks.map(bank => <option key={bank} value={bank}>{bank}</option>)}
                                    </select>
                                </div>
                            )}

                            {paymentMethod === 'COD' && (
                                <div className="text-center py-6 animate-in fade-in slide-in-from-bottom-2">
                                    <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Pay on Delivery</h3>
                                    <p className="text-gray-500 font-medium">Keep exact change ready for the delivery partner.</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* Right Side: Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-900 text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-24">
                        <h2 className="text-3xl font-black mb-8 tracking-tight">Order Summary</h2>
                        <div className="space-y-4 mb-10 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-gray-400 font-bold text-sm">
                                    <div className="flex flex-col">
                                        <span className="text-white">{item.name}</span>
                                        <span className="text-[10px] uppercase text-gray-600">x{item.quantity}</span>
                                    </div>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="space-y-4 mb-8 pt-8 border-t border-gray-800">
                            <div className="flex justify-between text-gray-400 font-bold">
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <div className="flex justify-between text-gray-400 font-bold">
                                <span>Delivery Fee</span>
                                <span>₹40</span>
                            </div>
                            <div className="pt-6 flex justify-between text-3xl font-black text-brand-500">
                                <span>Total</span>
                                <span>₹{total + 40}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={loading || !address.street || !address.pincode}
                            className={`w-full py-5 bg-brand-500 text-white rounded-2xl font-black text-xl hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/30 flex items-center justify-center space-x-3 ${loading || !address.street || !address.pincode ? 'opacity-50 cursor-not-allowed grayscale' : 'active:scale-95'}`}
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                            ) : (
                                <>
                                    <span>Place Order</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
