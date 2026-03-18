import React, { useState } from 'react';
import { X, CreditCard, Banknote, Plus, Minus, CheckCircle2 } from 'lucide-react';
import './CheckoutCart.css';

interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    badges: string[];
    category: string;
}

interface CartItem {
    product: Product;
    qty: number;
}

interface CheckoutCartProps {
    cart: CartItem[];
    onClose: () => void;
    onUpdateQty: (productId: string, delta: number) => void;
    onPlaceOrder: (paymentMethod: 'cash' | 'visa') => void;
}

const CheckoutCart: React.FC<CheckoutCartProps> = ({ cart, onClose, onUpdateQty, onPlaceOrder }) => {
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'visa'>('cash');
    const [isProcessing, setIsProcessing] = useState(false);

    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
    const tax = subtotal * 0.14; // 14% VAT typical in Egypt
    const total = subtotal + tax;

    const handlePlaceOrder = () => {
        setIsProcessing(true);
        // Simulate network request
        setTimeout(() => {
            onPlaceOrder(paymentMethod);
            setIsProcessing(false);
        }, 1200);
    };

    if (cart.length === 0) return null;

    return (
        <div className="checkout-overlay">
            <div className="checkout-content">
                <div className="checkout-header">
                    <h2>Your Order</h2>
                    <button className="close-checkout-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="checkout-body">
                    <div className="checkout-items">
                        {cart.map((item) => (
                            <div key={item.product.id} className="checkout-item">
                                <img src={item.product.image} alt={item.product.title} className="checkout-item-image" />
                                <div className="checkout-item-info">
                                    <h4>{item.product.title}</h4>
                                    <span className="checkout-item-price">{(item.product.price * item.qty).toFixed(2)} EGP</span>
                                </div>
                                <div className="checkout-item-controls">
                                    <button onClick={() => onUpdateQty(item.product.id, -1)}><Minus size={16} /></button>
                                    <span>{item.qty}</span>
                                    <button onClick={() => onUpdateQty(item.product.id, 1)}><Plus size={16} /></button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="payment-section">
                        <h3>Payment Method</h3>
                        <div className="payment-options">
                            <button 
                                className={`payment-option ${paymentMethod === 'cash' ? 'active' : ''}`}
                                onClick={() => setPaymentMethod('cash')}
                            >
                                <Banknote size={24} />
                                <span>Cash</span>
                                {paymentMethod === 'cash' && <CheckCircle2 className="check-icon" size={18} color="var(--primary-color)" />}
                            </button>
                            <button 
                                className={`payment-option ${paymentMethod === 'visa' ? 'active' : ''}`}
                                onClick={() => setPaymentMethod('visa')}
                            >
                                <CreditCard size={24} />
                                <span>Visa / Mastercard</span>
                                {paymentMethod === 'visa' && <CheckCircle2 className="check-icon" size={18} color="var(--primary-color)" />}
                            </button>
                        </div>
                    </div>

                    <div className="checkout-summary">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{subtotal.toFixed(2)} EGP</span>
                        </div>
                        <div className="summary-row">
                            <span>Taxes (14%)</span>
                            <span>{tax.toFixed(2)} EGP</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>{total.toFixed(2)} EGP</span>
                        </div>
                    </div>
                </div>

                <div className="checkout-footer">
                    <button 
                        className={`place-order-btn ${isProcessing ? 'processing' : ''}`} 
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                    >
                        {isProcessing ? 'Processing...' : `Place Order • ${total.toFixed(2)} EGP`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CheckoutCart;
