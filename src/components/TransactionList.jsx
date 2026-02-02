import React from 'react';
import { format, isToday, isYesterday } from 'date-fns';
import { ArrowDownLeft, ArrowUpRight, X } from 'lucide-react';

function TransactionItem({ transaction, currency, onDelete }) {
    const isIncome = transaction.type === 'income';
    const dateParams = new Date(transaction.date);

    let dateDisplay;
    if (isToday(dateParams)) dateDisplay = 'Today';
    else if (isYesterday(dateParams)) dateDisplay = 'Yesterday';
    else dateDisplay = format(dateParams, 'MMM d');

    const formattedAmount = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
        style: 'currency',
        currency: currency,
    }).format(Math.abs(transaction.amount));

    return (
        <div className="transaction-item" style={{ position: 'relative', group: 'true' }}>
            <div className="t-left">
                <div className={`t-icon ${isIncome ? 'income' : 'expense'}`}>
                    {isIncome ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div className="t-details">
                    <span className="t-note">{transaction.note || transaction.category || (isIncome ? 'Income' : 'Expense')}</span>
                    <span className="t-date">{dateDisplay} • {transaction.category}</span>
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span className={`t-amount ${isIncome ? 'income' : 'expense'}`}>
                    {isIncome ? '+' : '-'}{formattedAmount}
                </span>
                <button
                    onClick={() => onDelete(transaction.id)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-muted)',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0.4,
                        transition: 'opacity 0.2s',
                    }}
                    onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseOut={(e) => e.currentTarget.style.opacity = '0.4'}
                    aria-label="Delete transaction"
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    );
}

export function TransactionList({ transactions, currency, onDelete }) {
    if (transactions.length === 0) {
        return (
            <div className="empty-state">
                <p>No transactions yet.</p>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Add one to get started.</p>
            </div>
        );
    }

    return (
        <div className="transaction-list">
            {transactions.map(t => (
                <TransactionItem key={t.id} transaction={t} currency={currency} onDelete={onDelete} />
            ))}
        </div>
    );
}
