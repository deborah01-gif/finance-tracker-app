import React, { useState } from 'react';

const AddCategoryModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [color, setColor] = useState('red');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name) {
      alert("Please enter a category name");
      return;
    }

    onAdd({
      name,
      type,
      color
    });

    // Reset form
    setName('');
    setType('expense');
    setColor('red');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Add Category</h2>
          
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-1">Name</label>
            <input 
              type="text" 
              placeholder="Category Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-800 mb-1">Type</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-gray-600"
            >
               <option value="income">Income</option>
               <option value="expense">Expense</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-800 mb-1">Color</label>
            <select 
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-gray-600"
            >
               <option value="red">Red</option>
               <option value="blue">Blue</option>
               <option value="green">Green</option>
               <option value="yellow">Yellow</option>
               <option value="purple">Purple</option>
            </select>
          </div>
        </div>

        <div className="p-6 pt-0 flex gap-3">
          <button 
            onClick={onClose} 
            className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit} 
            className="flex-1 px-4 py-2.5 bg-emerald-500 text-white font-medium rounded-lg hover:bg-emerald-600 shadow-md shadow-emerald-200 transition-colors"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCategoryModal;