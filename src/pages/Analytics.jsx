import React, { useMemo } from 'react';
import { TrendingUp, BarChart3, TrendingDown, DollarSign } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  PieChart, Pie, Cell, ResponsiveContainer 
} from 'recharts';

// Colors matched to your screenshot
const COLORS = [
  '#10B981', // Green (Food)
  '#06B6D4', // Cyan (Transportation)
  '#F59E0B', // Orange (Entertainment)
  '#EF4444', // Red (Utilities)
  '#8B5CF6', // Purple (Other)
  '#EC4899', // Pink
  '#6366F1'  // Indigo
];

const Analytics = ({ transactions = [] }) => {

  // --- 1. Process Data for Bar Chart (Income vs Expense) ---
  const barChartData = useMemo(() => {
    // Define month order to ensure chart is sorted Jan -> Dec
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    // Create skeleton data for all months
    const dataByMonth = months.map(month => ({
      name: month,
      income: 0,
      expense: 0
    }));

    transactions.forEach(t => {
      const dateObj = new Date(t.date);
      if (!isNaN(dateObj)) {
        const monthIndex = dateObj.getMonth();
        
        if (t.type === 'income') {
          dataByMonth[monthIndex].income += parseFloat(t.amount);
        } else {
          dataByMonth[monthIndex].expense += parseFloat(t.amount);
        }
      }
    });

    return dataByMonth;
  }, [transactions]);


  // --- 2. Process Data for Pie Chart (Spending Categories) ---
  const pieChartData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryTotals = {};

    expenses.forEach(t => {
      // Capitalize first letter for consistency
      const catName = t.category.charAt(0).toUpperCase() + t.category.slice(1);
      
      if (!categoryTotals[catName]) {
        categoryTotals[catName] = 0;
      }
      categoryTotals[catName] += parseFloat(t.amount);
    });

    // Convert to array for Recharts
    return Object.keys(categoryTotals).map((key, index) => ({
      name: key,
      value: categoryTotals[key],
      color: COLORS[index % COLORS.length] // Cycle through the colors
    }));
  }, [transactions]);


  // --- 3. Summary Calculations ---
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalBalance = totalIncome - totalExpense;


  // --- 4. Custom Label for Pie Chart ---
  // Renders "Category: $Value" outside the slice with a matching color
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value, name, fill }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius * 1.35; // Push label further out
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    
    // Determine text alignment based on side of chart
    const textAnchor = x > cx ? 'start' : 'end';

    return (
      <text 
        x={x} 
        y={y} 
        fill={fill} // Use the slice color for the text
        textAnchor={textAnchor} 
        dominantBaseline="central" 
        fontSize={13} 
        fontWeight={600}
      >
        {`${name}: $${value.toFixed(2)}`}
      </text>
    );
  };

  return (
    <div className="space-y-6">
      <div className="mb-2">
         <h3 className="text-2xl font-bold text-gray-800">Analytics</h3>
         <p className="text-gray-500 text-sm">Visualize your spending patterns and financial insights.</p>
      </div>

       {/* Summary Cards */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 font-medium">Net Balance</p>
            <h3 className="text-2xl font-bold text-gray-800">${totalBalance.toFixed(2)}</h3>
          </div>
          <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Income</p>
            <h3 className="text-2xl font-bold text-emerald-600">${totalIncome.toFixed(2)}</h3>
          </div>
          <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Expense</p>
            <h3 className="text-2xl font-bold text-red-500">${totalExpense.toFixed(2)}</h3>
          </div>
          <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-500">
            <TrendingDown className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Bar Chart */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Income vs Expense</h3>
            <div className="h-80">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData} barSize={25}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                     <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 12, fill: '#9CA3AF'}} 
                        dy={10} 
                     />
                     <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fontSize: 12, fill: '#9CA3AF'}} 
                     />
                     <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: '#F9FAFB'}}
                     />
                     <Legend iconType="square" wrapperStyle={{ paddingTop: '20px' }} />
                     <Bar dataKey="income" fill="#10B981" radius={[4, 4, 0, 0]} name="Income" />
                     <Bar dataKey="expense" fill="#EF4444" radius={[4, 4, 0, 0]} name="Expense" />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Pie Chart */}
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Spending by Category</h3>
            <div className="h-80 w-full">
               {pieChartData.length > 0 ? (
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart margin={{ top: 0, right: 40, left: 40, bottom: 0 }}>
                       <Pie
                          data={pieChartData}
                          cx="50%"
                          cy="50%"
                          labelLine={true}
                          label={renderCustomizedLabel}
                          outerRadius={90}
                          fill="#8884d8"
                          dataKey="value"
                          strokeWidth={2}
                          stroke="white"
                       >
                          {pieChartData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                       </Pie>
                    </PieChart>
                 </ResponsiveContainer>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <p>No expense data available.</p>
                 </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
};

export default Analytics;