import React from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Categories = ({ categories, onAddCategoryClick }) => {
  // Filter categories based on type
  const incomeCategories = categories.filter(c => c.type === 'income');
  const expenseCategories = categories.filter(c => c.type === 'expense');

  // Helper to map color name to Tailwind classes
  const getColorClass = (color) => {
    switch(color) {
      case 'red': return 'bg-red-500';
      case 'blue': return 'bg-blue-500';
      case 'green': return 'bg-emerald-500';
      case 'yellow': return 'bg-yellow-500';
      case 'purple': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getBadgeClass = (color) => {
    switch(color) {
      case 'red': return 'bg-red-50 text-red-600';
      case 'blue': return 'bg-blue-50 text-blue-600';
      case 'green': return 'bg-emerald-50 text-emerald-600';
      case 'yellow': return 'bg-yellow-50 text-yellow-600';
      case 'purple': return 'bg-purple-50 text-purple-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Categories</h3>
            <p className="text-sm text-gray-500">Manage your transaction categories</p>
          </div>
          <button 
            onClick={onAddCategoryClick}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 shadow-sm transition-colors"
          >
              <Plus className="w-4 h-4" /> Add Category
          </button>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Income Categories */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-emerald-600">Income Categories</h4>
              <span className="bg-emerald-100 text-emerald-600 text-xs px-2 py-1 rounded-full">
                +{incomeCategories.length}
              </span>
           </div>
           <div className="space-y-3">
              {incomeCategories.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg group hover:border-emerald-200 transition-all">
                   <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getColorClass(cat.color)}`}></div>
                      <span className="font-medium text-gray-700">{cat.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded uppercase ${getBadgeClass(cat.color)}`}>
                        {cat.type}
                      </span>
                   </div>
                   <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1 text-gray-400 hover:text-gray-600"><Edit2 className="w-4 h-4"/></button>
                      <button className="p-1 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4"/></button>
                   </div>
                </div>
              ))}
              {incomeCategories.length === 0 && <p className="text-sm text-gray-400">No income categories found.</p>}
           </div>
        </div>

        {/* Expense Categories */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-red-500">Expense Categories</h4>
              <span className="bg-red-50 text-red-500 text-xs px-2 py-1 rounded-full">
                -{expenseCategories.length}
              </span>
           </div>
           <div className="space-y-3">
              {expenseCategories.map((cat) => (
                 <div key={cat.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg group hover:border-red-200 transition-all">
                    <div className="flex items-center gap-3">
                       <div className={`w-3 h-3 rounded-full ${getColorClass(cat.color)}`}></div>
                       <span className="font-medium text-gray-700">{cat.name}</span>
                       <span className={`text-xs px-2 py-0.5 rounded uppercase ${getBadgeClass(cat.color)}`}>
                        {cat.type}
                       </span>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1 text-gray-400 hover:text-gray-600"><Edit2 className="w-4 h-4"/></button>
                       <button className="p-1 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4"/></button>
                    </div>
                 </div>
              ))}
              {expenseCategories.length === 0 && <p className="text-sm text-gray-400">No expense categories found.</p>}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;