import React from 'react';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import './CartBar.css';

interface CartBarProps {
    itemCount: number;
    totalPrice: number;
    onViewCart: () => void;
}

const CartBar: React.FC<CartBarProps> = ({ itemCount, totalPrice, onViewCart }) => {
    if (itemCount === 0) return null;

    return (
        <div className="cart-bar-wrapper">
            <div className="cart-bar" onClick={onViewCart}>
                <div className="cart-info">
                    <div className="cart-icon-wrapper">
                        <ShoppingBag size={20} color="var(--text-inverse)" />
                        <span className="cart-count">{itemCount}</span>
                    </div>
                    <span className="cart-total">{totalPrice.toFixed(2)} EGP</span>
                </div>

                <div className="cart-action">
                    <span>View Cart</span>
                    <ChevronRight size={20} />
                </div>
            </div>
        </div>
    );
};

export default CartBar;
