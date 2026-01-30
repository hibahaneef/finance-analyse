import React from 'react';

export function Balance({ amount, currency }) {
    const formatted = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0, // Keep it clean for the hero
    }).format(amount);

    return (
        <div className="balance-container">
            <span className="balance-label">Current Balance</span>
            <h1 className="balance-amount">
                {formatted}
            </h1>
        </div>
    );
}
