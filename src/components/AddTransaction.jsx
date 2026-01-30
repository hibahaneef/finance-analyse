import React, { useState } from 'react';
import { X } from 'lucide-react';

export function AddTransaction({ onClose, onAdd, initialType = 'expense' }) {
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [type, setType] = useState(initialType);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount) return;

        onAdd({
            amount: parseFloat(amount),
            note,
            type,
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
