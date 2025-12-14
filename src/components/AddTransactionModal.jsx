import React, { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';

const AddTransactionModal = ({ isOpen, onClose, onAdd, categories }) => {
  // Default date set to current date
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  // When Type changes (Expense <-> Income), verify category matches
  useEffect(() => {
    if (isOpen && categories) {
        // Filter categories for the current type
        const matches = categories.filter(c => c.type === type);
        // If current selected category doesn't match the type, select the first valid one
        if (matches.length > 0) {
            setCategory(matches[0].name);
        } else {
            setCategory('');
        }
    }
  }, [type, isOpen, categories]);

  if (!isOpen) return null;

  // Filter the list to show only relevant categories in dropdown
  const filteredCategories = categories.filter(c => c.type === type);

  const handleSubmit = () => {
    if (!description || !amount || !category) {
      alert("Please fill in all required fields (*)");
      return;
    }

    onAdd({
      name: description, 
      category,
      date: new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      amount,
      type
    });

    // Reset fields
    setDescription('');
    setAmount('');
    setType('expense');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200 relative my-8">
        
        {/* Header */}
        <div className="p-6 pb-2 relative text-center">
          <button 
            onClick={onClose} 
            className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-bold text-gray-900">Add Transaction</h2>
          <p className="text-sm text-gray-500 mt-1">Record a new income or expense transaction</p>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          
          {/* Toggle */}
          <div className="flex bg-gray-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setType('expense')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-sm ${
                type === 'expense' 
                  ? 'bg-white text-gray-900' 
                  : 'text-gray-500 hover:text-gray-700 bg-transparent shadow-none'
              }`}
            >
              Expense
            </button>
            <button 
              onClick={() => setType('income')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-sm ${
                type === 'income' 
                  ? 'bg-white text-gray-900' 
                  : 'text-gray-500 hover:text-gray-700 bg-transparent shadow-none'
              }`}
            >
              Income
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">Amount *</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-lg">$</span>
              <input 
                type="number" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-gray-800 placeholder-gray-400 text-lg" 
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">Category *</label>
            <div className="relative">
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white text-gray-800 appearance-none"
              >
                {filteredCategories.length > 0 ? (
                    filteredCategories.map((cat) => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))
                ) : (
                    <option value="">No categories found</option>
                )}
              </select>
              {/* Chevron Icon */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">Date *</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-800" 
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">Description *</label>
            <input 
              type="text" 
              placeholder="e.g., Grocery shopping, Monthly rent..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-800 placeholder-gray-400" 
            />
          </div>

          {/* Receipt (Visual) */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">Receipt (Optional)</label>
            <div className="border-2 border-dashed border-gray-200 rounded-2xl h-28 flex flex-col items-center justify-center text-gray-400 hover:border-emerald-400 hover:bg-emerald-50 transition-all cursor-pointer group">
              <Upload className="w-6 h-6 mb-2 text-gray-400 group-hover:text-emerald-500 transition-colors" />
              <span className="text-sm font-medium group-hover:text-emerald-600 transition-colors">Click to upload receipt image</span>
            </div>
          </div>

        </div>

        {/* Footer Buttons */}
        <div className="p-6 pt-0 flex gap-3">
          <button 
            onClick={onClose} 
            className="flex-1 px-4 py-3.5 border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit} 
            className="flex-1 px-4 py-3.5 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 shadow-lg shadow-emerald-200 transition-colors"
          >
            Add Transaction
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddTransactionModal;