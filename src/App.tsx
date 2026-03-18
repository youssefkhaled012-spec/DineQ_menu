import { useState } from 'react';
import './App.css';
import EntryModal from './components/EntryModal';
import Header from './components/Header';
import MenuTab from './components/MenuTab';
import ItemDetail from './components/ItemDetail';
import CartBar from './components/CartBar';
import RewardsTab from './components/RewardsTab';
import OrdersTab from './components/OrdersTab';
import CheckoutCart from './components/CheckoutCart';

export interface Order {
  id: string;
  items: { product: Product; qty: number }[];
  total: number;
  status: 'Preparing' | 'Ready' | 'Completed';
  paymentMethod: 'cash' | 'visa';
  timestamp: Date;
}

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  badges: string[];
  category: string;
}

function App() {
  const [showEntryModal, setShowEntryModal] = useState(true);
  const [activeTab, setActiveTab] = useState('Menu');

  // Cart state
  const [cart, setCart] = useState<{ product: Product, qty: number }[]>([]);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);

  // Selected item detail state
  const [selectedItem, setSelectedItem] = useState<Product | null>(null);

  // Checkout and Orders state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);

  const handleProceed = (data: any) => {
    console.log('User settings:', data);
    setShowEntryModal(false);
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, qty: item.qty + qty } : item);
      }
      return [...prev, { product, qty }];
    });
    setSelectedItem(null); // Close modal if open
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          return { ...item, qty: Math.max(0, item.qty + delta) };
        }
        return item;
      }).filter(item => item.qty > 0);
    });
  };

  const handlePlaceOrder = (paymentMethod: 'cash' | 'visa') => {
    const subtotal = cartTotal;
    const total = subtotal + (subtotal * 0.14); // Plus VAT
    
    const newOrder: Order = {
      id: Math.random().toString(36).substring(2, 9).toUpperCase(),
      items: [...cart],
      total,
      status: 'Preparing',
      paymentMethod,
      timestamp: new Date()
    };

    setActiveOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    setActiveTab('My Orders');
  };

  return (
    <div className="app-container">
      {showEntryModal && (
        <EntryModal
          onProceed={handleProceed}
          onSkip={() => setShowEntryModal(false)}
        />
      )}

      {selectedItem && (
        <ItemDetail
          product={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {isCartOpen && (
        <CheckoutCart
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateCartQty}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {!showEntryModal && (
        <>
          <Header
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            cartCount={cartCount}
          />

          <main className="main-content">
            {activeTab === 'Menu' && (
              <MenuTab
                onAddToCart={handleAddToCart}
                onItemClick={setSelectedItem}
              />
            )}

            {activeTab === 'Rewards' && <RewardsTab />}
            {activeTab === 'My Orders' && <OrdersTab activeOrders={activeOrders} />}
          </main>

          {(!selectedItem && !isCartOpen && cartCount > 0) && (
            <CartBar
              itemCount={cartCount}
              totalPrice={cartTotal}
              onViewCart={() => setIsCartOpen(true)}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
