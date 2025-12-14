import React, {useState} from 'react'
export default function TransactionsList({transactions, deleteTx}){
  const [q, setQ] = useState('')
  const filtered = transactions.filter(t=>{ if(!q) return true; const s=q.toLowerCase(); return t.description.toLowerCase().includes(s)||t.category.toLowerCase().includes(s)||t.date.includes(s) })
  return (
    <div className="bg-[color:var(--card)] rounded-2xl shadow p-4">
      <div className="flex items-center justify-between mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search transactions" className="border px-3 py-2 rounded-full w-1/2" />
        <div className="text-sm text-gray-500">{transactions.length} total</div>
      </div>
      <table className="min-w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left px-4 py-2">Date</th><th className="text-left px-4 py-2">Description</th><th className="text-left px-4 py-2">Category</th><th className="text-right px-4 py-2">Amount</th><th className="px-4 py-2"></th></tr></thead>
        <tbody>{filtered.map(t=>(<tr key={t.id} className="border-t hover:bg-gray-50"><td className="px-4 py-3 text-xs text-gray-600">{t.date}</td><td className="px-4 py-3">{t.description}</td><td className="px-4 py-3 text-sm text-gray-600">{t.category}</td><td className={`px-4 py-3 text-right font-medium ${t.type==='debit'?'text-red-500':'text-green-600'}`}>{t.type==='debit'?'-':'+'}${t.amount.toFixed(2)}</td><td className="px-4 py-3 text-right"><button onClick={()=>deleteTx(t.id)} className="px-3 py-1 text-xs rounded-lg border">Delete</button></td></tr>))}</tbody>
      </table>
      {filtered.length===0 && <div className="p-6 text-center text-gray-500">No transactions</div>}
    </div>
  )
}
