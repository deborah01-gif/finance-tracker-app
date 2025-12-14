import React from 'react';
import { Download, Plus, Search, X } from 'lucide-react';

// NOTE: We now receive transactions as a prop, not import from mockData directly
const Transactions = ({ transactions, onAddTransactionClick }) => {

  // --- CSV EXPORT FUNCTION ---
  const handleExportCSV = () => {
    // 1. Define Headers
    const headers = ["ID", "Description", "Category", "Date", "Amount", "Type"];
    
    // 2. Format Data Rows
    const csvRows = transactions.map(t => [
      t.id,
      `"${t.name}"`, // Quote strings to handle commas
      `"${t.category}"`,
      t.date,
      t.amount,
      t.type
    ]);

    // 3. Combine Headers and Rows
    const csvContent = [
      headers.join(","), 
      ...csvRows.map(e => e.join(","))
    ].join("\n");

    // 4. Create Blob and Link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    
    // 5. Trigger Download
    link.click();
    
    // 6. Cleanup
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">Transactions</h3>
            <p className="text-gray-500 text-sm">View and manage all your financial transactions</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handleExportCSV} // Connected here
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button 
              onClick={onAddTransactionClick}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Transaction
            </button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          <div className="md:col-span-4 relative">
             <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
             <input type="text" placeholder="Search transactions..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          
          <div className="md:col-span-2">
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option>All Types</option>
                <option>Income</option>
                <option>Expense</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option>All Categories</option>
                <option>Salary</option>
                <option>Food</option>
                <option>Entertainment</option>
                <option>Freelance</option>
                <option>Transportation</option>
            </select>
          </div>

          <div className="md:col-span-3 flex justify-end md:justify-start">
             <button className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors font-medium">
                <X className="w-4 h-4" />
                Clear Filters
             </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
           <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100 flex justify-between items-center">
              <div>
                 <p className="text-xs font-semibold text-emerald-600 uppercase">Total Income</p>
                 <p className="text-xl font-bold text-emerald-700">$6,200.00</p>
              </div>
              <span className="text-xs bg-emerald-200 text-emerald-800 px-2 py-1 rounded-full">+2</span>
           </div>
           <div className="p-4 bg-red-50 rounded-lg border border-red-100 flex justify-between items-center">
              <div>
                 <p className="text-xs font-semibold text-red-600 uppercase">Total Expense</p>
                 <p className="text-xl font-bold text-red-700">$154.81</p>
              </div>
              <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded-full">-4</span>
           </div>
           <div className="p-4 bg-white border border-gray-200 rounded-lg">
              <p className="text-xs font-semibold text-gray-500 uppercase">Net Balance</p>
              <p className="text-xl font-bold text-emerald-500">$6,045.19</p>
           </div>
        </div>

        {/* Transaction List */}
        <div className="space-y-4">
          {transactions.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${item.type === 'income' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                <div>
                  <h4 className="font-bold text-gray-800">{item.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                        item.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${item.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                  {item.type === 'income' ? '+' : '-'}${parseFloat(item.amount).toFixed(2)}
                </p>
                <p className="text-xs text-gray-400 uppercase">{item.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Transactions;