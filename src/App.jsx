import React, { useState } from 'react';
import { Plus, Settings, Trash2 } from 'lucide-react';
import { useTransactions } from './hooks/useTransactions';
import { Balance } from './components/Balance';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';

function App() {
  const { transactions, balance, addTransaction, deleteTransaction, resetTransactions, currency, setCurrency } = useTransactions();
  const [isAdding, setIsAdding] = useState(false);
  const [addType, setAddType] = useState('expense');
  const [showCurrencyOptions, setShowCurrencyOptions] = useState(false);

  const toggleCurrency = () => {
    setCurrency(prev => prev === 'USD' ? 'INR' : 'USD');
    setShowCurrencyOptions(false);
  };

  return (
    <>
      <header className="app-header" style={{ position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ position: 'absolute', right: '1rem', top: '1.5rem', display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={toggleCurrency}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#9C8E87',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            {currency}
          </button>
        </div>

        <Balance amount={balance} currency={currency} />
      </header>

      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--spacing-md)' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Recent Activity</h2>
          <button
            onClick={resetTransactions}
            disabled={transactions.length === 0}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-expense)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: transactions.length === 0 ? 'default' : 'pointer',
              padding: '0.25rem 0.5rem',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              transition: 'opacity 0.2s',
              opacity: transactions.length === 0 ? 0.3 : 1,
            }}
          >
            <Trash2 size={12} />
            Clear All
          </button>
        </div>

        <TransactionList transactions={transactions} currency={currency} onDelete={deleteTransaction} />
      </main>

      <div className="fab-container" style={{ gap: '1rem', padding: '0 1.5rem 2rem' }}>
        <button
          onClick={() => { setIsAdding(true); setAddType('expense'); }}
          className="fab-split expense"
          aria-label="Add Expense"
        >
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Expense</span>
          <Plus size={20} style={{ transform: 'rotate(45deg)' }} />
        </button>

        <button
          onClick={() => { setIsAdding(true); setAddType('income'); }}
          className="fab-split income"
          aria-label="Add Income"
        >
          <Plus size={20} />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Income</span>
        </button>
      </div>

      {
        isAdding && (
          <AddTransaction
            onClose={() => setIsAdding(false)}
            onAdd={addTransaction}
            initialType={addType}
          />
        )
      }
    </>
  );
}

export default App;
