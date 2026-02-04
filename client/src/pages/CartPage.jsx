import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../features/cart/cartSlice';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2);

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            
            await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/orders`, {
                orderItems: cartItems,
                shippingAddress: {
                    address: "123 Test St", // Hardcoded for demo
                    city: "Test City",
                    postalCode: "12345",
                    country: "Test Country"
                },
                paymentMethod: "COD",
                itemsPrice: totalPrice,
                taxPrice: 0,
                shippingPrice: 0,
                totalPrice: totalPrice
            }, config);
            
            alert('Order placed successfully!');
            dispatch(clearCart());
            navigate('/dashboard');
        } catch (error) {
            console.error(error);
            alert('Order failed');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="text-center text-slate-500">Your cart is empty</div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.medicineId} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                                <div>
                                    <h3 className="font-bold">{item.name}</h3>
                                    <p className="text-slate-500">${item.price} x {item.qty}</p>
                                </div>
                                <button 
                                    onClick={() => dispatch(removeFromCart(item.medicineId))}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                    
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="flex justify-between mb-2">
                            <span>Subtotal</span>
                            <span>${totalPrice}</span>
                        </div>
                        <div className="border-t border-slate-200 pt-4 mt-4">
                             <div className="flex justify-between font-bold text-lg mb-4">
                                <span>Total</span>
                                <span>${totalPrice}</span>
                            </div>
                            <button onClick={handleCheckout} className="w-full btn-primary py-3">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
