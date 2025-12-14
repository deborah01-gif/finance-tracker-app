import React, { useMemo } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = ({ user, transactions, onAddTransactionClick }) => {

  // --- Calculate Totals ---
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalBalance = totalIncome - totalExpense;

  // --- Process Data for Balance Trend Chart ---
  const chartData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dataByMonth = months.map(month => ({ name: month, balance: 0 }));

    transactions.forEach(t => {
      const dateObj = new Date(t.date);
      if (!isNaN(dateObj)) {
        const monthIndex = dateObj.getMonth();
        // Calculate Net Value per transaction
        const val = t.type === 'income' ? parseFloat(t.amount) : -parseFloat(t.amount);
        dataByMonth[monthIndex].balance += val;
      }
    });

    // Optional: If you want a "running" balance (cumulative), you can accumulate here.
    // For now, this shows "Monthly Performance" (How much you saved that month)
    return dataByMonth;
  }, [transactions]);

  return (
    <div className="space-y-6">
      
      {/* Welcome Section */}
      <div className="mb-2">
         <h2 className="text-3xl font-bold text-gray-800">Welcome, {user?.name || 'User'}</h2>
         <p className="text-gray-500 mt-1">Here's your financial overview for this month</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Balance</p>
            <h3 className="text-3xl font-bold text-gray-800">${totalBalance.toFixed(2)}</h3>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Income</p>
            <h3 className="text-3xl font-bold text-gray-800">${totalIncome.toFixed(2)}</h3>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Expense</p>
            <h3 className="text-3xl font-bold text-gray-800">${totalExpense.toFixed(2)}</h3>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
            <TrendingDown className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Balance Trend Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Balance Trend</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="balance" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorBalance)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
          <button 
            onClick={onAddTransactionClick}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 shadow-sm text-sm font-medium transition-colors"
          >
             <Plus className="w-4 h-4" /> Add Transaction
          </button>
        </div>

        {transactions.length > 0 ? (
          <div className="space-y-4">
            {transactions.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg hover:shadow-sm transition-shadow">
                 <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${item.type === 'income' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    <div>
                       <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                       <p className="text-xs text-gray-500">{item.category} • {item.date}</p>
                    </div>
                 </div>
                 <p className={`font-bold text-sm ${item.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                    {item.type === 'income' ? '+' : '-'}${parseFloat(item.amount).toFixed(2)}
                 </p>
              </div>
            ))}
          </div>
        ) : (
           <div className="text-center py-10 text-gray-500 font-medium">No recent transactions</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;