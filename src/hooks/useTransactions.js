import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

const STORAGE_KEY = 'finance_tracker_transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Still keep currency local for now as it's a UI preference
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('finance_tracker_currency') || 'USD';
  });

  useEffect(() => {
    localStorage.setItem('finance_tracker_currency', currency);
  }, [currency]);

  // Fetch from Supabase
  useEffect(() => {
    getTransactions();
  }, []);

  async function getTransactions() {
    setLoading(true);
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('date', { ascending: false });

    if (error) {
      console.error('Error loading transactions:', error);
      // Fallback to local storage if API fails or while offline? 
      // For now, let's stick to Supabase as source of truth.
    } else {
      setTransactions(data || []);
    }
    setLoading(false);
  }

  const addTransaction = async (transaction) => {
    // Optimistic UI update
    const tempId = crypto.randomUUID();
    const newTx = { ...transaction, id: tempId };

    setTransactions(prev => [newTx, ...prev]);

    const { data, error } = await supabase
      .from('transactions')
      .insert([
        {
          amount: transaction.amount,
          type: transaction.type,
          category: transaction.category,
          date: transaction.date,
          note: transaction.note
        }
      ])
      .select();

    if (error) {
      console.error('Error adding transaction:', error);
      // Rollback
      setTransactions(prev => prev.filter(t => t.id !== tempId));
    } else if (data) {
      // Replace temp ID with real one
      setTransactions(prev => prev.map(t => (t.id === tempId ? data[0] : t)));
    }
  };

  const deleteTransaction = async (id) => {
    const oldList = [...transactions];
    setTransactions(prev => prev.filter(t => t.id !== id));

    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting transaction:', error);
      // Rollback
      setTransactions(oldList);
    }
  };

  const balance = transactions.reduce((acc, curr) => {
    const amount = parseFloat(curr.amount);
    if (curr.type === 'income') return acc + amount;
    return acc - amount;
  }, 0);

  const resetTransactions = async () => {
    if (!window.confirm('Are you sure you want to clear all transactions? This cannot be undone.')) {
      return;
    }

    const oldList = [...transactions];
    setTransactions([]);

    const { error } = await supabase
      .from('transactions')
      .delete()
      .not('id', 'is', null);

    if (error) {
      console.error('Error resetting transactions:', error);
      setTransactions(oldList);
    }
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    resetTransactions,
    balance,
    currency,
    setCurrency,
    loading
  };
}
