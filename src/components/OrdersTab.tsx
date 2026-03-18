import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { Order } from '../App';

interface OrdersTabProps {
    activeOrders: Order[];
}

const OrdersTab: React.FC<OrdersTabProps> = ({ activeOrders }) => {
    return (
        <div style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Active Orders</h2>

            {activeOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', background: 'var(--surface-color)', borderRadius: 'var(--radius-lg)', marginBottom: '2rem' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>You have no active orders.</p>
                </div>
            ) : (
                activeOrders.map(order => (
                    <div key={order.id} style={{
                        background: 'var(--surface-color)',
                        padding: '1.5rem',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-sm)',
                        border: '1px solid var(--border-color)',
                        marginBottom: '1.5rem',
                        animation: 'fadeIn var(--transition-normal)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div>
                                <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>Order #{order.id}</span>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>DineQ Downtown Campus</p>
                            </div>
                            <span style={{ 
                                background: 'rgba(37, 99, 235, 0.1)', 
                                color: 'var(--primary-color)', 
                                padding: '0.25rem 0.75rem', 
                                borderRadius: 'var(--radius-full)',
                                fontSize: '0.875rem',
                                fontWeight: 600
                            }}>
                                {order.paymentMethod === 'cash' ? 'Pay Cash' : 'Paid (Visa)'}
                            </span>
                        </div>

                        {/* ETA Tracking */}
                        <div style={{ background: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                <span style={{ fontWeight: 700, color: 'var(--primary-color)' }}>{order.status}</span>
                                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>ETA: 12-15m</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', position: 'relative' }}>
                                <div style={{ flex: 1, height: '4px', background: 'var(--primary-color)', borderRadius: '2px' }}></div>
                                <div style={{ flex: 1, height: '4px', background: 'var(--primary-color)', borderRadius: '2px' }}></div>
                                <div style={{ flex: 1, height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}></div>
                                <div style={{ flex: 1, height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}></div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                <span>Received</span>
                                <span>Ready</span>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.875rem' }}>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Items</h4>
                            {order.items.map(item => (
                                <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{item.qty}x {item.product.title}</span>
                                    <span style={{ fontWeight: 500 }}>{(item.product.price * item.qty).toFixed(2)} EGP</span>
                                </div>
                            ))}

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed var(--border-color)', fontWeight: 700, fontSize: '1rem' }}>
                                <span>Total (incl. VAT)</span>
                                <span>{order.total.toFixed(2)} EGP</span>
                            </div>
                        </div>
                    </div>
                ))
            )}

            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem', color: 'var(--text-primary)' }}>Order History</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '2rem' }}>
                {[1, 2].map((i) => (
                    <div key={i} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        background: 'var(--surface-color)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-color)',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ background: '#ecfdf5', padding: '0.5rem', borderRadius: '50%' }}>
                                <CheckCircle2 size={20} color="#10b981" />
                            </div>
                            <div>
                                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>Order #104{3 - i}</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Completed • Oct {12 - i}</p>
                            </div>
                        </div>
                        <span style={{ fontWeight: 600 }}>{i === 1 ? '165.00' : '280.50'} EGP</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrdersTab;
