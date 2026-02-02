import React, { useState } from 'react';
import { X } from 'lucide-react';

export function AddTransaction({ onClose, onAdd, initialType = 'expense' }) {
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [type, setType] = useState(initialType);
    const [category, setCategory] = useState('Others');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const categories = [
        'Food',
        'Transport',
        'Rent',
        'Shopping',
        'Salary',
        'Investment',
        'Others'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount) return;

        onAdd({
            amount: parseFloat(amount),
            note,
            type,
            category,
            date: new Date(date).toISOString(),
        });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>New Transaction</h2>
                    <button onClick={onClose} className="close-btn">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <div className="type-toggle">
                            <button
                                type="button"
                                onClick={() => setType('expense')}
                                className={`toggle-btn expense ${type === 'expense' ? 'active' : ''}`}
                            >
                                Expense
                            </button>
                            <button
                                type="button"
                                onClick={() => setType('income')}
                                className={`toggle-btn income ${type === 'income' ? 'active' : ''}`}
                            >
                                Income
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label-text">Amount</label>
                        <input
                            type="number"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="input-amount"
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label className="label-text">Select Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="input-std"
                            style={{ appearance: 'none', background: '#FAF8F5 url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%239C8E87\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E") no-repeat right 0.75rem center', backgroundSize: '1rem' }}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group" style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ flex: 1 }}>
                            <label className="label-text">Date</label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="input-std"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label-text">Note (Optional)</label>
                        <input
                            type="text"
                            placeholder="What was this for?"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="input-std"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!amount}
                        className={`btn-save ${type} ${!amount ? 'disabled' : ''}`}
                    >
                        Save Transaction
                    </button>
                </form>
            </div>
        </div>
    );
}
