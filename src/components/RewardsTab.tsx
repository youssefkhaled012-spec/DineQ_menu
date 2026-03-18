import React from 'react';
import { Gift, Star, ChevronRight, Trophy } from 'lucide-react';

const RewardsTab: React.FC = () => {
    return (
        <div className="tab-container" style={{ padding: '1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                    display: 'inline-flex',
                    background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
                    padding: '1rem',
                    borderRadius: '50%',
                    marginBottom: '1rem',
                    boxShadow: 'var(--shadow-md)'
                }}>
                    <Trophy size={32} color="white" />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Gold Member</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>1,250 Points earned</p>
            </div>

            <div style={{ background: 'var(--surface-color)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
                    <span>Gold Tier</span>
                    <span>Platinum</span>
                </div>
                {/* Progress bar */}
                <div style={{ background: 'var(--secondary-color)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '75%', background: 'linear-gradient(90deg, #f59e0b, #ec4899)', height: '100%' }}></div>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.75rem', textAlign: 'center' }}>
                    Only 250 points to unlock Platinum Tier!
                </p>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '1.5rem 0 1rem' }}>Redeemable Rewards</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                    { title: 'Free Coffee or Tea', points: 300, icon: <Star size={20} color="#f59e0b" /> },
                    { title: 'Free Dessert', points: 600, icon: <Gift size={20} color="#ec4899" /> },
                    { title: '20% off your entire meal', points: 1000, icon: <Trophy size={20} color="#3b82f6" /> }
                ].map((r, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'var(--surface-color)',
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-sm)',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ padding: '0.5rem', background: 'var(--secondary-color)', borderRadius: 'var(--radius-full)' }}>
                                {r.icon}
                            </div>
                            <div>
                                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{r.title}</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{r.points} Points</p>
                            </div>
                        </div>
                        <button style={{
                            background: 'var(--text-primary)',
                            color: 'var(--text-inverse)',
                            border: 'none',
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}>Redeem</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RewardsTab;
