import React from 'react';
import { Menu, ShoppingCart } from 'lucide-react';

interface HeaderProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, cartCount }) => {
    return (
        <div className="header-container">
            <div className="status-strip">
                Open for Dine-in & Pickup until 11:00 PM
            </div>

            <div className="main-header">
                <button className="icon-btn">
                    <Menu size={24} />
                </button>

                <div className="logo">
                    DineQ
                </div>

                <button className="icon-btn">
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                        <span className="cart-badge">{cartCount}</span>
                    )}
                </button>
            </div>

            <div className="tabs-container">
                {['Menu', 'Rewards', 'My Orders'].map(tab => (
                    <button
                        key={tab}
                        className={`tab ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Header;
