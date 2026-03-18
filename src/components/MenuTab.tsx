import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Plus, Sparkles, Box } from 'lucide-react';
import './MenuTab.css';

interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    image: string;
    badges: string[];
    category: string;
}

const mockProducts: Product[] = [
    // Hot Drinks
    {
        id: '1', title: 'Signature Flat White', description: 'Double shot of our house espresso blend with velvety smooth steamed milk and micro-foam art.', price: 65.00,
        image: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?auto=format&fit=crop&q=80&w=300', badges: ['Best Seller'], category: 'Hot Drinks'
    },
    {
        id: '2', title: 'Turkish Coffee Mix', description: 'Authentic finely ground coffee simmered slowly, served thick and rich with a foam top.', price: 45.00,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb0d9e06?auto=format&fit=crop&q=80&w=300', badges: ['Trend'], category: 'Hot Drinks'
    },
    {
        id: '3', title: 'Sahlab with Nuts', description: 'Traditional creamy hot winter drink topped with mixed nuts, coconut, and cinnamon.', price: 55.00,
        image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=300', badges: ['Classic'], category: 'Hot Drinks'
    },
    {
        id: '4', title: 'Egyptian Mint Tea', description: 'Strong black tea brewed with freshly picked mint leaves and cane sugar.', price: 35.00,
        image: 'https://images.unsplash.com/photo-1576092762791-dd9e2220afa1?auto=format&fit=crop&q=80&w=300', badges: [], category: 'Hot Drinks'
    },

    // Cold Drinks
    {
        id: '5', title: 'Iced Matcha Latte', description: 'Premium ceremonial grade matcha shaken with ice and your choice of milk.', price: 85.00,
        image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=300', badges: ['New'], category: 'Cold Drinks'
    },
    {
        id: '6', title: 'Fresh Mango Smoothie', description: '100% pure local Ismailia mangoes blended with ice. No added sugar.', price: 70.00,
        image: 'https://images.unsplash.com/photo-1546891881-28564aebf856?auto=format&fit=crop&q=80&w=300', badges: ['Seasonal'], category: 'Cold Drinks'
    },
    {
        id: '7', title: 'Iced Spanish Latte', description: 'Espresso poured over ice and sweetened condensed milk for a rich, creamy finish.', price: 80.00,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=300', badges: ['Popular'], category: 'Cold Drinks'
    },

    // Breakfast
    {
        id: '8', title: 'Avocado Sourdough Toast', description: 'Mashed Hass avocado, cherry tomatoes, feta cheese, and poached eggs on toasted artisanal sourdough.', price: 140.00,
        image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&q=80&w=300', badges: ['Health'], category: 'Breakfast'
    },
    {
        id: '9', title: 'Oriental Breakfast Plate', description: 'Classic foul medames, falafel, boiled eggs, feta cheese with tomatoes, and fresh baladi bread.', price: 110.00,
        image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=300', badges: ['Local Favorite'], category: 'Breakfast'
    },

    // Appetizers
    {
        id: '10', title: 'Crispy Calamari Rings', description: 'Lightly breaded calamari lightly fried, served with house-made tartar sauce and lemon wedges.', price: 165.00,
        image: 'https://images.unsplash.com/photo-1599487405270-b28c046e7f86?auto=format&fit=crop&q=80&w=300', badges: [], category: 'Appetizers'
    },
    {
        id: '11', title: 'Truffle Parmesan Fries', description: 'Crispy skin-on fries tossed in white truffle oil, parsley, and aged parmesan cheese.', price: 95.00,
        image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1ea8d?auto=format&fit=crop&q=80&w=300', badges: ['Chef Pick'], category: 'Appetizers'
    },

    // Main Courses
    {
        id: '12', title: 'Truffle Wagyu Burger', description: 'Premium 200g Wagyu beef patty, fresh black truffles, aged cheddar, and house sauce on a brioche bun.', price: 320.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300', badges: ['AI Recommended', '3D Available'], category: 'Main Courses'
    },
    {
        id: '13', title: 'Spicy Salmon Sushi Bowl', description: 'Fresh salmon sashimi, avocado, edamame, and spicy mayo over a bed of warm seasoned sushi rice.', price: 285.00,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300', badges: [], category: 'Main Courses'
    },
    {
        id: '14', title: 'Molokhia with Roasted Chicken', description: 'Finely minced jute leaves cooked in rich garlic broth, served with half roasted chicken and vermicelli rice.', price: 220.00,
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=300', badges: ['Classic'], category: 'Main Courses'
    },

    // Desserts
    {
        id: '15', title: 'Warm Chocolate Lava Cake', description: 'Gooey dark chocolate lava cake topped with Madagascan vanilla bean ice cream and fresh berries.', price: 120.00,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=300', badges: ['Must Try'], category: 'Desserts'
    },
    {
        id: '16', title: 'Classic Umm Ali', description: 'Traditional Egyptian bread pudding with flaky puff pastry, mixed nuts, raisins, and hot cream.', price: 95.00,
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=300', badges: [], category: 'Desserts'
    }
];

const categories = ['All', 'Hot Drinks', 'Cold Drinks', 'Breakfast', 'Main Courses', 'Appetizers', 'Desserts'];

interface MenuTabProps {
    onAddToCart: (product: Product) => void;
    onItemClick: (product: Product) => void;
}

const MenuTab: React.FC<MenuTabProps> = ({ onAddToCart, onItemClick }) => {
    const [activeCategory, setActiveCategory] = useState('Trending');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        return mockProducts.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  p.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = p.category === activeCategory || activeCategory === 'Recommended'; // Show all if recommended is requested (or customize logic)
            return matchesSearch && (searchQuery ? true : matchesCategory); // If searching, ignore category filter
        });
    }, [activeCategory, searchQuery]);

    return (
        <div className="menu-container">
            {/* Search Header */}
            <div className="search-header">
                <div className="search-bar">
                    <Search size={20} color="var(--text-secondary)" />
                    <input 
                        type="text" 
                        placeholder="Search menu items..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button className="filter-btn">
                    <SlidersHorizontal size={20} />
                </button>
            </div>

            {/* Category Chips */}
            <div className="categories-wrapper">
                <div className="categories-scroll">
                    {categories.map(c => (
                        <button
                            key={c}
                            className={`category-chip ${activeCategory === c ? 'active' : ''}`}
                            onClick={() => {
                                setActiveCategory(c);
                                setSearchQuery(''); // Clear search when switching category
                            }}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <div className="product-grid">
                {filteredProducts.map(p => (
                    <div key={p.id} className="product-card" onClick={() => onItemClick(p)}>
                        {/* Badges */}
                        <div className="badges-container">
                            {p.badges.includes('AI Recommended') && (
                                <div className="badge ai-recommend"><Sparkles size={10} /> AI Pick</div>
                            )}
                            {p.badges.includes('3D Available') && (
                                <div className="badge"><Box size={10} /> 3D View</div>
                            )}
                            {p.badges.includes('New') && (
                                <div className="badge new">New</div>
                            )}
                            {p.badges.includes('Best Seller') && (
                                <div className="badge new">Best Seller</div>
                            )}
                        </div>

                        <img src={p.image} alt={p.title} className="product-image" loading="lazy" />

                        <div className="product-info">
                            <div>
                                <h3 className="product-title">{p.title}</h3>
                                <p className="product-desc">{p.description}</p>
                            </div>

                            <div className="product-footer">
                                <span className="product-price">{p.price.toFixed(2)} EGP</span>
                                <button
                                    className="add-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onAddToCart(p);
                                    }}
                                >
                                    <Plus size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                
                {filteredProducts.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                        No items found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MenuTab;
