import React from 'react';
import { format, isToday, isYesterday } from 'date-fns';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

function TransactionItem({ transaction, currency }) {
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
        <div className="transaction-item">
            <div className="t-left">
                <div className={`t-icon ${isIncome ? 'income' : 'expense'}`}>
                    {isIncome ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div className="t-details">
                    <span className="t-note">{transaction.note || (isIncome ? 'Income' : 'Expense')}</span>
                    <span className="t-date">{dateDisplay}</span>
                </div>
            </div>
            <span className={`t-amount ${isIncome ? 'income' : 'expense'}`}>
                {isIncome ? '+' : '-'}{formattedAmount}
            </span>
        </div>
    );
}

export function TransactionList({ transactions, currency }) {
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
                <TransactionList.Item key={t.id} transaction={t} currency={currency} />
            ))}
        </div>
    );
}

// Attaching sub-component for clarity if needed, or just export normally. 
// Actually lets just use the helper internally.
TransactionList.Item = TransactionItem;
