import React from 'react';
import { X, Box, View, Plus, Minus } from 'lucide-react';
import './ItemDetail.css';

interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    badges: string[];
    category: string;
}

interface ItemDetailProps {
    product: Product;
    onClose: () => void;
    onAddToCart: (p: Product, qty: number) => void;
}

const ItemDetail: React.FC<ItemDetailProps> = ({ product, onClose, onAddToCart }) => {
    const [qty, setQty] = React.useState(1);

    return (
        <div className="detail-overlay">
            <div className="detail-content">
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>

                <div className="detail-image-wrapper">
                    <img src={product.image} alt={product.title} className="detail-image" />

                    {/* 3D / AR Actions */}
                    <div className="ar-actions">
                        <button className="ar-btn"><Box size={16} /> View in 3D</button>
                        <button className="ar-btn primary"><View size={16} /> View in AR</button>
                    </div>
                </div>

                <div className="detail-body">
                    <div className="detail-header">
                        <h2>{product.title}</h2>
                        <span className="detail-price">{(product.price * qty).toFixed(2)} EGP</span>
                    </div>

                    <p className="detail-desc">{product.description}</p>

                    <div className="detail-section">
                        <h3>Special Requests</h3>
                        <textarea placeholder="E.g. No onions, sauce on the side..." className="request-input" />
                    </div>
                </div>

                <div className="detail-footer">
                    <div className="qty-controls">
                        <button onClick={() => setQty(q => Math.max(1, q - 1))}><Minus size={18} /></button>
                        <span>{qty}</span>
                        <button onClick={() => setQty(q => q + 1)}><Plus size={18} /></button>
                    </div>

                    <button className="add-to-cart-btn" onClick={() => onAddToCart(product, qty)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;
