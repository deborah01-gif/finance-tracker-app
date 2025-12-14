import React, {useMemo} from 'react'
import BalanceChart from './BalanceChart'
function formatCurrency(n){ return n.toLocaleString(undefined,{style:'currency',currency:'USD'}) }
export default function Dashboard({transactions, clearAll}){
  const summary = useMemo(()=>{ const income = transactions.filter(t=>t.type==='credit').reduce((s,t)=>s+t.amount,0); const expenses = transactions.filter(t=>t.type==='debit').reduce((s,t)=>s+t.amount,0); return {income, expenses, balance: income-expenses} }, [transactions])
  return (
    <div className="space-y-6">
      <div className="p-6 bg-[color:var(--card)] rounded-2xl shadow">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center"><div className="text-xs text-gray-400">Income</div><div className="font-medium mt-1">{formatCurrency(summary.income)}</div></div>
          <div className="text-center"><div className="text-xs text-gray-400">Expenses</div><div className="font-medium mt-1">{formatCurrency(summary.expenses)}</div></div>
          <div className="text-center"><div className="text-xs text-gray-400">Balance</div><div className={`font-medium mt-1 ${summary.balance<0?'text-red-500':'text-green-600'}`}>{formatCurrency(summary.balance)}</div></div>
        </div>
      </div>
      <div className="p-6 bg-[color:var(--card)] rounded-2xl shadow"><h3 className="text-sm text-gray-500">Balance Over Time</h3><div className="h-56 mt-4"><BalanceChart transactions={transactions} /></div></div>
      <div className="p-6 bg-[color:var(--card)] rounded-2xl shadow"><div className="flex flex-col gap-3"><button onClick={clearAll} className="w-full px-4 py-2 rounded-lg border">Clear Local Data</button></div></div>
    </div>
  )
}
